/* 포켓몬 언어유치원 — 앱 로직 */
(function () {
  'use strict';

  /* 실행 오류를 모아 둔다(검증·디버깅용) */
  window.__plkErrors = [];
  window.addEventListener('error', e => window.__plkErrors.push('error: ' + (e.message || e.type)));
  window.addEventListener('unhandledrejection', e => window.__plkErrors.push('rejection: ' + e.reason));

  const D = window.PLK_DATA;
  const LANGS = {};
  D.languages.forEach(l => { LANGS[l.key] = l; });
  const LKEYS = D.languages.map(l => l.key);
  const KIDS = [
    { id: 'first', name: '첫째', face: '🦊' },
    { id: 'second', name: '둘째', face: '🐰' },
    { id: 'guest', name: '게스트', face: '🐻' }
  ];
  const ART = id => 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/' + id + '.png';
  const SPRITE = id => 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/' + id + '.png';
  /* 국기 — 기기 이모지 폰트에 기대지 않도록 작은 SVG로 그린다 */
  const FLAG_SVG = {
    en: '<svg viewBox="0 0 24 16" xmlns="http://www.w3.org/2000/svg"><rect width="24" height="16" fill="#fff"/>' +
      '<g fill="#D9534F"><rect y="0" width="24" height="2.3"/><rect y="4.6" width="24" height="2.3"/>' +
      '<rect y="9.1" width="24" height="2.3"/><rect y="13.7" width="24" height="2.3"/></g>' +
      '<rect width="10" height="8.6" fill="#2B4C86"/>' +
      '<g fill="#fff"><circle cx="2" cy="2" r=".8"/><circle cx="5" cy="2" r=".8"/><circle cx="8" cy="2" r=".8"/>' +
      '<circle cx="3.5" cy="4.3" r=".8"/><circle cx="6.5" cy="4.3" r=".8"/><circle cx="2" cy="6.6" r=".8"/>' +
      '<circle cx="5" cy="6.6" r=".8"/><circle cx="8" cy="6.6" r=".8"/></g></svg>',
    ja: '<svg viewBox="0 0 24 16" xmlns="http://www.w3.org/2000/svg"><rect width="24" height="16" fill="#fff"/>' +
      '<circle cx="12" cy="8" r="4.4" fill="#D6363B"/></svg>',
    zh: '<svg viewBox="0 0 24 16" xmlns="http://www.w3.org/2000/svg"><rect width="24" height="16" fill="#DE2910"/>' +
      '<g fill="#FFDE00"><path d="M4.6 3.2l.9 2.6 2.7.1-2.2 1.6.8 2.6-2.2-1.5-2.2 1.5.8-2.6-2.2-1.6 2.7-.1z"/>' +
      '<circle cx="9.4" cy="2.4" r=".75"/><circle cx="10.7" cy="4.2" r=".75"/>' +
      '<circle cx="10.7" cy="6.4" r=".75"/><circle cx="9.4" cy="8.1" r=".75"/></g></svg>'
  };
  const flag = k => '<span class="flag" aria-hidden="true">' + (FLAG_SVG[k] || '') + '</span>';
  const KEY = 'plk.v1';
  const PIN = '0623';
  const COIN_PER_STAMP = 60;

  const $ = s => document.querySelector(s);
  const $$ = s => Array.prototype.slice.call(document.querySelectorAll(s));
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* --------------------------------------------------------------- 저장 */
  function blankKid(id) {
    const done = {}; LKEYS.forEach(k => { done[k] = []; });
    const teacher = { en: 25, ja: 133, zh: 674 };
    return { id, done, teacher, stamps: [], claims: [] };
  }
  const DEFAULT_STATE = () => ({
    v: 1,
    active: 'first',
    kids: { first: blankKid('first'), second: blankKid('second'), guest: blankKid('guest') }
  });
  let S = load();

  function load() {
    const base = DEFAULT_STATE();
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return base;
      const p = JSON.parse(raw);
      if (!p || typeof p !== 'object') return base;
      if (p.active && base.kids[p.active]) base.active = p.active;
      Object.keys(base.kids).forEach(k => {
        const src = p.kids && p.kids[k];
        if (!src) return;
        const t = base.kids[k];
        LKEYS.forEach(l => {
          if (Array.isArray(src.done && src.done[l])) t.done[l] = src.done[l].filter(x => typeof x === 'string');
          if (src.teacher && typeof src.teacher[l] === 'number') t.teacher[l] = src.teacher[l];
        });
        if (Array.isArray(src.stamps)) t.stamps = src.stamps.filter(s => s && s.d && s.lang).slice(-400);
        if (Array.isArray(src.claims)) t.claims = src.claims.filter(c => c && typeof c.coins === 'number').slice(-100);
      });
      return base;
    } catch (e) { return base; }
  }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* 저장 실패는 무시 */ }
  }
  const kid = () => S.kids[S.active] || S.kids.first;

  /* ---------------------------------------------------------------- 날짜 */
  const pad = n => (n < 10 ? '0' + n : '' + n);
  const dkey = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  const today = () => dkey(new Date());
  function weekStart() {
    const d = new Date(); d.setHours(0, 0, 0, 0);
    const dow = (d.getDay() + 6) % 7; // 월요일 = 0
    d.setDate(d.getDate() - dow);
    return d;
  }
  const monthPrefix = () => { const d = new Date(); return d.getFullYear() + '-' + pad(d.getMonth() + 1); };

  const stampsOf = k => (k.stamps || []);
  const stampsToday = (k, lang) => stampsOf(k).some(s => s.d === today() && (!lang || s.lang === lang));
  const stampCount = (k, filter) => stampsOf(k).filter(filter || (() => true)).length;
  const countThisWeek = k => { const ws = dkey(weekStart()); return stampCount(k, s => s.d >= ws); };
  const countThisMonth = k => { const m = monthPrefix(); return stampCount(k, s => (s.d || '').indexOf(m) === 0); };
  const doneCount = (k, lang) => (k.done[lang] || []).length;
  const nextUnit = lang => {
    const L = LANGS[lang], dn = kid().done[lang] || [];
    return L.units.find(u => dn.indexOf(u.id) < 0) || L.units[L.units.length - 1];
  };
  const teacherOf = lang => {
    const t = D.teachers[lang];
    const id = kid().teacher[lang];
    return t.find(x => x.id === id) || t[0];
  };

  /* -------------------------------------------------------------- 음성 */
  let VOICES = [], voicesTried = false;
  function refreshVoices() {
    if (!('speechSynthesis' in window)) return;
    voicesTried = true;
    VOICES = window.speechSynthesis.getVoices() || [];
    paintVoiceNote();
  }
  if ('speechSynthesis' in window) {
    refreshVoices();
    window.speechSynthesis.addEventListener('voiceschanged', refreshVoices);
  }
  function voiceFor(code) {
    if (!VOICES.length && !voicesTried) refreshVoices();
    const base = code.split('-')[0].toLowerCase();
    return VOICES.find(v => v.lang && v.lang.toLowerCase() === code.toLowerCase())
      || VOICES.find(v => v.lang && v.lang.toLowerCase().indexOf(base) === 0) || null;
  }
  function speak(text, langKey, rate) {
    if (!('speechSynthesis' in window) || !text) return false;
    try {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(String(text));
      u.lang = LANGS[langKey].speech;
      u.rate = rate || 1;
      u.pitch = 1.05;
      const v = voiceFor(LANGS[langKey].speech);
      if (v) u.voice = v;
      window.speechSynthesis.speak(u);
      return true;
    } catch (e) { return false; }
  }
  function paintVoiceNote() {
    const el = $('#teacherNote');
    if (!el) return;
    const missing = LKEYS.filter(k => !voiceFor(LANGS[k].speech));
    el.textContent = missing.length
      ? '이 기기에 ' + missing.map(k => LANGS[k].name).join('·') + ' 음성이 아직 없어요. 휴대폰 설정에서 음성 데이터를 받으면 발음이 들려요.'
      : '아이가 좋아하는 포켓몬을 선생님으로 골라 보세요.';
  }

  /* ------------------------------------------------------------- 화면 전환 */
  function show(view) {
    ['home', 'lesson', 'curriculum', 'dad'].forEach(v => {
      const el = $('#view-' + v);
      if (el) el.classList.toggle('hidden', v !== view);
    });
    window.scrollTo({ top: 0, behavior: 'auto' });
    if (view !== 'dad') stopDadLock();
  }
  function applyTheme(langKey) {
    const th = (LANGS[langKey] || LANGS.en).theme;
    const r = document.documentElement.style;
    r.setProperty('--accent', th.accent);
    r.setProperty('--accent-ink', th.ink);
    r.setProperty('--accent-soft', th.soft);
    r.setProperty('--chip', th.chip);
    document.body.dataset.lang = langKey;
  }
  let toastTimer = null;
  function toast(msg) {
    const t = $('#toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('show'), 2200);
  }

  /* ------------------------------------------------------------------ 홈 */
  function renderHome() {
    applyTheme('en');
    const k = kid();

    // 프로필
    $('#profiles').innerHTML = KIDS.map(c => {
      const st = S.kids[c.id];
      const n = LKEYS.filter(l => stampsToday(st, l)).length;
      return '<button class="profile" data-kid="' + c.id + '" aria-pressed="' + (c.id === S.active) + '">' +
        '<div class="face" aria-hidden="true">' + c.face + '</div>' +
        '<div class="nm">' + esc(c.name) + '</div>' +
        '<div class="st">오늘 도장 ' + n + '/' + LKEYS.length + '</div></button>';
    }).join('');
    $$('#profiles .profile').forEach(b => b.addEventListener('click', () => {
      S.active = b.dataset.kid; save(); renderHome();
    }));

    // 오늘의 진행
    const doneToday = LKEYS.filter(l => stampsToday(k, l)).length;
    $('#todayFill').style.width = Math.round(doneToday / LKEYS.length * 100) + '%';
    $('#todayPct').textContent = doneToday + '/' + LKEYS.length;
    $('#todayLbl').textContent = doneToday === LKEYS.length ? '오늘 10분 수업 완료!' : '오늘의 진행';

    // 언어 카드
    $('#langCards').innerHTML = LKEYS.map(key => {
      const L = LANGS[key], th = L.theme, t = teacherOf(key), u = nextUnit(key);
      const dn = doneCount(k, key), total = L.units.length, pct = Math.round(dn / total * 100);
      const stamped = stampsToday(k, key);
      return '<article class="langcard" style="--accent:' + th.accent + ';--accent-ink:' + th.ink + ';--accent-soft:' + th.soft + ';--chip:' + th.chip + '">' +
        '<div><span class="badge-lang">' + flag(key) + ' ' + esc(L.name) + ' · ' + esc(L.sub) + '</span>' +
        '<h3>' + esc(L.name) + ' 유치원</h3>' +
        '<div class="teacher-line">선생님 ' + esc(t.ko) + ' · ' + (stamped ? '오늘 도장 ✅' : '오늘 아직') + '</div></div>' +
        '<div class="teacher"><img src="' + ART(t.id) + '" alt="' + esc(t.ko) + ' 선생님" data-sid="' + t.id + '"></div>' +
        '<div class="unit-now">' + (dn === total ? '🎓 모든 단원을 마쳤어요!' : '오늘의 추천 · ' + esc(u.title)) +
        '<span>' + esc(L.sections.filter(s => s.id === u.sec).map(s => s.name)[0] || '') + ' · 4스텝 10분</span></div>' +
        '<div class="prog"><span class="bar"><i style="width:' + pct + '%"></i></span><b>' + dn + '/' + total + '단원</b></div>' +
        '<div class="acts">' +
        '<button class="btn primary grow" data-act="lesson" data-lang="' + key + '">▶ 오늘의 10분 수업</button>' +
        '<button class="btn" data-act="curr" data-lang="' + key + '" aria-label="' + esc(L.name) + ' 커리큘럼">📚</button>' +
        '<button class="btn" data-act="teacher" data-lang="' + key + '" aria-label="' + esc(L.name) + ' 선생님 바꾸기">🧑‍🏫</button>' +
        '</div></article>';
    }).join('');
    $$('#langCards [data-act]').forEach(b => b.addEventListener('click', () => {
      const key = b.dataset.lang;
      if (b.dataset.act === 'lesson') startLesson(key, nextUnit(key).id);
      else if (b.dataset.act === 'curr') renderCurriculum(key);
      else openTeacher(key);
    }));

    // 도장판
    const ws = weekStart();
    const names = ['월', '화', '수', '목', '금', '토', '일'];
    $('#stampWeek').innerHTML = names.map((n, i) => {
      const d = new Date(ws); d.setDate(ws.getDate() + i);
      const dk = dkey(d);
      const cnt = stampCount(k, s => s.d === dk);
      const isToday = dk === today();
      return '<div class="stampday' + (isToday ? ' today' : '') + '"><div class="d">' + n + '</div>' +
        '<div class="s' + (cnt ? ' on' : '') + '">' + (cnt ? (cnt > 1 ? '×' + cnt : '⭐') : '') + '</div></div>';
    }).join('');
    $('#statWeek').textContent = countThisWeek(k);
    $('#statMonth').textContent = countThisMonth(k);
    $('#statTotal').textContent = stampCount(k);

    const unpaid = (k.claims || []).filter(c => !c.paid).reduce((a, c) => a + c.coins, 0);
    $('#coinText').textContent = unpaid
      ? '아빠 확인 대기 중인 코인 ' + unpaid + '개 · 도장 1개 = 60코인'
      : '도장을 모아 아빠에게 코인을 받아요 (1개 = 60코인)';

    // 아이별 오늘 현황
    $('#kidToday').innerHTML = KIDS.map(c => {
      const kk = S.kids[c.id];
      const n = LKEYS.filter(l => stampsToday(kk, l)).length;
      return '<div class="adminrow"><span>' + c.face + '</span><span class="nm">' + esc(c.name) + '</span>' +
        LKEYS.map(l => '<span class="tag ' + (stampsToday(kk, l) ? 'ok' : 'no') + '">' + flag(l) + '</span>').join('') +
        '<span class="val">' + n + '/' + LKEYS.length + '</span></div>';
    }).join('');

    // 선생님 미리보기
    $('#teacherMini').innerHTML = LKEYS.map(key => {
      const t = teacherOf(key), L = LANGS[key];
      return '<button class="tcard" data-tlang="' + key + '" aria-pressed="false" aria-label="' + esc(L.name) + ' 선생님 ' + esc(t.ko) + ' 바꾸기">' +
        '<img src="' + ART(t.id) + '" alt="' + esc(t.ko) + '" data-sid="' + t.id + '">' +
        '<b>' + esc(t.ko) + '</b><span>바꾸기</span></button>';
    }).join('');
    $$('#teacherMini .tcard').forEach(b => b.addEventListener('click', () => openTeacher(b.dataset.tlang)));

    // 선생님 그림 로딩 실패 시 기본 스프라이트로
    $$('img[data-sid]').forEach(img => {
      img.addEventListener('error', function () {
        if (this.dataset.fb) return;
        this.dataset.fb = '1';
        this.src = SPRITE(this.dataset.sid);
      });
    });
    paintVoiceNote();
  }

  /* ------------------------------------------------------- 선생님 고르기 */
  let teacherLang = 'en';
  function openTeacher(langKey) {
    teacherLang = langKey;
    const L = LANGS[langKey], cur = kid().teacher[langKey];
    $('#tTitle').textContent = L.name + ' 선생님 고르기';
    $('#tLead').textContent = '‘' + KIDS.filter(c => c.id === S.active)[0].name + '’가 좋아하는 포켓몬을 선생님으로 골라요.';
    $('#tGrid').innerHTML = D.teachers[langKey].map(t =>
      '<button class="tcard" data-tid="' + t.id + '" aria-pressed="' + (t.id === cur) + '">' +
      '<img src="' + ART(t.id) + '" alt="' + esc(t.ko) + '" data-sid="' + t.id + '">' +
      '<b>' + esc(t.ko) + '</b><span>' + (t.id === cur ? '지금 선생님' : '고르기') + '</span></button>'
    ).join('');
    $$('#tGrid .tcard').forEach(b => b.addEventListener('click', () => {
      kid().teacher[langKey] = Number(b.dataset.tid);
      save();
      closeModal('#teacherModal');
      toast(esc(L.name) + ' 선생님이 ' + esc(teacherOf(langKey).ko) + '(으)로 바뀌었어요');
      if (!$('#view-curriculum').classList.contains('hidden')) renderCurriculum(langKey);
      renderHome();
    }));
    $$('#tGrid img[data-sid]').forEach(img => img.addEventListener('error', function () {
      if (this.dataset.fb) return; this.dataset.fb = '1'; this.src = SPRITE(this.dataset.sid);
    }));
    openModal('#teacherModal');
  }
  function openModal(sel) { $(sel).classList.add('open'); }
  function closeModal(sel) { $(sel).classList.remove('open'); }

  /* ------------------------------------------------------------ 커리큘럼 */
  function renderCurriculum(langKey) {
    const L = LANGS[langKey], k = kid(), t = teacherOf(langKey);
    applyTheme(langKey);
    $('#currTitle').textContent = L.name + ' 유치원 커리큘럼';
    $('#currLead').textContent = '전체 ' + L.units.length + '단원 · ' + doneCount(k, langKey) + '단원 완료';
    $('#currBody').innerHTML = L.sections.map(sec => {
      const us = L.units.filter(u => u.sec === sec.id);
      const dn = us.filter(u => (k.done[langKey] || []).indexOf(u.id) >= 0).length;
      return '<div class="sec-head"><b>' + esc(sec.name) + '</b><span>' + esc(sec.hint) + '</span><em>' + dn + '/' + us.length + '</em></div>' +
        us.map(u => {
          const done = (k.done[langKey] || []).indexOf(u.id) >= 0;
          return '<button class="unitrow' + (done ? ' done' : '') + '" data-uid="' + u.id + '">' +
            '<span class="g">' + esc(u.glyph.length > 3 ? u.glyph.slice(0, 3) : u.glyph) + '</span>' +
            '<span class="t"><b>' + esc(u.title) + '</b><span>' + esc(u.word) + ' · ' + esc(u.wordKo) + '</span></span>' +
            '<span class="st">' + (done ? '✅ 완료' : '▶ 시작') + '</span></button>';
        }).join('');
    }).join('');
    $$('#currBody .unitrow').forEach(b => b.addEventListener('click', () => startLesson(langKey, b.dataset.uid)));
    show('curriculum');
  }

  /* --------------------------------------------------------------- 수업 */
  let LS = null; // lesson state
  const STEP_NAMES = ['① 소리 듣기', '② 따라 쓰기', '③ 소리 듣고 맞히기', '④ 복습 미니게임 & 도장'];

  function startLesson(langKey, unitId) {
    const L = LANGS[langKey];
    const idx = Math.max(0, L.units.findIndex(u => u.id === unitId));
    LS = { lang: langKey, idx, step: 1, quizOk: false, gameRound: 0, gameNeed: 3, gameTarget: null, ink: 0, tries: 0 };
    applyTheme(langKey);
    renderLesson();
    show('lesson');
  }
  function unit() { return LANGS[LS.lang].units[LS.idx]; }
  function renderLessonHeader() {
    const L = LANGS[LS.lang], t = teacherOf(LS.lang);
    $('#lessonWho').innerHTML = '<img src="' + ART(t.id) + '" alt="" data-sid="' + t.id + '">' +
      '<div><b>' + esc(L.name) + ' · ' + esc(t.ko) + ' 선생님</b><span>' + esc(unit().title) + '</span></div>';
    const img = $('#lessonWho img');
    img.addEventListener('error', function () { if (!this.dataset.fb) { this.dataset.fb = '1'; this.src = SPRITE(this.dataset.sid); } });
    $('#steps').innerHTML = [1, 2, 3, 4].map(i =>
      '<span class="seg ' + (i < LS.step ? 'done' : i === LS.step ? 'now' : '') + '"><i></i></span>').join('');
    $('#stepName').textContent = STEP_NAMES[LS.step - 1];
    $('#stepCount').textContent = LS.step + ' / 4';
    $('#btnPrev').disabled = LS.step === 1;
    const nx = $('#btnNext');
    nx.textContent = LS.step === 4 ? '도장 받기 🎉' : '다음 →';
    nx.disabled = (LS.step === 3 && !LS.quizOk);
  }

  function tonePath(n) {
    const P = {
      1: 'M2 9 L42 9',
      2: 'M2 21 L14 16 L26 12 L42 5',
      3: 'M2 13 Q12 27 24 19 T42 11',
      4: 'M2 5 L14 10 L42 24'
    };
    return P[n] || P[1];
  }

  function renderStage() {
    const u = unit(), L = LANGS[LS.lang];
    const st = $('#stage');
    if (LS.step === 1) {
      let html = '<div class="kicker">' + esc(L.sections.filter(s => s.id === u.sec).map(s => s.name)[0] || L.name) + '</div>' +
        '<h2>' + esc(u.title) + '</h2>' +
        '<div class="glyphbox"><div class="glyph ' + (u.glyph.length > 8 ? 'long' : u.glyph.length > 3 ? 'mid' : '') + '">' + esc(u.glyph) + '</div>' +
        '<div class="meaning">' + esc(u.word) + ' · ' + esc(u.wordKo) + '</div></div>' +
        '<div class="speakrow">' +
        '<button class="btn primary" data-play="word" data-rate="1">🔊 발음 듣기</button>' +
        '<button class="btn" data-play="word" data-rate="0.7">🐢 느리게 0.7x</button>' +
        '</div>';
      if (u.toneDemo) {
        html += '<div class="tones">' + u.toneDemo.map(t =>
          '<div class="tone"><svg viewBox="0 0 44 28" aria-hidden="true"><path d="' + tonePath(t.n) + '" fill="none" stroke="' + L.theme.accent + '" stroke-width="3" stroke-linecap="round"/></svg>' +
          '<span class="py">' + esc(t.py) + '</span><span class="ch">' + esc(t.ch) + '</span>' +
          '<span class="ko">' + t.n + '성 · ' + esc(t.ko) + '<br>' + esc(t.path) + '</span>' +
          '<button class="btn small" data-tone="' + esc(t.py) + '">🔊</button></div>').join('') + '</div>';
      }
      html += '<div class="sentbox"><div class="en">' + esc(u.sent) + '</div><div class="ko">' + esc(u.sentKo) + '</div>' +
        '<div class="speakrow" style="margin-top:8px;justify-content:flex-start">' +
        '<button class="btn small" data-play="sent" data-rate="1">🔊 문장 듣기</button>' +
        '<button class="btn small" data-play="sent" data-rate="0.7">🐢 느리게</button></div></div>' +
        '<div class="extras">' + (u.extras || []).map(x => '<button class="chip" data-word="' + esc(x.split(' ')[0]) + '">🔈 ' + esc(x) + '</button>').join('') + '</div>';
      st.innerHTML = html;
      $$('#stage [data-play]').forEach(b => b.addEventListener('click', () => {
        speak(b.dataset.play === 'word' ? u.word : u.sent, LS.lang, Number(b.dataset.rate));
      }));
      $$('#stage [data-word]').forEach(b => b.addEventListener('click', () => speak(b.dataset.word, LS.lang, 0.9)));
      $$('#stage [data-tone]').forEach(b => b.addEventListener('click', () => speak(b.dataset.tone, LS.lang, 0.8)));
      setTimeout(() => speak(u.word, LS.lang, 1), 420);
    } else if (LS.step === 2) {
      st.innerHTML = '<div class="kicker">따라 쓰기</div><h2>' + esc(u.glyph.length > 6 ? u.glyph.slice(0, 6) + '…' : u.glyph) + ' 를 손가락으로 따라 써요</h2>' +
        '<div class="canvaswrap" id="traceWrap"><canvas class="base" id="traceBase"></canvas><canvas class="ink" id="traceInk" aria-label="따라 쓰기 칸"></canvas>' +
        '<div class="hint">점선 글자를 따라 그려 보세요</div></div>' +
        '<div class="tracebar"><button class="btn" id="btnSpeakWord">🔊 발음</button>' +
        '<button class="btn" id="btnClearTrace">🧽 지우기</button>' +
        '<button class="btn primary" id="btnTraceDone">✍️ 다 썼어요</button></div>';
      setupTrace(u);
      $('#btnSpeakWord').addEventListener('click', () => speak(u.word, LS.lang, 0.75));
      $('#btnClearTrace').addEventListener('click', () => { LS.ink = 0; clearInk(); });
      $('#btnTraceDone').addEventListener('click', () => {
        if (LS.ink < 40) { toast('조금만 더 따라 써 볼까요? ✍️'); return; }
        LS.step = 3; LS.quizOk = false; renderLesson();
      });
      setTimeout(() => speak(u.word, LS.lang, 0.8), 350);
    } else if (LS.step === 3) {
      const q = buildQuiz(u);
      st.innerHTML = '<div class="kicker">소리 듣고 맞히기</div><h2>들려주는 말과 맞는 카드를 골라요</h2>' +
        '<div class="speakrow"><button class="btn primary" id="btnQuizPlay">🔊 다시 듣기</button>' +
        '<button class="btn" id="btnQuizSlow">🐢 느리게</button></div>' +
        '<div class="quizq">' + esc(q.prompt) + '</div>' +
        '<div class="options" id="quizOpts">' + q.options.map(o =>
          '<button class="opt" data-val="' + esc(o.value) + '">' + esc(o.label) +
          (o.sub ? '<small>' + esc(o.sub) + '</small>' : '') + '</button>').join('') + '</div>' +
        '<div class="feedback" id="quizFb">잘 듣고 골라 보세요</div>';
      $('#btnQuizPlay').addEventListener('click', () => speak(q.audio, LS.lang, 1));
      $('#btnQuizSlow').addEventListener('click', () => speak(q.audio, LS.lang, 0.65));
      $$('#quizOpts .opt').forEach(b => b.addEventListener('click', () => {
        const ok = b.dataset.val === q.answer;
        const fb = $('#quizFb');
        if (ok) {
          $$('#quizOpts .opt').forEach(x => x.classList.remove('wrong'));
          b.classList.add('correct');
          fb.className = 'feedback ok';
          fb.textContent = '정답이에요! 👏 ' + q.reveal;
          LS.quizOk = true;
          $('#btnNext').disabled = false;
          speak(q.audio, LS.lang, 0.9);
        } else {
          b.classList.add('wrong');
          setTimeout(() => b.classList.remove('wrong'), 500);
          LS.tries++;
          fb.className = 'feedback no';
          fb.textContent = '다시 들어 볼까요? 🎧';
        }
      }));
      setTimeout(() => speak(q.audio, LS.lang, 1), 450);
    } else {
      renderGame();
    }
  }

  function buildQuiz(u) {
    const L = LANGS[LS.lang];
    const sibs = L.units.filter(x => x.sec === u.sec && x.id !== u.id);
    const glyphMode = !u.toneDemo && !u.q && sibs.every(x => x.glyph.length <= 2) && u.glyph.length <= 2;
    let options, answer, audio = u.word, prompt, reveal;
    if (u.toneDemo) {
      const t = u.toneDemo[Math.floor(Math.random() * u.toneDemo.length)];
      audio = t.py; answer = t.n + '성';
      options = [1, 2, 3, 4].map(n => ({ value: n + '성', label: n + '성', sub: n === 1 ? '높게 평평' : n === 2 ? '올라가며' : n === 3 ? '내려갔다 올라오며' : '뚝 떨어지며' }));
      prompt = '들려주는 소리는 몇 성일까요?';
      reveal = t.py + ' (' + t.ch + ') ' + t.n + '성';
    } else if (u.q) {
      answer = u.q.answer; audio = u.q.audio || u.word;
      const pool = shuffle(u.q.options.filter(x => x !== answer)).slice(0, 3);
      options = shuffle([answer].concat(pool)).map(v => ({ value: v, label: v }));
      prompt = '들려주는 낱말이 시작하는 글자를 골라요';
      reveal = audio + ' → ' + answer;
    } else if (glyphMode) {
      answer = u.glyph; audio = u.word;
      const pool = shuffle(sibs.map(x => x.glyph).filter(v => v !== answer)).slice(0, 3);
      options = shuffle([answer].concat(pool)).map(v => {
        const s = L.units.find(x => x.glyph === v);
        return { value: v, label: v, sub: s ? s.word : '' };
      });
      prompt = '들려주는 낱말의 첫 글자를 골라요';
      reveal = u.word + ' → ' + answer;
    } else {
      answer = u.word; audio = u.word;
      const pool = shuffle(sibs.map(x => x.word).filter(v => v !== answer)).slice(0, 3);
      options = shuffle([answer].concat(pool)).map(v => {
        const s = L.units.find(x => x.word === v);
        return { value: v, label: v, sub: s ? s.wordKo : '' };
      });
      prompt = '들려주는 말과 똑같은 카드를 골라요';
      reveal = u.word + ' · ' + u.wordKo;
    }
    return { options, answer, audio, prompt, reveal };
  }
  function shuffle(a) {
    const r = a.slice();
    for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); const t = r[i]; r[i] = r[j]; r[j] = t; }
    return r;
  }

  function renderGame() {
    const L = LANGS[LS.lang], u = unit();
    if (LS.gameRound >= LS.gameNeed) { finishLesson(); return; }
    const sibs = L.units.filter(x => x.id !== u.id);
    const sameSec = sibs.filter(x => x.sec === u.sec);
    const pool = shuffle(sameSec.length >= 3 ? sameSec : sibs).slice(0, 3);
    if (!LS.gameTarget) LS.gameTarget = u;
    const target = u;
    const cards = shuffle([target].concat(pool)).map(x => ({ id: x.id, word: x.word, sub: x.wordKo, glyph: x.glyph }));
    $('#stage').innerHTML = '<div class="kicker">복습 미니게임 · ' + (LS.gameRound + 1) + '/' + LS.gameNeed + '</div>' +
      '<h2>소리를 듣고 같은 카드를 빠르게 찾아요</h2>' +
      '<div class="gamebar">' + [0, 1, 2].map(i => '<i class="' + (i < LS.gameRound ? 'on' : '') + '"></i>').join('') + '</div>' +
      '<div class="speakrow"><button class="btn primary" id="btnGamePlay">🔊 다시 듣기</button></div>' +
      '<div class="gamecards" id="gameCards" style="margin-top:12px">' + cards.map(c =>
        '<button class="gamecard" data-gid="' + c.id + '">' + esc(c.word) + '<small>' + (c.glyph !== c.word ? esc(c.glyph) + ' · ' : '') + esc(c.sub) + '</small></button>').join('') + '</div>' +
      '<div class="feedback" id="gameFb">' + LS.gameRound + '/' + LS.gameNeed + ' 정답</div>';
    $('#btnGamePlay').addEventListener('click', () => speak(target.word, LS.lang, 0.95));
    $$('#gameCards .gamecard').forEach(b => b.addEventListener('click', () => {
      if (b.dataset.gid === target.id) {
        b.classList.add('good');
        LS.gameRound++;
        if (LS.gameRound >= LS.gameNeed) {
          $('#gameFb').className = 'feedback ok';
          $('#gameFb').textContent = '3문제 모두 맞혔어요! 🎉';
          setTimeout(finishLesson, 620);
        } else {
          setTimeout(() => { renderGame(); }, 480);
        }
      } else {
        b.classList.add('bad');
        setTimeout(() => b.classList.remove('bad'), 480);
        $('#gameFb').className = 'feedback no';
        $('#gameFb').textContent = '다시 들어 볼까요? 🎧';
      }
    }));
    setTimeout(() => speak(target.word, LS.lang, 0.95), 420);
  }

  /* --------------------------------------------------------- 따라 쓰기 */
  let inkCtx = null, baseCtx = null;
  function setupTrace(u) {
    const wrap = $('#traceWrap');
    const base = $('#traceBase'), ink = $('#traceInk');
    const w = wrap.clientWidth || 320;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    [base, ink].forEach(c => { c.width = Math.round(w * dpr); c.height = Math.round(w * dpr); });
    [base, ink].forEach(c => {
      c.style.position = 'absolute'; c.style.inset = '0'; c.style.width = '100%'; c.style.height = '100%';
    });
    baseCtx = base.getContext('2d');
    inkCtx = ink.getContext('2d');
    [baseCtx, inkCtx].forEach(ctx => { ctx.setTransform(dpr, 0, 0, dpr, 0, 0); });
    baseCtx.clearRect(0, 0, w, w);

    // 학습지 칸 (가로·세로·대각선 보조선)
    baseCtx.strokeStyle = 'rgba(150,130,110,.18)';
    baseCtx.lineWidth = 1;
    baseCtx.setLineDash([5, 5]);
    baseCtx.beginPath();
    baseCtx.moveTo(0, w / 2); baseCtx.lineTo(w, w / 2);
    baseCtx.moveTo(w / 2, 0); baseCtx.lineTo(w / 2, w);
    baseCtx.moveTo(0, 0); baseCtx.lineTo(w, w);
    baseCtx.moveTo(w, 0); baseCtx.lineTo(0, w);
    baseCtx.stroke();
    baseCtx.setLineDash([]);

    // 점선 글자
    const text = String(u.glyph).length > 8 ? String(u.glyph).slice(0, 8) : String(u.glyph);
    let size = w * 0.72;
    if (text.length > 2) size = w * (text.length > 5 ? 0.30 : 0.44);
    baseCtx.font = '900 ' + size + 'px "Apple SD Gothic Neo", "Noto Sans KR", sans-serif';
    baseCtx.textAlign = 'center';
    baseCtx.textBaseline = 'middle';
    baseCtx.fillStyle = 'rgba(90,74,56,.17)';
    baseCtx.strokeStyle = 'rgba(90,74,56,.38)';
    baseCtx.lineWidth = 2;
    baseCtx.setLineDash([7, 7]);
    baseCtx.strokeText(text, w / 2, w / 2 + size * 0.02);
    baseCtx.fillText(text, w / 2, w / 2 + size * 0.02);
    baseCtx.setLineDash([]);

    // 그리기
    let drawing = false, lx = 0, ly = 0;
    const pos = e => {
      const r = ink.getBoundingClientRect();
      const p = e.touches ? e.touches[0] : e;
      return { x: p.clientX - r.left, y: p.clientY - r.top };
    };
    const down = e => { e.preventDefault(); drawing = true; const p = pos(e); lx = p.x; ly = p.y; dot(p); };
    const move = e => {
      if (!drawing) return;
      e.preventDefault();
      const p = pos(e);
      inkCtx.strokeStyle = '#3C6FB0';
      inkCtx.lineWidth = Math.max(5, w * 0.026);
      inkCtx.lineCap = 'round';
      inkCtx.lineJoin = 'round';
      inkCtx.beginPath();
      inkCtx.moveTo(lx, ly); inkCtx.lineTo(p.x, p.y); inkCtx.stroke();
      LS.ink += Math.hypot(p.x - lx, p.y - ly);
      lx = p.x; ly = p.y;
    };
    const up = () => { drawing = false; };
    const dot = p => {
      inkCtx.fillStyle = '#3C6FB0';
      inkCtx.beginPath();
      inkCtx.arc(p.x, p.y, Math.max(3, w * 0.014), 0, Math.PI * 2);
      inkCtx.fill();
      LS.ink += 6;
    };
    ink.addEventListener('pointerdown', down);
    ink.addEventListener('pointermove', move);
    ink.addEventListener('pointerup', up);
    ink.addEventListener('pointerleave', up);
    ink.addEventListener('pointercancel', up);
    window.__clearInk = () => { inkCtx.clearRect(0, 0, w, w); };
  }
  function clearInk() { if (window.__clearInk) window.__clearInk(); }

  function renderLesson() {
    renderLessonHeader();
    renderStage();
  }

  /* ---------------------------------------------------- 수업 완료 · 도장 */
  function finishLesson() {
    const k = kid(), langKey = LS.lang, u = unit();
    const dn = k.done[langKey] || (k.done[langKey] = []);
    if (dn.indexOf(u.id) < 0) dn.push(u.id);
    let newStamp = false;
    if (!stampsToday(k, langKey)) {
      k.stamps.push({ d: today(), lang: langKey, unit: u.id, at: Date.now() });
      newStamp = true;
    }
    save();
    showStamp(langKey, u, newStamp);
  }

  function showStamp(langKey, u, isNew) {
    const L = LANGS[langKey];
    $('#stampTitle').textContent = isNew ? '🎉 오늘의 도장 쾅!' : '🎉 복습 도장!';
    $('#stampSub').textContent = L.name + ' · ' + u.title + ' 완료 · 선생님 ' + teacherOf(langKey).ko;
    $('#coinBadge').textContent = isNew ? '도장 획득! 아빠에게 60코인 받기 🪙' : '이미 오늘 도장을 받았어요 · 내일 또 만나요!';
    $('#btnClaimCoin').disabled = !isNew;
    const ov = $('#stampOverlay');
    ov.classList.add('open');
    const blob = $('#stampBlob');
    blob.className = 'blob';
    void blob.offsetWidth;
    blob.className = 'blob thud';
    confetti();
    speak(isNew ? 'Well done!' : 'Good job!', langKey, 0.95);
    const claim = $('#btnClaimCoin');
    claim.onclick = () => {
      const k = kid();
      k.claims.push({ at: Date.now(), d: today(), coins: COIN_PER_STAMP, lang: langKey, unit: u.id, paid: false });
      save();
      claim.disabled = true;
      $('#coinBadge').textContent = '🪙 60코인 청구 완료! 아빠 PIN 메뉴에서 확인해요';
      toast('아빠에게 60코인을 청구했어요 🪙');
    };
    $('#btnStampDone').onclick = () => {
      ov.classList.remove('open');
      renderHome();
      show('home');
    };
  }
  function confetti() {
    const c = $('#confetti');
    const colors = ['#FF7C66', '#FFC96B', '#7BC8A4', '#7FA8E8', '#F095AE'];
    c.innerHTML = '';
    for (let i = 0; i < 22; i++) {
      const el = document.createElement('i');
      el.style.left = Math.random() * 100 + '%';
      el.style.background = colors[i % colors.length];
      el.style.animationDelay = (Math.random() * 0.5) + 's';
      el.style.transform = 'rotate(' + Math.random() * 180 + 'deg)';
      c.appendChild(el);
    }
  }

  /* ------------------------------------------------------------ 아빠 PIN */
  let pinBuf = '', dadTimer = null;
  function openPin() {
    pinBuf = '';
    paintPin();
    openModal('#pinModal');
  }
  function paintPin() {
    $('#pinDots').innerHTML = [0, 1, 2, 3].map(i => '<i class="' + (i < pinBuf.length ? 'on' : '') + '"></i>').join('');
  }
  function buildPad() {
    const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '⌫', '0', '✓'];
    $('#pinPad').innerHTML = keys.map(k => '<button data-k="' + k + '">' + k + '</button>').join('');
    $$('#pinPad button').forEach(b => b.addEventListener('click', () => {
      const k = b.dataset.k;
      if (k === '⌫') pinBuf = pinBuf.slice(0, -1);
      else if (k === '✓') return submitPin();
      else if (pinBuf.length < 4) pinBuf += k;
      paintPin();
      if (pinBuf.length === 4) setTimeout(submitPin, 120);
    }));
  }
  function submitPin() {
    if (pinBuf === PIN) {
      closeModal('#pinModal');
      renderDad();
      show('dad');
      startDadLock();
    } else {
      pinBuf = '';
      paintPin();
      toast('PIN이 달라요. 다시 눌러 주세요.');
    }
  }
  function startDadLock() {
    stopDadLock();
    dadTimer = setTimeout(() => { toast('2분이 지나 관리 메뉴를 잠갔어요 🔒'); show('home'); renderHome(); }, 120000);
  }
  function stopDadLock() { if (dadTimer) { clearTimeout(dadTimer); dadTimer = null; } }

  /* ----------------------------------------------------------- 아빠 관리 */
  let dadKid = 'first';
  function renderDad() {
    const k = S.kids[dadKid];
    const c = KIDS.filter(x => x.id === dadKid)[0];
    const unpaid = (k.claims || []).filter(x => !x.paid);
    $('#dadBody').innerHTML =
      '<div class="kidtab" role="group" aria-label="아이 선택">' + KIDS.map(x =>
        '<button data-dkid="' + x.id + '" aria-pressed="' + (x.id === dadKid) + '">' + x.face + ' ' + esc(x.name) + '</button>').join('') + '</div>' +

      '<div class="panel"><h4>📅 오늘 완료 (' + esc(c.name) + ')</h4>' +
      LKEYS.map(l => {
        const L = LANGS[l];
        const ok = stampsToday(k, l);
        return '<div class="adminrow">' + flag(l) + '<span class="nm">' + esc(L.name) + ' · ' +
          esc(teacherOfFor(k, l).ko) + ' 선생님</span><span class="tag ' + (ok ? 'ok' : 'no') + '">' +
          (ok ? '✅ 완료' : '⏳ 아직') + '</span></div>';
      }).join('') +
      '<p class="muted" style="margin:8px 0 0">도장 1개 = 60코인 · 오늘은 ' + LKEYS.filter(l => stampsToday(k, l)).length + '개 언어를 마쳤어요.</p></div>' +

      '<div class="panel"><h4>📈 언어별 진도율</h4>' +
      LKEYS.map(l => {
        const L = LANGS[l], dn = doneCount(k, l), total = L.units.length;
        const pct = Math.round(dn / total * 100);
        return '<div style="margin:8px 0"><div style="display:flex;justify-content:space-between;font-size:.78rem;font-weight:800">' +
          '<span>' + flag(l) + ' ' + esc(L.name) + '</span><span>' + dn + '/' + total + ' · ' + pct + '%</span></div>' +
          '<div style="height:9px;border-radius:999px;background:#F1EADD;overflow:hidden;margin-top:5px">' +
          '<i style="display:block;height:100%;width:' + pct + '%;background:' + L.theme.accent + ';border-radius:999px"></i></div></div>';
      }).join('') + '</div>' +

      '<div class="panel"><h4>⭐ 도장 현황</h4><div class="stats">' +
      '<div class="stat"><b>' + countThisWeek(k) + '</b><span>이번 주</span></div>' +
      '<div class="stat"><b>' + countThisMonth(k) + '</b><span>이번 달</span></div>' +
      '<div class="stat"><b>' + stampCount(k) + '</b><span>전체</span></div></div>' +
      '<div class="muted" style="margin-top:10px">최근 도장: ' + (stampsOf(k).slice(-3).reverse().map(s =>
        esc(s.d) + ' ' + (LANGS[s.lang] ? esc(LANGS[s.lang].name) : '')).join(' · ') || '아직 없음') + '</div></div>' +

      '<div class="panel"><h4>🪙 코인 청구</h4>' +
      (unpaid.length
        ? unpaid.map(cl => '<div class="adminrow">' + flag(cl.lang) +
          '<span class="nm">' + esc(cl.d) + ' 도장</span><span class="val">' + cl.coins + '코인</span>' +
          '<button class="btn small" data-paid="' + cl.at + '">지급 완료</button></div>').join('')
        : '<p class="muted" style="margin:0">청구된 코인이 없어요.</p>') +
      '<p class="muted" style="margin:8px 0 0">아이가 도장을 받은 뒤 ‘60코인 받기’를 누르면 여기에 쌓여요. ‘지급 완료’를 누르면 목록에서 내려가요.</p></div>' +

      '<div class="panel"><h4>🧹 초기화</h4>' +
      '<div class="adminrow"><span class="nm">' + esc(c.name) + ' 진도·도장 모두 초기화</span>' +
      '<button class="btn small danger" data-reset="all">초기화</button></div>' +
      LKEYS.map(l => '<div class="adminrow"><span class="nm">' + esc(LANGS[l].name) + ' 진도만 초기화</span>' +
        '<button class="btn small" data-resetlang="' + l + '">초기화</button></div>').join('') +
      '<p class="muted" style="margin:8px 0 0">버튼을 한 번 누르면 확인 상태가 되고, 한 번 더 누르면 지워집니다.</p></div>';

    $$('#dadBody [data-dkid]').forEach(b => b.addEventListener('click', () => { dadKid = b.dataset.dkid; renderDad(); }));
    $$('#dadBody [data-paid]').forEach(b => b.addEventListener('click', () => {
      const cl = S.kids[dadKid].claims.find(x => String(x.at) === b.dataset.paid);
      if (cl) { cl.paid = true; save(); renderDad(); toast('지급 완료로 표시했어요'); }
    }));
    $$('#dadBody [data-resetlang]').forEach(b => b.addEventListener('click', () => {
      const kk = S.kids[dadKid], l = b.dataset.resetlang;
      if (b.dataset.armed !== '1') {
        b.dataset.armed = '1'; b.textContent = '정말?'; b.classList.add('danger');
        setTimeout(() => { if (b.isConnected) { b.dataset.armed = ''; b.textContent = '초기화'; } }, 3000);
        return;
      }
      kk.done[l] = [];
      kk.stamps = kk.stamps.filter(s => s.lang !== l);
      save(); renderDad(); toast(LANGS[l].name + ' 진도를 초기화했어요');
    }));
    $$('#dadBody [data-reset]').forEach(b => b.addEventListener('click', () => {
      const kk = S.kids[dadKid];
      if (b.dataset.armed !== '1') {
        b.dataset.armed = '1'; b.textContent = '정말 지울까요?';
        setTimeout(() => { if (b.isConnected) { b.dataset.armed = ''; b.textContent = '초기화'; } }, 3000);
        return;
      }
      S.kids[dadKid] = blankKid(dadKid);
      S.kids[dadKid].teacher = Object.assign({}, kk.teacher);
      save(); renderDad(); toast('진도와 도장을 모두 초기화했어요');
    }));
  }
  function teacherOfFor(k, lang) {
    const t = D.teachers[lang].find(x => x.id === k.teacher[lang]);
    return t || D.teachers[lang][0];
  }

  /* --------------------------------------------------------------- 시작 */
  function bind() {
    $('#btnDad').addEventListener('click', openPin);
    $('#pinCancel').addEventListener('click', () => closeModal('#pinModal'));
    $('#pinModal').addEventListener('click', e => { if (e.target.id === 'pinModal') closeModal('#pinModal'); });
    $('#tClose').addEventListener('click', () => closeModal('#teacherModal'));
    $('#teacherModal').addEventListener('click', e => { if (e.target.id === 'teacherModal') closeModal('#teacherModal'); });
    $('#btnLessonBack').addEventListener('click', () => { renderHome(); show('home'); });
    $('#btnLessonList').addEventListener('click', () => renderCurriculum(LS.lang));
    $('#btnCurrBack').addEventListener('click', () => { renderHome(); show('home'); });
    $('#btnCurrTeacher').addEventListener('click', () => openTeacher(currentCurrLang));
    $('#btnDadBack').addEventListener('click', () => { renderHome(); show('home'); });
    $('#btnDadLock').addEventListener('click', () => { show('home'); renderHome(); toast('관리 메뉴를 잠갔어요 🔒'); });
    $('#btnPrev').addEventListener('click', () => {
      if (!LS) return;
      if (LS.step === 1) return;
      LS.step -= 1; LS.quizOk = LS.step > 3; renderLesson();
    });
    $('#btnNext').addEventListener('click', () => {
      if (!LS) return;
      if (LS.step === 4) {
        if (LS.gameRound < LS.gameNeed) { toast('복습 미니게임을 먼저 끝내요 🎮'); return; }
        finishLesson(); return;
      }
      if (LS.step === 3 && !LS.quizOk) return;
      LS.step += 1;
      if (LS.step === 4) { LS.gameRound = 0; LS.gameTarget = null; }
      renderLesson();
    });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeModal('#teacherModal'); if (!$('#view-dad').classList.contains('hidden')) { show('home'); renderHome(); } } });
    buildPad();
    if ('serviceWorker' in navigator) {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js').catch(() => {});
      });
    }
  }
  let currentCurrLang = 'en';
  const _renderCurriculum = renderCurriculum;
  renderCurriculum = function (l) { currentCurrLang = l; return _renderCurriculum(l); };

  bind();
  renderHome();
})();
