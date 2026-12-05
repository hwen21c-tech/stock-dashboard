/* 🔎 폭스 뉴스룸 — 선택 키워드 실측 수집 프록시 (Cloudflare Worker)
 *  GET /?cat=stockbooks&q=만쥬&mode=both
 *    · mode: both(기사5+블로그5) | news(기사 최대 10) | blog(블로그 최대 10)
 *  · 뉴스: Google 뉴스 RSS (hl=ko&gl=KR&ceid=KR:ko) — 제목·언론사·발행일·링크
 *  · 블로그: 네이버 블로그 검색 실측 — 제목·블로거·작성일·원문 URL
 *  · 원칙: 수집한 것만 돌려준다(가짜·더미 0건). 실패하면 errors[] 에 사유를 남긴다.
 *  · 배포: https://fox-newsroom-search.hwen21c.workers.dev (Cloudflare Workers, 무료 티어)
 *    - 계정 CLOUDFLARE_ACCOUNT_ID / CLOUDFLARE_API_TOKEN 으로 아래처럼 올린다(키는 저장소에 두지 않는다):
 *      curl -X PUT "https://api.cloudflare.com/client/v4/accounts/$ID/workers/scripts/fox-newsroom-search" \
 *        -H "Authorization: Bearer $TOKEN" \
 *        -F 'metadata={"main_module":"worker.mjs","compatibility_date":"2026-05-01","workers_dev":true};type=application/json' \
 *        -F 'worker.mjs=@fox-newsroom-worker.mjs;type=application/javascript+module'
 *    - 구글 뉴스 RSS 가 잠시 503/지연이면 다음(Daum) 뉴스로 보완하고, 그래도 모자라면 화면(fox-newsroom.js)이
 *      축적 실측(1시간 파이프라인)으로 채운다(📦 표기). 같은 조건은 5분 캐시.
 */
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36';

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET,POST,OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
  'Access-Control-Max-Age': '86400',
};
const JSON_HEAD = { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' };

/* 카테고리별 기본 검색어 — news[0] 이 대표, ctx 는 키워드와 결합할 문맥 한 단어 */
const CATS = {
  economy: { label: '경제·재테크', ctx: '경제', news: ['경제 전망 금리 환율 물가', '경제 뉴스'], blog: ['재테크', '경제 공부'],
    require: ['경제', '금리', '환율', '물가', '재테크', '증시', '투자', '연말정산', '대출'] },
  policy: { label: '정부정책', ctx: '지원금', news: ['정부 정책 지원금 발표', '정부 지원금 신청'], blog: ['정부 지원금 신청', '지원금'],
    require: ['지원', '정책', '정부', '보조금', '신청', '예산', '복지'] },
  stockbooks: {
    label: '도서(주식·투자기법)', ctx: '주식',
    news: ['주식 투자서 OR 매매법 OR 투자 기법', '투자 책 베스트셀러', '주식 공부 책 추천'],
    blog: ['주식 투자서 매매법 독후감', '주식 투자 공부', '주식 책 추천'],
    bookish: true,
    require: ['책', '도서', '서적', '매매법', '투자', '기법', '버핏', '차트', '수급', '단타'],
  },
  books: { label: '도서(일반)', ctx: '도서', news: ['신간 도서 베스트셀러', '책 추천'], blog: ['책 추천 서평', '신간 도서'],
    require: ['책', '도서', '신간', '베스트셀러', '서평', '작가', '출간'] },
  travel: { label: '여행·라이프', ctx: '여행', news: ['여행 트렌드', '국내 여행 추천'], blog: ['여행 준비물', '국내여행'],
    require: ['여행', '관광', '숙소', '호텔', '캠핑', '나들이', '휴가', '리조트', '항공'] },
  living: { label: '생활정보', ctx: '생활', news: ['생활 정보', '연말정산 환급'], blog: ['생활 꿀팁', '생활정보'],
    require: ['생활', '지원', '혜택', '연말정산', '요금', '건강', '보험', '절약', '환급'] },
  tech_trend: { label: 'AI·기술 트렌드', ctx: 'AI', news: ['AI 기술 트렌드', '인공지능 교육'], blog: ['AI 기술', '에듀테크'],
    require: ['AI', '인공지능', '기술', '에듀테크', '로봇', '반도체', '교육'] },
  tech_idea: { label: '교육게임 아이디어', ctx: '교육', news: ['교육 게임 학습', '초등 학습'], blog: ['초등 교육 게임', '학습 게임'],
    require: ['교육', '학습', '게임', '초등', '유아', '놀이'] },
  tech_plan: { label: '학습 앱 기획안', ctx: '학습', news: ['에듀테크 학습앱', '초등 연산 학습'], blog: ['초등 학습 앱', '연산 게임'],
    require: ['학습', '교육', '앱', '연산', '초등', '에듀테크'] },
};

/* 📈 주식·투자기법 도서 — 일반 시황·테마 기사(공매도·삼성E&A 등)가 섞이지 않게 책/기법 쪽에 가중치 */
const BOOK_WORD = /(책|도서|서적|매매법|투자법|투자서|베스트셀러|서평|독후감|출간|저자|신간|기법|원칙|워런\s?버핏|버핏)/;
const MKT_NOISE = /(공매도|상한가|하한가|급등|급락|시황|코스피|코스닥|삼성E&A|수주|실적\s?발표|주가|종목|매수|매도|차트|지수|증시|특징주|테마주)/;

const strip = (s) => String(s == null ? '' : s)
  .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
  .replace(/<[^>]+>/g, '')
  .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'")
  .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&')
  .replace(/\s+/g, ' ').trim();

function field(item, tag) {
  const m = new RegExp('<' + tag + '>([\\s\\S]*?)</' + tag + '>').exec(item);
  return m ? strip(m[1]) : '';
}

async function getText(url, headers, ms = 9000, tries = 2) {
  let last = null;
  for (let i = 0; i < tries; i++) {          /* 구글·네이버가 가끔 503/지연 — 한 번은 다시 시도한다 */
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), ms);
    try {
      const r = await fetch(url, { headers, signal: ctrl.signal });
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return await r.text();
    } catch (e) {
      last = e;
    } finally {
      clearTimeout(timer);
    }
  }
  throw last;
}

function ageDays(ts) {
  if (!ts) return null;
  return Math.max(0, Math.floor((Date.now() - ts) / 86400000));
}

/* ── Google 뉴스 RSS ─────────────────────────────────────────── */
/* 구글 뉴스가 한 호스트에서 503·지연을 주면 다른 호스트로도 시도한다(.com → .co.kr) */
async function rssQuery(q, n) {
  const path = '/rss/search?q=' + encodeURIComponent(q) + '&hl=ko&gl=KR&ceid=KR:ko';
  let xml = '';
  let lastErr = null;
  for (const host of ['https://news.google.com', 'https://news.google.co.kr']) {
    try {
      xml = await getText(host + path, { 'User-Agent': UA, 'Accept-Language': 'ko-KR,ko;q=0.9', Accept: 'application/rss+xml,text/xml' }, 7000, 1);
      if (xml && xml.indexOf('<item>') >= 0) break;
    } catch (e) { lastErr = e; xml = ''; }
  }
  if (!xml) throw lastErr || new Error('빈 응답');
  const out = [];
  (xml.match(/<item>[\s\S]*?<\/item>/g) || []).forEach((it) => {
    const rawTitle = field(it, 'title');
    const link = field(it, 'link');
    if (!rawTitle || !link) return;
    const src = field(it, 'source');
    const parts = rawTitle.split(' - ');
    const publisher = src || (parts.length > 1 ? parts[parts.length - 1] : '');
    let title = parts.length > 1 ? parts.slice(0, -1).join(' - ') : rawTitle;
    title = title.replace(/\s+-\s+[^-]{1,20}$/, '').trim().slice(0, 140);
    if (!title) return;
    const pub = Date.parse(field(it, 'pubDate') || '');
    const ts = Number.isFinite(pub) ? pub : 0;
    out.push({ title, url: link, publisher: publisher || 'Google 뉴스', published: ts ? new Date(ts).toISOString() : '', publishedDate: ts ? new Date(ts + 9 * 3600e3).toISOString().slice(0, 10) : '', ageDays: ageDays(ts), via: 'Google 뉴스 RSS', query: q, _ts: ts });
  });
  return out.slice(0, n);
}

/* 🔁 구글 뉴스 RSS 가 막힐 때(503·지연) 다음(Daum) 뉴스 검색으로 보완 — 실측 제목·언론사·날짜·원문 링크 */
async function daumNewsQuery(q, n) {
  const url = 'https://search.daum.net/search?w=news&sort=recency&q=' + encodeURIComponent(q);
  const html = await getText(url, { 'User-Agent': UA, 'Accept-Language': 'ko-KR,ko;q=0.9', Accept: 'text/html,application/xhtml+xml' }, 8000, 1);
  const out = [];
  String(html).split('<li data-docid="').slice(1).forEach((b) => {
    const titleM = /class="tit_main[^"]*"[^>]*>([\s\S]*?)<\/a>/.exec(b);
    const linkM = /href="(https?:\/\/v\.daum\.net\/v\/\d+)"/.exec(b);
    if (!titleM || !linkM) return;
    const title = strip(titleM[1]).slice(0, 140);
    if (!title) return;
    const pressM = /class="tit_item"[^>]*title="([^"]+)"/.exec(b) || /class="tit_item"[^>]*>([\s\S]*?)<\/strong>/.exec(b);
    const dateM = /class="txt_docinfo">(\d{4}\.\d{2}\.\d{2})/.exec(b);
    const press = pressM ? strip(pressM[1]) : '다음뉴스';
    const date = dateM ? dateM[1].replace(/\./g, '-') : '';
    const ts = date ? Date.parse(date + 'T00:00:00+09:00') : 0;
    out.push({ title, url: linkM[1], publisher: press || '다음뉴스', published: ts ? new Date(ts).toISOString() : '',
      publishedDate: date, ageDays: ageDays(ts), via: '다음 뉴스 검색', query: q, _ts: ts });
  });
  return out.slice(0, n);
}

async function newsSearch(cat, q, n, budgetMs) {
  const deadline = Date.now() + (budgetMs || 13000);
  const c = CATS[cat] || CATS.economy;
  const kw = String(q || '').trim();
  const tries = [];
  if (kw) {
    tries.push(kw + ' ' + c.ctx);        /* 키워드 × 카테고리 문맥 (예: 만쥬 주식) */
    tries.push(kw + ' when:7d');         /* 최근 7일 */
    tries.push(kw);                      /* 키워드 그대로 */
    (c.news || []).slice(0, 1).forEach((b) => tries.push(kw + ' ' + b.split(/\s+/)[0]));
  } else {
    tries.push((c.news[0] || '') + ' when:7d');
    (c.news || []).forEach((b) => tries.push(b));
  }
  const uniq = [];
  const seen = new Set();
  const errors = [];
  const maxAge = kw ? 400 : 90;   /* 키워드가 있으면 그 주제 기사는 조금 오래돼도 살린다(개인·도서 주제는 기사가 드물다) */
  const ladder = Array.from(new Set(tries)).slice(0, 3);
  for (let i = 0; i < ladder.length; i++) {
    const t = ladder[i];
    if (!t.trim()) continue;
    if (Date.now() > deadline) break;   /* 폰이 기다리다 지치지 않게 — 시간이 다 되면 지금까지 것만 */
    if (uniq.length >= n * 3) break;
    let got = [];
    try { got = await rssQuery(t, Math.max(n, 8)); } catch (e) { errors.push('뉴스 RSS(' + t + '): ' + String((e && e.message) || e).slice(0, 70)); continue; }
    for (const x of got) {
      const key = x.title.replace(/\s/g, '').slice(0, 40);
      if (seen.has(key) || seen.has(x.url)) continue;
      seen.add(key); seen.add(x.url);
      if (x.ageDays != null && x.ageDays > maxAge) continue;
      x._r = i;                                   /* 어떤 검색어에서 나왔는지 — 문맥 검색(0)이 먼저 */
      uniq.push(x);
    }
  }
  /* 구글이 모자라면 다음 뉴스로 채운다 */
  if (uniq.length < n) {
    for (const t of ladder.slice(0, 2)) {
      if (Date.now() > deadline + 8000) break;
      if (uniq.length >= n) break;
      let got = [];
      try { got = await daumNewsQuery(t, Math.max(n, 8)); } catch (e) { errors.push('다음 뉴스(' + t + '): ' + String((e && e.message) || e).slice(0, 60)); continue; }
      const gate = (x) => {
        const t = x.title || '';
        if (kw && t.includes(kw)) return true;                  /* 키워드가 제목에 있으면 통과 */
        return (c.require || []).some((w) => t.includes(w));    /* 아니면 카테고리 관련 단어가 있어야 */
      };
      for (const x of got) {
        const key = x.title.replace(/\s/g, '').slice(0, 40);
        if (seen.has(key) || seen.has(x.url)) continue;
        seen.add(key); seen.add(x.url);
        if (x.ageDays != null && x.ageDays > maxAge) continue;
        if (!gate(x)) continue;
        x._r = 9;
        uniq.push(x);
      }
    }
  }
  /* ① 제목에 키워드가 있는 기사 ② 카테고리 문맥 검색 결과 ③ 최신순 */
  uniq.sort((a, b) => {
    const kh = (x) => (kw && x.title.includes(kw) ? 1 : 0);
    if (kh(b) !== kh(a)) return kh(b) - kh(a);
    if ((a._r || 0) !== (b._r || 0)) return (a._r || 0) - (b._r || 0);
    return (b._ts || 0) - (a._ts || 0);
  });
  return { items: uniq.slice(0, Math.max(n * 2, n)), errors };
}

/* ── 네이버 블로그 검색 ─────────────────────────────────────── */
async function blogQuery(q, n, order) {
  const url = 'https://section.blog.naver.com/ajax/SearchList.naver?' + new URLSearchParams({
    countPerPage: String(Math.max(n * 2, 8)), currentPage: '1', keyword: q, orderBy: order || 'date', type: 'post',
  }).toString();
  let body = await getText(url, { 'User-Agent': UA, 'Accept-Language': 'ko-KR,ko;q=0.9', Referer: 'https://section.blog.naver.com/BlogHome.naver', Accept: 'application/json' }, 9000);
  if (body.trim().startsWith(')]}')) body = body.split('\n').slice(1).join('\n');
  const js = JSON.parse(body);
  const rows = ((js.result || {}).searchList) || [];
  return rows.map((x) => {
    const u = String(x.postUrl || '').trim();
    const ms = Number(x.addDate);
    const ts = ms > 0 ? ms : 0;
    return {
      title: strip(x.title || '').slice(0, 140), url: u,
      publisher: '네이버 블로그', blogger: x.domainIdOrBlogId || x.bloggerName || '',
      published: ts ? new Date(ts).toISOString() : '', publishedDate: ts ? new Date(ts + 9 * 3600e3).toISOString().slice(0, 10) : '',
      ageDays: ageDays(ts), via: '네이버 블로그 검색', summary: strip(x.contents || '').slice(0, 160), query: q, _ts: ts,
    };
  }).filter((x) => x.title && /^https:\/\/blog\.naver\.com\//.test(x.url));
}

async function blogSearch(cat, q, n) {
  const c = CATS[cat] || CATS.economy;
  const kw = String(q || '').trim();
  /* 키워드가 있으면 '정확도(sim)' — 날짜순은 키워드와 상관없는 최신 글이 위로 올라온다 */
  const tries = kw
    ? [[kw + ' ' + c.ctx, 'sim'], [kw, 'sim'], ...(c.blog || []).map((b) => [b, 'date'])]
    : (c.blog || []).map((b) => [b, 'date']);
  const uniq = [];
  const seen = new Set();
  const errors = [];
  for (let i = 0; i < tries.length && i < 4; i++) {
    const [t, ord] = tries[i];
    if (!t || !t.trim()) continue;
    if (uniq.length >= n * 3) break;
    let got = [];
    try { got = await blogQuery(t, Math.max(n, 6), ord); } catch (e) { errors.push('블로그(' + t + '): ' + String((e && e.message) || e).slice(0, 70)); continue; }
    for (const x of got) {
      if (seen.has(x.url)) continue;
      seen.add(x.url);
      if (x.ageDays != null && x.ageDays > (kw ? 3650 : 120)) continue;   /* 키워드가 있으면 그 주제 글은 오래돼도 살린다(표시일에 나이를 함께 보여준다) */
      x._r = i;
      uniq.push(x);
    }
  }
  uniq.sort((a, b) => {
    const kh = (x) => (kw && (x.title.includes(kw) || (x.summary || '').includes(kw)) ? 1 : 0);
    if (kh(b) !== kh(a)) return kh(b) - kh(a);
    if ((a._r || 0) !== (b._r || 0)) return (a._r || 0) - (b._r || 0);
    return (b._ts || 0) - (a._ts || 0);
  });
  return { items: uniq.slice(0, Math.max(n * 2, n)), errors };
}

/* ── 주식·투자기법 도서 가중치 ───────────────────────────────── */
function bookRank(items) {
  const hit = (x) => BOOK_WORD.test(x.title || '');
  const noise = (x) => MKT_NOISE.test(x.title || '');
  const kept = items.filter((x) => hit(x) || !noise(x));
  /* 책·기법 기사를 앞으로 — 같은 등급 안에서는 원래(키워드·최신) 순서를 그대로 둔다 */
  kept.sort((a, b) => (hit(b) ? 1 : 0) - (hit(a) ? 1 : 0));
  return { items: kept, dropped: items.length - kept.length };
}

export default {
  async fetch(req) {
    const t0 = Date.now();
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: CORS });
    const u = new URL(req.url);
    const cat = (u.searchParams.get('cat') || 'economy').slice(0, 20);
    const q = (u.searchParams.get('q') || '').trim().slice(0, 50);
    const mode = ({ both: 'both', news: 'news', blog: 'blog' })[u.searchParams.get('mode')] || 'both';
    const c = CATS[cat] || CATS.economy;
    const nNews = mode === 'both' ? 5 : (mode === 'news' ? 10 : 0);
    const nBlog = mode === 'both' ? 5 : (mode === 'blog' ? 10 : 0);

    /* 같은 조건(카테고리·키워드·모드) 재실행은 5분 캐시에서 바로 — 구글 레이트리밋·지연 완화 */
    const cacheKey = new Request('https://fox-newsroom-cache.local/v3' + (u.search || '/'));
    const canCache = u.searchParams.get('nocache') !== '1';
    if (canCache) {
      const hit = await caches.default.match(cacheKey).catch(() => null);
      if (hit) {
        const body = await hit.text();
        return new Response(body, { headers: { ...CORS, ...JSON_HEAD, 'X-Cache': 'HIT' } });
      }
    }

    if (u.searchParams.get('probe') === '1') {
      const out = { ok: true, probe: 'v1' };
      try { out.rss = (await rssQuery('경제', 2)).length; } catch (e) { out.rss = 'ERR ' + String((e && e.message) || e).slice(0, 60); }
      try { out.blog = (await blogQuery('재테크', 2)).length; } catch (e) { out.blog = 'ERR ' + String((e && e.message) || e).slice(0, 60); }
      out.elapsedMs = Date.now() - t0;
      return new Response(JSON.stringify(out), { headers: { ...CORS, ...JSON_HEAD } });
    }

    const jobs = [];
    jobs.push(nNews ? newsSearch(cat, q, nNews, 13000) : Promise.resolve({ items: [], errors: [] }));
    jobs.push(nBlog ? blogSearch(cat, q, nBlog) : Promise.resolve({ items: [], errors: [] }));
    const [newsRes, blogRes] = await Promise.all(jobs);

    let news = newsRes.items;
    let blogs = blogRes.items;
    let dropped = 0;
    if (c.bookish) {
      const rn = bookRank(news);
      news = rn.items; dropped += rn.dropped;
      const rb = bookRank(blogs);
      blogs = rb.items; dropped += rb.dropped;
    }
    news = news.slice(0, nNews);
    blogs = blogs.slice(0, nBlog);
    const head = (x) => { delete x._ts; delete x._r; return x; };
    news = news.map(head); blogs = blogs.map(head);
    const errors = newsRes.errors.concat(blogRes.errors);
    const label = c.label;
    const counts = { news: news.length, blogs: blogs.length };
    const ok = (counts.news + counts.blogs) > 0;
    const notes = [];
    if (q) notes.push('키워드 「' + q + '」 × ' + label + ' 문맥으로 찾았습니다.');
    else notes.push(label + ' 대표 검색어로 최신을 찾았습니다.');
    if (c.bookish && dropped) notes.push('책·매매법과 무관한 시황 기사 ' + dropped + '건은 제외했습니다.');
    if (!ok && errors.length) notes.push('수집 실패: ' + errors.slice(0, 2).join(' / '));
    const payload = {
      ok, cat, label, q, mode, counts, news, blogs, source: 'google_news_rss+naver_blog',
      notes, errors, generatedAt: new Date().toISOString(),
      generatedAtKst: new Date(Date.now() + 9 * 3600e3).toISOString().replace('T', ' ').slice(0, 16),
      elapsedMs: Date.now() - t0,
    };
    const resp = new Response(JSON.stringify(payload), { headers: { ...CORS, ...JSON_HEAD, 'X-Cache': 'MISS' } });
    /* 기사가 하나도 안 담긴 응답은 캐시하지 않는다 — 구글이 잠깐 막힌 결과가 5분간 굳는 것을 막는다 */
    const complete = mode === 'blog' ? counts.blogs > 0 : counts.news > 0;
    if (canCache && ok && complete) {
      const toCache = new Response(JSON.stringify(payload), { headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'public, max-age=300' } });
      await caches.default.put(cacheKey, toCache).catch(() => null);
    }
    return resp;
  },
};
