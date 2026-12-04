#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
scan_review_campaigns.py — 체험단 플랫폼 실데이터 수집기

대상
  1) 레뷰(REVU)        revu.net        → api.weble.net/v1/campaigns/trending (공개 JSON)
  2) 리뷰노트(RevuNote) reviewnote.co.kr → /campaigns (Next.js __NEXT_DATA__ JSON)
  3) 디너의여왕         dinnerqueen.net → /taste?page=N (서버렌더 HTML) + 상세 /taste/{id}
  4) 미블(MR블로그)     mrblog.net      → 홈페이지 공개 섹션(시선집중·프리미엄·마감임박)
  5) 강남맛집           xn--939au0g4vj8sq.net (강남맛집.net) → 접속 시도 후 차단 사유 기록
  6) 포포몬 · 7) 오마이블로그 · 8) 더먹자 · 9) 원픽체험단 · 10) 리뷰플레이스 · 11) 링블
  12) 클라우드리뷰      cloudreview.co.kr → /campaign/{blog,instagram,short,buy} HTML + 상세
  13) 메타체험단        meta-chehumdan.com → campaign_list.php + campaign.php?cp_id=
  14) 리뷰웨이브        reviewwave.kr   → campaign_list.php?json=list (공개 JSON) + 상세
  15) 스타일씨          stylec.co.kr    → api2.stylec.co.kr:6439 /v1/trial (국내 네트워크 전용)

원칙
  · 지어낸 값 0건. 접근·파싱에 성공한 플랫폼의 실측 값만 기록한다.
  · 파싱하지 못한 필드는 null 로 두고, 왜 비었는지 meta.platforms[].note 에 남긴다.
  · D-day 문자열만 공개되는 플랫폼(미블·스타일씨)은 dday 원문을 그대로 저장하고,
    마감일은 'dday 역산'으로 표시(deadlineDerived=true)해 추정임을 드러낸다.

사용법
  python3 scripts/scan_review_campaigns.py                 # 수집 → deploy_repo/data/revu-campaigns.json
  python3 scripts/scan_review_campaigns.py --out X.json    # 출력 경로 변경
  python3 scripts/scan_review_campaigns.py --no-detail     # 디너의여왕 상세 페이지 생략(빠른 점검)
  python3 scripts/scan_review_campaigns.py --only revu,reviewnote
"""
from __future__ import annotations

import argparse
import html as htmllib
import json
import os
import re
import sys
import time
from datetime import datetime, timedelta, timezone

import requests

from urllib.parse import quote

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from review_normalize import (NORMALIZE_RULE, PRICE_RULE, build_missions, find_region,  # noqa: E402
                              mission_summary, normalize_rows, section_text)

KST = timezone(timedelta(hours=9))
BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
# GitHub Actions(deploy_repo 체크아웃)는 SYNC_REPO_ROOT=저장소 루트를 넘긴다.
# 작업 환경(개발)에서는 기존처럼 <workspace>/deploy_repo/data 를 기본 출력으로 쓴다.
REPO_ROOT = os.environ.get('SYNC_REPO_ROOT') or os.path.join(BASE_DIR, 'deploy_repo')
DEFAULT_OUT = os.path.join(REPO_ROOT, 'data', 'revu-campaigns.json')

UA = ('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 '
      '(KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36')
HEADERS = {
    'User-Agent': UA,
    'Accept-Language': 'ko-KR,ko;q=0.9,en;q=0.8',
    'Accept': 'text/html,application/xhtml+xml,application/json;q=0.9,*/*;q=0.8',
}
TIMEOUT = 25
PAUSE = 0.35          # 상대 서버 예의용 최소 간격
MAX_DQ_PAGES = 6            # 기본(/taste) 목록 — 방문형·맛집 중심
MAX_DQ_DELIVERY_PAGES = 6   # 유형 탭(/taste?ct=배송) — 배송형 전용 목록
MAX_DQ_DETAIL = 320         # 두 목록을 합치면 280건 안팎이라 전 건 상세를 받는다(배송형 우선)
DQ_WORKERS = 4
NEW_CAP_PER_PLATFORM = 3   # NEW 뱃지 상한 — 회차 통째로 올리는 플랫폼에서 도배되지 않게 플랫폼별 최신 3건만

PLATFORMS = [
    ('revu', '레뷰'),
    ('reviewnote', '리뷰노트'),
    ('dinnerqueen', '디너의여왕'),
    ('mrblog', '미블'),
    ('gangnam', '강남맛집'),
    # [11/23] 무료 체험단 플랫폼 확장 — 실제 공개 목록이 긁히는 곳만 추가
    ('popomon', '포포몬'),
    ('ohmyblog', '오마이블로그'),
    ('themukja', '더먹자'),
    ('onepik', '원픽체험단'),
    ('reviewplace', '리뷰플레이스'),
    ('ringble', '링블'),
    # [11/29] 4+1 확장 — 클라우드리뷰·메타체험단·리뷰웨이브·스타일씨 + 강남맛집 재시도
    ('cloudreview', '클라우드리뷰'),
    ('metareview', '메타체험단'),
    ('reviewwave', '리뷰웨이브'),
    ('stylec', '스타일씨'),
]

# 플랫폼별 수집 상한 — 전체 JSON 용량·로딩 속도를 지키기 위한 균형 상한
CAP_POPOMON = 70
CAP_OHMYBLOG = 60
CAP_THEMUKJA = 40
CAP_ONEPIK = 45
CAP_REVIEWPLACE = 40
CAP_RINGBLE = 40
# [11/29] 4+1 확장 — 모집 캠페인이 수백~1,300건인 플랫폼은 상세 확인 건수를 따로 묶는다
CAP_CLOUDREVIEW = 70
CAP_METAREVIEW = 90
CAP_REVIEWWAVE = 63
CAP_STYLEC = 80

SESSION = requests.Session()
SESSION.headers.update(HEADERS)
_TL = __import__('threading').local()


def _session():
    s = getattr(_TL, 's', None)                       # 스레드별 세션 (공유 세션은 동시 요청에서 병목)
    if s is None:
        s = requests.Session()
        s.headers.update(HEADERS)
        _TL.s = s
    return s


# ---------------------------------------------------------------- helpers
def log(msg):
    print(msg, flush=True)


def get(url, **kw):
    kw.setdefault('timeout', TIMEOUT)
    last = None
    for attempt in range(3):
        try:
            r = _session().get(url, **kw)
            return r
        except Exception as e:                      # noqa: BLE001
            last = e
            time.sleep(1.2 * (attempt + 1))
    raise last


def text_of(fragment):
    """태그 제거 후 공백 정리한 텍스트."""
    s = re.sub(r'<script[\s\S]*?</script>', ' ', fragment)
    s = re.sub(r'<style[\s\S]*?</style>', ' ', s)
    s = re.sub(r'<[^>]+>', ' ', s)
    s = htmllib.unescape(s)
    return re.sub(r'\s+', ' ', s).strip()


def clean(s):
    if s is None:
        return None
    s = htmllib.unescape(str(s))
    s = re.sub(r'\s+', ' ', s).strip()
    return s or None


def to_int(v):
    if v is None:
        return None
    if isinstance(v, (int, float)):
        return int(v)
    m = re.search(r'-?[\d,]+', str(v))
    if not m:
        return None
    try:
        return int(m.group(0).replace(',', ''))
    except ValueError:
        return None


def iso_date(s):
    """'2026-11-22' / '26.11.22' / '2026-11-22 10:00' → 'YYYY-MM-DD'."""
    if not s:
        return None
    s = str(s).strip()
    m = re.match(r'(\d{4})-(\d{2})-(\d{2})', s)
    if m:
        return '%s-%s-%s' % m.groups()
    m = re.match(r'(\d{2})\.(\d{2})\.(\d{2})', s)
    if m:
        y, mo, d = m.groups()
        return '20%s-%s-%s' % (y, mo, d)
    return None


def kst_date_from_utc(s):
    """'2026-11-30T14:59:59.999Z' → KST 기준 날짜."""
    if not s:
        return None
    try:
        dt = datetime.fromisoformat(str(s).replace('Z', '+00:00'))
    except ValueError:
        return iso_date(s)
    return dt.astimezone(KST).strftime('%Y-%m-%d')


def cat_group(*cands):
    """플랫폼마다 다른 카테고리 표기를 공통 칩으로 정규화."""
    joined = ' '.join([str(c) for c in cands if c])
    table = [
        ('맛집', ['맛집', '음식점', '식당', '외식', '카페', '디저트', '베이커리', '식사권', '식사']),
        ('식품', ['식품', '가공식', '건강식', '음료', '주류', '농수산']),
        ('뷰티', ['뷰티', '화장품', '미용', '헤어', '네일', '피부', '다이어트']),
        ('생활', ['생활', '주방', '청소', '세탁', '인테리어', '반려', '펫']),
        ('디지털', ['디지털', '가전', '전자', 'IT', '컴퓨터', '모바일']),
        ('여가', ['여가', '여행', '숙박', '문화', '공연', '전시', '스포츠', '레저']),
        ('육아', ['육아', '유아', '아동', '키즈', '완구', '교육']),
        ('패션', ['패션', '의류', '잡화', '신발', '가방', '액세서리']),
        ('도서', ['도서', '책', '서적']),
    ]
    for group, keys in table:
        for k in keys:
            if k in joined:
                return group
    return '기타'


def dday_of(deadline, today):
    if not deadline:
        return None
    try:
        y, m, d = [int(x) for x in deadline.split('-')]
        return (datetime(y, m, d, tzinfo=KST).date() - today).days
    except Exception:                                # noqa: BLE001
        return None


def deadline_from_dday(days, today):
    if days is None:
        return None
    return (today + timedelta(days=days)).strftime('%Y-%m-%d')


def friendly_reason(e):
    """예외를 화면에 보여 줄 수문장으로 압축."""
    s = (type(e).__name__ + ': ' + str(e)).lower()
    if 'timeout' in s or 'connect' in s or 'max retries' in s:
        return '사이트 접속 시간 초과(네트워크·지역 차단 추정)'
    if '401' in s or '403' in s or 'auth' in s or 'login' in s:
        return '로그인 필요(비로그인 열람 차단)'
    if '404' in s:
        return '주소 변경 또는 페이지 삭제'
    if 'captcha' in s or 'cloudflare' in s or 'blocked' in s:
        return '봇 차단(WAF)'
    if 'json' in s or 'parse' in s or '찾지 못' in s:
        return '페이지 구조 변경(파싱 실패)'
    return '수집 실패'


def base_row(**kw):
    row = {
        'id': None, 'platform': None, 'platformName': None,
        'title': None, 'brand': None, 'category': None, 'categoryRaw': None, 'city': None,
        'media': '블로그', 'type': None, 'offer': None, 'price': None, 'priceNote': None,
        'applicants': None, 'capacity': None,
        'deadline': None, 'announce': None, 'registerFrom': None, 'registerBy': None,
        'openedAt': None,          # 모집(신청) 시작일 — 플랫폼이 공개한 값만 넣는다
        'dday': None, 'deadlineDerived': False, 'deadlineNote': None,
        'missions': None, 'missionSummary': None, 'keywords': [],
        'flags': {'aiBanned': None, 'extraCost': None, 'visitRequired': None, 'faceRequired': None},
        'url': None, 'applyUrl': None, 'thumbnail': None,
        'note': None, 'caution': None, 'source': None,
        'isNew': None, 'newEvidence': None, 'newRank': None, 'firstSeen': None,
    }
    row.update(kw)
    return row


# ---------------------------------------------------------------- 1) REVU
def scan_revu():
    """api.weble.net 공개 트렌딩 API — 로그인 없이 접근 가능한 유일한 공개 목록."""
    url = 'https://api.weble.net/v1/campaigns/trending'
    r = get(url, headers={**HEADERS, 'Referer': 'https://www.revu.net/', 'Accept': 'application/json'})
    r.raise_for_status()
    data = r.json()
    items = data.get('items') or []
    rows, today = [], datetime.now(KST).date()

    for it in items:
        cid = it.get('id')
        if not cid:
            continue
        cats = [c for c in (it.get('category') or []) if c not in ('배송형', '방문형')]
        title = clean(it.get('item')) or clean(it.get('title'))
        reward = clean((it.get('campaignData') or {}).get('reward'))
        stats = it.get('campaignStats') or {}
        applicants = to_int(stats.get('requestCount'))
        capacity = to_int(it.get('reviewerLimit')) or to_int(it.get('orderQuantity'))
        deadline = iso_date(it.get('requestEndedOn'))
        announce = iso_date(it.get('entryAnnouncedOn'))
        reg_from = iso_date(it.get('postingStartedOn'))
        reg_by = iso_date(it.get('postingEndedOn'))
        media = (it.get('media') or '').lower()
        media_kr = {'blog': '블로그', 'instagram': '인스타그램', 'youtube': '유튜브',
                    'clip': '클립', 'reels': '릴스', 'tiktok': '틱톡'}.get(media, media or '블로그')
        ctype = '배송형' if '배송형' in (it.get('category') or []) else (
            '방문형' if '방문형' in (it.get('category') or []) else None)
        flags = {'aiBanned': None, 'extraCost': None,
                 'visitRequired': (ctype == '방문형') if ctype else None, 'faceRequired': None}
        if (it.get('campaignData') or {}).get('isPortraitRights'):
            # isPortraitRights 는 레뷰 기본 초상권 '동의' 약관 — 얼굴노출 '요건'이 아니므로
            # faceRequired 로 쓰지 않는다(11/28 오탑 수정). 동의 여부만 portraitConsent 에 남김.
            flags['portraitConsent'] = True
        posts = to_int(it.get('requiredPostCount'))
        missions = {'posts': posts} if posts else None
        rows.append(base_row(
            id=str(cid), title=title,
            brand=(re.match(r'\[([^\]]+)\]', title or '') or [None, None])[1] if title else None,
            category=cat_group(*(cats or [])), categoryRaw=', '.join(cats) or None,
            media=media_kr, type=ctype, offer=reward,
            applicants=applicants, capacity=capacity,
            deadline=deadline, announce=announce, registerFrom=reg_from, registerBy=reg_by,
            # 모집(신청) 시작일 — 레뷰 공개 API 의 requestStartedOn(모집 시작)을 그대로 쓴다
            openedAt=iso_date(it.get('requestStartedOn')) or iso_date(str(it.get('createdAt') or '')),
            flags=flags,
            missions=missions, missionSummary=mission_summary(missions),
            url='https://www.revu.net/campaign/%s' % cid,
            applyUrl='https://www.revu.net/campaign/%s/request' % cid,
            thumbnail=it.get('thumbnail'),
            note='레뷰 공개 트렌딩 API 실측 · 신청 %s명 / 모집 %s명 (조회 시점 %s)' % (
                applicants if applicants is not None else '?',
                capacity if capacity is not None else '?',
                datetime.now(KST).strftime('%H:%M')),
            source='revu-api:trending',
        ))

    note = ('공개 API(/v1/campaigns/trending)는 비로그인 접근이 가능하지만 목록이 10건 고정입니다. '
            '전체 목록 API(/v1/campaigns)는 인증(401)이 필요해 비로그인 수집이 불가합니다.')
    return rows, note


# ---------------------------------------------------------------- 2) 리뷰노트
RN_JSON = re.compile(r'<script id="__NEXT_DATA__" type="application/json">([\s\S]*?)</script>')


def scan_reviewnote():
    url = 'https://www.reviewnote.co.kr/campaigns'
    r = get(url)
    r.raise_for_status()
    m = RN_JSON.search(r.text)
    if not m:
        raise RuntimeError('__NEXT_DATA__ 를 찾지 못했습니다 (페이지 구조 변경 의심)')
    data = json.loads(m.group(1))
    page = data['props']['pageProps']['data']
    objs = page.get('objects') or []
    rows, today = [], datetime.now(KST).date()

    for it in objs:
        cid = it.get('id')
        if not cid:
            continue
        title = clean(it.get('title'))
        cat = clean((it.get('category') or {}).get('title'))
        city = clean(it.get('city'))
        sort = it.get('sort') or ''
        ctype = {'DELIVERY': '배송형', 'VISIT': '방문형', 'PAYBACK': '페이백'}.get(sort, sort or None)
        ch = it.get('channel') or 'BLOG'
        media_kr = {'BLOG': '블로그', 'BLOG_CLIP': '블로그 클립', 'INSTAGRAM': '인스타그램',
                    'REELS': '릴스', 'YOUTUBE': '유튜브'}.get(ch, ch)
        offer = clean(it.get('offer'))
        deadline = kst_date_from_utc(it.get('applyEndAt'))
        reg_by = kst_date_from_utc(it.get('extendedReviewEndAt') or it.get('reviewEndAt'))
        reg_from = kst_date_from_utc(it.get('draftStartedOn')) if it.get('draftStartedOn') else None
        flags = {'aiBanned': None, 'extraCost': None,
                 'visitRequired': (ctype == '방문형') if ctype else None, 'faceRequired': None}
        rows.append(base_row(
            id=str(cid), title=title,
            brand=(clean(it.get('brand')) if it.get('brand') else None),
            category=cat_group(cat, title), categoryRaw=cat, city=city,
            media=media_kr, type=ctype, offer=offer,
            applicants=to_int(it.get('applicantCount')), capacity=to_int(it.get('infNum')),
            deadline=deadline, announce=None, registerFrom=reg_from, registerBy=reg_by,
            flags=flags,
            url='https://www.reviewnote.co.kr/campaigns/%s' % cid,
            applyUrl='https://www.reviewnote.co.kr/campaigns/%s' % cid,
            thumbnail=('https://image.reviewnote.co.kr/' + it['imageKey']) if it.get('imageKey') else None,
            note='리뷰노트 캠페인 목록 SSR 데이터 실측%s' % ((' · 지역 ' + city) if city else ''),
            source='reviewnote:campaigns-next-data',
        ))
    note = ('캠페인 목록 페이지 SSR(__NEXT_DATA__)에서 %d건 수집. 페이지네이션은 클라이언트 처리라 '
            '1페이지(전체 %s건) 응답에 전 목록이 포함됩니다.' % (len(rows), page.get('total_count')))
    return rows, note


# ---------------------------------------------------------------- 3) 디너의여왕
DQ_CARD = re.compile(r'<div class="qz-dq-card campaign[\s\S]*?(?=<div class="qz-dq-card campaign|<div class="swiper-slide">\s*$|$)')


def _dq_city(title):
    """디너의여왕 제목 앞머리 '[ 경기 화성 ]' 의 지역 표기를 city 로 — 없으면 None."""
    t = str(title or '')
    m = re.search(r'\[\s*([^\]\[]{2,20}?)\s*\]', t)
    if m and find_region(m.group(1)):
        return m.group(1).strip()
    return None


def _dq_list_page(page_no, ct=None):
    """목록 한 페이지. ct 를 주면 유형 탭(예: '배송') 목록을 받는다.

    기본 /taste 는 방문형·맛집 중심 목록이라 배송형이 거의 들어오지 않는다.
    배송형은 같은 목록의 유형 탭(/taste?ct=배송)에 따로 모여 있으므로 두 목록을
    모두 받아 id 기준으로 합쳐야 한다(12/04 사용자 제보: 배송형 0건).
    """
    qs = []
    if ct:
        qs.append('ct=' + quote(ct))
    if page_no > 1:
        qs.append('page=%d' % page_no)
    url = 'https://dinnerqueen.net/taste' + (('?' + '&'.join(qs)) if qs else '')
    r = get(url)
    r.raise_for_status()
    return r.text


def _dq_parse_list(html_text):
    out = []
    for block in DQ_CARD.findall(html_text):
        m = re.search(r'href="/taste/(\d+)"\s+title="([^"]*)"', block)
        if not m:
            continue
        cid, title_attr = m.group(1), htmllib.unescape(m.group(2))
        title_attr = re.sub(r'\s*신청하기$', '', title_attr).strip()

        tm = re.search(r'qz-body2-kr ellipsis color-title w-600[\s\S]*?<span[^>]*>([\s\S]*?)</span>\s*</p>', block)
        title = clean(text_of(tm.group(1))) if tm else title_attr

        om = re.search(r'qz-caption-kr color-placeholder ellipsis w-500[^>]*>([\s\S]*?)</p>', block)
        offer = clean(text_of(om.group(1))) if om else None

        dm = re.search(r'<strong class="w-800">([\s\S]*?)</strong>', block)
        dday_txt = clean(text_of(dm.group(1))) if dm else None
        dday_num = None
        if dday_txt:
            nm = re.search(r'(\d+)\s*일\s*남음', dday_txt)
            if nm:
                dday_num = int(nm.group(1))
            elif '오늘' in dday_txt or 'D-DAY' in dday_txt.upper():
                dday_num = 0

        am = re.search(r'신청\s*([\d,]+)</strong><span class="color-subtitle">/</span><span class="color-subtitle">([\d,]*)', block)
        applicants = to_int(am.group(1)) if am else None
        capacity = to_int(am.group(2)) if am else None

        badges = [clean(b) for b in re.findall(r'<strong[^>]*>([^<]{1,12})</strong>', block)]
        badges = [b for b in badges if b]
        types = [b for b in badges if b in ('배송', '맛집', '지역', '여가', '뷰티', '클립', '릴스', '페이백', '기자단', '기타', '배달')]
        ctype = ('배송형' if '배송' in types else
                 ('기자단' if '기자단' in types else ('방문형' if types else None)))
        media = '릴스' if '릴스' in types else ('클립' if '클립' in types else '블로그')
        thumb = re.search(r'<img[^>]+src="([^"]+)"', block)

        out.append({
            'id': cid, 'title': title, 'offer': offer, 'ddayText': dday_txt, 'ddayNum': dday_num,
            'applicants': applicants, 'capacity': capacity, 'types': types,
            'type': ctype, 'media': media, 'thumbnail': thumb.group(1) if thumb else None,
        })
    return out


def _dq_detail(cid, media=None):
    url = 'https://dinnerqueen.net/taste/%s' % cid
    r = get(url)
    if r.status_code != 200:
        return None
    h = r.text
    out = {'url': url}

    pm = re.search(r'<strong>(\d{2}\.\d{2}\.\d{2}) &ndash; (\d{2}\.\d{2}\.\d{2})</strong>', h)
    if not pm:
        pm = re.search(r'<strong>(\d{2}\.\d{2}\.\d{2}) – (\d{2}\.\d{2}\.\d{2})</strong>', h)
    if pm:
        out['deadlineFrom'] = iso_date(pm.group(1))
        out['deadline'] = iso_date(pm.group(2))

    am = re.search(r'mb-mr-b015">(\d{2}\.\d{2}\.\d{2})</p>', h)
    if am:
        out['announce'] = iso_date(am.group(1))

    rm = re.search(r'<p class="qz-body-kr--line mb-qz-body2-kr--line">(\d{2}\.\d{2}\.\d{2}) – (\d{2}\.\d{2}\.\d{2})</p>', h)
    if not rm:
        rm = re.search(r'<p class="qz-body-kr--line[^"]*">(\d{2}\.\d{2}\.\d{2}) – (\d{2}\.\d{2}\.\d{2})</p>', h)
    if rm:
        out['registerFrom'] = iso_date(rm.group(1))
        out['registerBy'] = iso_date(rm.group(2))

    cm = re.search(r'<strong><span class="apply_data[^"]*"[^>]*>([\d,]+)</span>\s*/\s*([\d,]+)명</strong>', h)
    if cm:
        out['applicants'] = to_int(cm.group(1))
        out['capacity'] = to_int(cm.group(2))

    om = re.search(r'>제공 내역</strong>([\s\S]{0,3000}?)</div>\s*</div>\s*</div>', h)
    if om:
        offer = clean(text_of(om.group(1)))
        if offer:
            offer = re.split(r'참여 전 필수|필수 확인사항|★\s*추가금액', offer)[0].strip(' -·')
            out['offer'] = offer[:200] or None

    km = re.search(r'id="MainKeyword"[\s\S]{0,1500}?</p>', h)
    ks = re.search(r'id="SubKeyword"[\s\S]{0,1500}?</p>', h)
    main = [clean(k) for k in re.findall(r'class="hash-block"\s*>([^<]+)</span>', km.group(0))] if km else []
    sub = [clean(k) for k in re.findall(r'class="hash-block"\s*>([^<]+)</span>', ks.group(0))] if ks else []
    main = [k for k in main if k]
    sub = [k for k in sub if k]
    out['keywordsMain'] = main
    out['keywordsSub'] = sub
    # 릴스·클립은 인스타 해시태그(Sub), 블로그는 메인 키워드 — 확인된 쪽만 넣는다
    use = sub if (media in ('릴스', '클립', '인스타그램') and sub) else (main or sub)
    if use:
        out['keywords'] = use

    if '생성형 AI' in h or 'AI 작성' in h or '인공지능' in h:
        seg = h[max(0, h.find('생성형 AI') - 200): h.find('생성형 AI') + 200]
        out['aiMention'] = clean(text_of(seg))[:200]

    tm = re.search(r'<div class="dq-taste-detail__thumb[\s\S]*?<img[^>]+src="([^"]+)"', h)
    if tm:
        out['thumbnail'] = tm.group(1)

    # ── 상세 미션·주의사항 (11/28 추가) — 이미 받아 둔 상세 HTML 에서 더 뽑아 쓴다
    x = text_of(h)
    _stop = ('추가 안내사항', '별도 안내가 없는 경우', '블로그 위젯', '직접 URL 등록',
             'URL 등록 오류', '모집 기간', '리뷰 등록 기간')
    mission_seg = section_text(x, ('리뷰어 미션',), _stop, 900)
    mission_seg, msum = build_missions(mission_seg, out.get('keywords'))
    out['missions'] = mission_seg
    out['missionSummary'] = msum
    cbits = []
    seg = section_text(x, ('참여 전 필수 확인사항',), _stop, 320)
    if seg:
        cbits.append(seg)
    seg = section_text(x, ('추가 안내사항',), ('별도 안내가 없는 경우', '블로그 위젯', '직접 URL 등록',
                                            '모집 기간', '리뷰 등록 기간'), 320)
    if seg:
        cbits.append(seg)
    out['caution'] = ' / '.join(cbits)[:520] or None
    return out

def scan_dinnerqueen(with_detail=True):
    seen, ordered, pages_read = set(), [], 0
    # 기본 목록 + 배송형 유형 탭을 함께 받아 id 로 중복을 제거한다.
    for ct, maxp, label in ((None, MAX_DQ_PAGES, '기본'), ('배송', MAX_DQ_DELIVERY_PAGES, '배송 탭')):
        for p in range(1, maxp + 1):
            try:
                h = _dq_list_page(p, ct)
            except Exception as e:                   # noqa: BLE001
                log('  · 디너의여왕 %s page %d 실패: %s' % (label, p, e))
                break
            items = _dq_parse_list(h)
            if items:
                pages_read += 1
            new = 0
            for it in items:
                if it['id'] in seen:
                    continue
                seen.add(it['id'])
                if ct and not it.get('type'):
                    # 유형 탭에서 받은 캠페인 — 탭 자체가 유형 근거다(배지가 없는 고정 카드)
                    it['type'] = ('배송형' if ct == '배송' else it.get('type'))
                    if ct == '배송' and '배송' not in (it.get('types') or []):
                        it['types'] = (it.get('types') or []) + ['배송']
                ordered.append(it)
                new += 1
            log('  · 디너의여왕 %s page %d — %d건 (누적 %d)' % (label, p, new, len(ordered)))
            if new == 0:
                break
            if p < maxp:
                time.sleep(PAUSE)

    rows, today = [], datetime.now(KST).date()
    # 상세가 상한에 걸릴 때 배송형이 먼저 잘리지 않도록 배송형을 앞세운다.
    if with_detail:
        priority = [it for it in ordered if it.get('type') == '배송형']
        rest = [it for it in ordered if it.get('type') != '배송형']
        detail_targets = (priority + rest)[:MAX_DQ_DETAIL]
    else:
        detail_targets = []
    details = {}
    if detail_targets:
        from concurrent.futures import ThreadPoolExecutor

        def _work(it):
            try:
                d = _dq_detail(it['id'], it.get('media')) or {}
            except Exception as e:                   # noqa: BLE001
                log('  · 상세 실패 %s: %s' % (it['id'], e))
                d = {}
            time.sleep(0.18)
            return it['id'], d

        done = 0
        with ThreadPoolExecutor(max_workers=DQ_WORKERS) as ex:
            for cid, d in ex.map(_work, detail_targets):
                details[cid] = d
                done += 1
                if done % 30 == 0:
                    log('  · 디너의여왕 상세 %d/%d' % (done, len(detail_targets)))

    for it in ordered:
        det = details.get(it['id']) or {}
        deadline = det.get('deadline') or deadline_from_dday(it['ddayNum'], today)
        derived = not det.get('deadline') and it['ddayNum'] is not None
        rows.append(base_row(
            id=it['id'], title=it['title'],
            brand=(re.match(r'\[([^\]]+)\]', it['title'] or '') or [None, None])[1] if it['title'] else None,
            category=cat_group(*(it['types'] or []), it['title'], det.get('offer')),
            categoryRaw=', '.join(it['types'] or []) or None,
            city=_dq_city(it['title']),
            media=it['media'], type=it['type'],
            offer=det.get('offer') or it['offer'],
            applicants=det.get('applicants', it['applicants']),
            capacity=det.get('capacity', it['capacity']),
            deadline=deadline, announce=det.get('announce'),
            registerFrom=det.get('registerFrom'), registerBy=det.get('registerBy'),
            # 디너의여왕 상세의 '신청 기간 시작일'(deadlineFrom) — 회차 단위라 표시용으로만 쓴다
            openedAt=det.get('deadlineFrom'),
            dday=it['ddayText'], deadlineDerived=derived,
            keywords=det.get('keywords') or [],
            missions=det.get('missions'), missionSummary=det.get('missionSummary'),
            flags={'aiBanned': (True if det.get('aiMention') and '불가' in det.get('aiMention', '') else None),
                   'extraCost': None,
                   'visitRequired': (it['type'] == '방문형') if it['type'] else None,
                   'faceRequired': None},
            url=det.get('url') or ('https://dinnerqueen.net/taste/%s' % it['id']),
            applyUrl='https://dinnerqueen.net/taste/%s' % it['id'],
            thumbnail=det.get('thumbnail') or it.get('thumbnail'),
            note=('디너의여왕 목록 실측' + ('' if det else ' (상세 페이지 미수집)')),
            caution=det.get('caution') or (det.get('aiMention') if det.get('aiMention') and '불가' in det.get('aiMention', '') else None),
            source='dinnerqueen:taste',
        ))
    note = ('캠페인 목록 기본 탭 %d페이지 + 유형 탭(배송) %d페이지 = %d페이지에서 %d건 수집(id 중복 제거). '
            '마감일·발표일·리뷰기간·제공내역·필수 키워드는 '
            '상세 페이지(/taste/{id})에서 확인%s.' % (min(pages_read, MAX_DQ_PAGES),
                                                  max(0, pages_read - MAX_DQ_PAGES), pages_read, len(rows),
                                                  '' if with_detail else ' — 이번 실행은 --no-detail 로 생략'))
    return rows, note


# ---------------------------------------------------------------- 4) 미블
MB_ITEM = re.compile(r'<a href="https://www\.mrblog\.net/campaigns/(\d+)" class="campaign_item"([\s\S]*?)</a>')


def scan_mrblog():
    r = get('https://www.mrblog.net/')
    r.raise_for_status()
    h = r.text
    rows, today, seen = [], datetime.now(KST).date(), set()

    for m in MB_ITEM.finditer(h):
        cid, block = m.group(1), m.group(2)
        if cid in seen:
            continue
        seen.add(cid)
        area = re.search(r'<span class="area">([\s\S]*?)</span>\s*<strong class="subject"', block)
        area_txt = clean(text_of(area.group(1))) if area else None
        subj = re.search(r'<strong class="subject">([\s\S]*?)</strong>', block)
        title = clean(text_of(subj.group(1))) if subj else None
        desc = re.search(r'<p class="desc">([\s\S]*?)</p>', block)
        offer = clean(text_of(desc.group(1))) if desc else None
        dd = re.search(r'<span class="d_day">([\s\S]*?)</span>', block)
        dday_txt = clean(text_of(dd.group(1))) if dd else None
        dday_num = None
        if dday_txt:
            nm = re.search(r'(\d+)\s*일\s*남음', dday_txt)
            if nm:
                dday_num = int(nm.group(1))
            elif '오늘' in dday_txt:
                dday_num = 0
        cur = re.search(r'<span class="current">신청\s*<strong>([\d,]+)명</strong>', block)
        cap = re.search(r'/\s*모집\s*([\d,]+)명', block)
        media = '클립' if '>클립<' in block else ('인스타그램' if 'instagram' in block else '블로그')
        thumb = re.search(r'<img src="([^"]+)"', block)
        if not title:
            continue
        deadline = deadline_from_dday(dday_num, today)
        rows.append(base_row(
            id=cid, title=title,
            brand=None,
            category=cat_group(area_txt, title, offer),
            categoryRaw=area_txt,
            city=(area_txt if find_region(area_txt) else None),
            media=media, type=None, offer=offer,
            applicants=to_int(cur.group(1)) if cur else None,
            capacity=to_int(cap.group(1)) if cap else None,
            deadline=deadline, announce=None, registerFrom=None, registerBy=None,
            dday=dday_txt, deadlineDerived=deadline is not None,
            flags={'aiBanned': None, 'extraCost': None, 'visitRequired': None, 'faceRequired': None},
            url='https://www.mrblog.net/campaigns/%s' % cid,
            applyUrl='https://www.mrblog.net/campaigns/%s' % cid,
            thumbnail=thumb.group(1) if thumb else None,
            note='미블 홈페이지 공개 섹션(시선집중·프리미엄·마감임박) 실측 · 지역 %s' % (area_txt or '미표기'),
            source='mrblog:home',
        ))
    note = ('홈페이지에 공개된 추천/마감임박 섹션만 수집(%d건). 목록(/campaigns)과 상세(/campaigns/{id})는 '
            '로그인 세션이 있어야 열려 비로그인 수집이 불가합니다. 마감일은 화면의 D-day 표기에서 역산.' % len(rows))
    return rows, note


# ---------------------------------------------------------------- 5) 강남맛집
def _once_get(url, timeout=5, **kw):
    """재시도 없이 한 번만 두드린다(곷아있는 호스트에 오래 붙잡히지 않게)."""
    kw.setdefault('headers', HEADERS)
    return _session().get(url, timeout=timeout, **kw)


def scan_gangnam():
    """강남맛집.net — 목록(/cp/) 시도 후 결과를 정직하게 기록. (수집 실패 시 빈 목록)

    이 사이트는 222.239.248.179 한 대에서만 응답하는데 2026-11-29 현재 국내·해외 모두
    접속이 막혀 있다(개발 환경 curl 타이아웃, 국내 회선 브라우저 ERR_TUNNEL_CONNECTION_FAILED).
    그래서 https → http 순서로 짧게 한 번씩만 두드리고(재시도 없음 — 매일 06:50 스캔을
    늦추지 않기 위해), 모두 실패하면 status=blocked 로 사유를 남긴다.
    사이트가 다시 열리면 /cp/?id=NNNN 카드가 그대로 걷힌다.
    """
    cands = ['https://xn--939au0g4vj8sq.net/cp/', 'http://xn--939au0g4vj8sq.net/cp/',
             'https://xn--939au0g4vj8sq.net/']
    err = None
    for u in cands:
        try:
            r = _once_get(u, timeout=6)
            if r.status_code < 400 and re.search(r'/cp/\?id=\d+', r.text):
                return _gangnam_parse(r.text), 'HTML 파싱(%s)' % u
            err = 'HTTP %s (%s)' % (r.status_code, u)
        except Exception as e:                   # noqa: BLE001
            err = '%s: %s (%s)' % (type(e).__name__, str(e)[:90], u)
    raise RuntimeError('강남맛집.net 접속 실패 — %s' % err)


def _gangnam_parse(h):
    """강남맛집.net(그누보드 계열) 목록 파싱 — 사이트 응답이 열릴 때만 동작.

    카드는 /cp/?id=NNNN 링크이고 제목은 '[지역] 업체명 + 제공내역' 형태다.
    같은 id 가 썸네일·제목에 두 번 나오므로 가장 긴 텍스트를 제목으로 본다.
    """
    rows, today, seen = [], datetime.now(KST).date(), {}
    for m in re.finditer(r'<a[^>]+href="[^"]*?/cp/\?id=(\d+)[^"]*"[^>]*>([\s\S]{0,600}?)</a>', h):
        cid, inner = m.group(1), m.group(2)
        title = clean(text_of(inner))
        if not title:
            continue
        if len(title) < len(seen.get(cid, '')):
            continue
        seen[cid] = title
    for cid, title in seen.items():
        cat, region = _cr_header(title)
        rows.append(base_row(
            id=cid, title=title, category=cat_group(title, cat), categoryRaw=cat,
            city=region, media='블로그', type=None,
            url='https://xn--939au0g4vj8sq.net/cp/?id=%s' % cid,
            applyUrl='https://xn--939au0g4vj8sq.net/cp/?id=%s' % cid,
            source='gangnam:cp', note='강남맛집 목록 실측',
        ))
    return rows


# ---------------------------------------------------------------- 6) 포포몬
POP_API = 'https://popomon.com/api_p/main/fetch_getRenewalMainContent?cond1=&cond2='
POP_HEADERS = {'Referer': 'https://popomon.com/', 'Origin': 'https://popomon.com',
               'Accept': 'application/json, text/plain, */*'}
POP_TYPE = {'shipping': '배송형', 'visiting': '방문형', 'reporting': '기자단', 'buyReview': '페이백'}
POP_MEDIA = {
    'BLOG': '블로그', 'BLOG_CONTENT': '블로그', 'BLOG_RECEIPT': '블로그 구매평',
    'SMARTSTORE_BLOG': '스마트스토어 블로그', 'COUPANG_BLOG': '쿠팡 블로그',
    'BLOG_GOOGLEREVIEW': '블로그+구글리뷰', 'REELS': '릴스', 'REELS_CONTENT': '릴스',
    'INSTAGRAM': '인스타그램', 'INSTAGRAM_CONTENT': '인스타그램', 'TIKTOK_CONTENT': '틱톡',
    'CLIP': '클립', 'YOUTUBE': '유튜브', 'YOUTUBE_CONTENT': '유튜브',
}
POP_CAT = {'FOOD': '식품', 'RESTAURANT': '맛집', 'CAFE': '맛집', 'BEAUTY': '뷰티',
           'LIFE': '생활', 'LEISURE': '여가', 'ROOMS': '여가', 'FASHION': '패션',
           'DIGITAL': '디지털', 'KIDS': '육아'}


def _pop_token(title):
    """포포몬 제목 앞머리 '[경기/가평군]' '[배송]' '[여가/기자단]' 토큰."""
    m = re.match(r'\s*\[([^\]]{1,20})\]', str(title or ''))
    return m.group(1).strip() if m else None


def scan_popomon():
    """포포몬 홈페이지가 스스로 불러오는 공개 API(비로그인).

    전체 캠페인 목록(/campaign)은 로그인 후에만 렌더되어 비로그인 수집이 불가하고,
    홈 API가 내려 주는 신규·인기·플래티넘·오픈예정·카테고리 인기 목록만 담는다.
    """
    r = get(POP_API, headers={**HEADERS, **POP_HEADERS})
    r.raise_for_status()
    data = (r.json() or {}).get('data') or {}
    pool = {}

    def take(items):
        for it in items or []:
            if not isinstance(it, dict):
                continue
            cid = str(it.get('C_idx') or '').strip()
            if cid and cid not in pool:
                pool[cid] = it

    take((data.get('platinumCampaign') or {}).get('platinumCampaign') or [])
    take(data.get('newCampaign') or [])
    take(data.get('bestCampaign') or [])
    take(data.get('scheduleToOpen') or [])
    for blk in data.get('contentsData4_1') or []:
        take(blk.get('data') or [])

    rows = []
    for cid, it in list(pool.items())[:CAP_POPOMON]:
        title = clean(it.get('C_title'))
        if not title:
            continue
        tok = _pop_token(title)
        ctype = POP_TYPE.get(str(it.get('C_recruit_type') or '').strip())
        offer = clean(it.get('C_provision'))
        price = to_int(it.get('C_provision_price'))
        if price is not None and price <= 0:
            price = None
        rows.append(base_row(
            id=cid, title=title, brand=None,
            category=cat_group(POP_CAT.get(str(it.get('CT_type') or ''), ''), tok, title),
            categoryRaw=tok,
            city=(tok if tok and find_region(tok) else None),
            media=POP_MEDIA.get(str(it.get('CS_type') or ''), '블로그'),
            type=ctype, offer=offer, price=price,
            applicants=to_int(it.get('C_volunteer_count')),
            capacity=to_int(it.get('C_choice_count')),
            deadline=iso_date(it.get('C_regi_end_date')),
            announce=iso_date(it.get('C_choice_date')),
            registerFrom=iso_date(it.get('C_regi_start_date')),
            openedAt=iso_date(it.get('C_regi_start_date')),
            dday=None,
            flags={'aiBanned': None, 'extraCost': None,
                   'visitRequired': (ctype == '방문형') if ctype else None,
                   'faceRequired': None},
            url='https://popomon.com/campaign/%s' % cid,
            applyUrl='https://popomon.com/campaign/%s' % cid,
            thumbnail=clean(it.get('thumb_img')) or clean(it.get('C_thumb_img_path')),
            note='포포몬 홈 공개 API 실측 · 지원 %s명 / 모집 %s명' % (
                it.get('C_volunteer_count') or '?', it.get('C_choice_count') or '?'),
            caution=('참여 자격: ' + clean(it.get('C_qualification'))) if clean(it.get('C_qualification')) else None,
            source='popomon:main-api',
        ))
    note = ('홈페이지가 스스로 불러오는 공개 API(api_p/main)의 플래티넘·신규·인기·오픈예정·'
            '카테고리 인기 목록에서 %d건 수집. 전체 목록(/campaign)은 로그인 후에만 렌더되어 '
            '비로그인 수집이 불가합니다(robots.txt 도 /campaign 을 Disallow).' % len(rows))
    return rows, note


# ---------------------------------------------------------------- 7) 오마이블로그
OHMY_API = 'https://ohmyblog.co.kr/api/web/campaign/active'
OHMY_HEADERS = {'Referer': 'https://ohmyblog.co.kr/', 'Accept': 'application/json'}
OHMY_TYPE = {'A': '방문형', 'B': '배송형', 'C': '방문형', 'D': '기자단',
             'E': '방문형', 'F': '기자단'}
OHMY_MEDIA = {
    'NAVERBLOGPOST': '블로그', 'NAVERBLOGPOSTNAVERSHORTS': '블로그+네이버숏폼',
    'NAVERBLOGPOSTINSTAGRAMREELS': '블로그+릴스', 'INSTAGRAMREELS': '릴스',
    'NAVERSHORTS': '네이버숏폼', 'GENERAL': '블로그',
}


def scan_ohmyblog():
    """오마이블로그 공개 API — 비로그인 JSON 목록(전체 360건, 40~60건 상한)."""
    rows, page, seen = [], 1, set()
    total = None
    while len(rows) < CAP_OHMYBLOG and page <= 4:
        r = get(OHMY_API, params={'page': page, 'limit': 20},
                headers={**HEADERS, **OHMY_HEADERS})
        r.raise_for_status()
        js = r.json() or {}
        d = js.get('data') or {}
        items = d.get('campaigns') or []
        total = d.get('total') or total
        if not items:
            break
        for it in items:
            cid = str(it.get('app_seq') or '').strip()
            title = clean(it.get('app_title'))
            if not cid or not title or cid in seen:
                continue
            seen.add(cid)
            company = clean(it.get('app_companyName'))
            tok = None
            m = re.search(r'\[([^\]]{1,15})\]', company or '')
            if m:
                tok = m.group(1).strip()
            ctype = OHMY_TYPE.get(str(it.get('app_type') or '').strip())
            rows.append(base_row(
                id=cid, title=title, brand=company,
                category=cat_group(tok, title, it.get('supplyItem')),
                categoryRaw=(str(it.get('app_type_text') or '') or None),
                city=(tok if tok and find_region(tok) else None),
                media=OHMY_MEDIA.get(str(it.get('content_type') or ''), '블로그'),
                type=ctype, offer=clean(it.get('supplyItem')),
                price=(to_int(it.get('supportMoney')) or None),
                applicants=None,
                capacity=to_int(it.get('app_recruitCount')),
                deadline=iso_date(str(it.get('app_recruitEndDate') or '')[:10]),
                announce=None,
                registerFrom=iso_date(str(it.get('app_recruitStartDate') or '')[:10]),
                openedAt=iso_date(str(it.get('app_recruitStartDate') or '')[:10]),
                flags={'aiBanned': None, 'extraCost': None,
                       'visitRequired': (ctype == '방문형') if ctype else None,
                       'faceRequired': None},
                url='https://ohmyblog.co.kr/productDetail.apsl?app_seq=' + cid,
                applyUrl='https://ohmyblog.co.kr/productDetail.apsl?app_seq=' + cid,
                thumbnail=('https://ohmyblog.co.kr' + it['thumbnail']) if it.get('thumbnail') else None,
                note='오마이블로그 공개 API 실측 · 유형 %s · 상세 페이지는 웹에서도 열립니다'
                     % (clean(it.get('app_type_text')) or '미표기'),
                source='ohmyblog:campaign-api',
            ))
            if len(rows) >= CAP_OHMYBLOG:
                break
        if len(items) < 20:
            break
        page += 1
        time.sleep(PAUSE)
    note = ('공개 API(/api/web/campaign/active)에서 진행 중 캠페인 %s건 중 %d건 수집. '
            '상세 링크는 웹에서 열리는 상세 페이지(productDetail.apsl?app_seq=)입니다 '
            '(2026-12-04 이전의 제목 검색 링크는 검색 결과가 비어 실제 캠페인으로 가지 못했습니다).'
            % (total or '?', len(rows)))
    return rows, note


# ---------------------------------------------------------------- 8) 더먹자
TM_LIST = 'https://www.themukja.com/review_campaign_list.php'


def _tm_detail(cid):
    """더먹자 상세(review_campaign.php) — 비로그인 열람. 키워드·이용 안내에서 미션·예약 안내를 뽑는다."""
    r = get('https://www.themukja.com/review_campaign.php?cp_id=%s' % cid)
    if r.status_code != 200:
        return {}
    x = text_of(r.text)
    out = {}
    kw_seg = section_text(x, ('키워드복사', '키워드'), ('업체 상세정보', '이용 안내'), 400)
    kws = []
    for k in re.findall(r'#([0-9A-Za-z가-힣_]{2,20})', kw_seg):
        k = k.strip()
        if k and k not in kws:
            kws.append(k)
    if kws:
        out['keywords'] = kws[:10]
    use_seg = section_text(x, ('이용 안내',), ('추가 안내사항', '모집 기간', '블로그 방문형'), 600)
    extra_seg = section_text(x, ('추가 안내사항',), ('블로그 방문형', '모집 기간', '리뷰 미션'), 400)
    missions, msum = build_missions(' '.join([use_seg, extra_seg]), out.get('keywords'))
    out['missions'] = missions
    out['missionSummary'] = msum
    out['caution'] = extra_seg[:420] or None
    return out


def _apply_detail(row, d):
    """상세에서 뽑은 미션·키워드·주의사항을 행에 합친다(상세에서 온 값이 이김)."""
    if d.get('keywords'):
        row['keywords'] = d['keywords']
    if d.get('missions'):
        row['missions'] = d['missions']
    if d.get('missionSummary'):
        row['missionSummary'] = d['missionSummary']
    if d.get('caution'):
        row['caution'] = d['caution']
    if d.get('aiBanned'):
        row['flags']['aiBanned'] = True
    return row


def _fetch_details(rows, fn, workers=4, pause=0.15):
    """행 목록의 상세를 병렬로 모아 {id: dict} 로 돌려준다(상한은 호출 쪽에서)."""
    if not rows:
        return {}
    from concurrent.futures import ThreadPoolExecutor

    def _work(row):
        try:
            d = fn(row['id']) or {}
        except Exception:                            # noqa: BLE001
            d = {}
        time.sleep(pause)
        return row['id'], d

    done = {}
    with ThreadPoolExecutor(max_workers=workers) as ex:
        for cid, d in ex.map(_work, rows):
            done[cid] = d
    return done


def scan_themukja():
    """더먹자(수원·화성·평택 맛집 특화) 목록 HTML — 서버렌더 카드."""
    r = get(TM_LIST)
    r.raise_for_status()
    h = r.text
    rows, today, seen = [], datetime.now(KST).date(), set()
    for blk in re.split(r'<li>', h):
        m = re.search(r'review_campaign\.php\?cp_id=(\d+)', blk)
        if not m:
            continue
        cid = m.group(1)
        if cid in seen:
            continue
        area = re.search(r'<span class="area">([\s\S]*?)</span>', blk)
        name = re.search(r'<span class="it_name">([\s\S]*?)</span>', blk)
        desc = re.search(r'<span class="it_description">([\s\S]*?)</span>', blk)
        dday = re.search(r'<span class="dday">([\s\S]*?)</span>', blk)
        mojip = re.search(r'<span class="mojip">모집\s*<b[^>]*>([\d,]+)</b>', blk)
        thumb = re.search(r'<img[^>]+src="([^"]+)"[^>]*class="it_img"', blk)
        if not thumb:
            thumb = re.search(r'<img[^>]+class="it_img"[^>]+src="([^"]+)"', blk)
        title = clean(text_of(name.group(1))) if name else None
        if not title:
            continue
        seen.add(cid)
        area_txt = clean(text_of(area.group(1))) if area else None
        dday_txt = clean(text_of(dday.group(1))) if dday else None
        dday_num = None
        if dday_txt:
            nm = re.search(r'(\d+)', dday_txt)
            if nm:
                dday_num = int(nm.group(1))
            elif '오늘' in dday_txt:
                dday_num = 0
        sns = re.findall(r'class="sns ([a-z]+)"', blk)
        media = ('인스타그램' if 'insta' in sns else '유튜브' if 'youtube' in sns
                 else '클립' if 'clip' in sns else '블로그')
        deadline = deadline_from_dday(dday_num, today)
        thumb_url = thumb.group(1) if thumb else None
        if thumb_url and thumb_url.startswith('./'):
            thumb_url = 'https://www.themukja.com/' + thumb_url[2:]
        rows.append(base_row(
            id=cid, title=title, brand=None,
            category=cat_group(area_txt, title, clean(text_of(desc.group(1))) if desc else None),
            categoryRaw=area_txt,
            city=(area_txt if area_txt and find_region(area_txt) else None),
            media=media, type='방문형',
            offer=clean(text_of(desc.group(1))) if desc else None,
            applicants=None, capacity=to_int(mojip.group(1)) if mojip else None,
            deadline=deadline, announce=None, dday=dday_txt,
            deadlineDerived=deadline is not None,
            flags={'aiBanned': None, 'extraCost': None, 'visitRequired': True,
                   'faceRequired': None},
            url='https://www.themukja.com/review_campaign.php?cp_id=%s' % cid,
            applyUrl='https://www.themukja.com/review_campaign.php?cp_id=%s' % cid,
            thumbnail=thumb_url,
            note='더먹자 목록 실측 · 지역 %s · 모집 %s명' % (area_txt or '미표기',
                                                       mojip.group(1) if mojip else '?'),
            source='themukja:campaign-list',
        ))
        if len(rows) >= CAP_THEMUKJA:
            break
    det = _fetch_details(rows, _tm_detail)
    for row in rows:
        _apply_detail(row, det.get(row['id']) or {})
    note = ('목록 페이지(review_campaign_list.php)에서 %d건 수집. 수원·화성·평택 등 경기 남부 맛집 '
            '방문형 중심이며 마감일은 화면 D-day 표기에서 역산. '
            '상세(review_campaign.php)에서 키워드·미션·방문 예약 안내 보강.' % len(rows))
    return rows, note


# ---------------------------------------------------------------- 9) 원픽체험단
ONEPIK_LIST = 'https://onepik.kr/campaigns'
ONEPIK_TYPE = {'방문형': '방문형', '배송형': '배송형', '기자단': '기자단', '촬영형': '방문형'}


def _op_detail(cid):
    """원픽체험단 상세(/campaigns/{id}) — 리뷰 미션·필수 해시태그·신청 전 확인사항."""
    r = get('https://onepik.kr/campaigns/%s' % cid)
    if r.status_code != 200:
        return {}
    x = text_of(r.text)
    out = {}
    seg = section_text(x, ('리뷰 미션',), ('원픽 체험단 신청 전 확인사항', '리뷰어 유의사항', '모집 방식'), 600)
    kws = []
    for k in re.findall(r'#([0-9A-Za-z가-힣_]{2,20})', seg):
        k = k.strip()
        if k and k not in kws:
            kws.append(k)
    if kws:
        out['keywords'] = kws[:10]
    missions, msum = build_missions(seg, out.get('keywords'))
    out['missions'] = missions
    out['missionSummary'] = msum
    out['caution'] = section_text(x, ('원픽 체험단 신청 전 확인사항',), ('모집 방식', '리뷰어 유의사항'), 320) or None
    return out


def scan_onepik():
    """원픽체험단 목록 HTML — 서버렌더 카드(21건/페이지)."""
    rows, today, seen, page = [], datetime.now(KST).date(), set(), 1
    while len(rows) < CAP_ONEPIK and page <= 4:
        r = get(ONEPIK_LIST, params={'page': page})
        r.raise_for_status()
        h = r.text
        for m in re.finditer(r'<a href="/campaigns/(\d+)" class="card">([\s\S]*?)</a>', h):
            cid, blk = m.group(1), m.group(2)
            if cid in seen:
                continue
            ti = re.search(r'<div class="title">([\s\S]*?)</div>', blk)
            title = clean(text_of(ti.group(1))) if ti else None
            if not title:
                continue
            seen.add(cid)
            badge = re.search(r'<span class="badge[^"]*">([^<]+)</span>', blk)
            ctype = ONEPIK_TYPE.get(clean(badge.group(1)) if badge else '', None)
            dd = re.findall(r'<span class="deadline-badge[^"]*"[^>]*>([\s\S]*?)</span>', blk)
            dday_raw, dday_num, deadline_note = None, None, None
            for _b in dd:
                _t = clean(_b) or ''
                _m = re.match(r'^D\s*-\s*(\d+)$', _t)
                if _m:
                    dday_raw, dday_num, deadline_note = _t, int(_m.group(1)), None
                    break
                if '오늘' in _t or _t.upper().replace(' ', '') == 'D-DAY':
                    dday_raw, dday_num, deadline_note = _t, 0, None
                    break
                if '상시' in _t:
                    dday_raw, dday_num, deadline_note = _t, None, '상시모집'
                    break
            promo = re.search(r'<div class="promo[^"]*">([\s\S]*?)</div>', blk)
            biz = re.search(r'<div class="biz-row">([\s\S]*?)</div>', blk)
            price = re.search(r'<div class="price">[^<]*<strong>([\d,]+)원</strong>', blk)
            ap = re.search(r'신청 <strong>([\d,]+)</strong>\s*/\s*([\d,]+)', blk)
            rg = re.search(r'📍\s*([^<\s]+)', blk)
            thumb = re.search(r'<img src="([^"]+)"', blk)
            thumb_url = None
            if thumb:
                thumb_url = htmllib.unescape(thumb.group(1))
                if thumb_url.startswith('/'):
                    thumb_url = 'https://onepik.kr' + thumb_url
            region = clean(rg.group(1)) if rg else None
            deadline = deadline_from_dday(dday_num, today)
            rows.append(base_row(
                id=cid, title=title, brand=clean(text_of(biz.group(1))) if biz else None,
                category=cat_group(region, title, promo.group(1) if promo else None),
                categoryRaw=(clean(badge.group(1)) if badge else None),
                city=region, media='블로그', type=ctype,
                offer=clean(text_of(promo.group(1))) if promo else None,
                price=(to_int(price.group(1)) if price else None),
                applicants=to_int(ap.group(1)) if ap else None,
                capacity=to_int(ap.group(2)) if ap else None,
                deadline=deadline, deadlineDerived=deadline is not None, deadlineNote=deadline_note,
                dday=dday_raw,
                flags={'aiBanned': None, 'extraCost': None,
                       'visitRequired': (ctype == '방문형') if ctype else None,
                       'faceRequired': None},
                url='https://onepik.kr/campaigns/%s' % cid,
                applyUrl='https://onepik.kr/campaigns/%s' % cid,
                thumbnail=thumb_url,
                note='원픽체험단 목록 실측 · 신청 %s / 모집 %s' % (
                    ap.group(1) if ap else '?', ap.group(2) if ap else '?'),
                source='onepik:campaigns',
            ))
            if len(rows) >= CAP_ONEPIK:
                break
        if len(rows) >= CAP_ONEPIK:
            break
        page += 1
        time.sleep(PAUSE)
    det = _fetch_details(rows, _op_detail)
    for row in rows:
        _apply_detail(row, det.get(row['id']) or {})
    note = ('목록(/campaigns) 서버렌더 카드에서 최신 %d건 수집(전체 2,800여 건 중 최신순 상한). '
            '마감일은 화면 D-day 표기에서 역산, 상세에서 리뷰 미션·해시태그 보강. '
            '우리동네체험단(wowdan.kr)은 같은 캠페인을 '
            '97%% 중복으로 제공해 중복 카드 방지를 위해 넣지 않았습니다.' % len(rows))
    return rows, note


# ---------------------------------------------------------------- 10) 리뷰플레이스
RP_LIST = 'https://www.reviewplace.co.kr/pr/'
RP_TYPE = {'제품': '배송형', '지역': '방문형', '기자단': '기자단', '구매평': '페이백'}
RP_MEDIA = [('클립', '클립'), ('인스타릴스', '인스타그램 릴스'), ('릴스', '릴스'),
            ('유튜브', '유튜브'), ('인스타', '인스타그램'), ('블로그', '블로그')]


def _rp_year_md(md):
    """'11.23' → '2026-11-23' (연말을 넘기는 12월→1월 보정)."""
    m = re.match(r'(\d{1,2})\.(\d{1,2})', str(md or ''))
    if not m:
        return None
    today = datetime.now(KST).date()
    mo, d = int(m.group(1)), int(m.group(2))
    y = today.year
    try:
        cand = datetime(y, mo, d, tzinfo=KST).date()
    except ValueError:
        return None
    if (today - cand).days > 60:
        try:
            cand = datetime(y + 1, mo, d, tzinfo=KST).date()
        except ValueError:
            return None
    return cand.strftime('%Y-%m-%d')


def _rp_detail(cid):
    r = get(RP_LIST, params={'id': cid})
    if r.status_code != 200:
        return {}
    x = text_of(r.text)
    out = {}
    m = re.search(r'모집기간\s*(\d{1,2}\.\d{1,2})\s*~\s*(\d{1,2}\.\d{1,2})', x)
    if m:
        out['deadline'] = _rp_year_md(m.group(2))
        out['registerFrom'] = _rp_year_md(m.group(1))
    m = re.search(r'리뷰어발표\s*(\d{1,2}\.\d{1,2})', x)
    if m:
        out['announce'] = _rp_year_md(m.group(1))
    m = re.search(r'제공내역\s*([\s\S]{1,300}?)(?:제목키워드|본문키워드|방문 및 예약안내|캠페인 안내|리뷰어 미션|진행방식|유의사항|★)', x)
    if m:
        out['offer'] = clean(m.group(1)).strip(' -*·')[:200]
    m = re.search(r'제목키워드\s*([\s\S]{1,200}?)#', x)
    if m:
        kws = [clean(k) for k in re.split(r'[,·]', m.group(1)) if clean(k)]
        out['keywords'] = kws[:8]
    if 'AI 사용 불가' in x or 'AI 사용 금지' in x or 'AI 생성' in x:
        out['aiBanned'] = True

    # ── 상세 미션·방문 예약·주의사항 (11/28 추가) — 이미 받아 둔 상세 HTML 에서 더 뽑아 쓴다
    body_kws = []
    m = re.search(r'본문키워드\s*([\s\S]{1,300}?)#', x)
    if m:
        body_kws = [clean(k) for k in re.split(r'[,·]', m.group(1)) if clean(k)]
    kws_all = []
    for k in (out.get('keywords') or []) + body_kws:
        if k and k not in kws_all:
            kws_all.append(k)
    if kws_all:
        out['keywords'] = kws_all[:12]

    mission_seg = section_text(x, ('리뷰어 미션',), ('캠페인 추가정보', '모집기간', '리뷰 신청하기'), 700)
    visit_seg = section_text(x, ('방문 및 예약안내',), ('캠페인 안내', '리뷰어 미션'), 240)
    if visit_seg and not re.search(r'예약|방문', visit_seg):
        visit_seg = ''
    msrc = ' '.join([mission_seg, visit_seg])
    missions, msum = build_missions(msrc, out.get('keywords'))
    if visit_seg:
        missions = missions or {}
        missions['reserve'] = True
        msum = mission_summary(missions) or msum
    out['missions'] = missions
    out['missionSummary'] = msum
    caution_seg = section_text(x, ('캠페인 추가정보',), ('모집기간', '방문주소', '리뷰 신청하기'), 520)
    out['caution'] = caution_seg or None
    return out


def scan_reviewplace():
    """리뷰플레이스 목록(제품·지역 카테고리) + 상세의 모집기간·제공내역."""
    rows, today, seen = [], datetime.now(KST).date(), set()
    plan = [('제품', 2), ('지역', 2)]
    for ct1, pages in plan:
        for page in range(1, pages + 1):
            if len(rows) >= CAP_REVIEWPLACE:
                break
            r = get(RP_LIST, params={'ct1': ct1, 'page': page})
            r.raise_for_status()
            items = re.findall(r"<div class='item'><a href='/pr/\?id=(\d+)[^']*'>(.*?)</a></div>",
                               r.text, re.S)
            for cid, blk in items:
                if len(rows) >= CAP_REVIEWPLACE:
                    break
                if cid in seen:
                    continue
                ti = re.search(r"<p class='tit'>([\s\S]*?)</p>", blk)
                title = clean(text_of(ti.group(1))) if ti else None
                if not title:
                    continue
                seen.add(cid)
                tx = re.search(r"<p class='txt'>([\s\S]*?)</p>", blk)
                dd = re.search(r"class='date'>[\s\S]{0,60}?D</em>\s*-\s*(\d+)", blk)
                dday_num = int(dd.group(1)) if dd else None
                ap = re.search(r'<p>신청\s*([\d,]+)<span>\s*/\s*([\d,]+)명', blk)
                thumb = re.search(r'<img src="([^"]+)"', blk)
                media = '블로그'
                for key, label in RP_MEDIA:
                    if key in title:
                        media = label
                        break
                deadline = deadline_from_dday(dday_num, today)
                row = base_row(
                    id=cid, title=title, brand=None,
                    category=cat_group(title, tx.group(1) if tx else None),
                    categoryRaw=ct1, media=media,
                    type=RP_TYPE.get(ct1),
                    offer=clean(text_of(tx.group(1)))[:200] if tx else None,
                    applicants=to_int(ap.group(1)) if ap else None,
                    capacity=to_int(ap.group(2)) if ap else None,
                    deadline=deadline, deadlineDerived=deadline is not None,
                    flags={'aiBanned': None, 'extraCost': None,
                           'visitRequired': (RP_TYPE.get(ct1) == '방문형'),
                           'faceRequired': None},
                    url='https://www.reviewplace.co.kr/pr/?id=%s' % cid,
                    applyUrl='https://www.reviewplace.co.kr/pr/?id=%s' % cid,
                    thumbnail=thumb.group(1) if thumb else None,
                    note='리뷰플레이스 %s 목록 실측' % ct1,
                    source='reviewplace:list',
                )
                rows.append(row)
            time.sleep(PAUSE)

    # 상세에서 모집기간·제공내역·키워드 보강 (최대 40건, 4스레드)
    if rows:
        from concurrent.futures import ThreadPoolExecutor
        targets = rows[:CAP_REVIEWPLACE]

        def _work(row):
            try:
                d = _rp_detail(row['id'])
            except Exception:                        # noqa: BLE001
                d = {}
            time.sleep(0.15)
            return row['id'], d

        done = {}
        with ThreadPoolExecutor(max_workers=4) as ex:
            for cid, d in ex.map(_work, targets):
                done[cid] = d
        for row in rows:
            d = done.get(row['id']) or {}
            if d.get('deadline'):
                row['deadline'] = d['deadline']
                row['deadlineDerived'] = False
            if d.get('registerFrom'):
                row['registerFrom'] = d['registerFrom']
                row['openedAt'] = d['registerFrom']      # 모집기간 시작일
            if d.get('announce'):
                row['announce'] = d['announce']
            if d.get('offer'):
                row['offer'] = d['offer']
            if d.get('keywords'):
                row['keywords'] = d['keywords']
            if d.get('missions'):
                row['missions'] = d['missions']
            if d.get('missionSummary'):
                row['missionSummary'] = d['missionSummary']
            if d.get('caution'):
                row['caution'] = d['caution']
            if d.get('aiBanned'):
                row['flags']['aiBanned'] = True
                row['caution'] = ('AI 사용 불가 캠페인(상세 안내)' +
                                  ((' / ' + row['caution']) if row.get('caution') else ''))
            row['note'] = (row['note'] + ' · 상세 모집기간 확인') if d.get('deadline') else row['note']
    note = ('리뷰플레이스 목록(제품·지역) %d건 + 상세의 모집기간·발표일·제공내역·키워드·미션·주의사항 보강. '
            '마감일은 목록 D-day 역산, 상세에서 확인되면 상세 값 우선.' % len(rows))
    return rows, note


# ---------------------------------------------------------------- 11) 링블
RB_CAT = {'829': ('제품', '배송형'), '832': ('방문', '방문형'),
          '834': ('기자단', '기자단'), '1015': ('인스타', None), '833': ('유튜브', None)}
RB_PER_CAT = {'829': 20, '832': 16, '834': 8}


def _rb_ymd(y, mo, d):
    try:
        return datetime(int('20' + str(y)) if len(str(y)) == 2 else int(y),
                        int(mo), int(d)).strftime('%Y-%m-%d')
    except Exception:                                # noqa: BLE001
        return None


def _rb_detail(cid):
    r = get('https://ringble.co.kr/detail.php', params={'number': cid})
    if r.status_code != 200:
        return {}
    x = text_of(r.text)
    out = {}
    m = re.search(r'모집 기간\s*(\d{2})년\s*(\d{2})월\s*(\d{2})일[^~]*~\s*(\d{2})년\s*(\d{2})월\s*(\d{2})일', x)
    if m:
        out['registerFrom'] = _rb_ymd(m.group(1), m.group(2), m.group(3))
        out['deadline'] = _rb_ymd(m.group(4), m.group(5), m.group(6))
    m = re.search(r'당첨자 발표일\s*(\d{2})년\s*(\d{2})월\s*(\d{2})일', x)
    if m:
        out['announce'] = _rb_ymd(m.group(1), m.group(2), m.group(3))
    m = re.search(r'제공내역\s*([\s\S]{1,200}?)(?:유의사항|상세 URL|리뷰어 미션|필수 키워드)', x)
    if m:
        out['offer'] = clean(m.group(1))[:200]
    m = re.search(r'키워드\s*:\s*([^\n]{1,200}?)(?:위 키워드|$)', x)
    if m:
        out['keywords'] = [clean(k) for k in re.split(r',', m.group(1)) if clean(k)][:8]
    if 'AI 생성' in x and '불가' in x:
        out['aiBanned'] = True

    # ── 상세 미션·유의사항 (11/28 추가) — 이미 받아 둔 상세 HTML 에서 더 뽑아 쓴다
    mission_seg = section_text(x, ('리뷰어 미션',), ('추가 안내사항',), 900)
    missions, msum = build_missions(mission_seg, out.get('keywords'))
    out['missions'] = missions
    out['missionSummary'] = msum
    out['caution'] = section_text(x, ('유의사항',), ('상세 URL', '리뷰어 미션'), 420) or None
    return out


def scan_ringble():
    """링블 — 카테고리별 목록(제품·방문·기자단) + 상세 모집기간."""
    rows, seen = [], set()
    for cat, (label, ctype) in RB_CAT.items():
        limit = RB_PER_CAT.get(cat)
        if not limit:
            continue
        r = get('https://ringble.co.kr/category.php', params={'category': cat})
        r.raise_for_status()
        h = r.text
        got = 0
        for blk in re.split(r"<td width='240' class='store_list_wrap'", h)[1:]:
            if got >= limit:
                break
            cid_m = re.search(r"detail\.php\?number=(\d+)", blk)
            if not cid_m:
                continue
            cid = cid_m.group(1)
            t2 = re.search(r"class=\"list_title\"[^>]*font-size:14px;\"[^>]*>([^<]{2,120})</a>", blk)
            if not t2:
                t2 = re.search(r"class=\"list_title\"[^>]*>([^<]{2,120})</a>", blk)
            title = clean(t2.group(1)) if t2 else None
            if not title or cid in seen:
                continue
            seen.add(cid)
            got += 1
            ap = re.search(r'신청\s*(\d+)</font>\s*/\s*<font[^>]*>모집\s*(\d+)', blk)
            dd = re.search(r"class=\"list_title\"[^>]*padding-left[^>]*>([^<]{2,14})</a>", blk)
            dday_txt = clean(dd.group(1)) if dd else None
            dday_num = None
            if dday_txt:
                nm = re.search(r'(\d+)\s*일', dday_txt)
                if nm:
                    dday_num = int(nm.group(1))
                elif '오늘' in dday_txt:
                    dday_num = 0
            thumb = re.search(r"<img src=\"([^\"]+)\"", blk)
            rows.append(base_row(
                id=cid, title=title, brand=None,
                category=cat_group(title), categoryRaw=label,
                city=None, media='블로그', type=ctype,
                applicants=to_int(ap.group(1)) if ap else None,
                capacity=to_int(ap.group(2)) if ap else None,
                deadline=deadline_from_dday(dday_num, datetime.now(KST).date()),
                dday=dday_txt,
                deadlineDerived=dday_num is not None,
                flags={'aiBanned': None, 'extraCost': None,
                       'visitRequired': (ctype == '방문형') if ctype else None,
                       'faceRequired': None},
                url='https://ringble.co.kr/detail.php?number=%s' % cid,
                applyUrl='https://ringble.co.kr/detail.php?number=%s' % cid,
                thumbnail=(('https://ringble.co.kr/' + thumb.group(1).lstrip('./'))
                           if thumb else None),
                note='링블 %s 카테고리 목록 실측 · 신청 %s / 모집 %s' % (
                    label, ap.group(1) if ap else '?', ap.group(2) if ap else '?'),
                source='ringble:category',
            ))
        time.sleep(PAUSE)

    if rows:
        from concurrent.futures import ThreadPoolExecutor

        def _work(row):
            try:
                d = _rb_detail(row['id'])
            except Exception:                        # noqa: BLE001
                d = {}
            time.sleep(0.15)
            return row['id'], d

        done = {}
        with ThreadPoolExecutor(max_workers=4) as ex:
            for cid, d in ex.map(_work, rows):
                done[cid] = d
        for row in rows:
            d = done.get(row['id']) or {}
            if d.get('deadline'):
                row['deadline'] = d['deadline']
                row['deadlineDerived'] = False
            if d.get('registerFrom'):
                row['registerFrom'] = d['registerFrom']
                row['openedAt'] = d['registerFrom']      # 모집 기간 시작일
            if d.get('announce'):
                row['announce'] = d['announce']
            if d.get('offer'):
                row['offer'] = d['offer']
            if d.get('keywords'):
                row['keywords'] = d['keywords']
            if d.get('missions'):
                row['missions'] = d['missions']
            if d.get('missionSummary'):
                row['missionSummary'] = d['missionSummary']
            if d.get('caution'):
                row['caution'] = d['caution']
            if d.get('aiBanned'):
                row['flags']['aiBanned'] = True
                row['caution'] = ('AI 생성 이미지 사용 불가 캠페인(상세 안내)' +
                                  ((' / ' + row['caution']) if row.get('caution') else ''))
    note = ('카테고리(제품·방문·기자단) 목록 %d건 + 상세의 모집기간·발표일·제공내역·키워드·미션·유의사항 보강. '
            '인스타·유튜브 카테고리는 유형(배송/방문) 표기가 없어 제외.' % len(rows))
    return rows, note


# ---------------------------------------------------------------- 12) 클라우드리뷰
CR_BASE = 'https://www.cloudreview.co.kr'
CR_LISTS = [('blog', '블로그'), ('instagram', '인스타그램'), ('short', '클립'), ('buy', '구매평')]
CUPID_FALLBACK = '4fbce047b0f81646ccc37725eb69e74e'
CR_TYPE = {'배송형': '배송형', '방문형': '방문형', '출장형': '방문형', '포장형': '방문형',
           '기자단': '기자단', '리뷰형': '페이백', '구매평': '페이백', '페이백': '페이백'}


def _cupid_cookie(url):
    """앞단 방화벽(CUPID) 쿠키 값.

    클라우드리뷰·메타체험단은 첫 요청에 slowAES 로 푸는 쿠키를 심게 한다(페이지에 키·IV·암호문이 박혀 있음).
    풀어 보면 두 사이트 모두 같은 고정값이 나오지만(2026-11-29 확인), 키가 바뀌어도 매일 도는
    수집기가 멈지지 않도록 페이지의 값으로 직접 복호화한다:
      pycryptodome → 아래 순수 파이썬 AES-128-CBC → 검증된 고정값 순서.
    같은 복호화를 pycryptodome 과 200회 대조해 동일함을 확인했다.
    """
    calc = None
    try:
        r = get(url, timeout=20)
        d = dict(re.findall(r'([abc])=toNumbers\("([0-9a-f]+)"\)', r.text))
        if {'a', 'b', 'c'} <= set(d):
            key, iv, ct = bytes.fromhex(d['a']), bytes.fromhex(d['b']), bytes.fromhex(d['c'])
            try:
                from Crypto.Cipher import AES                # pycryptodome (있으면)
                calc = AES.new(key, AES.MODE_CBC, iv).decrypt(ct).hex()
            except Exception:                                # noqa: BLE001
                calc = _aes128_cbc_decrypt(key, iv, ct).hex()
    except Exception:                                        # noqa: BLE001
        calc = None
    return calc or CUPID_FALLBACK


def _aes_xtime(a):
    a <<= 1
    return (a ^ 0x1B) & 0xFF if a & 0x100 else a


def _aes_mul(a, b):
    p = 0
    while b:
        if b & 1:
            p ^= a
        a = _aes_xtime(a)
        b >>= 1
    return p


_AES_T = {}


def _aes_tables():
    """S-box·역S-box (구동 시 한 번만 계산)."""
    if 'inv' not in _AES_T:
        inv_el = [0] * 256
        for i in range(1, 256):
            for j in range(1, 256):
                if _aes_mul(i, j) == 1:
                    inv_el[i] = j
                    break
        sbox = [0] * 256
        for i in range(256):
            x = inv_el[i]
            s = x
            for k in range(1, 5):
                s ^= ((x << k) | (x >> (8 - k))) & 0xFF
            sbox[i] = s ^ 0x63
        inv = [0] * 256
        for i, v in enumerate(sbox):
            inv[v] = i
        _AES_T['sbox'] = sbox
        _AES_T['inv'] = inv
    return _AES_T['sbox'], _AES_T['inv']


def _aes_expand_key(key):
    sbox, _ = _aes_tables()
    w = [list(key[i * 4:i * 4 + 4]) for i in range(4)]
    rcon = 1
    for i in range(4, 44):
        t = list(w[i - 1])
        if i % 4 == 0:
            t = t[1:] + t[:1]
            t = [sbox[b] for b in t]
            t[0] ^= rcon
            rcon = _aes_xtime(rcon)
        w.append([w[i - 4][j] ^ t[j] for j in range(4)])
    return [sum(w[4 * r:4 * r + 4], []) for r in range(11)]


def _aes_inv_mix(s):
    out = [0] * 16
    for c in range(4):
        a = s[c * 4:c * 4 + 4]
        out[c * 4 + 0] = _aes_mul(a[0], 14) ^ _aes_mul(a[1], 11) ^ _aes_mul(a[2], 13) ^ _aes_mul(a[3], 9)
        out[c * 4 + 1] = _aes_mul(a[0], 9) ^ _aes_mul(a[1], 14) ^ _aes_mul(a[2], 11) ^ _aes_mul(a[3], 13)
        out[c * 4 + 2] = _aes_mul(a[0], 13) ^ _aes_mul(a[1], 9) ^ _aes_mul(a[2], 14) ^ _aes_mul(a[3], 11)
        out[c * 4 + 3] = _aes_mul(a[0], 11) ^ _aes_mul(a[1], 13) ^ _aes_mul(a[2], 9) ^ _aes_mul(a[3], 14)
    return out


def _aes_inv_shift_rows(s):
    return [s[((c - r) % 4) * 4 + r] for c in range(4) for r in range(4)]


def _aes_decrypt_block(block, rk):
    _, inv = _aes_tables()
    s = [b ^ k for b, k in zip(block, rk[10])]
    for r in range(9, 0, -1):
        s = _aes_inv_shift_rows(s)
        s = [inv[b] for b in s]
        s = [b ^ k for b, k in zip(s, rk[r])]
        s = _aes_inv_mix(s)
    s = _aes_inv_shift_rows(s)
    s = [inv[b] for b in s]
    return [b ^ k for b, k in zip(s, rk[0])]


def _aes128_cbc_decrypt(key, iv, data):
    """AES-128-CBC 복호화 (표준 라이브러리만) — CUPID 쿠키 계산용."""
    rk = _aes_expand_key(key)
    out, prev = bytearray(), list(iv)
    for i in range(0, len(data) // 16 * 16, 16):
        block = list(data[i:i + 16])
        out.extend(x ^ y for x, y in zip(_aes_decrypt_block(block, rk), prev))
        prev = block
    return bytes(out)


def _cupid_get(url, cupid, **kw):
    """CUPID 쿠키를 붙여 요청(스레드에서도 쿠키 공유)."""
    h = dict(kw.pop('headers', None) or HEADERS)
    h['Cookie'] = 'CUPID=%s' % cupid
    kw.setdefault('timeout', TIMEOUT)
    return get(url, headers=h, **kw)


def _ymd_short(s):
    """'26.11.24' → '2026-11-24'."""
    m = re.match(r'(\d{2})\.(\d{1,2})\.(\d{1,2})', str(s or ''))
    if not m:
        return None
    return '20%s-%02d-%02d' % (m.group(1), int(m.group(2)), int(m.group(3)))


def _cr_header(head):
    """카드 머리 '[생활] [경기도 수원] 로테이션 소개팅' → (카테고리, 지역표기)."""
    cats, regs = [], []
    for m in re.finditer(r'\[([^\]]{1,30})\]', str(head or '')):
        v = m.group(1).strip()
        if find_region(v):
            regs.append(v)
        elif v:
            cats.append(v)
    return (cats[0] if cats else None), (regs[0] if regs else None)


def _cr_cards(h, media, seen):
    """클라우드리뷰 목록 카드(서버렌더) — 카테고리 페이지마다 같은 카드 구조."""
    for blk in re.split(r'<div class="col-span-1 pt-4">', h)[1:]:
        m = re.search(r'/campaign/detail/(\d+)', blk)
        if not m:
            continue
        cid = m.group(1)
        head_m = re.search(r'class="truncate pl-1[^"]*">([\s\S]*?)</div>', blk)
        head = clean(text_of(head_m.group(1))) if head_m else None
        t = re.search(r'tracking-tighter truncate  dark:text-sky-300"><a[^>]*>([\s\S]*?)</a>', blk)
        title = clean(text_of(t.group(1))) if t else head
        if not title:
            continue
        if cid in seen:
            seen[cid]['media'].add(media)
            continue
        cap = re.search(r'>\s*([\d,]+)인 모집\s*<', blk)
        ap = re.search(r'>\s*([\d,]+)인 참여\s*<', blk)
        dd_m = re.search(r'class="inline-block px-1 py-1 text-gray-500 text-\[11px\][^"]*">([^<]*)</span>', blk)
        dd_txt = clean(dd_m.group(1)) if dd_m else None
        dday_num = None
        if dd_txt:
            nm = re.search(r'(\d+)\s*일남음', dd_txt)
            if nm:
                dday_num = int(nm.group(1))
            elif 'D-Day' in dd_txt or '오늘' in dd_txt:
                dday_num = 0
        chips = [clean(c) for c in re.findall(r'bg-gray-100 px-1 text-sm text-gray-500[^"]*">#([^<]+)</span>', blk)]
        pts = re.search(r'text-sm text-red-400[^"]*">\s*\+\s*([\d,]+)P', blk)
        thumb = re.search(r'data-original="([^"]+)"', blk)
        cat, region = _cr_header(head)
        ctype = None
        for c in chips:
            if c in ('배송형', '방문형', '기자단', '페이백', '리뷰형'):
                ctype = c
                break
        seen[cid] = {
            'title': title, 'head': head, 'cat': cat, 'region': region, 'chips': chips,
            'capacity': to_int(cap.group(1)) if cap else None,
            'applicants': to_int(ap.group(1)) if ap else None,
            'ddayNum': dday_num, 'dday': dd_txt,
            'points': to_int(pts.group(1)) if pts else None,
            'thumb': thumb.group(1) if thumb else None,
            'type': ctype, 'media': {media},
        }


def _cr_detail(cid, cupid):
    """상세 — 제공 금액·캠페인 타입·모집/선정 기간·신청자·필수 키워드."""
    r = _cupid_get('%s/campaign/detail/%s' % (CR_BASE, cid), cupid,
                   headers={'Referer': CR_BASE + '/', 'Accept': 'text/html,*/*'})
    if r.status_code != 200:
        return {}
    x = text_of(r.text)
    out = {}
    m = re.search(r'제공\s*([\d,]+)\s*원\s*상당', x)
    if m:
        out['price'] = to_int(m.group(1))
        out['offer'] = '제공 %s원 상당' % m.group(1)
    m = re.search(r'캠페인 타입\s*(\S+?)\s*모집\s*기간', x)
    if m:
        out['campaignType'] = m.group(1)
    m = re.search(r'모집\s*기간\s*(\d{2}\.\d{1,2}\.\d{1,2})\s*~\s*(\d{2}\.\d{1,2}\.\d{1,2})', x)
    if m:
        out['registerFrom'] = _ymd_short(m.group(1))
        out['deadline'] = _ymd_short(m.group(2))
    m = re.search(r'선정\s*기간\s*(\d{2}\.\d{1,2}\.\d{1,2})', x)
    if m:
        out['announce'] = _ymd_short(m.group(1))
    m = re.search(r'신청자\s*(\d+)\s*/\s*(\d+)', x)
    if m:
        out['applicants'] = int(m.group(1))
        out['capacity'] = int(m.group(2))
    m = re.search(r'필수\s*키워드\s*[:：]\s*([^\n★※]{1,160})', x)
    if m:
        kws = [clean(k) for k in re.split(r'[,·]', m.group(1)) if clean(k)]
        out['keywords'] = kws[:8]
    # 리뷰 작성 안내(글자수·사진 장수·지도·예약) 문구
    seg = section_text(x, ('리뷰 작성시',), ('캠페인 문의', '캠페인 정보'), 1200)
    if seg:
        missions, msum = build_missions(seg, out.get('keywords'))
        if missions:
            out['missions'] = missions
            out['missionSummary'] = msum
        if 'AI 사용 금지' in seg or 'AI 생성 금지' in seg:
            out['aiBanned'] = True
    return out


def scan_cloudreview():
    """클라우드리뷰 — 채널별 목록(블로그·인스타·숏폼·구매평) HTML + 상세.

    전체 모집 캠페인이 1,300건 넘어 전부 싣지 않고, 플랫폼 id 가 큰 순(최근 등록)으로
    CAP_CLOUDREVIEW 건만 상세까지 확인해 담는다. 목록은 전부 서버렌더라 비로그인 수집 가능.
    """
    cupid = _cupid_cookie(CR_BASE + '/')
    seen = {}
    for path, label in CR_LISTS:
        r = _cupid_get('%s/campaign/%s' % (CR_BASE, path), cupid,
                       headers={'Referer': CR_BASE + '/', 'Accept': 'text/html,*/*'})
        if r.status_code != 200:
            continue
        _cr_cards(r.text, label, seen)
        time.sleep(PAUSE)
    if not seen:
        raise RuntimeError('클라우드리뷰 목록 파싱 실패(카드 0건)')

    newest = sorted(seen.items(), key=lambda kv: int(kv[0]), reverse=True)[:CAP_CLOUDREVIEW - 15]
    # 방문형은 최근 등록 상위만 보면 거의 안 잡히므로, 마감이 가까운 방문형을 따로 채운다
    have = {kv[0] for kv in newest}
    visit = sorted([kv for kv in seen.items() if kv[0] not in have and '방문형' in kv[1]['chips']],
                   key=lambda kv: (kv[1]['ddayNum'] if kv[1]['ddayNum'] is not None else 999))
    extra = visit[:15]
    picked = newest + extra
    today = datetime.now(KST).date()
    rows = []
    for cid, c in picked:
        media = '+'.join([m for m in ('블로그', '인스타그램', '클립', '구매평') if m in c['media']])
        rows.append(base_row(
            id=cid, title=c['title'], brand=None,
            category=cat_group(c['cat'], c['title']), categoryRaw=c['cat'],
            city=c['region'], media=media or '블로그',
            type=CR_TYPE.get(c['type'] or ''),
            price=c['points'] if c['points'] else None,
            applicants=c['applicants'], capacity=c['capacity'],
            deadline=deadline_from_dday(c['ddayNum'], today),
            dday=c['dday'], deadlineDerived=c['ddayNum'] is not None,
            flags={'aiBanned': None, 'extraCost': None, 'visitRequired': None, 'faceRequired': None},
            url='%s/campaign/detail/%s' % (CR_BASE, cid),
            applyUrl='%s/campaign/detail/%s' % (CR_BASE, cid),
            thumbnail=c['thumb'],
            note='클라우드리뷰 목록 실측 · %s · 신청 %s/%s' % (
                media or '블로그', c['applicants'] if c['applicants'] is not None else '?',
                c['capacity'] if c['capacity'] is not None else '?'),
            source='cloudreview:list',
        ))

    done = _fetch_details(rows, lambda cid: _cr_detail(cid, cupid))
    for row in rows:
        d = done.get(row['id']) or {}
        if d.get('deadline'):
            row['deadline'] = d['deadline']
            row['deadlineDerived'] = False
        if d.get('registerFrom'):
            row['registerFrom'] = d['registerFrom']
            row['openedAt'] = d['registerFrom']
        if d.get('announce'):
            row['announce'] = d['announce']
        if d.get('offer'):
            row['offer'] = d['offer']
        if d.get('price'):
            row['price'] = d['price']
        if d.get('applicants') is not None:
            row['applicants'] = d['applicants']
        if d.get('capacity'):
            row['capacity'] = d['capacity']
        if d.get('campaignType') and not row.get('type'):
            row['type'] = CR_TYPE.get(d['campaignType'])
        _apply_detail(row, d)
    note = ('채널별 목록(블로그·인스타·숏폼·구매평)에서 모집 중 %d건 중 최근 등록 %d건 + 마감임박 방문형 %d건을 담고, '
            '상세에서 제공 금액·캠페인 타입·모집/선정 기간·신청자를 확인. 비로그인 공개 조회.'
            % (len(seen), len(newest), len(extra)))
    return rows, note


# ---------------------------------------------------------------- 13) 메타체험단 / 14) 리뷰웨이브 (같은 CMS)
def _nfor_li(h, page_id):
    """같은 CMS(nfor) 상세의 <li id="nfor_pageN"> 블록 텍스트."""
    m = re.search(r'<li id="%s">([\s\S]*?)</li>' % page_id, h)
    return text_of(m.group(1)) if m else ''


def _nfor_keywords(h):
    """키워드 블록 → ['키워드', ...] (메인 키워드 · #해시태그 두 표기 모두)."""
    txt = _nfor_li(h, 'nfor_page3')
    if not txt:
        return []
    m = re.search(r'메인\s*키워드\s*[:：]\s*(.+?)(?:\s*서브\s*키워드|$)', txt)
    if m:
        return [clean(k) for k in re.split(r'[,·]', m.group(1)) if clean(k)][:8]
    tags = [clean(t) for t in re.findall(r'#([^\s#]+)', txt)]
    return tags[:8]


def _nfor_detail(base, cid, cupid=None):
    """메타체험단·리뷰웨이브 공통 상세 — 제공내역·모집기간·발표일·모집현황·키워드·미션."""
    url = '%s?cp_id=%s' % (base, cid)
    r = _cupid_get(url, cupid) if cupid else get(url, headers={'Referer': base})
    if r.status_code != 200:
        return {}
    h = r.text
    x = text_of(h)
    out = {}
    m = re.search(r'리뷰어\s*신청기간\s*(\d{1,2}\.\d{1,2})[^~]*~\s*(\d{1,2}\.\d{1,2})', x)
    if m:
        out['registerFrom'] = _rp_year_md(m.group(1))
        out['deadline'] = _rp_year_md(m.group(2))
    m = re.search(r'선정자\s*발표\s*(\d{1,2}\.\d{1,2})', x)
    if m:
        out['announce'] = _rp_year_md(m.group(1))
    m = re.search(r'모집\s*현황\s*신청\s*(\d+)\s*/\s*모집\s*(\d+)', x) or \
        re.search(r'신청내역\s*(\d+)\s*명\s*신청\s*/\s*모집\s*(\d+)', x)
    if m:
        out['applicants'] = int(m.group(1))
        out['capacity'] = int(m.group(2))
    offer = _nfor_li(h, 'nfor_page2')
    if offer:
        offer = re.sub(r'^.*?제공\s*내역\s*', '', offer)
        offer = re.sub(r'\s*상품\s*보러가기.*$', '', offer)
        out['offer'] = clean(offer)[:220] or None
    kws = _nfor_keywords(h)
    if kws:
        out['keywords'] = kws
    missions, msum = build_missions(_nfor_li(h, 'nfor_page22'), out.get('keywords'))
    if missions:
        out['missions'] = missions
        out['missionSummary'] = msum
    caution = _nfor_li(h, 'nfor_page5')
    if caution:
        out['caution'] = clean(caution)[:320]
    if 'AI 생성' in x and '불가' in x:
        out['aiBanned'] = True
    m = re.search(r'리워드\s*\+\s*([\d,]+)\s*(P|C)', x)
    if m:
        out['reward'] = to_int(m.group(1))
        out['rewardCur'] = m.group(2)
    return out


MR_BASE = 'https://meta-chehumdan.com'
MR_MEDIA = {'blog': '블로그', 'instagram': '인스타그램', 'youtube': '유튜브', 'shop': '쇼핑몰',
            'cp_coupang': '쿠팡', 'cp_ohouse': '오늘의집', 'cp_media_receipt': '영수증리뷰'}


def scan_metareview():
    """메타체험단 — 목록(전체 1페이지) + 상세. 대부분 구매평(페이백) 캠페인."""
    cupid = _cupid_cookie(MR_BASE + '/')
    r = _cupid_get(MR_BASE + '/campaign_list.php?category_id=&cp_media=&orderby=cp_id', cupid)
    r.raise_for_status()
    h = r.text
    today = datetime.now(KST).date()
    rows, seen = [], set()
    for blk in re.split(r'<li>', h)[1:]:
        m = re.search(r'campaign\.php\?cp_id=(\d+)', blk)
        if not m:
            continue
        cid = m.group(1)
        if cid in seen:
            continue
        ti = re.search(r'class="it_name">([^<]{2,300})</span>', blk)
        title = clean(ti.group(1)) if ti else None
        if not title:
            continue
        seen.add(cid)
        desc = re.search(r'class="it_description">([^<]*)</span>', blk)
        desc_txt = clean(desc.group(1)) if desc else None
        medias = [MR_MEDIA[k] for k in re.findall(r'class="([a-z_]+)">[^<]*</span>', blk) if k in MR_MEDIA]
        payback = bool(re.search(r'class="payback">\s*페이백', blk))
        tag = re.search(r'<span class="tag_[a-z]+">([^<]+)</span>', blk)
        ts = clean(tag.group(1)) if tag else None
        dday_txt = re.search(r'class="txt_num dday">([^<]*)</span>', blk)
        dday_str = clean(dday_txt.group(1)) if dday_txt else None
        dday_num = None
        if dday_str:
            nm = re.search(r'(\d+)\s*일', dday_str)
            if nm:
                dday_num = int(nm.group(1))
            elif '오늘' in dday_str or 'D-DAY' in dday_str.upper():
                dday_num = 0
            elif '마감' in dday_str:
                dday_num = -1
        ap = re.search(r'모집\s*인원\s*<b[^>]*>([\d,]+)</b>명\s*/\s*현재\s*신청자\s*<b[^>]*>([\d,]+)</b>명', blk)
        pts = re.search(r'point_color4">\s*\+\s*([\d,]+)P', blk)
        thumb = re.search(r'<img src="([^"]+)"', blk)
        ctype = '페이백' if payback else (ts if ts in ('배송형', '방문형', '기자단') else None)
        rows.append(base_row(
            id=cid, title=title, brand=None,
            category=cat_group(desc_txt, title), categoryRaw=desc_txt,
            city=None, media=' · '.join(medias) or '블로그',
            type=ctype,
            offer=None,
            price=to_int(pts.group(1)) if pts else None,
            applicants=to_int(ap.group(2)) if ap else None,
            capacity=to_int(ap.group(1)) if ap else None,
            deadline=deadline_from_dday(dday_num, today),
            dday=dday_str, deadlineDerived=dday_num is not None,
            flags={'aiBanned': None, 'extraCost': None,
                   'visitRequired': (ts == '방문형') if ts else None, 'faceRequired': None},
            url='%s/campaign.php?cp_id=%s' % (MR_BASE, cid),
            applyUrl='%s/campaign.php?cp_id=%s' % (MR_BASE, cid),
            thumbnail=(MR_BASE + '/' + thumb.group(1).lstrip('./')) if thumb else None,
            note='메타체험단 목록 실측 · %s · 모집 %s명/신청 %s명' % (
                ' · '.join(medias) or '블로그', ap.group(1) if ap else '?', ap.group(2) if ap else '?'),
            source='metareview:list',
        ))
        if len(rows) >= CAP_METAREVIEW:
            break

    done = _fetch_details(rows, lambda cid: _nfor_detail(MR_BASE + '/campaign.php', cid, cupid))
    for row in rows:
        d = done.get(row['id']) or {}
        if d.get('deadline'):
            row['deadline'] = d['deadline']
            row['deadlineDerived'] = False
        if d.get('registerFrom'):
            row['registerFrom'] = d['registerFrom']
            row['openedAt'] = d['registerFrom']
        if d.get('announce'):
            row['announce'] = d['announce']
        if d.get('offer'):
            row['offer'] = d['offer']
        if d.get('applicants') is not None:
            row['applicants'] = d['applicants']
        if d.get('capacity'):
            row['capacity'] = d['capacity']
        if d.get('reward') and not row.get('price'):
            row['price'] = d['reward']
        _apply_detail(row, d)
    note = ('목록 %d건 + 상세의 제공내역·모집기간·선정자 발표·모집 현황·키워드·리뷰 미션 확인. '
            '비로그인 공개 조회(앞단 CUPID 쿠키 자동 통과). 대부분 제품 구매형(페이백) 캠페인.' % len(rows))
    return rows, note


RW_BASE = 'https://www.reviewwave.kr'
RW_MEDIA = [('cp_media_blog', '블로그'), ('cp_media_instagram', '인스타그램'),
            ('cp_media_youtube', '유튜브'), ('cp_media_shop', '쇼핑몰')]


def scan_reviewwave():
    """리뷰웨이브 — 목록 JSON(campaign_list.php?json=list) + 상세."""
    rows, seen, page, total = [], set(), 1, None
    today = datetime.now(KST).date()
    while page <= 8:
        r = get('%s/campaign_list.php' % RW_BASE, headers={'Referer': RW_BASE + '/'},
                params={'json': 'list', 'category_id': '', 'keyword': '', 'cp_media': '',
                        'orderby': 'cp_id', 'page': page})
        r.raise_for_status()
        try:
            d = r.json()
        except ValueError:
            break
        items = d.get('list') or []
        total = to_int(d.get('total_count')) or total
        for it in items:
            cid = str(it.get('cp_id') or '')
            if not cid or cid in seen:
                continue
            seen.add(cid)
            desc = clean(it.get('cp_description')) or ''
            medias = [label for key, label in RW_MEDIA if str(it.get(key)) == '1']
            dday_str = clean(it.get('cp_day'))
            dday_num = None
            if dday_str:
                nm = re.search(r'(\d+)', dday_str)
                if nm:
                    dday_num = int(nm.group(1))
                elif '오늘' in dday_str:
                    dday_num = 0
            img = it.get('cp_img') or ''
            ctype = '페이백' if ('구매평' in desc or '구매형' in desc) else \
                ({'배송형': '배송형', '방문형': '방문형', '기자단': '기자단'}).get(it.get('cp_type'))
            rows.append(base_row(
                id=cid, title=clean(it.get('cp_subject')), brand=None,
                category=cat_group(desc, it.get('cp_subject')), categoryRaw=desc,
                city=None, media=' · '.join(medias) or '블로그',
                type=ctype, offer=None,
                price=to_int(it.get('cp_point')) or None,
                applicants=to_int(it.get('cp_order')), capacity=to_int(it.get('cp_recruit')),
                deadline=deadline_from_dday(dday_num, today),
                dday=dday_str, deadlineDerived=dday_num is not None,
                flags={'aiBanned': None, 'extraCost': None,
                       'visitRequired': (it.get('cp_type') == '방문형'), 'faceRequired': None},
                url='%s/campaign.php?cp_id=%s' % (RW_BASE, cid),
                applyUrl='%s/campaign.php?cp_id=%s' % (RW_BASE, cid),
                thumbnail=(RW_BASE + '/' + img.lstrip('/')) if img else None,
                note='리뷰웨이브 목록 실측 · %s · 신청 %s/%s' % (
                    ' · '.join(medias) or '블로그', it.get('cp_order'), it.get('cp_recruit')),
                source='reviewwave:list',
            ))
            if len(rows) >= CAP_REVIEWWAVE:
                break
        if len(rows) >= CAP_REVIEWWAVE or (total and len(seen) >= total):
            break
        page += 1
        time.sleep(PAUSE)
    if not rows:
        raise RuntimeError('리뷰웨이브 목록 0건(JSON 구조 변경 의심)')

    done = _fetch_details(rows, lambda cid: _nfor_detail(RW_BASE + '/campaign.php', cid))
    for row in rows:
        d = done.get(row['id']) or {}
        if d.get('deadline'):
            row['deadline'] = d['deadline']
            row['deadlineDerived'] = False
        if d.get('registerFrom'):
            row['registerFrom'] = d['registerFrom']
            row['openedAt'] = d['registerFrom']
        if d.get('announce'):
            row['announce'] = d['announce']
        if d.get('offer'):
            row['offer'] = d['offer']
        if d.get('applicants') is not None:
            row['applicants'] = d['applicants']
        if d.get('capacity'):
            row['capacity'] = d['capacity']
        _apply_detail(row, d)
    note = ('목록 JSON %d건(전체 %s건) + 상세의 제공내역·모집기간·선정자 발표·신청 현황·키워드·미션 확인. '
            '비로그인 공개 조회.' % (len(rows), total or '?'))
    return rows, note


# ---------------------------------------------------------------- 15) 스타일씨
SC_API = 'https://api2.stylec.co.kr:6439/v1'
SC_HEADERS = {'Origin': 'https://www.stylec.co.kr', 'Referer': 'https://www.stylec.co.kr/',
              'Accept': 'application/json, text/plain, */*'}
# wr_type 표기 → 앱 유형. 방문/배달이 붙은 캠페인은 지역이 중요하므로 방문형을 먼저 본다.
SC_TYPE = {'기자단': '기자단', '방문': '방문형', '배달': '방문형', '페이백': '페이백',
           '구매평': '페이백', '제공': '배송형', '배송': '배송형'}
# tr_it_cate_id → 카테고리·지역 이름 (사이트 it_cate_id_to_name 과 같은 표)
SC_CATE = {
    101000: '패션의류/잡화', 102000: '뷰티', 103000: '반려동물용품', 104000: '가전디지털', 105000: '출산/유아동',
    106000: '식품', 107000: '티켓', 108000: '여행', 109000: '홈인테리어', 110000: '도서/음반/DVD',
    111000: '헬스/건강식품', 112000: '주방용품', 113000: '생활용품', 114000: '스포츠/레저', 115000: '자동차용품',
    116000: '완구/취미', 117000: '문구/오피스', 199000: '기타', 101000000: '가구/인테리어', 102000000: '도서',
    103000000: '디지털/가전', 104000000: '생활/건강', 105000000: '스포츠/레저', 106000000: '식품', 107000000: '여가/생활편의',
    108000000: '출산/육아', 109000000: '패션의류', 110000000: '패션잡화', 111000000: '화장품/미용', 201100000: '강남/논현',
    201110000: '강동/천호', 201120000: '강서/목동', 201130000: '건대/왕십리', 201140000: '관악/신림/동작', 201150000: '교대/사당',
    201160000: '강북/노원/성북', 201170000: '명동/이태원/용산', 201180000: '삼성/선릉', 201190000: '송파/잠실', 201200000: '수유/동대문',
    201210000: '신촌/이대', 201220000: '압구정/신사', 201230000: '여의도/영등포', 201240000: '종로/대학로', 201250000: '홍대/마포',
    201260000: '은평/서대문', 202010000: '수원시', 202020000: '성남시', 202030000: '의정부시', 202040000: '안양시',
    202050000: '부천시', 202060000: '광명시', 202070000: '평택시', 202080000: '동두천시', 202090000: '안산시',
    202100000: '고양시', 202110000: '과천시', 202120000: '의왕시', 202130000: '구리시', 202140000: '남양주시',
    202150000: '오산시', 202160000: '시흥시', 202170000: '군포시', 202180000: '하남시', 202190000: '용인시',
    202200000: '파주시', 202210000: '이천시', 202220000: '안성시', 202230000: '김포시', 202240000: '화성시',
    202250000: '광주시', 202260000: '양주시', 202270000: '포천시', 202280000: '여주시', 202290000: '연천군',
    202300000: '가평군', 202310000: '양평군', 203000000: '인천광역시', 204000000: '광주광역시', 205000000: '대전광역시',
    206000000: '울산광역시', 207000000: '세종특별자치시', 208000000: '강원특별자치도', 209000000: '충청북도', 211000000: '충청남도',
    212000000: '전북특별자치도', 213000000: '전라남도', 214000000: '경상북도', 215000000: '경상남도', 216000000: '대구광역시',
    217000000: '부산광역시', 218000000: '제주특별자치도', 291000000: '전국', 292000000: '기타지역', 293000000: '해외',
}


def scan_stylec():
    """스타일씨 — 프런트가 호출하는 공개 API(/v1/trial).

    ⚠️ 이 API 는 api2.stylec.co.kr **6439 포트**로만 열려 있고 해외 IP 에는 응답하지 않는다
    (개발 환경·해외 프록시에서 접속 실패 확인). 국내 네트워크에서만 수집되므로 실패하면
    status=blocked 로 이유를 남기고 빈 목록을 돌려준다(가짜 데이터를 만들지 않는다).
    """
    rows, page, total = [], 1, None
    today = datetime.now(KST).date()
    while page <= 6:
        r = _session().get(SC_API + '/trial', headers=SC_HEADERS, timeout=12,
                           params={'order': 'default', 'page': page, 'count': 40,
                                   'include_finish': 'false',
                                   'rd': int(time.time() * 1000) % 999999})
        r.raise_for_status()
        try:
            d = r.json()
        except ValueError:
            raise RuntimeError('스타일씨 API 응답이 JSON 이 아님(차단·구조 변경 의심)')
        if not d.get('success'):
            raise RuntimeError('스타일씨 API 거부 — %s' % str(d.get('message'))[:120])
        data = (d.get('data') or {})
        items = data.get('data') if isinstance(data, dict) else data
        items = items or []
        if isinstance(data, dict):
            total = (to_int(data.get('total')) or to_int(data.get('total_count'))
                     or to_int(data.get('totalCount')) or total)
        for it in items:
            cid = it.get('tr_id') or it.get('wr_id') or it.get('id')
            title = clean(it.get('wr_subject'))
            if not cid or not title:
                continue
            link = it.get('link') or (('/trials/' + str(cid)) if cid else None)
            url = link if str(link or '').startswith('http') else ('https://www.stylec.co.kr' + str(link or ''))
            wtype = clean(it.get('wr_type') or it.get('wr_type_label')) or ''
            ctype = None
            visit_fixed = False
            for k, v in SC_TYPE.items():
                if k in wtype:
                    ctype = v
                    break
            # tr_it_cate_id 는 카테고리 또는 방문 지역(수원시·성남시…) 코드다
            cname = None
            try:
                cname = SC_CATE.get(int(it.get('tr_it_cate_id') or 0))
            except (TypeError, ValueError):
                cname = None
            if cname and find_region(cname):
                city, cate_raw = cname, None
                # tr_it_cate_id 가 매장 소재 지역 코드면 매장 체험 캠페인이다.
                # wr_type 의 '제공/배송' 표기는 제품을 준다는 뜻일 뿐, 지역 코드가 붙었으면
                # 방문형으로 확정한다(방문형 0건·매장 캠페인 실종 제보 12/04).
                if ctype in (None, '배송형'):
                    ctype = '방문형'
                    visit_fixed = True
            else:
                city, cate_raw = None, cname
            dday = it.get('dday')
            dday_num = int(dday) if isinstance(dday, (int, float)) else None
            cash = to_int(it.get('tr_cashback_amt')) or 0
            price = to_int(it.get('it_price')) or 0
            cur = it.get('tr_cashback_curr') or '원'
            offer_bits = []
            if price:
                offer_bits.append('제품가 %s원' % format(price, ','))
            if cash:
                offer_bits.append('%s %s%s' % ('페이백' if ctype == '페이백' else '리워드',
                                              format(cash, ','), 'C' if cur == 'C' else '원'))
            rows.append(base_row(
                id=str(cid), title=title, brand=None,
                category=cat_group(cate_raw, title),
                categoryRaw=cate_raw,
                city=city or clean(it.get('region') or it.get('tr_region')),
                media=clean(it.get('sns_name')) or ('인스타그램' if 'insta' in str(it.get('sns_type')) else '블로그'),
                type=ctype,
                offer=' · '.join(offer_bits) or None,
                price=price or cash or None,
                applicants=to_int(it.get('tr_enroll_cnt')), capacity=to_int(it.get('tr_recruit_max')),
                deadline=deadline_from_dday(dday_num, today),
                dday=('오늘마감' if dday_num == 0 else ('%d일 남음' % dday_num if dday_num is not None else None)),
                deadlineDerived=dday_num is not None,
                flags={'aiBanned': None, 'extraCost': None,
                       'visitRequired': (ctype == '방문형') if ctype else None, 'faceRequired': None},
                url=url, applyUrl=url,
                thumbnail=it.get('img'),
                note='스타일씨 공개 API(/v1/trial) 실측 · %s%s'
                     % (wtype or '유형 미표기',
                        (' · 매장 지역 %s(방문형)' % city) if visit_fixed else ''),
                source='stylec:api',
            ))
            if len(rows) >= CAP_STYLEC:
                break
        if len(rows) >= CAP_STYLEC or (total and len(rows) >= total):
            break
        page += 1
        time.sleep(PAUSE)
    if not rows:
        raise RuntimeError('스타일씨 API 0건')
    note = ('공개 API(/v1/trial)에서 모집 중 %s건 중 %d건 수집. 마감일은 API 의 dday 역산. '
            '상세 페이지는 로그인 없이 열리지만 목록·혜택 정보는 API 에서만 제공.'
            % (total or '?', len(rows)))
    return rows, note


# ---------------------------------------------------------------- merge / write
def load_prev(path):
    try:
        with open(path, encoding='utf-8') as f:
            return json.load(f)
    except Exception:                                # noqa: BLE001
        return None


def seen_path(out_path):
    return os.path.join(os.path.dirname(out_path), 'revu-seen.json')


def load_seen(path):
    try:
        with open(path, encoding='utf-8') as f:
            d = json.load(f)
        return d if isinstance(d, dict) else {}
    except Exception:                                # noqa: BLE001
        return {}


def _iso_to_date(s):
    try:
        return datetime.strptime(str(s), '%Y-%m-%d').date()
    except (TypeError, ValueError):
        return None


def _int_id(r):
    s = str(r.get('id') or '').strip()
    return int(s) if s.isdigit() else None


NEW_RULE = (
    'NEW = 등록 시점이 확인된 것만. ① 플랫폼 id 가 숫자면 "플랫폼별 지금까지 본 가장 큰 id" 보다 큰 id 로 들어온 캠페인'
    '(직전 수집 이후 새로 등록), ② id 가 숫자가 아니면 상세의 모집 시작일(openedAt)이 48시간 이내인 캠페인. '
    '마감이 지난 캠페인은 제외. 플랫폼이 하루 회차를 통째로 올리는 곳(디너의여왕·리뷰노트·오마이블로그·'
    '리뷰플레이스·링블)은 회차 전체가 신규로 잡혀 예전처럼 NEW 가 도배되므로, 플랫폼별 최신 %d건만 NEW 로 '
    '표시하고 나머지는 마감임박(🔥 오늘마감 / ⏰ D-1~3) 뱃지로 보여준다.' % NEW_CAP_PER_PLATFORM)


def platform_baseline(prev):
    """직전 수집본에서 플랫폼별 '지금까지 본 가장 큰 id'."""
    base = {}
    meta = (prev or {}).get('meta') or {}
    for k, v in (meta.get('platformMaxId') or {}).items():
        try:
            base[k] = int(v)
        except (TypeError, ValueError):
            pass
    for r in (prev or {}).get('campaigns') or []:
        n = _int_id(r)
        if n is not None and n > base.get(r.get('platform'), -1):
            base[r['platform']] = n
    return base


def mark_new(rows, prev, today):
    """신규(NEW) 판별 — '등록 시점' 근거만 쓴다.

    예전에는 '직전 스냅샷에 없던 id' 를 모두 NEW 로 잡았는데, 디너의여왕·리뷰노트처럼 회차를 통째로
    교체하는 플랫폼과 상한(CAP_*) 윈도가 돌아가는 플랫폼 탓에 전체의 77%가 NEW 가 됐다.
    이제는 플랫폼별 최대 id 기준선(meta.platformMaxId)을 이어받아 '기준선보다 큰 id = 새로 등록된 것'
    만 신규로 보고, 플랫폼별 NEW_CAP_PER_PLATFORM 건으로 상한을 둔다.
    firstSeen/revu-seen.json 은 '처음 본 날' 표시용으로만 남긴다(신규 판별에 쓰지 않는다).
    """
    base = platform_baseline(prev)
    path = seen_path(CUR_OUT[0])
    seen = load_seen(path)
    prev_campaigns = (prev or {}).get('campaigns') or []
    prev_ids = {'%s:%s' % (c.get('platform') or 'revu', c.get('id')) for c in prev_campaigns}
    first_run = not prev_ids and not seen
    today_s = today.strftime('%Y-%m-%d')
    prev_day = iso_date(str(((prev or {}).get('meta') or {}).get('collectedAt') or '')) or None
    existing_s = prev_day if (prev_day and prev_day < today_s) else (today - timedelta(days=1)).strftime('%Y-%m-%d')

    # 1) '처음 본 날' 기록(표시용) + 등록 근거 판별
    by_plat = {}
    for r in rows:
        uid = '%s:%s' % (r['platform'], r['id'])
        if uid not in seen:
            seen[uid] = existing_s if (first_run or uid in prev_ids) else today_s
        r['firstSeen'] = seen[uid]
        r['isNew'] = False
        r['newEvidence'] = None
        r['newRank'] = None

        if not (r.get('ddayNum') is None or r['ddayNum'] >= 0):   # 마감이 지났으면 신규 아님
            continue
        n = _int_id(r)
        pbase = base.get(r['platform'])
        if n is not None and pbase is not None:
            ev = 'id' if n > pbase else None
        else:
            # 기준선이 없는 플랫폼(이번에 새로 추가)은 오늘 기준선만 잡고 신규로 세지 않는다
            opened = _iso_to_date(r.get('openedAt'))
            ev = 'opened' if (opened and today - timedelta(days=2) < opened <= today) else None
        if ev:
            r['newEvidence'] = ev
            by_plat.setdefault(r['platform'], []).append(r)

    # 2) 플랫폼별 상한 — 최신(가장 큰 id, 없으면 늦은 모집 시작일) 순으로 상위 N건만 NEW
    shown, raw, by_platform = 0, 0, {}
    for p, items in by_plat.items():
        items.sort(key=lambda x: ((_int_id(x) or 0), x.get('openedAt') or ''), reverse=True)
        for i, r in enumerate(items):
            r['newRank'] = i + 1
            if i < NEW_CAP_PER_PLATFORM:
                r['isNew'] = True
                shown += 1
        raw += len(items)
        by_platform[p] = {'raw': len(items), 'shown': min(len(items), NEW_CAP_PER_PLATFORM)}

    # 3) 다음 회차 기준선 — 플랫폼별 최대 id(단조 증가로만 갱신)
    max_ids = dict(base)
    for r in rows:
        n = _int_id(r)
        if n is not None and n > max_ids.get(r['platform'], -1):
            max_ids[r['platform']] = n

    # 오래된 기록 정리(30일) + 현재 목록에 없는 id 제거
    keep = {}
    limit_day = (today - timedelta(days=30)).strftime('%Y-%m-%d')
    live = {'%s:%s' % (r['platform'], r['id']) for r in rows}
    for uid, day in seen.items():
        if uid in live and day >= limit_day:
            keep[uid] = day
    try:
        with open(path, 'w', encoding='utf-8') as f:
            json.dump(keep, f, ensure_ascii=False, indent=0)
    except Exception:                                # noqa: BLE001
        pass

    return {'shown': shown, 'raw': raw, 'byPlatform': by_platform, 'maxIds': max_ids}


CUR_OUT = [None]


def merge_revu_prev(prev, live_rows):
    """오늘 아침 상세 페이지에서 직접 확인한 레뷰 20건은 live 10건에 없는 것만 보존."""
    if not prev:
        return [], 0
    live_ids = {r['id'] for r in live_rows}
    keep = []
    for c in (prev.get('campaigns') or []):
        cid = str(c.get('id') or '')
        if not cid or cid in live_ids:
            continue
        if c.get('platform') not in (None, 'revu'):
            continue
        c = dict(c)
        c['platform'] = 'revu'
        c['platformName'] = '레뷰'
        c.setdefault('source', 'revu:manual-2026-11-20')
        c['retained'] = True
        keep.append(c)
    return keep, len(keep)


def build_warnings(report, rows, prev):
    """수집 결과 이상 신호 — meta.warnings 에 남길 문장 목록.

    · 수집이 막혔거나 0건인 플랫폼
    · 직전에는 있었는데 배송형·방문형이 0건이 된 플랫폼(오탐 분류·원문 표기 변경 의심)
    · 직전보다 절반 이하로 줄어든 플랫폼 / 전체 건수가 20% 넘게 줄어든 날
    """
    warns = []
    prev_rows = (prev or {}).get('campaigns') or []
    prev_by, now_by = {}, {}
    for r in prev_rows:
        prev_by.setdefault(r.get('platform'), []).append(r)
    for r in rows:
        now_by.setdefault(r.get('platform'), []).append(r)

    for rep in report:
        key, name = rep['key'], rep['name']
        cur, old = now_by.get(key) or [], prev_by.get(key) or []
        if rep['status'] != 'ok':
            if sum(1 for r in cur if not r.get('carried')):
                continue                      # (수집 실패는 아래 carry 단계에서 따로 적는다)
            warns.append('%s 수집 실패 — %s%s' % (
                name, rep.get('reason') or '수집 실패',
                (' (직전 %d건 유지)' % len(cur)) if cur else ' (0건)'))
            continue
        if not cur:
            warns.append('%s 수집 0건 — 페이지 구조 변경·차단 여부 확인 필요' % name)
            continue
        for t in ('배송형', '방문형'):
            po = sum(1 for r in old if r.get('type') == t)
            cn = sum(1 for r in cur if r.get('type') == t)
            if po > 0 and cn == 0:
                warns.append('%s %s 0건 (직전 %d건) — 유형 분류·원문 표기 변경 의심'
                             % (name, t, po))
        if len(old) >= 10 and len(cur) <= len(old) * 0.5:
            warns.append('%s %d건 — 직전 %d건에서 절반 이하로 급감' % (name, len(cur), len(old)))

    if len(prev_rows) >= 50 and len(rows) < len(prev_rows) * 0.8:
        warns.append('전체 %d건 — 직전 %d건에서 20%% 넘게 감소' % (len(rows), len(prev_rows)))
    return warns


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--out', default=DEFAULT_OUT)
    ap.add_argument('--no-detail', action='store_true')
    ap.add_argument('--only', default='')
    # 여러 번 나눠 수집한 결과를 합쳐 마무리할 때 — 이 파일들의 플랫폼은 다시 수집하지 않는다.
    #   예) --prefetch _b1.json,_b2.json --only stylec --out data/revu-campaigns.json
    ap.add_argument('--prefetch', default='')
    args = ap.parse_args()
    only = [s for s in args.only.split(',') if s]

    started = datetime.now(KST)
    log('■ 체험단 스캔 시작 %s' % started.strftime('%Y-%m-%d %H:%M:%S KST'))

    all_rows, report = [], []

    # 나눠 수집한 결과 파일이 있으면 먼저 채운다(그 플랫폼은 다시 긁지 않는다)
    prefetched = set()
    for pf in [s for s in args.prefetch.split(',') if s]:
        got = load_prev(pf)
        if not got:
            log('  ⚠️ prefetch 파일을 읽지 못했습니다 — %s' % pf)
            continue
        rows = got.get('campaigns') or []
        all_rows.extend(rows)
        reps = (got.get('meta') or {}).get('platforms') or []
        report.extend(reps)
        # 수집에 실패해 0건인 플랫폼도 '이미 처리됨'으로 본다(다시 긁지 않게)
        prefetched.update(r.get('platform') for r in rows)
        prefetched.update(rep.get('key') for rep in reps)
        log('· prefetch %s — %d건' % (os.path.basename(pf), len(rows)))

    def run(key, fn):
        if only and key not in only:
            return
        if key in prefetched:
            log('▶ %s — prefetch 결과 사용' % key)
            return
        log('▶ %s' % key)
        _t0 = time.time()
        try:
            rows, note = fn()
            for r in rows:
                r['platform'] = key
                r['platformName'] = dict(PLATFORMS)[key]
            all_rows.extend(rows)
            report.append({'key': key, 'name': dict(PLATFORMS)[key], 'status': 'ok',
                           'count': len(rows), 'note': note, 'reason': None})
            log('  ✓ %s %d건 (%.1fs)' % (key, len(rows), time.time() - _t0))
        except Exception as e:                       # noqa: BLE001
            report.append({'key': key, 'name': dict(PLATFORMS)[key], 'status': 'blocked',
                           'count': 0, 'note': '%s: %s' % (type(e).__name__, str(e)[:300]),
                           'reason': friendly_reason(e)})
            log('  ✗ %s 차단/실패 — %s' % (key, str(e)[:200]))

    run('revu', scan_revu)
    run('reviewnote', scan_reviewnote)
    run('dinnerqueen', lambda: scan_dinnerqueen(with_detail=not args.no_detail))
    run('mrblog', scan_mrblog)
    run('gangnam', scan_gangnam)
    run('popomon', scan_popomon)
    run('ohmyblog', scan_ohmyblog)
    run('themukja', scan_themukja)
    run('onepik', scan_onepik)
    run('reviewplace', scan_reviewplace)
    run('ringble', scan_ringble)
    run('cloudreview', scan_cloudreview)
    run('metareview', scan_metareview)
    run('reviewwave', scan_reviewwave)
    run('stylec', scan_stylec)

    # 같은 플랫폼 보고가 두 번 들어오면(나눠 수집·prefetch) 마지막 것만 남긴다
    _seen, _rep = set(), []
    for rep in report:
        if rep['key'] in _seen:
            _rep = [x for x in _rep if x['key'] != rep['key']]
        _seen.add(rep['key'])
        _rep.append(rep)
    report = _rep

    # 레뷰 기존 실측분 보존
    prev = load_prev(args.out)
    prev_revu = [r for r in all_rows if r['platform'] == 'revu']
    kept, kept_n = merge_revu_prev(prev, prev_revu)
    if kept:
        all_rows.extend(kept)
        # dday 는 플랫폼마다 문자열('12일 남음')·None 이 섮여 섮여 비교할 수 있으므로 문자열로 통일해 정렬한다
        all_rows.sort(key=lambda r: (r['platform'], str(r.get('dday') or '')))
        log('· 레뷰 기존 실측 %d건 보존' % kept_n)
        for rep in report:
            if rep['key'] == 'revu':
                rep['count'] = len(prev_revu) + kept_n
                rep['note'] += (' 오늘 아침 상세 페이지에서 직접 확인한 기존 실측 %d건을 합쳐 유지합니다.'
                                % kept_n)

    # 수집이 막힌 플랫폼 — 직전 수집본이 있으면 그 값을 '유지'로 표시해 같이 싣는다.
    # (하루 네트워크 차단으로 그 플랫폼 캠페인이 통째로 사라지는 것을 막는다. 새 값은 만들지 않는다.)
    carried_n = 0
    if prev:
        live_plats = {r['platform'] for r in all_rows}
        for rep in report:
            if rep['status'] == 'ok' or rep['key'] in live_plats:
                continue
            old = [dict(r) for r in (prev.get('campaigns') or []) if r.get('platform') == rep['key']]
            if not old:
                continue
            for r in old:
                r['carried'] = True
                r['carriedFrom'] = (prev.get('meta') or {}).get('collectedAt')
                r['note'] = ((r.get('note') or '') + ' · 수집 차단으로 %s 직전 값을 유지 중'
                             % str(r['carriedFrom'] or '')[5:16].replace('T', ' ')).strip(' ·')
            all_rows.extend(old)
            carried_n += len(old)
            rep['count'] = len(old)
            rep['note'] = '%s (%s) — 이번 수집 실패로 직전 %d건을 유지합니다' % (
                rep.get('note') or '', rep.get('reason') or '수집 실패', len(old))
            log('· %s 수집 실패 — 직전 %d건 유지' % (rep['name'], len(old)))

    today = datetime.now(KST).date()
    for r in all_rows:
        if not r.get('deadline') and r.get('dday'):
            pass
        r['ddayNum'] = dday_of(r.get('deadline'), today)
        if r.get('applicants') is not None and r.get('capacity'):
            r['rate'] = round(r['applicants'] / r['capacity'], 2)
        else:
            r['rate'] = None

    # 중복(플랫폼+id) 제거
    uniq, seen = [], set()
    for r in all_rows:
        k = '%s:%s' % (r['platform'], r['id'])
        if k in seen:
            continue
        seen.add(k)
        uniq.append(r)

    # 유형 · 자부담 · 지역 정규화 — 한 곳(scripts/review_normalize.py)의 규칙을 그대로 적용
    normalize_rows(uniq)
    log('· 정규화 — 유형 %s' % ' / '.join('%s %d' % (t, sum(1 for r in uniq if r.get('type') == t))
                                        for t in ('배송형', '방문형', '페이백', '기자단', '미확인')))
    log('· 정규화 — 지역 %s' % ' / '.join(
        '%s %d' % (rg, sum(1 for r in uniq if r.get('region') == rg))
        for rg in ('서울', '경기', '인천', '강원', '충청', '전라', '경상', '제주', '전국·배송', '지역 미표기')))
    log('· 정규화 — 자부담 %d건' % sum(1 for r in uniq if (r.get('flags') or {}).get('extraCost') is True))
    price_n = sum(1 for r in uniq if (r.get('price') or 0) > 0)
    price_txt = sum(1 for r in uniq if r.get('priceSource') in ('offer', 'title'))
    log('· 정규화 — 혜택가 %d/%d건 (원문 표기에서 %d건)' % (price_n, len(uniq), price_txt))

    warnings = build_warnings(report, uniq, prev)
    for w in warnings:
        log('  ⚠️ %s' % w)

    blocked = [rep['name'] for rep in report if rep['status'] != 'ok']
    ok = [rep for rep in report if rep['status'] == 'ok']

    # 신규(NEW) 판별 — 플랫폼별 id 기준선 + 모집 시작일 근거, 플랫폼별 상한
    CUR_OUT[0] = args.out
    news = mark_new(uniq, prev, today)
    log('· NEW 뱃지 %d건 (등록 근거 %d건 중 플랫폼별 상위 %d건) — %s' % (
        news['shown'], news['raw'], NEW_CAP_PER_PLATFORM,
        ' / '.join('%s %d' % (k, v['shown']) for k, v in sorted(news['byPlatform'].items()))))

    # 모집 마감이 지난 캠페인은 싣지 않는다(11/26 사용자 제보) — 카드에 '마감' 으로 계속 노출되던 결함.
    #   단 사용자가 이미 신청·선정으로 관리 중인 건(applied: true)은 발표·리뷰 일정을 봐야 하므로 남긴다.
    def _closed(c):
        n = c.get('ddayNum')
        if isinstance(n, (int, float)) and n < 0:
            return True
        dl = c.get('deadline')
        if not dl:
            return False
        try:
            y, m, d = [int(v) for v in str(dl).split('-')[:3]]
            return datetime(y, m, d).date() < today
        except Exception:                            # noqa: BLE001
            return False

    before_n = len(uniq)
    uniq = [r for r in uniq if not _closed(r) or r.get('applied') is True]
    closed_n = before_n - len(uniq)
    if closed_n:
        log('· 모집 마감 지난 캠페인 %d건 제외 (applied 관리 건은 유지)' % closed_n)
        for rep in report:
            if rep['status'] == 'ok':
                rep['count'] = sum(1 for r in uniq if r['platform'] == rep['key'])

    notice_bits = []
    friendly = []
    for rep in report:
        if rep['status'] != 'ok':
            friendly.append({'name': rep['name'], 'key': rep['key'],
                             'reason': rep.get('reason') or '수집 실패'})
            notice_bits.append('%s은(는) 수집 실패 — %s' % (rep['name'], rep.get('reason') or '수집 실패'))
    notice_bits.append('레뷰는 공개 트렌딩 API 10건까지만 비로그인 조회가 가능하고 전체 목록 API는 인증이 필요합니다.')
    notice_bits.append('미블은 목록·상세가 로그인 필수여서 홈페이지 공개 섹션만 담았습니다. 마감일은 D-day 역산입니다.')
    notice_bits.append('포포몬은 홈 공개 API(플래티넘·신규·인기·오픈예정)만 수집합니다 — 전체 목록은 로그인 후에만 열립니다.')
    notice_bits.append('오마이블로그는 상세 페이지(productDetail.apsl) 링크로 열립니다 — 제목 검색 링크는 검색 결과가 비어 있어 바꿨습니다(12/04).')
    notice_bits.append('클라우드리뷰는 모집 캠페인이 1,300건 넘어 최근 등록 55건 + 마감임박 방문형 15건만 상세까지 확인해 담습니다.')
    notice_bits.append('메타체험단은 제품 구매형(페이백) 중심이고, 혜택가는 플랫폼이 공개한 리워드 포인트(P) 값을 그대로 씁니다.')
    notice_bits.append('리뷰웨이브는 목록 JSON(전체 60여건)을 모두 담고, 혜택가는 상세 제공내역의 결제 금액 표기에서 계산합니다.')
    if closed_n:
        notice_bits.append('모집이 마감된 캠페인 %d건은 목록에서 뺐습니다(신청·관리 중인 건은 유지).' % closed_n)
    if carried_n:
        notice_bits.append('수집이 막힌 플랫폼 %d건은 직전 수집값을 그대로 유지했습니다.' % carried_n)

    out = {
        'meta': {
            'source': ' · '.join('%s %d건' % (rep['name'], rep['count']) for rep in report) or '수집 없음',
            'collectedAt': started.isoformat(timespec='seconds'),
            'count': len(uniq),
            'newCount': news['shown'],
            'newRawCount': news['raw'],
            'newCapPerPlatform': NEW_CAP_PER_PLATFORM,
            'newByPlatform': news['byPlatform'],
            'platformMaxId': news['maxIds'],
            'newRule': NEW_RULE,
            'normalizeRule': NORMALIZE_RULE,
            'priceRule': PRICE_RULE,
            'priceStats': {'total': len(uniq), 'withPrice': price_n, 'fromText': price_txt,
                           'fromPlatform': price_n - price_txt, 'noPrice': len(uniq) - price_n},
            'platforms': report,
            'warnings': warnings,
            'blocked': friendly,
            'notice': ' | '.join(notice_bits),
            'noticeShort': ('체험단 %d건 · %s 실측' % (
                len(uniq), '·'.join(rep['name'] for rep in ok))
                + (' · ' + ', '.join(blocked) + ' 차단' if blocked else '')),
            'blog': (prev or {}).get('meta', {}).get('blog') or {
                'name': 'Always smile', 'id': 'hwen21c',
                'url': 'https://blog.naver.com/hwen21c',
                'publicPostsRecent': None, 'lastPostDate': None,
                'lastPostNote': None,
            },
            'scanner': 'scripts/scan_review_campaigns.py',
        },
        'campaigns': uniq,
    }

    os.makedirs(os.path.dirname(args.out), exist_ok=True)
    tmp = args.out + '.tmp'
    with open(tmp, 'w', encoding='utf-8') as f:
        json.dump(out, f, ensure_ascii=False, indent=1)
    os.replace(tmp, args.out)
    log('■ 완료 — %d건 → %s (%.1fs)' % (len(uniq), args.out,
                                      (datetime.now(KST) - started).total_seconds()))
    for rep in report:
        log('   %-12s %-6s %4d건  %s' % (rep['name'], rep['status'], rep['count'], rep['note'][:110]))
    return 0


if __name__ == '__main__':
    sys.exit(main())
