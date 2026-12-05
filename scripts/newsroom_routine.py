#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""⏰ 폭스 뉴스룸 루틴 실행기 (newsroom_routine.py)
============================================================================
사용자가 뉴스룸 ⏰ 루틴 시간표에 채운 시간/카테고리를 읽어, 그 시간이 되면
  ① 자동 조사(카테고리별) ② 초안 ③ 품질검수 ④ 결재함 대기 카드 저장
까지 실행한다. 결과 카드는 data/newsroom_pending.json 에 쌓이고,
뉴스룸이 열릴 때 결재함에 자동으로 나타난다.

시간표 저장 위치(우선순위)
  1) Supabase family_sync · code=newsroom_routine_0623  ← 뉴스룸 ⏰ 루틴 편집의 '저장'
  2) deploy_repo/data/newsroom_routine.json             ← 기기 없이 돌릴 때 쓰는 사본
  3) 기본값 09:00 도서 · 10:00 특가 · 11:00 여행 · 16:00 도서

사용 예
  python3 scripts/newsroom_routine.py --due            # 지금 시간대(±10분)에 해당하는 칸만 실행
  python3 scripts/newsroom_routine.py --slot 09:00     # 특정 칸 강제 실행
  python3 scripts/newsroom_routine.py --slot all       # 오늘 모든 칸 실행
  python3 scripts/newsroom_routine.py --dry-run        # 무엇을 할지 출력만
  python3 scripts/newsroom_routine.py --due --test     # 수집 없이 카드 생성 경로만 점검

스케줄러(피클) 등록 예: 매시 00분에 --due 로 한 번씩
  cd /workspace/deploy_repo && python3 scripts/newsroom_routine.py --due
============================================================================
"""
from __future__ import annotations
import argparse
import json
import os
import subprocess
import sys
import time
import urllib.request
from datetime import datetime, timedelta, timezone
from pathlib import Path

KST = timezone(timedelta(hours=9))
HERE = Path(__file__).resolve().parent
ROOT = HERE.parent
DATA = ROOT / "data"
LATEST = DATA / "newsroom_latest.json"
PENDING = DATA / "newsroom_pending.json"
ROUTINE_COPY = DATA / "newsroom_routine.json"
TMP_OUT = DATA / "_routine_run.json"

SB_URL = "https://hiruybkapzuhjrzjoyik.supabase.co"
SB_KEY = "sb_publishable_e5JJbvCPDhY91uXaUEVNVA_8Byv_gI8"
SB_CODE = "newsroom_routine_0623"

# 뉴스룸 ROUTINE_CATS 와 같은 키
CATS = {
    "books": ("📚 도서", "books"),
    "stockbooks": ("📈 주식 도서", "stockbooks"),
    "economy": ("💰 경제", "economy"),
    "policy": ("🏛️ 정책", "policy"),
    "travel": ("🧳 여행", "travel"),
    "living": ("🏠 생활", "living"),
    "revu": ("🎁 체험단", None),
    "deals": ("🏷️ 특가", None),
    "stock": ("📊 증시", None),
}
DEFAULT_SLOTS = [
    {"t": "09:00", "cat": "books", "note": "도서"},
    {"t": "10:00", "cat": "deals", "note": "쇼핑·특가"},
    {"t": "11:00", "cat": "travel", "note": "여행"},
    {"t": "16:00", "cat": "books", "note": "도서"},
]


def now_kst() -> datetime:
    return datetime.now(KST)


def read_json(path: Path, default=None):
    try:
        return json.loads(path.read_text(encoding="utf-8"))
    except Exception:
        return default


def write_json(path: Path, obj) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    tmp = path.with_suffix(path.suffix + ".tmp")
    tmp.write_text(json.dumps(obj, ensure_ascii=False, indent=1), encoding="utf-8")
    tmp.replace(path)


def sb_slots():
    """Supabase family_sync 의 루틴 행을 읽는다(공개 읽기 키)."""
    url = f"{SB_URL}/rest/v1/family_sync?code=eq.{SB_CODE}&select=code,data,updated_at"
    req = urllib.request.Request(url, headers={
        "apikey": SB_KEY, "Authorization": f"Bearer {SB_KEY}", "Accept": "application/json"})
    try:
        with urllib.request.urlopen(req, timeout=10) as r:
            rows = json.loads(r.read().decode("utf-8"))
        d = (rows[0] or {}).get("data") or {}
        slots = d.get("slots") or []
        if slots:
            return normalize(slots), f"supabase ({rows[0].get('updated_at', '')[:16]})"
    except Exception as e:
        return None, f"supabase 실패: {str(e)[:60]}"
    return None, "supabase 행 없음"


def normalize(slots):
    out = []
    for s in slots:
        t = str((s or {}).get("t") or "")
        if len(t) == 4 and t[1] == ":":
            t = "0" + t
        if len(t) != 5 or t[2] != ":":
            continue
        cat = (s or {}).get("cat") or "books"
        if cat not in CATS:
            cat = "books"
        out.append({"t": t, "cat": cat, "note": (s or {}).get("note") or CATS[cat][0]})
    out.sort(key=lambda x: x["t"])
    return out[:16]


def load_slots():
    slots, why = sb_slots()
    if slots:
        return slots, why
    local = read_json(ROUTINE_COPY, {})
    if isinstance(local, dict) and local.get("slots"):
        return normalize(local["slots"]), "data/newsroom_routine.json"
    return normalize(DEFAULT_SLOTS), "기본값"


def hm_min(t: str) -> int:
    h, m = t.split(":")
    return int(h) * 60 + int(m)


def due_slots(slots, now: datetime, window: int):
    cur = now.hour * 60 + now.minute
    out = []
    for s in slots:
        m = hm_min(s["t"])
        if m <= cur < m + window:
            out.append(s)
    return out


def run_pipeline(topic: str, out_path: Path) -> tuple[bool, str]:
    cmd = [sys.executable, str(HERE / "newsroom_pipeline.py"), "--topic", topic,
           "--out", str(out_path), "--history", str(DATA / "newsroom_history.json"), "--quiet"]
    try:
        p = subprocess.run(cmd, cwd=str(ROOT), capture_output=True, text=True, timeout=600)
        if p.returncode != 0:
            return False, (p.stderr or p.stdout or "exit %d" % p.returncode).strip().splitlines()[-1][:160]
        return True, ""
    except Exception as e:
        return False, str(e)[:160]


def card_from_topic(topic: str, slot: dict, test: bool) -> dict:
    label = CATS.get(topic, (topic, topic))[0]
    variants, verify, sources, gen = {}, {}, [], ""
    if not test:
        ok, err = run_pipeline(topic, TMP_OUT)
        if not ok:
            return {"dept": "research", "title": f"⏰ [{slot['t']}] {label} — 조사 실패",
                    "subtitle": "루틴 실행", "body": f"자동 조사가 실패했습니다: {err}\n\n다음 회차에 다시 시도합니다.",
                    "badge": "실패", "badgeTone": "bad", "status": "대기", "score": None}
        d = read_json(TMP_OUT, {}) or {}
        content = d.get("content") or {}
        variants = content.get("variants") or {}
        verify = d.get("verify") or {}
        sources = content.get("sources") or []
        gen = content.get("generatedBy") or ""
    else:
        d = read_json(LATEST, {}) or {}
        content = d.get("content") or {}
        variants = content.get("variants") or {}
        verify = d.get("verify") or {}
        sources = content.get("sources") or []
        gen = (content.get("generatedBy") or "") + " · 테스트"
    blog = variants.get("blog") or {}
    title = blog.get("title") or f"{label} 초안"
    body = blog.get("body") or ""
    if not body:
        body = f"## {label} 루틴 초안\n\n이번 회차 초안 본문이 비어 있습니다 — 원자료를 확인해 주세요."
    return {
        "dept": "content",
        "title": f"⏰ [{slot['t']}] {title}",
        "subtitle": f"루틴 · {label} · {gen or '자동'} · 검수 {verify.get('badge', '대기')}",
        "body": body,
        "badge": gen or "루틴", "badgeTone": "info",
        "verify": verify, "sources": sources,
        "score": None, "stage": "media", "jobSent": False,
        "raw": {"title": title, "body": body, "keyword": label},
        "tplKey": "econ" if topic in ("economy", "policy") else ("book" if "books" in topic else "life"),
        "routine": {"t": slot["t"], "cat": topic, "note": slot.get("note", "")},
    }


def card_revu(slot: dict) -> dict:
    data = read_json(DATA / "revu-campaigns.json", {}) or {}
    rows = data.get("campaigns") or []
    today = now_kst().strftime("%Y-%m-%d")
    open_rows = [r for r in rows if str(r.get("deadline") or "") >= today]
    open_rows.sort(key=lambda r: str(r.get("deadline") or "9999"))
    items = []
    for r in open_rows[:10]:
        rate = ""
        if r.get("applicants") is not None and r.get("capacity"):
            try:
                rate = f"{(int(r['applicants']) / int(r['capacity'])):.1f}:1"
            except Exception:
                rate = ""
        items.append({"title": r.get("title") or "", "url": r.get("url") or "",
                      "meta": [r.get("platformName") or r.get("platform") or "", r.get("type") or "",
                               f"마감 {r.get('deadline')}", (f"경쟁 {rate}" if rate else ""),
                               r.get("offer") or ""]})
    body = (f"**마감이 가까운 체험단 {len(items)}건입니다.**\n\n"
            "- 원문 링크에서 미션·자부담·지역을 다시 확인하세요.\n"
            "- [🤝 영업부]에서 지원 한마디를 만들 수 있습니다.")
    return {"dept": "sales", "title": f"⏰ [{slot['t']}] 체험단 마감 임박 {len(items)}건",
            "subtitle": f"루틴 · 체험단 · {today}", "body": body, "badge": "실측", "badgeTone": "ok",
            "items": items, "status": "대기", "routine": {"t": slot["t"], "cat": "revu"}}


def card_deals(slot: dict) -> dict:
    d = read_json(DATA / "latest_scanned_deals.json", {}) or {}
    rows = (d.get("travelDeals") or [])[:6] + (d.get("kidsDeals") or [])[:6]
    items = []
    for r in rows:
        items.append({"title": r.get("title") or "", "url": r.get("link") or r.get("url") or "",
                      "meta": [r.get("deal_price") or r.get("price") or "", r.get("discount") or "",
                               r.get("region") or r.get("location") or "", r.get("source") or ""]})
    body = (f"**오늘의 여행·키즈 특가 {len(items)}건입니다.** ({d.get('scanned_at', '')} 스캔)\n\n"
            "- 가격은 스캔 시점 값입니다 — 결제 전에 다시 확인하세요.")
    return {"dept": "research", "title": f"⏰ [{slot['t']}] 오늘의 특가 {len(items)}건",
            "subtitle": "루틴 · 특가", "body": body, "badge": "실측", "badgeTone": "ok",
            "items": items, "status": "대기", "routine": {"t": slot["t"], "cat": "deals"}}


def card_stock(slot: dict) -> dict:
    b = read_json(DATA / "latest-briefing.json", {}) or {}
    idx = b.get("indices") or []
    lines = [f"- {i.get('name')} {i.get('value')} ({i.get('change')})" for i in idx]
    body = (f"**{b.get('title') or '증시 브리핑'}**\n\n" + "\n".join(lines or ["- 지수 자료가 없습니다."]) +
            f"\n\n{b.get('summaryLine') or ''}\n\n> 기준: {b.get('updatedAt') or ''}")
    return {"dept": "economy", "title": f"⏰ [{slot['t']}] {b.get('title') or '증시 브리핑'}",
            "subtitle": f"루틴 · 증시 · {b.get('slotLabel') or ''}", "body": body,
            "badge": "실측", "badgeTone": "ok", "status": "대기",
            "routine": {"t": slot["t"], "cat": "stock"}}


def build_card(slot: dict, test: bool) -> dict:
    cat = slot["cat"]
    if cat == "revu":
        return card_revu(slot)
    if cat == "deals":
        return card_deals(slot)
    if cat == "stock":
        return card_stock(slot)
    return card_from_topic(cat, slot, test)


def append_pending(card: dict, path=None) -> str:
    path = Path(path) if path else PENDING
    doc = read_json(path, {}) or {}
    items = doc.get("items") or []
    stamp = now_kst().strftime("%Y%m%d-%H%M")
    cid = f"rt-{stamp}-{card['routine']['cat']}"
    card = dict(card)
    card["id"] = cid
    card["at"] = now_kst().isoformat(timespec="seconds")
    items = [x for x in items if x.get("id") != cid]
    items.append(card)
    items = items[-60:]
    write_json(path, {"v": 1, "generatedAt": now_kst().isoformat(timespec="seconds"), "items": items})
    return cid


def merge_latest(slots, ran) -> None:
    doc = read_json(LATEST, {}) or {}
    doc["routine"] = {
        "slots": slots,
        "lastRunAt": now_kst().isoformat(timespec="seconds"),
        "lastRuns": ran[-12:],
        "note": "뉴스룸 ⏰ 루틴 시간표(Supabase newsroom_routine_0623) → newsroom_routine.py 실행 기록",
    }
    write_json(LATEST, doc)


def main(argv=None) -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--due", action="store_true", help="지금 시간대(±window) 칸만")
    ap.add_argument("--slot", default="", help="HH:MM | all")
    ap.add_argument("--window", type=int, default=10, help="due 판정 범위(분, 기본 10)")
    ap.add_argument("--dry-run", action="store_true")
    ap.add_argument("--test", action="store_true", help="수집 없이 카드 생성만")
    ap.add_argument("--write-latest", action="store_true", help="newsroom_latest.json 에 routine 기록도 갱신")
    ap.add_argument("--pending", default="", help="테스트용: 대기 카드 저장 경로 바꾸기")
    args = ap.parse_args(argv)

    slots, why = load_slots()
    now = now_kst()
    print(f"⏰ 루틴 시간표 {len(slots)}칸 ({why}) · 지금 {now.strftime('%H:%M')} KST")
    for s in slots:
        print(f"   {s['t']}  {CATS.get(s['cat'], (s['cat'],))[0]}  {s.get('note', '')}")

    if args.slot == "all":
        target = slots
    elif args.slot:
        target = [s for s in slots if s["t"] == args.slot] or [{"t": args.slot, "cat": "books", "note": "강제 실행"}]
    elif args.due:
        target = due_slots(slots, now, max(1, args.window))
    else:
        print("실행할 칸이 없습니다 — --due | --slot HH:MM | --slot all 중 하나를 쓰세요.")
        return 0

    if not target:
        print("지금은 실행할 칸이 없습니다(정상).")
        return 0

    ran = []
    for s in target:
        cat = s["cat"]
        print(f"▶ {s['t']} {CATS.get(cat, (cat,))[0]} — 조사→초안→검수→결재함 대기")
        if args.dry_run:
            continue
        card = build_card(s, args.test)
        cid = append_pending(card, (args.pending or None))
        ran.append({"t": s["t"], "cat": cat, "id": cid, "at": now_kst().isoformat(timespec="seconds"),
                    "title": card.get("title", "")})
        print(f"   ✅ {cid} → {args.pending or str(PENDING)}")

    if args.dry_run:
        print("(dry-run) 파일은 쓰지 않았습니다.")
        return 0
    if args.write_latest:
        merge_latest(slots, ran)
        print("   · newsroom_latest.json routine 기록 갱신")
    return 0


if __name__ == "__main__":
    sys.exit(main())
