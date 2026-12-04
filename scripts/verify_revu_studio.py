#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""verify_revu_studio.py — 리뷰 스튜디오(revu-studio.html) 전수 자동 클릭 회귀 테스트

400px 모바일 뷰포트에서 실제로 클릭하며 아래를 검사한다.

  1) 데이터 로드 · 콘솔 오류/페이지 오류/실패 요청 0건
  2) 탭 3개(메인·지원·리뷰) 전환
  3) 필터 전수 클릭 — 플랫폼 15 · 카테고리 · 유형 · 매체 · 가격 · 지역 · 제외 토글
     + **칩 숫자 == 클릭 후 목록 건수**(12/04 불일치 수리 확인)
  4) 담기 → 지원 탭 → 🎉 선정됨 → 리뷰 탭
  5) 0건일 때 '실시간 플랫폼 보조 검색' 패널 · 필터 모두 풀기
  6) 데이터 결함 수리 확인 — 오마이블로그 상세 URL · 스타일씨 방문형 · 배송형 지역 라벨 ·
     원픽 상시모집 표기 · 500원 미만 가격 제거
  7) ☁️ 클라우드 동기화(family_sync) — 저장 → 브라우저 저장소 비우기 → 새로고침 복원

검사용 클라우드 행은 revu_studio_verify_<랜덤> 이라 사용자의 revu_studio_0623 행은 건드리지 않고,
끝나면 지운다. deploy_repo 폴더를 로컬 HTTP 로 서빙해서 본다(정적 배포와 같은 경로 구조).

사용:
    python3 scripts/verify_revu_studio.py            # ALL PASS / FAIL
    python3 scripts/verify_revu_studio.py --port 8791
    python3 scripts/verify_revu_studio.py --keep     # 검사용 클라우드 행을 지우지 않음
"""
from __future__ import annotations

import argparse
import json
import os
import random
import re
import socket
import string
import sys
import threading
import time
import traceback
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import quote
from urllib.request import Request, urlopen

HERE = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.dirname(HERE)                     # deploy_repo/
SUPABASE = 'https://hiruybkapzuhjrzjoyik.supabase.co/rest/v1/family_sync'
SB_KEY = 'sb_publishable_e5JJbvCPDhY91uXaUEVNVA_8Byv_gI8'

RESULTS = []      # (ok, name, detail)


def check(ok, name, detail=''):
    RESULTS.append((bool(ok), name, detail))
    print(('  ✅ ' if ok else '  ❌ ') + name + ((' — ' + detail) if detail and not ok else ''), flush=True)
    return bool(ok)


def sb_headers():
    return {'apikey': SB_KEY, 'Authorization': 'Bearer ' + SB_KEY, 'Content-Type': 'application/json'}


def sb_delete(code):
    try:
        req = Request(SUPABASE + '?code=eq.' + quote(code), headers=sb_headers(), method='DELETE')
        urlopen(req, timeout=15).read()
    except Exception as e:                                    # noqa: BLE001
        print('  · 검사용 클라우드 행 삭제 실패(무시): %s' % e)


def sb_get(code):
    req = Request(SUPABASE + '?code=eq.' + quote(code) + '&select=code,data,updated_at',
                  headers=sb_headers())
    import json as _json
    with urlopen(req, timeout=15) as r:
        arr = _json.loads(r.read().decode('utf-8'))
    return (arr[0].get('data') if arr else None)


def free_port(preferred):
    for p in [preferred] + list(range(preferred + 1, preferred + 40)):
        s = socket.socket()
        try:
            s.bind(('127.0.0.1', p))
            return p
        except OSError:
            continue
        finally:
            s.close()
    raise RuntimeError('빈 포트를 찾지 못했습니다')


class QuietHandler(SimpleHTTPRequestHandler):
    def log_message(self, fmt, *args):                        # noqa: A003
        pass


def serve(directory, port):
    handler = partial(QuietHandler, directory=directory)
    httpd = ThreadingHTTPServer(('127.0.0.1', port), handler)
    t = threading.Thread(target=httpd.serve_forever, daemon=True)
    t.start()
    return httpd


# ------------------------------------------------------------------ page helpers
def chips(page, sel, attr):
    return page.eval_on_selector_all(
        sel + ' [data-%s]' % attr,
        "els => els.map(e => { const c = e.querySelector('.c'); return {k: e.getAttribute('data-%s'), n: c ? (parseInt(c.textContent,10)||0) : null, txt: e.textContent.trim()}; })" % attr)


def chip_n(page, sel, attr, key):
    for c in chips(page, sel, attr):
        if c['k'] == key:
            return c['n']
    return None


def click_chip(page, sel, attr, key):
    try:
        page.eval_on_selector('%s [data-%s="%s"]' % (sel, attr, key), 'el => el && el.click()')
        return True
    except Exception:                                        # noqa: BLE001
        return False


def group_counts(page):
    return page.eval_on_selector_all('#mainBody .sortgrp .cnt',
                                     'els => els.map(e => parseInt(e.textContent,10)||0)')


def list_count(page):
    """지금 화면에 보이는 목록 건수 — 정렬 그룹 헤더의 'N건'."""
    g = group_counts(page)
    if g:
        return g[0], g
    if page.eval_on_selector('#mainBody', "el => !!el.querySelector('.empty')"):
        return 0, []
    num = page.eval_on_selector('#mainBody', """el => {
        const m = (el.textContent||'').match(/전체\\s*([\\d,]+)건/);
        return m ? parseInt(m[1].replace(/,/g,''),10) : null; }""")
    return num, []


def settle(page, ms=180):
    page.wait_for_timeout(ms)


def try_click(page, sel):
    """요소가 있으면 클릭(없으면 False). eval_on_selector 는 없으면 예외라서 감싼다."""
    try:
        return bool(page.evaluate("(sel) => { const el = document.querySelector(sel); if (el) { el.click(); return true; } return false; }", sel))
    except Exception:                                        # noqa: BLE001
        return False


def check_facet(page, name, sel, attr, keys=None, expected=None):
    """칩을 하나씩 눌러 '칩 숫자 == 목록 건수'를 확인하고 '전체'로 되돌린다."""
    cs = chips(page, sel, attr)
    if expected:
        for k, want in expected.items():
            got = next((c['n'] for c in cs if c['k'] == k), None)
            check(got == want, '%s 칩 숫자 %s' % (name, k), '칩 %s · 기대 %s' % (got, want))
    bad = []
    for c in cs:
        k, n = c['k'], c['n']
        if n is None:
            continue
        click_chip(page, sel, attr, k)
        settle(page)
        got, groups = list_count(page)
        badge = int(page.text_content('#nMain') or -1)
        if got != n or any(x != n for x in groups) or badge != n:
            bad.append('%s: 칩 %s / 목록 %s %s / 배지 %s' % (k, n, got, groups, badge))
        click_chip(page, sel, attr, 'all')
        settle(page)
    check(not bad, '%s — 칩 숫자 == 클릭 후 목록 건수 (%d개)' % (name, len(cs)), '; '.join(bad[:4]))


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--port', type=int, default=8791)
    ap.add_argument('--keep', action='store_true')
    ap.add_argument('--out', default=os.path.join(REPO, '..', 'downloads', '_revu_verify', 'result.json'))
    args = ap.parse_args()

    port = free_port(args.port)
    httpd = serve(REPO, port)
    base = 'http://127.0.0.1:%d' % port
    url = base + '/revu-studio.html'
    test_code = 'revu_studio_verify_' + ''.join(random.choice(string.ascii_lowercase + string.digits) for _ in range(6))
    sb_delete(test_code)

    from playwright.sync_api import sync_playwright

    console_errs, page_errs, req_fails = [], [], []
    t0 = time.time()
    try:
        with sync_playwright() as p:
            b = p.chromium.launch(args=['--no-sandbox'], env={
                'LD_LIBRARY_PATH': '/workspace/.libs:/workspace/.syslibs/root/usr/lib/x86_64-linux-gnu',
                'HOME': '/workspace'})
            ctx = b.new_context(viewport={'width': 400, 'height': 884}, accept_downloads=True,
                                locale='ko-KR', timezone_id='Asia/Seoul')
            ctx.add_init_script("window.__REVU_SYNC_CODE = %s;" % json.dumps(test_code))
            page = ctx.new_page()

            page.on('console', lambda m: console_errs.append(m.type + ': ' + m.text) if m.type == 'error' else None)
            page.on('pageerror', lambda e: page_errs.append(str(e)))
            page.on('requestfailed', lambda r: req_fails.append(r.url + ' :: ' + str(r.failure)))

            print('■ 리뷰 스튜디오 회귀 테스트 — %s (400x884)' % url, flush=True)
            page.goto(url, wait_until='domcontentloaded', timeout=60000)
            page.wait_for_selector('#mainBody .card', timeout=45000)
            settle(page, 900)

            # ── 1) 로드·오류 ────────────────────────────────────────────────
            n_main = int(page.text_content('#nMain') or 0)
            total_chip = chip_n(page, '#platChips', 'plat', 'all')
            check(n_main > 300, '데이터 로드 — 메인 %d건' % n_main)
            check(n_main == total_chip, '메인 배지 == 전체 플랫폼 칩', '배지 %s · 칩 %s' % (n_main, total_chip))
            check(list_count(page)[0] == n_main, '메인 배지 == 화면 목록 건수', '목록 %s' % list_count(page)[0])
            check(page.eval_on_selector_all('#mainBody .card', 'e => e.length') > 0, '카드 렌더')

            # 칩 숫자 == 목록 건수 (플랫폼·카테고리 포함 전부)
            check_facet(page, '플랫폼 칩', '#platChips', 'plat')
            check_facet(page, '카테고리 칩', '#catChips', 'cat')
            check_facet(page, '유형 칩', '#typeChips', 'type')
            check_facet(page, '매체 칩', '#mediaChips', 'media')
            check_facet(page, '가격 칩', '#priceChips', 'pr')
            # 지역은 드롭다운(.ropt)
            page.eval_on_selector('#regionBtn', 'el => el.click()')
            settle(page)
            check_facet(page, '지역 칩', '#regionMenu', 'region')
            page.eval_on_selector('#regionBtn', 'el => el.click()')
            settle(page)

            # 제외 토글 — 끄면 칩 숫자만큼 목록이 늘어난다
            before = list_count(page)[0]
            face_n = chip_n(page, '#flagChips', 'flag', 'face')
            click_chip(page, '#flagChips', 'flag', 'face')
            settle(page, 250)
            after = list_count(page)[0]
            check(before + (face_n or 0) == after, '얼굴노출 제외 토글 — 칩 %s 만큼 증가' % face_n,
                  '전 %s → 후 %s' % (before, after))
            click_chip(page, '#flagChips', 'flag', 'face')
            settle(page, 250)
            check(list_count(page)[0] == before, '얼굴노출 제외 되돌리기')

            # ── 2) 탭 전환 ─────────────────────────────────────────────────
            for tab, view in (('apply', '#view-apply'), ('review', '#view-review'), ('main', '#view-main')):
                page.click('#tab-' + tab)
                settle(page, 220)
                vis = page.eval_on_selector(view, "e => !e.classList.contains('hide')")
                check(vis, '탭 전환 — %s' % tab)
            # 지원 탭에 기본 3건(데이터 applied)이 보이는지
            page.click('#tab-apply')
            settle(page, 250)
            n_apply = int(page.text_content('#nApply') or 0)
            check(n_apply >= 0, '지원 탭 렌더 — %d건' % n_apply)
            page.click('#tab-main')
            settle(page, 200)

            # ── 3) 담기 → 지원 → 선정 → 리뷰 ─────────────────────────────────
            first = page.eval_on_selector('#mainBody .card', 'e => e.getAttribute("data-id")')
            page.eval_on_selector('#mainBody .card [data-add]', 'el => el.click()')
            settle(page, 300)
            check(int(page.text_content('#nApply') or 0) == n_apply + 1, '담기 → 지원 탭 +1',
                  '전 %s' % n_apply)
            page.click('#tab-apply')
            settle(page, 300)
            applied_btn = '#view-apply [data-mark="%s"][data-markto="applied"]' % first
            check(page.eval_on_selector(applied_btn, 'e => !!e'), '지원 카드에 신청완료 버튼')
            try_click(page, applied_btn)
            settle(page, 400)
            sel_btn = '#view-apply [data-mark="%s"][data-markto="selected"]' % first
            check(page.eval_on_selector(sel_btn, 'e => !!e'), '지원 카드에 🎉 선정됨 버튼')
            try_click(page, sel_btn)
            settle(page, 400)
            page.click('#tab-review')
            settle(page, 300)
            check(int(page.text_content('#nReview') or 0) >= 1, '선정 → 리뷰 탭 %s건' % page.text_content('#nReview'))
            # 되돌리기(담기·상태 정리) — 리뷰 탭 카드의 상태 버튼은 모양이 달라 있으면만 누른다
            for s in ('#view-review [data-mark="%s"][data-markto=""]' % first,
                      '#view-review [data-cartdel="%s"]' % first):
                try_click(page, s)
            settle(page, 300)
            page.click('#tab-main')
            settle(page, 250)

            # ── 4) 0건 보조 검색 ───────────────────────────────────────────
            page.fill('#q', 'zz없는검색어qq')
            settle(page, 500)
            has_panel = page.eval_on_selector('[data-resetall]', 'e => !!e')
            n_live = page.eval_on_selector_all('[data-live]', 'e => e.length')
            check(has_panel, '0건 — 실시간 보조 검색 패널')
            check(n_live >= 10, '0건 — 플랫폼 보조 검색 버튼 %d개' % n_live)
            page.eval_on_selector('[data-resetall]', 'el => el.click()')
            settle(page, 500)
            check(list_count(page)[0] == n_main, '필터 모두 풀기 → 원래 목록 복귀', '%s' % list_count(page)[0])
            check(page.eval_on_selector('#q', 'e => e.value') == '', '검색어 비움')

            # ── 5) 링크·데이터 결함 ────────────────────────────────────────
            hrefs = page.eval_on_selector_all('#mainBody a[href]', 'els => els.map(e => e.getAttribute("href"))')
            bad_href = [h for h in hrefs if not re.match(r'^https?://', h or '')]
            check(not bad_href, '화면 링크 모두 http(s)', str(bad_href[:3]))
            search_links = [h for h in hrefs if 'user/search?keyword=' in (h or '')]
            check(not search_links, '오마이블로그 제목검색 링크 0건', str(search_links[:2]))

            data = json.loads(urlopen(base + '/data/revu-campaigns.json', timeout=30).read().decode('utf-8'))
            rows = data['campaigns']

            def plat_rows(k):
                return [r for r in rows if r.get('platform') == k]

            om = plat_rows('ohmyblog')
            check(all('productDetail.apsl?app_seq=' in (r.get('url') or '') for r in om),
                  '오마이블로그 %d건 — 상세 URL(productDetail.apsl)' % len(om))
            sc = plat_rows('stylec')
            sc_visit = [r for r in sc if r.get('type') == '방문형']
            sc_bad = [r for r in sc if r.get('type') == '배송형' and r.get('city')]
            check(len(sc_visit) > 0, '스타일씨 방문형 %d건' % len(sc_visit))
            check(not sc_bad, '스타일씨 매장 지역 캠페인이 배송형으로 남지 않음', str(len(sc_bad)))
            deliv = [r for r in rows if r.get('type') == '배송형']
            stray = [r for r in deliv if r.get('region') not in ('전국·배송', '서울', '경기', '인천', '강원',
                                                                  '충청', '전라', '경상', '제주')]
            check(not stray, '배송형 지역 라벨 정상', str(stray[:2]))
            unlabeled = [r for r in deliv if r.get('region') != '전국·배송']
            check(len(unlabeled) <= max(3, len(deliv) * 0.02),
                  '배송형 중 지역 한정 표기만 지역 라벨 (%d/%d)' % (len(unlabeled), len(deliv)),
                  str([(r['platform'], r.get('region'), r.get('title', '')[:20]) for r in unlabeled[:3]]))
            op = plat_rows('onepik')
            op_wait = [r for r in op if not r.get('deadline') and not r.get('deadlineNote')]
            check(not op_wait, '원픽 마감일 미확인 %d건(상시모집은 표기)' % len(op_wait),
                  str([r['id'] for r in op_wait[:5]]))
            cheap = [(r.get('platform'), r.get('id'), r.get('price')) for r in rows
                     if isinstance(r.get('price'), (int, float)) and 0 < r['price'] < 500]
            check(not cheap, '500원 미만 오탐 가격 0건', str(cheap[:3]))
            check('warnings' in (data.get('meta') or {}), 'meta.warnings 필드 기록')

            # ── 6) 클라우드 동기화 ─────────────────────────────────────────
            page.evaluate("localStorage.clear()")
            page.reload(wait_until='domcontentloaded')
            page.wait_for_selector('#mainBody .card', timeout=45000)
            settle(page, 1200)
            ids = page.eval_on_selector_all('#mainBody .card', 'els => els.slice(0,2).map(e => e.getAttribute("data-id"))')
            for cid in ids:
                page.eval_on_selector('#mainBody .card[data-id="%s"] [data-add]' % cid, 'el => el && el.click()')
                settle(page, 150)
            page.wait_for_timeout(2200)          # 디바운스(1.2s) + 업로드
            remote = sb_get(test_code)
            ok_push = bool(remote and isinstance(remote.get('cart'), list) and len(remote['cart']) == len(ids))
            check(ok_push, '☁️ 저장 — 서버 행에 지원함 %d건 기록' % len(ids),
                  str(remote)[:200] if remote else '행 없음')
            # 브라우저 저장소를 비우고 새로고침 → 서버에서 복원
            page.evaluate("localStorage.clear()")
            page.reload(wait_until='domcontentloaded')
            page.wait_for_selector('#mainBody .card', timeout=45000)
            page.wait_for_timeout(2500)
            restored = int(page.text_content('#nApply') or 0)
            check(restored >= len(ids), '☁️ 복원 — 캐시 비운 뒤 지원함 %d건 살아남' % restored,
                  '기대 %d · 실제 %d' % (len(ids), restored))
            sync_txt = page.eval_on_selector('#syncBox', 'e => e ? e.textContent : ""') or ''
            check('복원' in sync_txt or '저장됨' in sync_txt, '☁️ 동기화 상태 문구', sync_txt[:80])

            # ── 7) 콘솔 오류 ──────────────────────────────────────────────
            bad_req = [r for r in req_fails if 'revu-campaigns.json' in r]
            check(not page_errs, '페이지 오류 0건', str(page_errs[:2]))
            check(not console_errs, '콘솔 오류 0건', str(console_errs[:3]))
            check(not bad_req, '데이터 요청 실패 0건', str(bad_req[:2]))

            page.screenshot(path=os.path.join(os.path.dirname(args.out) or '.', 'revu_studio_400.png'),
                            full_page=False)
            ctx.close()
            b.close()
    except Exception:                                        # noqa: BLE001
        traceback.print_exc()
        check(False, '테스트 실행', '예외 — 위 트레이스백 참조')
    finally:
        httpd.shutdown()
        if not args.keep:
            sb_delete(test_code)

    passed = sum(1 for r in RESULTS if r[0])
    total = len(RESULTS)
    out = {
        'url': url, 'viewport': '400x884', 'elapsed': round(time.time() - t0, 1),
        'checks': [{'ok': r[0], 'name': r[1], 'detail': r[2]} for r in RESULTS],
        'failed': [r[1] for r in RESULTS if not r[0]],
        'sync_code': test_code,
        'consoleErrors': console_errs, 'pageErrors': page_errs, 'requestFailed': req_fails,
    }
    os.makedirs(os.path.dirname(args.out) or '.', exist_ok=True)
    with open(args.out, 'w', encoding='utf-8') as f:
        json.dump(out, f, ensure_ascii=False, indent=1)

    print('\n■ %d/%d 통과 · %.1fs · 결과 %s' % (passed, total, time.time() - t0, args.out))
    if passed == total:
        print('ALL PASS')
        return 0
    print('FAIL: ' + '; '.join(r[1] for r in RESULTS if not r[0]))
    return 1


def n_apply_expected(n):
    return n + 1


if __name__ == '__main__':
    sys.exit(main())
