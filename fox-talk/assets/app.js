/* Fox Talk · app */
(function () {
  'use strict';

  var D = window.FT_DATA, SC = window.FT_SCENES, ART = window.FT_ART;
  var $ = function (id) { return document.getElementById(id); };
  var view = $('view');

  var LS = {
    settings: 'foxtalk.settings.v1',
    phrases: 'foxtalk.phrases.v1',
    kids: 'foxtalk.kids.v1'
  };

  var S = {
    lang: 'en',
    view: 'talk',
    session: null,
    study: { topicId: null, mode: '', uCat: 0, bundleId: null, practiced: {}, score: {}, quiz: null, cur: null },
    kids: { cat: 0, idx: 0 },
    notesFilter: 'all',
    exam: null,
    examOpts: { topics: [], level: { opic: 'mid', sjpt: 'mid', tsc: 'mid' } },
    settings: {
      key: '', model: 'gemini-3.5-flash-lite', rate: 1, showReading: true, showKr: true,
      voiceEn: '', voiceJa: '', voiceZh: '', micMode: 'speech', serverAi: true
    },
    phrases: [],
    kidStars: 0, kidDone: {},
    serverStatus: '',
    busy: false
  };

  function load() {
    try {
      var s = JSON.parse(localStorage.getItem(LS.settings) || '{}');
      Object.keys(S.settings).forEach(function (k) { if (s[k] !== undefined) S.settings[k] = s[k]; });
      S.phrases = JSON.parse(localStorage.getItem(LS.phrases) || '[]');
      var k = JSON.parse(localStorage.getItem(LS.kids) || '{}');
      S.kidStars = k.stars || 0; S.kidDone = k.done || {};
    } catch (e) { /* ignore */ }
    if (S.settings.serverAi === undefined) S.settings.serverAi = true;
  }
  function saveSettings() { try { localStorage.setItem(LS.settings, JSON.stringify(S.settings)); } catch (e) {} }
  function savePhrases() { try { localStorage.setItem(LS.phrases, JSON.stringify(S.phrases)); } catch (e) {} }
  function saveKids() { try { localStorage.setItem(LS.kids, JSON.stringify({ stars: S.kidStars, done: S.kidDone })); } catch (e) {} }

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function topicById(id) { for (var i = 0; i < D.topics.length; i++) if (D.topics[i].id === id) return D.topics[i]; return null; }
  function langName() { return S.lang === 'en' ? 'English' : S.lang === 'zh' ? '中文' : '日本語'; }
  function tutorName() { return S.lang === 'en' ? 'Emma' : S.lang === 'zh' ? '小雨' : 'みか'; }
  function ttsLang() { return S.lang === 'ja' ? 'ja-JP' : S.lang === 'zh' ? 'zh-CN' : 'en-US'; }
  function langCode(l) { return l === 'ja' ? 'ja-JP' : l === 'zh' ? 'zh-CN' : l === 'ko' ? 'ko-KR' : 'en-US'; }
  function voiceKey() { return S.lang === 'ja' ? 'voiceJa' : S.lang === 'zh' ? 'voiceZh' : 'voiceEn'; }
  /* 언어별 문장·읽기 꺼내기 — 콘텐츠는 {en, ja, jaR, kr, zh, zhP, zhK} 한 덩어리로 들고 있다 */
  function pickTxt(o) { return o ? (o[S.lang] || o.en || '') : ''; }
  function pickRd(o) {
    if (!o) return '';
    if (S.lang === 'ja') return o.jaR || o.r || '';
    if (S.lang === 'zh') return (o.zhP || o.r || '') + (o.zhK ? ' · ' + o.zhK : '');
    return '';
  }
  function cssLang() { return S.lang === 'ja' ? 'ja' : S.lang === 'zh' ? 'zh' : 'en'; }
  function langFlag() { return S.lang === 'en' ? '🇺🇸' : S.lang === 'zh' ? '🇨🇳' : '🇯🇵'; }
  function sayText(x) { if (!x) return ''; return S.lang === 'zh' ? (x.zh || x[0]) : S.lang === 'ja' ? (x[1] || x[0]) : x[0]; }
  function sayKr(x) { return x ? (x[2] || '') : ''; }
  function sayRd(x) {
    if (!x) return '';
    if (S.lang === 'zh') return x.rd || ((x.zhP || '') + (x.zhK ? ' · ' + x.zhK : ''));
    if (S.lang === 'ja') return x.jaR || '';
    return '';
  }
  function joinSpeak(base, chunk) {
    base = base || '';
    if (!base) return chunk;
    if (S.lang === 'en') return base + (/\s$/.test(base) ? '' : ' ') + chunk;
    return base + chunk;
  }
  function catOf(id) { return ({ business: '비즈니스', meeting: '비즈니스', battery: '비즈니스', phonecall: '비즈니스' }[id]) || (['smalltalk', 'stock', 'free', 'hobby', 'family'].indexOf(id) >= 0 ? '일상' : '여행'); }
  function sceneOf(id) { return SC[id] || SC.free; }

  function toast(msg, kind) {
    var w = $('toastWrap');
    var el = document.createElement('div');
    el.className = 'toast ' + (kind || '');
    el.textContent = msg;
    w.appendChild(el);
    setTimeout(function () { el.style.opacity = '0'; el.style.transition = 'opacity .3s'; }, 2600);
    setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 3000);
  }

  /* ================= TTS ================= */
  var voices = [];
  function refreshVoices() {
    if (!('speechSynthesis' in window)) return;
    voices = speechSynthesis.getVoices() || [];
  }
  if ('speechSynthesis' in window) {
    refreshVoices();
    speechSynthesis.onvoiceschanged = refreshVoices;
  }
  function pickVoice() {
    var want = S.settings[voiceKey()];
    var prefix = S.lang === 'ja' ? 'ja' : S.lang === 'zh' ? 'zh' : 'en';
    var list = voices.filter(function (v) { return v.lang && v.lang.toLowerCase().indexOf(prefix) === 0; });
    if (!list.length) return null;
    if (want) { for (var i = 0; i < list.length; i++) if (list[i].name === want) return list[i]; }
    var rank = S.lang === 'ja'
      ? [/google.*日本語/i, /google/i, /nanami/i, /kyoko/i, /o-?ren/i, /haruka/i, /siri/i]
      : S.lang === 'zh'
        ? [/google.*普通话/i, /google.*中文/i, /google/i, /ting-?ting/i, /meijia/i, /sinji/i, /siri/i]
        : [/google us english/i, /google/i, /samantha/i, /aria/i, /jenny/i, /siri/i];
    for (var r = 0; r < rank.length; r++) {
      for (var j = 0; j < list.length; j++) if (rank[r].test(list[j].name)) return list[j];
    }
    return list[0];
  }
  var speakingNodes = [];
  function setSpeaking(on) {
    document.querySelectorAll('.stage-tutor').forEach(function (n) { n.classList.toggle('speaking', on); });
    var badge = document.querySelector('.live-badge');
    if (badge) badge.classList.toggle('on', on);
    document.querySelectorAll('.tool.play').forEach(function (b) { b.classList.remove('playing'); });
  }
  function speak(text, opts) {
    opts = opts || {};
    if (!text) return;
    if (!('speechSynthesis' in window)) { toast('이 브라우저는 음성 재생을 지원하지 않아요.'); return; }
    try { speechSynthesis.cancel(); } catch (e) {}
    var u = new SpeechSynthesisUtterance(text);
    u.lang = opts.lang ? langCode(opts.lang) : ttsLang();
    if (opts.lang) {
      var saveLang = S.lang; S.lang = opts.lang; var vv = pickVoice(); S.lang = saveLang;
      if (vv) u.voice = vv;
    } else {
      var v = pickVoice(); if (v) u.voice = v;
    }
    u.rate = typeof opts.rate === 'number' ? opts.rate : Number(S.settings.rate) || 1;
    u.onstart = function () { setSpeaking(true); if (opts.btn) { opts.btn.classList.add('playing'); } if (opts.onstart) opts.onstart(); };
    u.onend = function () { setSpeaking(false); if (opts.btn) opts.btn.classList.remove('playing'); if (opts.onend) opts.onend(); };
    u.onerror = function () { setSpeaking(false); if (opts.btn) opts.btn.classList.remove('playing'); if (opts.onerror) opts.onerror(); };
    speechSynthesis.speak(u);
  }
  function stopSpeak() { try { speechSynthesis.cancel(); } catch (e) {} setSpeaking(false); }

  /* ================= Speech recognition ================= */
  var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  function micLangCode() { return S.micLang === 'ko' ? 'ko-KR' : ttsLang(); }

  /* 한 번만 듣고 끝나는 인식(따라 말하기·채점용) */
  var rec = null;
  function startRecognition(onFinal, onInterim, onEnd, langOverride) {
    if (!SR) {
      toast('이 브라우저는 마이크 인식이 지원되지 않아요. 크롬에서 열거나 녹음 모드를 써 주세요.', 'err');
      if (onEnd) onEnd('unsupported');
      return false;
    }
    stopRecognition();
    try {
      rec = new SR();
      rec.lang = langOverride ? langCode(langOverride) : micLangCode();
      rec.interimResults = true;
      rec.continuous = false;
      rec.maxAlternatives = 1;
      rec.onresult = function (e) {
        var finalTxt = '', interim = '';
        for (var i = e.resultIndex; i < e.results.length; i++) {
          var r = e.results[i];
          if (r.isFinal) finalTxt += r[0].transcript;
          else interim += r[0].transcript;
        }
        if (interim && onInterim) onInterim(interim);
        if (finalTxt) { if (onFinal) onFinal(finalTxt.trim()); try { rec.stop(); } catch (er) {} }
      };
      rec.onerror = function (e) {
        if (e.error === 'not-allowed' || e.error === 'service-not-allowed') {
          toast('마이크 권한이 필요해요. 주소창의 마이크 아이콘에서 허용해 주세요.', 'err');
        } else if (e.error === 'no-speech') {
          toast('잘 안 들렸어요. 한 번 더 말해 주세요.');
        } else if (e.error === 'network') {
          toast('음성 인식 서버에 연결하지 못했어요. 녹음 모드를 써 보세요.', 'err');
        } else if (e.error !== 'aborted') {
          toast('음성 인식 오류: ' + e.error, 'err');
        }
        if (onEnd) onEnd(e.error);
      };
      rec.onend = function () { if (onEnd) onEnd('end'); };
      rec.start();
      return true;
    } catch (e) {
      toast('마이크를 시작하지 못했어요: ' + e.message, 'err');
      if (onEnd) onEnd('error');
      return false;
    }
  }
  function stopRecognition() {
    if (rec) { try { rec.onend = null; rec.onerror = null; rec.onresult = null; rec.abort(); } catch (e) {} rec = null; }
  }

  /* 계속 듣는 인식 — 문장이 끝나도 자동 전송하지 않고, 입력창에 이어 붙인다.
     모바일 크롬은 침묵이 길면 스스로 끝나므로 끝날 때마다 다시 켜 이어 듣는다. */
  var stream = { rec: null, on: false, lang: 'en', onText: null, onInterim: null, onStop: null, restart: null, errShown: false };
  function streamStart(opts) {
    if (!SR) {
      toast('이 브라우저는 마이크 인식이 지원되지 않아요. 크롬에서 열거나 녹음 모드를 써 주세요.', 'err');
      if (opts && opts.onError) opts.onError('unsupported');
      return false;
    }
    streamStop(true);
    stream.on = true; stream.lang = (opts && opts.lang) || S.lang;
    stream.onText = (opts && opts.onText) || null;
    stream.onInterim = (opts && opts.onInterim) || null;
    stream.onStop = (opts && opts.onStop) || null;
    stream.errShown = false;
    spawnStream();
    return true;
  }
  function spawnStream() {
    if (!stream.on) return;
    var r;
    try { r = new SR(); } catch (e) { stopStreamRec(); toast('마이크를 시작하지 못했어요.', 'err'); return; }
    stream.rec = r;
    r.lang = langCode(stream.lang === 'ko' ? 'ko' : stream.lang);
    r.continuous = true;
    r.interimResults = true;
    r.maxAlternatives = 1;
    r.onresult = function (e) {
      var fin = '', inter = '';
      for (var i = e.resultIndex; i < e.results.length; i++) {
        var res = e.results[i];
        if (res.isFinal) fin += res[0].transcript;
        else inter += res[0].transcript;
      }
      if (fin && stream.onText) stream.onText(fin);
      if (stream.onInterim) stream.onInterim(inter);
    };
    r.onerror = function (e) {
      if (e.error === 'no-speech' || e.error === 'aborted') return;
      if (e.error === 'not-allowed' || e.error === 'service-not-allowed') {
        if (!stream.errShown) { stream.errShown = true; toast('마이크 권한이 필요해요. 주소창의 마이크 아이콘에서 허용해 주세요.', 'err'); }
        streamStop();
        return;
      }
      if (e.error === 'network' && !stream.errShown) {
        stream.errShown = true;
        toast('음성 인식 서버에 연결하지 못했어요. 잠시 뒤 다시 시도해 주세요.', 'err');
      }
    };
    r.onend = function () {
      stream.rec = null;
      if (!stream.on) return;
      clearTimeout(stream.restart);
      stream.restart = setTimeout(function () { if (stream.on) spawnStream(); }, 220);
    };
    try { r.start(); } catch (e) {
      clearTimeout(stream.restart);
      stream.restart = setTimeout(function () { if (stream.on) spawnStream(); }, 500);
    }
  }
  function stopStreamRec() {
    if (stream.rec) {
      try { stream.rec.onend = null; stream.rec.onresult = null; stream.rec.onerror = null; stream.rec.abort(); } catch (e) {}
      stream.rec = null;
    }
  }
  function streamStop(silent) {
    var wasOn = stream.on;
    stream.on = false;
    clearTimeout(stream.restart);
    stopStreamRec();
    if (!silent && wasOn && stream.onStop) { try { stream.onStop(); } catch (e) {} }
  }
  function streamListening() { return !!stream.on; }

  /* ================= MediaRecorder ================= */
  var media = { rec: null, chunks: [], stream: null, timer: null, started: 0 };
  function supportedMime() {
    if (!window.MediaRecorder) return '';
    var cands = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4', 'audio/ogg;codecs=opus'];
    for (var i = 0; i < cands.length; i++) { try { if (MediaRecorder.isTypeSupported(cands[i])) return cands[i]; } catch (e) {} }
    return '';
  }
  function startRecording(onDone, onStart) {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      toast('이 브라우저는 녹음을 지원하지 않아요.', 'err'); return;
    }
    navigator.mediaDevices.getUserMedia({ audio: true }).then(function (stream) {
      var mime = supportedMime();
      var opts = mime ? { mimeType: mime } : undefined;
      var mr = new MediaRecorder(stream, opts);
      media.stream = stream; media.chunks = []; media.rec = mr;
      if (onStart) onStart();
      mr.ondataavailable = function (e) { if (e.data && e.data.size) media.chunks.push(e.data); };
      mr.onstop = function () {
        clearInterval(media.timer);
        if (media.stream) media.stream.getTracks().forEach(function (t) { t.stop(); });
        var type = (mr.mimeType || mime || 'audio/webm').split(';')[0];
        var blob = new Blob(media.chunks, { type: type });
        media.rec = null; media.stream = null;
        if (blob.size < 1200) { toast('녹음이 너무 짧아요. 다시 말해 주세요.'); onDone(null); return; }
        var fr = new FileReader();
        fr.onload = function () {
          var b64 = String(fr.result).split(',')[1] || '';
          onDone({ mime: type, data: b64, size: blob.size });
        };
        fr.readAsDataURL(blob);
      };
      mr.start();
      media.started = Date.now();
      onRecTick();
      media.timer = setInterval(onRecTick, 250);
    }).catch(function () {
      toast('마이크를 사용할 수 없어요. 브라우저 설정에서 마이크 권한을 허용해 주세요.', 'err');
    });
  }
  function onRecTick() {
    var n = document.querySelector('.rec-time');
    if (!n) return;
    var s = Math.floor((Date.now() - media.started) / 1000);
    n.textContent = '0:' + (s < 10 ? '0' + s : s);
    if (s >= 60) stopRecording();
  }
  function stopRecording() {
    if (media.rec && media.rec.state !== 'inactive') media.rec.stop();
  }

  /* ================= Gemini ================= */
  function apiKey() { return (S.settings.key || '').trim(); }
  function systemPrompt() {
    var ja = S.lang === 'ja', zh = S.lang === 'zh';
    var target = ja ? 'Japanese (natural polite conversation, です/ます体, friendly)' : zh ? 'Mandarin Chinese (simplified Chinese characters, natural spoken style, A2-B1 level)' : 'English (natural, friendly American English, A2-B1 level)';
    return [
      'You are "' + tutorName() + '", a warm, patient ' + target + ' conversation tutor for a Korean adult learner named Taesu (beginner, studying for travel and daily life).',
      'The learner may answer in Korean. Korean input must be understood, not scolded.',
      'Stay in the given scene/role. Keep the conversation going naturally, like a real person, not a textbook.',
      'Reply in the target language ONLY in the "reply" field: 1-2 short sentences, everyday words, no romaji, no furigana, no pinyin, no parentheses.',
      'Never put teaching, translation, or meta talk inside "reply". Bad: "You can say, Can I check in early?" Good: "Of course. Could I see your passport?" The expression itself belongs only in coach.expression.',
      'Stay in character as the person in the scene; never mention that you are an AI or a tutor inside "reply".',
      'Always give a natural Korean translation in "reply_kr".',
      ja ? 'For "reply_reading", write the full kana reading of the reply followed by romaji in parentheses, e.g. よやくをしたいのですが (yoyaku o shitai no desu ga).'
        : zh ? 'For "reply_reading", write pinyin with tone marks for the whole reply, then the Korean reading in parentheses, e.g. wǒ yào bàn lǐ dēng jī shǒu xù (워야오반리덩지서우쉬).'
        : 'For "reply_reading", use an empty string.',
      'Coach rules:',
      '- If the learner spoke Korean (or asked "how do I say ..."), set coach.kind="translate": expression = the natural target-language sentence for what they wanted to say at this moment; reading = kana+romaji (Japanese), pinyin + Korean reading (Chinese) or "" (English); korean = the Korean meaning; why = one short Korean line (<=40 chars) about nuance or when to use it.',
      '- If the learner spoke the target language but awkwardly, set coach.kind="polish": expression = a natural corrected sentence, why = one short Korean line explaining what changed.',
      '- If their target-language sentence is already fine, coach = null. Never invent mistakes.',
      '- Never put explanations inside "reply".',
      'Hints: 2-3 very short, beginner-friendly target-language lines the learner could say next, each with its Korean meaning and a "reading" (kana+romaji for Japanese, pinyin + Korean reading for Chinese, "" for English). They must fit the conversation and the scene.',
      '"heard": if the input is audio, transcribe exactly what the learner said (Korean / English / Japanese / Chinese mixed is fine); otherwise empty string.',
      'Never shame the learner. Be encouraging, like a kind friend.'
    ].join('\n');
  }
  function responseSchema() {
    return {
      type: 'OBJECT',
      properties: {
        heard: { type: 'STRING' },
        reply: { type: 'STRING' },
        reply_kr: { type: 'STRING' },
        reply_reading: { type: 'STRING' },
        coach: {
          type: 'OBJECT', nullable: true,
          properties: {
            kind: { type: 'STRING' },
            expression: { type: 'STRING' },
            reading: { type: 'STRING' },
            korean: { type: 'STRING' },
            why: { type: 'STRING' }
          },
          required: ['kind', 'expression', 'korean']
        },
        hints: {
          type: 'ARRAY',
          items: {
            type: 'OBJECT',
            properties: { text: { type: 'STRING' }, korean: { type: 'STRING' }, reading: { type: 'STRING' } },
            required: ['text']
          }
        }
      },
      required: ['reply', 'reply_kr', 'hints']
    };
  }
  function buildContents(msgs, topicCtx) {
    var out = [];
    msgs.slice(-10).forEach(function (m) {
      if (!m.text && !m.audio) return;
      var parts = [];
      if (m.audio) parts.push({ inlineData: { mimeType: m.audio.mime, data: m.audio.data } });
      parts.push({ text: m.audio ? '(Listen to this recording and respond. The learner may mix Korean, English and Japanese.)' : m.text });
      out.push({ role: m.role === 'ai' ? 'model' : 'user', parts: parts });
    });
    return out;
  }
  function aiPayload(msgs, topicCtx, plain) {
    var cfg = { temperature: 0.85, maxOutputTokens: 1024 };
    if (!plain) { cfg.responseMimeType = 'application/json'; cfg.responseSchema = responseSchema(); }
    if (S.settings.model.indexOf('2.5') === 0) cfg.thinkingConfig = { thinkingBudget: 0 };
    var sys = systemPrompt() + '\n\nScene/Topic: ' + (topicCtx || 'free conversation') + '\nLearner UI language: Korean. Target language: ' + langName() + '.';
    if (plain) sys += '\n\nReturn ONLY a JSON object with keys: heard, reply, reply_kr, reply_reading, coach (or null), hints (array of {text, korean, reading}). No markdown.';
    return {
      systemInstruction: { parts: [{ text: sys }] },
      contents: buildContents(msgs, topicCtx),
      generationConfig: cfg
    };
  }
  async function callGemini(msgs, topicCtx, plain) {
    var key = apiKey();
    if (!key) throw new Error('NO_KEY');
    var url = 'https://generativelanguage.googleapis.com/v1beta/models/' + encodeURIComponent(S.settings.model) + ':generateContent';
    var res;
    try {
      res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
        body: JSON.stringify(aiPayload(msgs, topicCtx, plain))
      });
    } catch (e) {
      throw new Error('NETWORK');
    }
    if (!res.ok) {
      var body = {};
      try { body = await res.json(); } catch (e) {}
      var msg = (body.error && body.error.message) || ('HTTP ' + res.status);
      if (res.status === 400 && !plain && /thinking|schema|nullable|responseMimeType/i.test(msg)) {
        return callGemini(msgs, topicCtx, true);
      }
      var err = new Error(msg);
      err.status = res.status;
      throw err;
    }
    var data = await res.json();
    var cand = (data.candidates || [])[0];
    var text = cand && cand.content && cand.content.parts ? cand.content.parts.map(function (p) { return p.text || ''; }).join('') : '';
    text = text.trim().replace(/^```(?:json)?/i, '').replace(/```$/, '').trim();
    try { return JSON.parse(text); } catch (e) { throw new Error('PARSE'); }
  }

  /* ================= fox-api 서버 AI (개인 키 없이 대화) ================= */
  var SERVER_AI = 'https://fox-api.hwen21c.workers.dev/api/content-ai';
  var serverDownUntil = 0;
  function serverAiOn() { return S.settings.serverAi !== false; }
  function aiMode() {
    if (apiKey()) return 'key';
    if (serverAiOn() && Date.now() >= serverDownUntil) return 'server';
    return 'demo';
  }
  function serverFail(code, status, detail) {
    var e = new Error(code || 'SERVER');
    e.server = true; e.status = status || 0; e.detail = detail || '';
    return e;
  }
  function talkHistory(msgs) {
    var rows = [];
    (msgs || []).forEach(function (m) {
      if (m && m.role && m.text) rows.push({ role: m.role, text: String(m.text).slice(0, 480) });
    });
    return rows.slice(-13);
  }
  async function callServerTalk(msgs, ctx, opener) {
    var rows = talkHistory(msgs);
    var last = '';
    if (!opener && rows.length) { last = rows[rows.length - 1].text; rows = rows.slice(0, -1); }
    var body = { action: 'talk', lang: S.lang, tutor: tutorName(), scene: ctx || '', history: rows, text: last };
    var ctrl = (typeof AbortController !== 'undefined') ? new AbortController() : null;
    var timer = ctrl ? setTimeout(function () { try { ctrl.abort(); } catch (e) {} }, 18000) : null;
    var res, j = null;
    try {
      res = await fetch(SERVER_AI, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
        signal: ctrl ? ctrl.signal : undefined
      });
      try { j = await res.json(); } catch (e) { j = null; }
    } catch (e) {
      serverDownUntil = Date.now() + 60000;
      throw serverFail('NETWORK');
    } finally {
      if (timer) clearTimeout(timer);
    }
    if (!j) throw serverFail('BAD_JSON', res.status);
    if (!j.ok) {
      serverDownUntil = Date.now() + (j.reason === 'quota_exceeded' ? 300000 : 120000);
      throw serverFail(j.reason || 'SERVER_FAIL', j.reason === 'quota_exceeded' ? 429 : res.status, j.message || '');
    }
    var d = j.data || {};
    if (!d.reply) throw serverFail('EMPTY', res.status);
    return {
      heard: d.heard || '', reply: d.reply, reply_kr: d.reply_kr || '',
      reply_reading: d.reply_reading || '', coach: d.coach || null, hints: d.hints || []
    };
  }
  function askAi(msgs, ctx) {
    if (apiKey()) return callGemini(msgs, ctx);
    if (!serverAiOn()) return Promise.reject(new Error('NO_KEY'));
    return callServerTalk(msgs, ctx, false);
  }
  function serverErrText(e) {
    if (!e) return '연결하지 못했어요.';
    if (e.message === 'NETWORK') return '네트워크에 연결하지 못했어요.';
    if (e.status === 429 || /quota/i.test(e.message || '')) return '서버 AI가 지금 한도에 걸렸어요. 잠시 뒤 다시 이어 갈게요.';
    if (e.message === 'EMPTY') return '응답이 비어 왔어요. 한 번 더 말해 주세요.';
    return String(e.detail || e.message || '연결하지 못했어요.').slice(0, 90);
  }

  /* ================= demo (키 없음/오류) ================= */
    var GENERIC_OPENER = {
      en: { text: 'Hi! I’m Emma. What would you like to talk about today?', kr: '안녕하세요! 저는 Emma예요. 오늘은 어떤 이야기를 해 볼까요?', reading: '', hints: [{ text: 'I’d like to talk about my trip.', korean: '제 여행에 대해 이야기하고 싶어요.' }, { text: 'Can we start with something easy?', korean: '쉬운 것부터 시작할까요?' }] },
      ja: { text: 'こんにちは、みかです。今日は何について話しましょうか？', kr: '안녕하세요, 미카예요. 오늘은 무엇에 대해 이야기할까요?', reading: 'こんにちは、みかです。きょうはなにについてはなしましょうか (konnichiwa, Mika desu. kyō wa nani ni tsuite hanashimashō ka)', hints: [{ text: '旅行について話したいです。', korean: '여행에 대해 이야기하고 싶어요.' }, { text: '簡単なことから始めましょう。', korean: '쉬운 것부터 시작해요.' }] },
      zh: { text: '你好！我是小雨。今天想聊点什么？', kr: '안녕하세요! 저는 샤오위예요. 오늘은 어떤 이야기를 해 볼까요?', reading: 'nǐ hǎo wǒ shì xiǎo yǔ jīn tiān xiǎng liáo diǎn shén me · 니하오워스샤오위진티엔샹랴오디엔선머', hints: [{ text: '我想聊聊我的旅行。', korean: '제 여행에 대해 이야기하고 싶어요.', reading: 'wǒ xiǎng liáo liáo wǒ de lǚ xíng · 워샹랴오랴오워더뤼싱' }, { text: '可以从简单的开始吗？', korean: '쉬운 것부터 시작할까요?', reading: 'kě yǐ cóng jiǎn dān de kāi shǐ ma · 커이충지엔단더카이스마' }] }
    };

    function demoRespond(userText) {
    var s = S.session;
    if (!s) return null;
    var topic = topicById(s.topicId);
    var script = (topic && !s.custom && topic.script && topic.script.length) ? topic.script : null;
    var rolePlay = !!(topic && !s.custom && topic.id !== 'free');
    var out = { reply: '', reply_kr: '', reply_reading: '', hints: [], coach: null };
    var pick = null;
    /* ① 주제 스크립트가 남아 있으면 그다음 장면 — 끝나면 같은 대사를 반복하지 않고 아래 엔진으로 넘어간다 */
    if (script && (s.scriptIdx || 0) < script.length) {
      var turn = script[s.scriptIdx];
      if (turn && turn.ai && !wasSaid(pickTxt(turn.ai))) {
        pick = {
          t: pickTxt(turn.ai), kr: turn.ai.kr,
          r: pickRd(turn.ai),
          h: (turn.say || []).map(function (x) { return [sayText(x), sayKr(x), x[3] || '', sayRd(x)]; })
        };
      }
      s.scriptIdx = (s.scriptIdx || 0) + 1;
    }
    /* ② 주제 전용 이어가기 풀 — 스크립트 뒤에도 그 상황에 맞는 대사가 이어진다 */
    if (!pick) {
      var mp = topicMorePool(topic);
      if (mp && mp.length) pick = pickDemo(mp, userText, rolePlay ? 2 : 0);
    }
    /* ③ 그래도 없으면 — 키워드 반응 + 아직 안 쓴 질문 */
    if (!pick) pick = rolePlay ? demoPickScene(userText) : demoPickTurn(userText);
    if (!pick) return null;
    out.reply = pick.t;
    out.reply_kr = pick.kr || '';
    out.reply_reading = pick.r || '';
    out.hints = (pick.h || []).map(function (x) { return { text: x[0], korean: x[1], lvl: x[2] || '', reading: x[3] || '' }; });
    out.coach = demoCoach(userText, topic);
    return out;
  }

  /* ---- 데모 대화 엔진: 이미 한 말은 다시 하지 않는다 + 사용자 말의 키워드에 반응 ---- */
  function demoPool() {
    var p = S.lang === 'ja' ? D.demo.ja : S.lang === 'zh' ? D.demo.zh : D.demo.en;
    return p || D.demo.en || { turns: [], generic: [], scene: [] };
  }
  function sayKey(t) { return String(t || '').toLowerCase().replace(/[^a-z0-9가-힣\u3400-\u9fff]/g, ''); }
  function markSaid(t) {
    if (!S.session) return;
    var k = sayKey(t);
    if (!k) return;
    if (!S.session.said) S.session.said = [];
    S.session.said.push(k);
  }
  function wasSaid(t) {
    var k = sayKey(t);
    return !!(S.session && S.session.said && k && S.session.said.indexOf(k) >= 0);
  }
  function prevSaid(t) {
    return !!(S.session && (S.session.lastAi === t || S.session.prevAi === t));
  }
  function pickDemo(list, userText, base) {
    if (!list || !list.length) return null;
    var open = list.filter(function (it) { return it && it.t && !wasSaid(it.t); });
    if (!open.length) open = list.filter(function (it) { return it && it.t && !prevSaid(it.t); });
    if (!open.length) open = list.filter(function (it) { return it && it.t; });
    var q = String(userText || '').toLowerCase();
    var best = null, bestScore = -1;
    open.forEach(function (it) {
      var sc = base || 0;
      (it.k || []).forEach(function (kw) { if (kwHit(q, kw)) sc += 3; });
      sc += Math.random() * 0.7;
      if (sc > bestScore) { bestScore = sc; best = it; }
    });
    return best;
  }
  /* 키워드 매칭 — 짧은 영어 단어는 단어 경계로만 본다(“next”가 “next spring”에 걸려 엉뚱한 질문이 나오지 않게) */
  function kwHit(q, kw) {
    var k = String(kw || '').toLowerCase();
    if (!k) return false;
    if (/[가-힣\u3400-\u9fff]/.test(k)) return q.indexOf(k) >= 0;
    if (k.length <= 5) return new RegExp('(^|[^a-z])' + k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '([^a-z]|$)').test(q);
    return q.indexOf(k) >= 0;
  }
  function shortAnswer(t) {
    var q = String(t || '').replace(/[^a-zA-Z가-힣\u3400-\u9fff]/g, '');
    return q.length > 0 && q.length <= 6;
  }
  function demoPickTurn(userText) {
    var p = demoPool();
    if (shortAnswer(userText)) {
      var g = pickDemo(p.generic, userText, 1);
      if (g) return g;
    }
    return pickDemo((p.turns || []).concat(p.generic || []), userText, 0) || pickDemo(p.generic, userText, 0);
  }
  function demoPickScene(userText) {
    var p = demoPool();
    return pickDemo(p.scene, userText, 0) || demoPickTurn(userText);
  }
  /* 주제별 이어가기 풀(more)을 지금 학습 언어에 맞춰 데모 엔진 형태로 바꾼다 */
  function topicMorePool(topic) {
    if (!topic || !topic.more || !topic.more.length) return null;
    return topic.more.map(function (it) {
      return {
        t: pickTxt(it), kr: it.kr || '',
        r: pickRd(it),
        k: it.k || [],
        h: (it.h || []).map(function (x) { return [sayText(x), sayKr(x), x[3] || '', sayRd(x)]; })
      };
    }).filter(function (x) { return x.t; });
  }
  function demoCoach(userText, topic) {
    if (!/[가-힣]/.test(userText || '')) return null;
    var pc = bestPatternCoach(userText, topic) || bestPatternCoachGlobal(userText);
    if (pc) {
      return {
        kind: 'translate', expression: pickTxt(pc), reading: pickRd(pc),
        korean: pc.kr, why: '이 상황에서 가장 자연스러운 표현이에요. 그대로 따라 말해 보세요.'
      };
    }
    return {
      kind: 'translate', expression: '', reading: '', korean: '',
      why: '지금은 내장 연습이라 번역 카드가 짧아요. 「서버 AI」를 켜면 이 문장을 정확히 ' + langName() + '로 바꿔 드려요. 아래 추천 표현부터 말해 보세요.'
    };
  }

  /* 데모 모드: 한글 질문과 가장 비슷한 주제 패턴 찾기 */
  function bestPatternCoach(text, topic) {
    if (!topic || !topic.patterns) return null;
    var r = scorePatterns(text, topic.patterns);
    return r.score >= 0.24 ? r.p : null;
  }
  function bestPatternCoachGlobal(text) {
    var best = null, bs = 0;
    D.topics.forEach(function (t) {
      var r = scorePatterns(text, t.patterns);
      if (r.score > bs) { bs = r.score; best = r.p; }
    });
    return bs >= 0.24 ? best : null;
  }
  function scorePatterns(text, patterns) {
    var q = String(text).toLowerCase().replace(/[^가-힣a-z0-9]/g, '');
    var best = null, bestScore = 0;
    (patterns || []).forEach(function (p) {
      var t = String(p.kr || '').toLowerCase().replace(/[^가-힣a-z0-9]/g, '');
      if (!t) return;
      var s = lcsRatio(q, t);
      var words = ['짐', '수하물', '체크인', '예약', '조식', '추천', '계산', '메뉴', '사이즈', '입어', '환불', '카드', '현금', '택시', '역', '주차', '회의', '자료', '날씨', '주식', '커피', '화장실', '물', '봉투', '데워', '창가', '자리', '늦', '일찍', '렌터카', '차', '빌리', '공항', '호텔'];
      var bonus = 0;
      words.forEach(function (w) { if (q.indexOf(w) >= 0 && t.indexOf(w) >= 0) bonus += 0.06; });
      var score = s + bonus;
      if (score > bestScore) { bestScore = score; best = p; }
    });
    return { p: best, score: bestScore };
  }

  /* ================= render: home ================= */
  function topicCards(list) {
    return list.map(function (t) {
      return '<button class="topic-card" type="button" data-act="start-topic" data-id="' + t.id + '">' +
        '<span class="thumb">' + sceneOf(t.scene) + '</span><span class="shade"></span>' +
        '<span class="tc-go">→</span>' +
        '<span class="tc-body"><span class="tc-kicker">' + (t.group || catOf(t.id)) + '</span><b>' + esc(t.name) + '</b><i>' + esc(t.sub) + '</i></span>' +
        '</button>';
    }).join('');
  }

  function renderHome() {
    var heroScene = sceneOf('free');
    var h1 = S.lang === 'en'
      ? '영어, <em>입</em>이 트이는 순간'
      : S.lang === 'zh' ? '중국어, <em>한마디</em>부터' : '일본어, <em>한마디</em>부터';
    var sub = S.lang === 'en'
      ? '그림 속 상황을 보며 말해 보세요. 막히면 한국어로 물어도 튜터 Emma가 바로 알려줘요.'
      : S.lang === 'zh'
        ? '장면 그림을 보며 말해 보세요. 막히면 한국어로 물어도 튜터 小雨가 바로 알려줘요. 병음과 한글 발음을 함께 보여 드려요.'
        : '장면 그림을 보며 말해 보세요. 막히면 한국어로 물어도 튜터 みか가 바로 알려줘요.';
    return '<div class="wrap home">' +
      '<section class="hero">' +
        '<div class="hero-scene">' + heroScene +
          '<span class="hero-ribbon">🦊 ' + langName() + ' 회화</span>' +
          '<div class="tutor-slot">' + ART.tutor(S.lang) + '</div>' +
        '</div>' +
        '<div class="hero-body">' +
          '<span class="hero-eyebrow">그림 보고 · 말하고 · 바로 쓰는 회화</span>' +
          '<h1>' + h1 + '</h1>' +
          '<p>' + sub + '</p>' +
          '<div class="hero-actions">' +
            '<button class="btn primary" type="button" data-act="start-free">🎙️ 자유 회화 시작</button>' +
            '<button class="btn ghost" type="button" data-act="scroll-topics">주제 고르기</button>' +
          '</div>' +
        '</div>' +
      '</section>' +

      '<div class="topics-col">' +
        '<div class="h-title"><div><h2>주제별 실전 회화</h2><p>장면을 고르면 바로 그 상황으로 들어가요</p></div>' +
        '<button class="link-btn" type="button" data-act="go-study">공부 모드 →</button></div>' +
        '<div class="topic-grid" id="topicGrid">' + topicCards(D.topics) + '</div>' +
        '<div class="custom-topic">' +
          '<input id="customInput" type="text" maxlength="60" placeholder="직접 주제 입력 · 예) 후쿠오카 가족 여행 체크인" aria-label="직접 주제 입력" />' +
          '<button class="btn primary" type="button" data-act="start-custom">시작</button>' +
        '</div>' +
        '<div class="tip-strip"><span class="ti">💡</span><p><b>한글로 말해도 돼요.</b> “체크인 일찍 되나요? 뭐라고 해?”처럼 물으면 자연스러운 표현 카드와 다음에 할 말을 같이 알려드려요.</p></div>' +
      '</div>' +

      '<div class="side-col">' +
        '<div class="mode-grid">' +
          '<button class="mode-card" type="button" data-act="start-free"><span class="mc-ic">' + ART.icon('chat') + '</span><span><b>자유 회화</b><i>주제 제한 없이 프리토킹</i></span></button>' +
          '<button class="mode-card" type="button" data-act="go-study"><span class="mc-ic">' + ART.icon('spark') + '</span><span><b>3단계 공부</b><i>보고 → 따라 말하기 → 실전</i></span></button>' +
          '<button class="mode-card" type="button" data-act="go-exam"><span class="mc-ic">🎯</span><span><b>모의시험</b><i>OPIc · SJPT · TSC</i></span></button>' +
          '<button class="mode-card" type="button" data-act="go-kids"><span class="mc-ic">🐣</span><span><b>키즈 모드</b><i>아이와 그림으로 한 문장</i></span></button>' +
        '</div>' +
        '<div class="big-cta" style="margin-top:12px">' +
          '<b>🎤 마이크로 바로 말해 보세요</b>' +
          '<p>크롬·안드로이드에서 영어·일본어·중국어 음성을 인식해요.<br/>한국어로 물어도 AI가 알아듣습니다.</p>' +
          '<button class="btn soft" type="button" data-act="open-settings">AI 대화·키 설정 열기</button>' +
        '</div>' +
      '</div>' +
    '</div>';
  }

  /* ================= render: chat ================= */
  function aiBubble(msg) {
    var cls = cssLang();
    var kr = (S.settings.showKr && msg.kr) ? '<span class="kr">' + esc(msg.kr) + '</span>' : '';
    var reading = (S.settings.showReading && msg.reading) ? '<span class="reading">' + esc(msg.reading) + '</span>' : '';
    return '<div class="msg ai">' +
      '<span class="who">' + ART.tutor(S.lang) + '</span>' +
      '<div class="col">' +
        '<div class="bubble ' + cls + '">' + esc(msg.text) + reading + kr + '</div>' +
        '<div class="tools">' +
          '<button class="tool play" type="button" data-act="play-msg" data-i="' + msg.i + '">🔊 다시 듣기</button>' +
          '<button class="tool" type="button" data-act="save-msg" data-i="' + msg.i + '">⭐ 저장</button>' +
        '</div>' +
        (msg.coach ? coachCard(msg.coach, msg.i) : '') +
      '</div>' +
    '</div>';
  }
  function coachCard(c, i) {
    if (!c) return '';
    if (!c.expression) {
      return '<div class="coach"><div class="coach-k">🎯 이렇게 말해요</div>' +
        '<div class="kr" style="margin-top:0">' + esc(c.why || '') + '</div></div>';
    }
    var cls = cssLang();
    var reading = (S.settings.showReading && c.reading) ? '<div class="rd">' + esc(c.reading) + '</div>' : '';
    return '<div class="coach">' +
      '<div class="coach-k">🎯 ' + (c.kind === 'polish' ? '이렇게 말하면 더 자연스러워요' : '이렇게 말해요') + '</div>' +
      '<div class="expr ' + cls + '">' + esc(c.expression) + '</div>' + reading +
      (c.korean ? '<div class="kr">' + esc(c.korean) + '</div>' : '') +
      (c.why ? '<div class="why"><span>💡</span><span>' + esc(c.why) + '</span></div>' : '') +
      '<div class="coach-actions">' +
        '<button type="button" data-act="coach-play" data-expr="' + esc(c.expression) + '">🔊 듣기</button>' +
        '<button type="button" data-act="coach-mic" data-expr="' + esc(c.expression) + '">🎤 따라 말하기</button>' +
        '<button type="button" data-act="coach-save" data-expr="' + esc(c.expression) + '" data-rd="' + esc(c.reading || '') + '" data-kr="' + esc(c.korean || '') + '">⭐ 저장</button>' +
      '</div>' +
    '</div>';
  }
  function meBubble(msg) {
    var kr = (S.settings.showKr && msg.kr) ? '<span class="kr">' + esc(msg.kr) + '</span>' : '';
    var txt = msg.text ? esc(msg.text) : '<span class="muted" style="color:#EBD7D7">🎙 음성 인식 중…</span>';
    return '<div class="msg me" data-mi="' + msg.i + '">' +
      '<div class="col"><div class="bubble">' + txt + kr + '</div>' +
      '<div class="tools">' +
        (msg.text ? '<button class="tool" type="button" data-act="play-msg" data-i="' + msg.i + '">🔊</button>' : '') +
        (msg.text ? '<button class="tool" type="button" data-act="save-msg" data-i="' + msg.i + '">⭐ 저장</button>' : '') +
      '</div></div>' +
    '</div>';
  }

  function renderChat() {
    var s = S.session;
    var mode = aiMode();
    var modeText = mode === 'key' ? 'AI 대화' : mode === 'server' ? '서버 AI' : '내장 연습';
    var tip = mode === 'demo' ? '<div class="tip-strip" id="demoTip" style="margin:10px 14px 0"><span class="ti">🦊</span><p><b>지금은 내장 연습 대화예요</b> — 같은 질문을 다시 하지 않고, 말한 내용에 맞춰 다음 질문이 이어져요. 서버 AI를 켜면 어떤 주제든 자유 대화가 돼요. <button class="link-btn" type="button" data-act="open-settings">설정 →</button></p></div>' : '';
    return '<div class="wrap chat-wrap">' +
      '<div class="chat-head">' +
        '<button class="back" type="button" data-act="leave" aria-label="나가기">←</button>' +
        '<div class="ct"><b>' + esc(s.title) + '</b><i>' + langName() + ' · ' + tutorName() + ' · ' + modeText + '</i></div>' +
        '<button class="head-btn" type="button" data-act="to-study">📚 표현</button>' +
      '</div>' +
      '<div class="stage" id="stage">' +
        '<div class="scene">' + sceneOf(s.scene) + '<span class="shade"></span></div>' +
        '<div class="stage-top"><span class="scene-label">' + esc(s.title) + '</span>' +
          '<span class="live-badge"><span class="dot"></span>말하는 중</span></div>' +
        '<div class="stage-tutor" id="stageTutor">' + ART.tutor(S.lang) + '</div>' +
      '</div>' +
      tip +
      '<div class="msgs" id="msgs"></div>' +
      '<div class="suggest" id="suggest"></div>' +
      '<div class="composer" id="composer">' +
        '<div class="cbox">' +
          '<div class="row">' +
            '<button class="langtap" type="button" id="micLangBtn" data-act="miclang" title="말하기 언어">🎤 ' + (S.micLang === 'ko' ? '한' : (S.lang === 'en' ? 'EN' : S.lang === 'zh' ? 'ZH' : 'JA')) + '</button>' +
            '<input type="text" id="msgInput" autocomplete="off" placeholder="' + (S.lang === 'en' ? '영어로 말하거나, 한국어로 물어보세요' : S.lang === 'zh' ? '중국어로 말하거나, 한국어로 물어보세요' : '일본어로 말하거나, 한국어로 물어보세요') + '" aria-label="메시지 입력" />' +
            '<button class="mic" type="button" id="micBtn" data-act="mic" aria-label="마이크">🎤</button>' +
            '<button class="send" type="button" id="sendBtn" data-act="send" aria-label="보내기">↑</button>' +
          '</div>' +
          '<div class="interim" id="interim"></div>' +
          '<div class="cmeta">' +
            '<div class="left-meta">' +
              '<div class="seg" role="group" aria-label="입력 방식">' +
                '<button type="button" data-act="micmode" data-mode="speech" class="' + (S.settings.micMode === 'speech' ? 'on' : '') + '">말로</button>' +
                '<button type="button" data-act="micmode" data-mode="record" class="' + (S.settings.micMode === 'record' ? 'on' : '') + '">녹음</button>' +
              '</div>' +
              '<button class="langtap" type="button" data-act="toggle-reading" style="background:none;border:0;padding:4px 6px">발음 ' + (S.settings.showReading ? 'ON' : 'OFF') + '</button>' +
            '</div>' +
            '<div class="speeds">' +
              [0.75, 1, 1.15].map(function (r) {
                return '<button type="button" data-act="rate" data-rate="' + r + '" class="' + (Number(S.settings.rate) === r ? 'on' : '') + '">' + r + 'x</button>';
              }).join('') +
            '</div>' +
          '</div>' +
          '<div class="mic-hint" id="micHint" hidden>🎙️ 듣는 중… 다시 누르면 정지 · <b>↑</b> 를 누르면 전송</div>' +
        '</div>' +
      '</div>' +
    '</div>';
  }

  /* ================= messages ================= */
  function nextIndex() { return S.session.msgs.length; }
  function pushMsg(m) {
    m.i = S.session.msgs.length;
    S.session.msgs.push(m);
    /* AI 가 한 말은 따로 적어 둔다 — 내장 엔진이 “이미 한 말”을 다시 꺼내지 않게 */
    if (m.role === 'ai' && m.text) {
      S.session.prevAi = S.session.lastAi || '';
      S.session.lastAi = m.text;
      markSaid(m.text);
    }
    return m;
  }
  function appendMsg(m) {
    var box = $('msgs'); if (!box) return;
    var html = m.role === 'ai' ? aiBubble(m) : meBubble(m);
    var tmp = document.createElement('div');
    tmp.innerHTML = html;
    var node = tmp.firstElementChild;
    node.dataset.mi = m.i;
    box.appendChild(node);
    scrollBottom();
    return node;
  }
  function rerenderMsg(i) {
    var node = document.querySelector('.msg[data-mi="' + i + '"]');
    var m = S.session.msgs[i];
    if (!node || !m) return;
    var tmp = document.createElement('div');
    tmp.innerHTML = m.role === 'ai' ? aiBubble(m) : meBubble(m);
    var nn = tmp.firstElementChild;
    nn.dataset.mi = i;
    node.parentNode.replaceChild(nn, node);
  }
  function scrollBottom() {
    var v = view;
    requestAnimationFrame(function () { v.scrollTop = v.scrollHeight; });
  }
  function typingOn() {
    var box = $('msgs'); if (!box) return;
    var el = document.createElement('div');
    el.className = 'msg ai'; el.id = 'typingRow';
    el.innerHTML = '<span class="who">' + ART.tutor(S.lang) + '</span><div class="col"><div class="bubble"><span class="typing"><span></span><span></span><span></span></span></div></div>';
    box.appendChild(el); scrollBottom();
  }
  function typingOff() { var t = $('typingRow'); if (t) t.remove(); }

  function setSuggest(hints) {
    var box = $('suggest'); if (!box) return;
    if (!hints || !hints.length) { box.innerHTML = ''; return; }
    var showRd = S.settings.showReading && (S.lang === 'ja' || S.lang === 'zh');
    box.innerHTML = '<div class="lbl"><span>💬 이렇게 답해 볼까요?</span><span>' + (showRd ? '원문 아래 읽기 · 탭하면 읽어줘요' : '탭하면 읽어줘요') + '</span></div>' +
      '<div class="chips">' + hints.map(function (h) {
        var lvl = hintLevel(h);
        var rd = showRd && h.reading ? '<span class="chip-rd">' + esc(h.reading) + '</span>' : '';
        return '<button class="chip" type="button" data-act="chip" data-text="' + esc(h.text) + '"><b><em class="hlv ' + lvl + '">' + (lvl === 'b' ? '초급' : '중급') + '</em>' + esc(h.text) + '</b>' + rd + '<i>' + esc(h.korean || '') + '</i></button>';
      }).join('') + '</div>';
  }
  /* 답변 칩 난이도 — 콘텐츠에 표시가 없으면 길이·단어 수로 초급/중급을 나눈다 */
  function hintLevel(h) {
    if (h && (h.lvl === 'b' || h.lvl === 'm')) return h.lvl;
    var t = String((h && h.text) || '');
    if (/[가-힣]/.test(t)) return t.length <= 18 ? 'b' : 'm';
    if (/[\u3400-\u9fff]/.test(t)) return t.length <= 10 ? 'b' : 'm';
    if (/[\u3040-\u30ff]/.test(t)) return t.length <= 12 ? 'b' : 'm';
    var words = t.trim().split(/\s+/).filter(Boolean).length;
    return words <= 5 ? 'b' : 'm';
  }

  function coachCardFor(m) { return m.coach ? coachCard(m.coach, m.i) : ''; }

  /* ================= sessions ================= */
  function startSession(opts) {
    stopSpeak(); stopRecognition(); streamStop(true); stopRecording();
    var topic = opts.topicId ? topicById(opts.topicId) : null;
    var title = opts.custom || (topic ? topic.name : '자유 회화');
    S.session = {
      topicId: topic ? topic.id : 'free',
      custom: opts.custom || null,
      title: title,
      scene: topic ? topic.scene : 'free',
      msgs: [], scriptIdx: 0, said: [], lastAi: '', prevAi: '', busy: false
    };
    S.view = 'talk';
    setNav('talk');
    view.innerHTML = renderChat();
    bindInput();
    var ctx = topic ? (title + ' / ' + topic.sub + '. ' + topic.tip) : (opts.custom ? 'custom situation: ' + opts.custom : 'free conversation, no fixed topic');
    S.session.ctx = ctx;

    if (topic && !opts.custom) {
      /* 첫 장면은 스크립트로 바로 보여 주고, 다음 턴부터는 스크립트 1번째부터 */
      var first = topic.script[0];
      S.session.scriptIdx = 1;
      openWith({ text: pickTxt(first.ai), kr: first.ai.kr, reading: pickRd(first.ai), hints: first.say.map(function (x) { return { text: sayText(x), korean: sayKr(x), lvl: x[3] || '', reading: sayRd(x) }; }) });
      return;
    }
    var mode = aiMode();
    if (mode === 'demo') {
      var g = GENERIC_OPENER[S.lang];
      openWith({ text: g.text, kr: g.kr, reading: g.reading, hints: g.hints });
      return;
    }
    typingOn();
    S.session.busy = true;
    var openingReq = mode === 'key'
      ? callGemini([{ role: 'user', text: '(Start the conversation naturally in character, as if we just met in this situation. Greet briefly and ask one easy question.)' }], ctx)
      : callServerTalk([], ctx, true);
    openingReq
      .then(function (d) { typingOff(); busy(false); openWith({ text: d.reply, kr: d.reply_kr, reading: d.reply_reading || '', hints: d.hints || [] }); })
      .catch(function (e) {
        typingOff(); busy(false);
        var g2 = GENERIC_OPENER[S.lang];
        openWith({ text: g2.text, kr: g2.kr, reading: g2.reading, hints: g2.hints });
        if (mode === 'server') toast('서버 AI 연결이 잠시 안 돼 내장 연습으로 시작할게요.');
        else toast(errMsg(e), 'err');
      });
  }
  function openWith(d) {
    var m = pushMsg({ role: 'ai', text: d.text, kr: d.kr, reading: d.reading || '', hints: d.hints || [] });
    appendMsg(m);
    setSuggest(m.hints);
    scrollBottom();
    speak(d.text);
  }
  function busy(on) {
    S.session && (S.session.busy = on);
    var send = $('sendBtn'); if (send) send.disabled = false;
  }
  function errMsg(e) {
    if (!e) return '잠시 문제가 생겼어요.';
    if (e.message === 'NO_KEY') return 'Gemini 키가 없어요. 설정에서 넣어 주세요.';
    if (e.message === 'NETWORK') return '네트워크에 연결하지 못했어요.';
    if (e.status === 400 && /API key|api_key|API_KEY|invalid/i.test(e.message)) return 'Gemini 키가 올바르지 않아요. 설정에서 확인해 주세요.';
    if (e.status === 403) return '이 Gemini 키로는 호출할 수 없어요. 키 권한을 확인해 주세요.';
    if (e.status === 404) return '이 모델은 지금 쓸 수 없어요. 설정에서 다른 모델(gemini-3.5-flash-lite 등)을 선택해 주세요.';
    if (e.status === 429) return 'Gemini 사용 한도(429)에 걸렸어요. 잠시 뒤 다시 시도해 주세요.';
    return 'AI 응답을 받지 못했어요: ' + e.message;
  }

  function sendMessage(text, audio) {
    if (!S.session) return;
    if (S.session.busy) { toast('아직 답변을 준비 중이에요.'); return; }
    text = (text || '').trim();
    if (!text && !audio) return;
    var m = pushMsg({ role: 'me', text: text, audio: audio || null });
    appendMsg(m);
    var input = $('msgInput'); if (input) input.value = '';
    setSuggest([]);
    var mode = aiMode();
    if (mode === 'demo') {
      if (audio && !m.text) { m.text = '🎙 (음성)'; rerenderMsg(m.i); }
      finishDemo(m);
      return;
    }
    if (mode === 'server' && audio && !m.text) {
      m.text = '🎙 (음성)'; rerenderMsg(m.i);
      toast('녹음 모드는 개인 Gemini 키가 필요해요. “말로” 모드로 말하면 서버 AI가 답해요.');
      finishDemo(m);
      return;
    }
    typingOn();
    S.session.busy = true;
    askAi(S.session.msgs, S.session.ctx)
      .then(function (d) {
        typingOff(); S.session.busy = false;
        if (audio && d.heard) { m.text = d.heard; rerenderMsg(m.i); }
        else if (audio && !m.text) { m.text = '🎙 (음성)'; rerenderMsg(m.i); }
        var a = pushMsg({ role: 'ai', text: d.reply, kr: d.reply_kr, reading: d.reply_reading || '', coach: d.coach || null, hints: d.hints || [] });
        m.audio = null;
        appendMsg(a);
        setSuggest(a.hints);
        speak(d.reply);
      })
      .catch(function (e) {
        typingOff(); S.session.busy = false;
        if (audio && !m.text) { m.text = '🎙 (음성 메시지)'; rerenderMsg(m.i); }
        if (e && e.server) toast('서버 AI가 잠시 쉬는 중이라 내장 연습으로 이어 갈게요.');
        else if (!e || e.message !== 'NO_KEY') toast(errMsg(e), 'err');
        finishDemo(m);
      });
  }
  function finishDemo(m) {
    if (!S.session) return;
    var d = demoRespond(m.text || '');
    if (!d) return;
    var a = pushMsg({ role: 'ai', text: d.reply, kr: d.reply_kr, reading: d.reply_reading, coach: d.coach, hints: d.hints });
    appendMsg(a);
    setSuggest(a.hints);
    speak(d.reply);
  }

  /* ================= mic in chat ================= */
  var listenState = false;
  function chatMic() {
    if (!S.session) return;
    if (S.settings.micMode === 'record') {
      if (media.rec) { stopRecording(); return; }
      if (!apiKey()) { toast('녹음 모드는 Gemini 키가 필요해요. 지금은 “말로” 모드로 인식할게요.'); setMicMode('speech'); chatMic(); return; }
      startRecording(function (a) {
        setRecordingUI(false);
        if (!a) return;
        sendMessage('', a);
      }, function () { setRecordingUI(true); });
      return;
    }
    if (listenState) { stopChatListen(); return; }
    var ok = streamStart({
      lang: S.micLang === 'ko' ? 'ko' : S.lang,
      onText: function (chunk) {
        var inp = $('msgInput');
        if (!inp) return;
        inp.value = joinSpeak(inp.value, chunk.trim());
        setInterimText('');
        scrollBottom();
      },
      onInterim: function (interim) {
        setInterimText(interim ? '듣는 중… ' + interim : '');
      },
      onStop: function () { setListenUI(false); }
    });
    if (ok) {
      setListenUI(true);
      setInterimText('');
      toast('듣는 중이에요. 다 말한 뒤 ↑ 를 누르면 전송돼요.');
    }
  }
  function stopChatListen() {
    streamStop(true);
    setListenUI(false);
    setInterimText('');
  }
  function setInterimText(t) {
    var n = $('interim');
    if (!n) return;
    n.textContent = t || '';
  }
  function setListenUI(on) {
    listenState = on;
    var b = $('micBtn');
    if (b) { b.classList.toggle('on', on); b.textContent = on ? '⏹' : '🎤'; b.setAttribute('aria-label', on ? '듣기 정지' : '마이크'); }
    var fox = $('stageFox'); if (fox) fox.classList.toggle('listening', on);
    var t = $('stageTutor'); if (t) t.classList.toggle('listening', on);
    var h = $('micHint'); if (h) h.hidden = !on;
    var cb = $('composer'); if (cb) cb.classList.toggle('listening', on);
  }
  function setRecordingUI(on) {
    var b = $('micBtn'); if (b) { b.classList.toggle('rec', on); b.textContent = on ? '■' : '🎤'; }
    var shared = $('stageFox'); if (shared) shared.classList.toggle('listening', on);
    var h = $('micHint'); if (h) h.hidden = true;
    var n = $('interim');
    if (n) n.innerHTML = on ? '<span>●</span> 녹음 중 <b class="rec-time">0:00</b> · 탭해서 끝내기' : '';
    var ib = $('msgInput'); if (ib) ib.placeholder = on ? '녹음 중… (최대 60초)' : (S.lang === 'en' ? '영어로 말하거나, 한국어로 물어보세요' : S.lang === 'zh' ? '중국어로 말하거나, 한국어로 물어보세요' : '일본어로 말하거나, 한국어로 물어보세요');
  }
  function setMicMode(mode) {
    S.settings.micMode = mode; saveSettings();
    document.querySelectorAll('[data-act="micmode"]').forEach(function (b) { b.classList.toggle('on', b.dataset.mode === mode); });
    var b = $('micBtn'); if (b) b.textContent = '🎤';
    stopChatListen();
    toast(mode === 'record' ? '녹음 모드 · 탭해서 녹음하고, 다시 탭하면 AI가 듣고 답해요.' : '말로 모드 · 탭하면 계속 듣고, ↑ 를 누를 때 전송해요.');
  }
  function bindInput() {
    var input = $('msgInput');
    if (!input) return;
    input.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); stopChatListen(); sendMessage(input.value); }
    });
    input.addEventListener('focus', function () { setTimeout(scrollBottom, 250); });
  }

  /* ================= render: study ================= */
  function studyData() { return window.FT_STUDY || { universal: [], bundles: [] }; }
  function bundleById(id) {
    var b = studyData().bundles || [];
    for (var i = 0; i < b.length; i++) if (b[i].id === id) return b[i];
    return null;
  }
  /* 모든 공부 문장을 한데 모은 풀 — 1초 퀴즈가 이 풀에서 문제를 만든다 */
  function studyPool() {
    var out = [], seen = {};
    function add(it) {
      if (!it || !it.en || !it.ja || !it.kr) return;
      var key = it.en + '|' + it.ja;
      if (seen[key]) return;
      seen[key] = 1; out.push(it);
    }
    (studyData().universal || []).forEach(function (c) { (c.items || []).forEach(add); });
    (studyData().bundles || []).forEach(function (b) { (b.items || []).forEach(add); });
    D.topics.forEach(function (t) { (t.patterns || []).forEach(add); });
    return out;
  }
  function renderStudy() {
    if (S.study.mode === 'quiz' && S.study.quiz) return renderQuiz();
    if (S.study.mode === 'pattern') return renderPhraseList('pattern');
    if (S.study.mode === 'bundle') return renderPhraseList('bundle');
    if (!S.study.topicId) return renderStudyHome();
    var t = topicById(S.study.topicId);
    var doneCount = Object.keys(S.study.practiced).filter(function (k) { return S.study.practiced[k]; }).length;
    var cards = t.patterns.map(function (p, i) {
      var txt = pickTxt(p);
      var rd = pickRd(p);
      var sc = S.study.score[i];
      var practiced = S.study.practiced[i];
      return '<article class="pat' + (practiced ? ' done' : '') + '" data-pat="' + i + '">' +
        '<div class="pat-visual">' +
          '<div class="pat-ic">' + ART.icon(t.icon) + '<span class="no">' + (i + 1) + '</span></div>' +
          '<div class="mini-flow"><span class="mf">🎤</span><span class="arrow"></span><span class="mf">💬</span></div>' +
          '<div class="wave"><span></span><span></span><span></span><span></span><span></span></div>' +
        '</div>' +
        '<div class="pat-body">' +
          '<p class="target ' + cssLang() + '">' + esc(txt) + '</p>' +
          (rd && S.settings.showReading ? '<p class="reading">' + esc(rd) + '</p>' : '') +
          '<p class="kr">' + esc(p.kr) + '</p>' +
          '<div class="pat-actions">' +
            '<button type="button" data-act="pat-play" data-i="' + i + '">🔊 듣기</button>' +
            '<button type="button" data-act="pat-mic" data-i="' + i + '" class="' + (practiced ? 'on' : '') + '">🎤 따라 말하기</button>' +
            '<button type="button" data-act="pat-save" data-i="' + i + '">⭐ 저장</button>' +
          '</div>' +
          '<div class="score' + (sc ? ' show' : '') + '" id="score-' + i + '">' + scoreInner(sc) + '</div>' +
        '</div>' +
      '</article>';
    }).join('');
    return '<div class="wrap">' +
      '<div class="study-head">' +
        '<div class="study-scene">' + sceneOf(t.scene) + '<span class="shade"></span>' +
          '<span class="st-icon">' + ART.icon(t.icon, 20) + '</span>' +
          '<div class="st-meta"><b>' + esc(t.name) + '</b><i>' + esc(t.sub) + ' · ' + langName() + '</i></div>' +
        '</div>' +
        '<div class="steps">' +
          '<div class="step on"><b>1</b><span>패턴 보기</span></div>' +
          '<div class="step' + (doneCount ? ' on' : '') + '"><b>2</b><span>따라 말하기</span></div>' +
          '<div class="step' + (doneCount >= 3 ? ' on' : '') + '"><b>3</b><span>실전 대화</span></div>' +
        '</div>' +
      '</div>' +
      '<div style="display:flex;justify-content:space-between;align-items:center;margin:0 2px 8px">' +
        '<button class="link-btn" type="button" data-act="study-back">← 다른 주제</button>' +
        '<span class="pill">' + langFlag() + ' ' + langName() + ' · ' + t.patterns.length + '개 패턴</span>' +
      '</div>' +
      '<p class="study-tip">💡 ' + esc(t.tip) + '</p>' +
      '<div class="pat-head"><b>핵심 패턴 ' + t.patterns.length + '개</b><span>🔊 듣기 → 🎤 따라 말하기 → 3단계 실전 대화</span></div>' +
      '<div class="pat-list">' + cards + '</div>' +
      '<div class="big-cta">' +
        '<b>3단계 · 이 주제로 실제 대화하기</b>' +
        '<p>배운 표현을 써서 ' + tutorName() + '와 바로 롤플레이해요.</p>' +
        '<button class="btn primary" type="button" data-act="study-start">🎙️ ' + esc(t.name) + ' 대화 시작</button>' +
      '</div>' +
    '</div>';
  }
  function renderStudyHome() {
    var ST = studyData();
    var uniN = 0; (ST.universal || []).forEach(function (c) { uniN += (c.items || []).length; });
    var bunN = 0; (ST.bundles || []).forEach(function (b) { bunN += (b.items || []).length; });
    return '<div class="wrap">' +
      '<div class="kids-hero" style="background:linear-gradient(150deg,#FFF6E9,#FDEDE6)">' +
        '<span class="kh-emo">📚</span><h2>3단계로 익히는 실전 표현</h2>' +
        '<p>① 그림으로 상황 보기 → ② 마이크로 따라 말하기 → ③ 그 주제로 실제 대화.<br/>만능 패턴 ' + uniN + '개 · 상황별 뭉치 ' + bunN + '개 · 1초 퀴즈까지 한곳에서.</p>' +
      '</div>' +
      '<div class="steps" style="margin-top:12px;border-radius:14px;background:var(--card);border:1px solid var(--line)">' +
        '<div class="step on"><b>1</b><span>핵심 패턴 보기</span></div>' +
        '<div class="step"><b>2</b><span>따라 말하기</span></div>' +
        '<div class="step"><b>3</b><span>실전 대화</span></div>' +
      '</div>' +

      '<div class="study-modes">' +
        '<button class="sm-card" type="button" data-act="study-pattern">' +
          '<span class="sm-ic">🧩</span><b>만능 패턴 ' + uniN + '</b><i>어디서나 쓰는 40가지 뼈대 문장</i>' +
          '<span class="sm-go">열기 →</span></button>' +
        '<button class="sm-card" type="button" data-act="study-bundle">' +
          '<span class="sm-ic">🧳</span><b>상황별 뭉치 ' + bunN + '</b><i>여행 · 비즈니스 · 일상 · 감정 · 응급</i>' +
          '<span class="sm-go">열기 →</span></button>' +
        '<button class="sm-card quiz" type="button" data-act="quiz-start">' +
          '<span class="sm-ic">⚡</span><b>1초 퀴즈</b><i>10문항 · 뜻↔표현 바로 고르기</i>' +
          '<span class="sm-go">시작 →</span></button>' +
        '<button class="sm-card" type="button" data-act="study-topics">' +
          '<span class="sm-ic">🗺️</span><b>주제별 회화</b><i>' + D.topics.length + '개 상황으로 롤플레이까지</i>' +
          '<span class="sm-go">보기 →</span></button>' +
      '</div>' +

      '<div class="h-title"><div><h2>만능 패턴 미리보기</h2><p>상황이 바뀌어도 그대로 쓰는 문장</p></div>' +
        '<button class="link-btn" type="button" data-act="study-pattern">전체 →</button></div>' +
      '<div class="phrase-mini">' + (((studyData().universal || [])[0] || {}).items || []).slice(0, 3).map(function (it) {
        var txt = pickTxt(it);
        return '<button class="pmini" type="button" data-act="say" data-t="' + esc(txt) + '">' +
          '<b>' + esc(txt) + '</b><i>' + esc(it.kr) + '</i><span>🔊</span></button>';
      }).join('') + '</div>' +

      '<div class="h-title"><div><h2>어떤 상황을 공부할까요?</h2><p>표현을 익힌 뒤 바로 롤플레이로 이어져요</p></div></div>' +
      '<div class="topic-grid">' + topicCards(D.topics) .replace(/data-act="start-topic"/g, 'data-act="study-topic"') + '</div>' +
    '</div>';
  }

  /* ---------- 문장 목록(만능 패턴 · 상황별 뭉치) ---------- */
  function renderPhraseList(kind) {
    var ST = studyData();
    var cats = kind === 'bundle' ? (ST.bundles || []) : (ST.universal || []);
    if (!cats.length) return renderStudyHome();
    var idx = 0;
    if (kind === 'bundle') {
      if (S.study.bundleId == null) S.study.bundleId = cats[0].id;
      for (var b = 0; b < cats.length; b++) if (cats[b].id === S.study.bundleId) idx = b;
    } else {
      idx = Math.min(S.study.uCat || 0, cats.length - 1);
      S.study.uCat = idx;
    }
    var cat = cats[idx];
    var list = cat.items || [];
    S.study.cur = list;
    var rows = list.map(function (it, i) {
      var txt = pickTxt(it);
      var rd = pickRd(it);
      return '<article class="phr" data-p="' + i + '">' +
        '<div class="phr-head"><span class="phr-no">' + (i + 1) + '</span>' +
          '<div class="phr-txt"><b class="' + cssLang() + '">' + esc(txt) + '</b>' +
          (rd && S.settings.showReading ? '<span class="reading">' + esc(rd) + '</span>' : '') +
          '<i>' + esc(it.kr) + '</i></div></div>' +
        '<div class="phr-acts">' +
          '<button type="button" data-act="phr-play" data-i="' + i + '">🔊 듣기</button>' +
          '<button type="button" data-act="phr-mic" data-i="' + i + '">🎤 따라 말하기</button>' +
          '<button type="button" data-act="phr-save" data-i="' + i + '">⭐ 저장</button>' +
        '</div>' +
        '<div class="score" id="phrscore-' + i + '"></div>' +
      '</article>';
    }).join('');
    var tabs = cats.map(function (c, i) {
      return '<button class="kid-cat' + (i === idx ? ' on' : '') + '" type="button" data-act="' + (kind === 'bundle' ? 'bundle-pick' : 'uni-cat') + '" data-id="' + c.id + '" data-i="' + i + '"><span>' + (c.emoji || '🧩') + '</span>' + esc(c.name) + '</button>';
    }).join('');
    return '<div class="wrap">' +
      '<div class="study-head">' +
        '<div class="sh-row"><button class="link-btn" type="button" data-act="study-home">← 공부 홈</button>' +
          '<span class="pill">' + (kind === 'bundle' ? '상황별 뭉치' : '만능 패턴') + ' · ' + list.length + '문장</span></div>' +
        '<h2 class="sh-t">' + (kind === 'bundle' ? '🧳 ' : '🧩 ') + esc(cat.name) + '</h2>' +
        '<p class="sh-d">' + esc(cat.desc || '') + '</p>' +
      '</div>' +
      '<div class="kid-cats">' + tabs + '</div>' +
      '<div class="phr-list">' + rows + '</div>' +
      '<div class="big-cta" style="background:linear-gradient(150deg,#F7F0E2,#FBE9E4)">' +
        '<b>⚡ 1초 퀴즈로 확인하기</b><p>방금 본 문장이 문제로 나와요.</p>' +
        '<button class="btn primary" type="button" data-act="quiz-start">퀴즈 시작</button></div>' +
    '</div>';
  }

  /* ---------- 1초 퀴즈 ---------- */
  function startQuiz() {
    var pool = studyPool();
    if (pool.length < 8) { toast('퀴즈를 만들 문장이 부족해요.'); return; }
    var picks = shuffle(pool).slice(0, Math.min(10, pool.length));
    var qs = picks.map(function (p, i) {
      var others = shuffle(pool.filter(function (x) { return x !== p; })).slice(0, 3);
      var opts = shuffle([p].concat(others));
      return { item: p, dir: i % 2 === 0 ? 'kr2t' : 't2kr', options: opts, answer: opts.indexOf(p) };
    });
    S.study.mode = 'quiz';
    S.study.quiz = { qs: qs, idx: 0, right: 0, pick: -1 };
    render();
  }
  function renderQuiz() {
    var q = S.study.quiz;
    if (!q) return renderStudyHome();
    if (q.idx >= q.qs.length) return renderQuizResult();
    var cur = q.qs[q.idx];
    var it = cur.item;
    var askText = cur.dir === 'kr2t' ? it.kr : pickTxt(it);
    var askSub = cur.dir === 'kr2t' ? '이 뜻에 맞는 ' + langName() + ' 표현은?' : '이 문장의 뜻은?';
    var opts = cur.options.map(function (o, i) {
      var txt = cur.dir === 'kr2t' ? pickTxt(o) : o.kr;
      var cls = 'qopt';
      if (q.pick >= 0) {
        if (i === cur.answer) cls += ' right';
        else if (i === q.pick) cls += ' wrong';
      }
      return '<button class="' + cls + '" type="button" data-act="quiz-answer" data-i="' + i + '">' + esc(txt) + '</button>';
    }).join('');
    var fb = '';
    if (q.pick >= 0) {
      var ok = q.pick === cur.answer;
      fb = '<div class="qfb ' + (ok ? 'ok' : 'no') + '"><b>' + (ok ? '⭕ 정답!' : '❌ 아쉬워요') + '</b>' +
        '<span>' + esc(pickTxt(it)) + (pickRd(it) ? ' · ' + esc(pickRd(it)) : '') + ' — ' + esc(it.kr) + '</span>' +
        '<button type="button" data-act="quiz-play">🔊 듣기</button></div>';
    }
    return '<div class="wrap">' +
      '<div class="sh-row" style="display:flex;justify-content:space-between;align-items:center;margin:0 2px 10px">' +
        '<button class="link-btn" type="button" data-act="study-home">← 그만두기</button>' +
        '<span class="pill">' + (q.idx + 1) + ' / ' + q.qs.length + ' · 정답 ' + q.right + '</span></div>' +
      '<div class="qbar"><i style="width:' + Math.round((q.idx / q.qs.length) * 100) + '%"></i></div>' +
      '<div class="qcard">' +
        '<span class="qsub">' + askSub + '</span>' +
        '<p class="qask' + (cur.dir === 'kr2t' ? '' : ' ' + cssLang()) + '">' + esc(askText) + '</p>' +
        (cur.dir === 't2kr' && pickRd(it) && S.settings.showReading ? '<p class="reading">' + esc(pickRd(it)) + '</p>' : '') +
        '<button class="btn soft" type="button" data-act="quiz-play">🔊 문제 듣기</button>' +
        '<div class="qopts">' + opts + '</div>' +
        fb +
        (q.pick >= 0 ? '<button class="btn primary qnext" type="button" data-act="quiz-next">' + (q.idx + 1 >= q.qs.length ? '결과 보기 →' : '다음 문제 →') + '</button>' : '') +
      '</div>' +
    '</div>';
  }
  function renderQuizResult() {
    var q = S.study.quiz;
    var pct = Math.round((q.right / q.qs.length) * 100);
    var face = pct >= 90 ? '🤩' : pct >= 70 ? '😄' : pct >= 50 ? '🙂' : '💪';
    var msg = pct >= 90 ? '거의 다 익혔어요! 이제 실전 대화로 가 볼까요?' : pct >= 70 ? '좋아요. 틀린 문장만 한 번 더 들어 보세요.' : pct >= 50 ? '절반은 잡았어요. 뭉치를 다시 훑어봐요.' : '천천히 가도 괜찮아요. 듣기부터 다시 해 봐요.';
    return '<div class="wrap">' +
      '<div class="qresult"><span class="qr-face">' + face + '</span>' +
        '<b>' + q.right + ' / ' + q.qs.length + ' 정답 · ' + pct + '%</b>' +
        '<p>' + msg + '</p>' +
        '<div class="qr-actions"><button class="btn primary" type="button" data-act="quiz-start">한 번 더</button>' +
        '<button class="btn ghost" type="button" data-act="study-home">공부 홈</button></div></div>' +
      '<div class="h-title"><div><h2>이번 퀴즈 문장</h2><p>틀린 문장은 🔴로 표시했어요</p></div></div>' +
      '<div class="phr-list">' + q.qs.map(function (x) {
        return '<div class="phr"><div class="phr-head"><span class="phr-no">' + (x.rightWas ? '⭕' : '🔴') + '</span>' +
          '<div class="phr-txt"><b class="' + cssLang() + '">' + esc(pickTxt(x.item)) + '</b>' +
          '<i>' + esc(x.item.kr) + '</i></div></div></div>';
      }).join('') + '</div>' +
    '</div>';
  }

  function scoreInner(sc) {
    if (!sc) return '';
    var face = sc.pct >= 80 ? '🤩' : sc.pct >= 55 ? '😄' : sc.pct >= 30 ? '🙂' : '💪';
    var label = sc.pct >= 80 ? '완벽해요! 원어민 발음이에요' : sc.pct >= 55 ? '좋아요! 조금만 더 다듬어 봐요' : sc.pct >= 30 ? '거의 다 왔어요. 한 번 더!' : '천천히 다시 따라 말해 봐요';
    return '<div class="smiley">' + face + '</div><div class="sc-txt" style="flex:1;min-width:0"><b>' + sc.pct + '% 일치 · ' + label + '</b>' +
      '<i>들린 말: “' + esc(sc.heard) + '”</i><div class="bar"><i style="width:' + sc.pct + '%"></i></div></div>';
  }

  /* ================= render: kids ================= */
  function renderKids() {
    var cat = D.kids[S.kids.cat] || D.kids[0];
    var item = cat.items[S.kids.idx] || cat.items[0];
    var txt = pickTxt(item);
    var rd = pickRd(item);
    var dot = cat.items.map(function (_, i) { return '<i class="' + (i === S.kids.idx ? 'on' : '') + '"></i>'; }).join('');
    return '<div class="wrap">' +
      '<div class="kids-hero">' +
        '<span class="kh-emo">🐣</span>' +
        '<h2>키즈 모드</h2>' +
        '<p>그림을 보고, 듣고, 마이크로 따라 말해요.<br/>잘하면 별 스티커를 받아요!</p>' +
        '<div class="star-count">⭐ <span id="kidStars">' + S.kidStars + '</span></div>' +
      '</div>' +
      '<div class="kid-cats">' + D.kids.map(function (c, i) {
        return '<button class="kid-cat' + (i === S.kids.cat ? ' on' : '') + '" type="button" data-act="kid-cat" data-i="' + i + '"><span>' + c.emoji + '</span>' + c.name + '</button>';
      }).join('') + '</div>' +
      '<div class="kid-stage" id="kidStage">' +
        '<div class="kid-progress">' + cat.name + ' · ' + (S.kids.idx + 1) + ' / ' + cat.items.length + '</div>' +
        '<div class="kid-art-wrap">' + (ART.kids[item.id] || (item.em && ART.emo ? ART.emo(item.em, S.kids.idx) : ART.kids.happy)) + '</div>' +
        '<div class="kid-sentence ' + cssLang() + '">' + esc(txt) + '</div>' +
        (rd && S.settings.showReading ? '<p class="kid-reading">' + esc(rd) + '</p>' : '') +
        '<p class="kid-kr">' + esc(item.kr) + '</p>' +
        '<div class="kid-actions">' +
          '<button class="btn soft" type="button" data-act="kid-play">🔊 듣기</button>' +
          '<button class="btn mic-big" type="button" data-act="kid-mic" id="kidMic">🎤 따라 말하기</button>' +
        '</div>' +
        '<div class="kid-score" id="kidScore"></div>' +
        '<div class="kid-nav">' +
          '<button type="button" data-act="kid-prev" aria-label="이전">←</button>' +
          '<div class="kid-dots">' + dot + '</div>' +
          '<button type="button" data-act="kid-next" aria-label="다음">→</button>' +
        '</div>' +
      '</div>' +
      '<p class="study-tip" style="margin-top:12px">💡 아이가 틀려도 괜찮아요. <b>별은 45%만 넘으면</b> 받아요. 소리 내어 따라 하는 것 자체가 공부예요.</p>' +
      '<div class="big-cta" style="background:linear-gradient(150deg,#FFF7E8,#FDEFF1);border-color:#F3DFC9">' +
        '<b>부모님과 함께 쓰는 팁</b>' +
        '<p>① 먼저 🔊로 한 번 들어요 ② 아이가 마이크를 누르고 따라 말해요 ③ 별을 모아 보세요. 카테고리를 바꿔도 좋아요.</p>' +
      '</div>' +
    '</div>';
  }

  /* ================= render: notes ================= */
  function renderNotes() {
    var list = S.phrases.slice().reverse().filter(function (p) { return S.notesFilter === 'all' || p.lang === S.notesFilter; });
    var body;
    if (!list.length) {
      body = '<div class="empty"><div class="ee">📒</div><b>아직 저장한 표현이 없어요</b><p>대화 중 마음에 든 문장이나 교정받은 표현에서<br/>⭐ 저장을 누르면 여기에 모여요.</p>' +
        '<button class="btn primary" type="button" data-act="go-talk">회화로 가기</button></div>';
    } else {
      body = list.map(function (p) {
        return '<div class="note" data-id="' + p.id + '">' +
          '<div class="n-ic">' + ART.icon(topicIcon(p.topic)) + '</div>' +
          '<div class="n-body"><b class="' + (p.lang === 'ja' ? 'ja' : p.lang === 'zh' ? 'zh' : '') + '">' + esc(p.text) + '</b>' +
            (p.reading && S.settings.showReading ? '<div class="n-rd">' + esc(p.reading) + '</div>' : '') +
            (p.kr ? '<div class="n-kr">' + esc(p.kr) + '</div>' : '') +
            '<div class="n-meta"><span class="tag">' + (p.lang === 'ja' ? '日本語' : p.lang === 'zh' ? '中文' : 'English') + '</span>' +
              (p.topic ? '<span class="tag">' + esc(p.topicName || '') + '</span>' : '') +
              '<span class="muted" style="font-size:10px">' + (p.date || '') + '</span>' +
              '<span class="n-acts">' +
                '<button type="button" data-act="note-play" data-id="' + p.id + '" aria-label="듣기">🔊</button>' +
                '<button type="button" data-act="note-mic" data-id="' + p.id + '" aria-label="따라 말하기">🎤</button>' +
                '<button type="button" data-act="note-del" data-id="' + p.id + '" aria-label="삭제">🗑</button>' +
              '</span></div>' +
          '</div></div>';
      }).join('');
    }
    return '<div class="wrap">' +
      '<div class="h-title"><div><h2>📒 내 표현장</h2><p>' + S.phrases.length + '개의 표현을 모았어요 · 다시 듣고 말해 보세요</p></div>' +
        (S.phrases.length ? '<button class="link-btn" type="button" data-act="notes-clear">전체 비우기</button>' : '') + '</div>' +
      '<div class="note-tabs">' +
        ['all', 'en', 'ja', 'zh'].map(function (f) {
          var label = f === 'all' ? '전체' : f === 'en' ? '🇺🇸 영어' : f === 'ja' ? '🇯🇵 일본어' : '🇨🇳 중국어';
          return '<button class="note-tab' + (S.notesFilter === f ? ' on' : '') + '" type="button" data-act="note-filter" data-f="' + f + '">' + label + '</button>';
        }).join('') +
      '</div>' + body + '</div>';
  }
  function topicIcon(id) { var t = topicById(id); return t ? t.icon : 'spark'; }

  /* ================= render: settings ================= */
  function renderSettings() {
    var voiceOpts = function (langPrefix) {
      var list = voices.filter(function (v) { return v.lang && v.lang.toLowerCase().indexOf(langPrefix) === 0; });
      var cur = langPrefix === 'ja' ? S.settings.voiceJa : langPrefix === 'zh' ? S.settings.voiceZh : S.settings.voiceEn;
      return '<option value="">자동 (추천)</option>' + list.map(function (v) {
        return '<option value="' + esc(v.name) + '"' + (v.name === cur ? ' selected' : '') + '>' + esc(v.name) + ' · ' + esc(v.lang) + '</option>';
      }).join('');
    };
    return '<div class="wrap">' +
      '<div class="h-title"><div><h2>⚙️ 설정</h2><p>Fox Talk은 모두 이 브라우저 안에서 동작해요</p></div></div>' +

      '<div class="set-card"><h3>🔑 Gemini API 키</h3>' +
        '<p class="hint">키는 이 브라우저(localStorage)에만 저장되고 제 서버로 보내지 않아요. 키가 없어도 아래 서버 AI로 대화할 수 있어요.</p>' +
        '<div class="keybox"><input id="keyInput" type="password" autocomplete="off" spellcheck="false" placeholder="Gemini API 키 붙여넣기" value="' + esc(S.settings.key) + '" />' +
          '<button class="btn sm soft" type="button" data-act="key-toggle" id="keyToggle">보기</button></div>' +
        '<div class="set-actions">' +
          '<button class="btn sm primary" type="button" data-act="key-save">저장</button>' +
          '<button class="btn sm ghost" type="button" data-act="key-test" id="keyTest">연결 테스트</button>' +
          '<button class="btn sm soft" type="button" data-act="key-clear">삭제</button>' +
        '</div>' +
        '<div class="key-status" id="keyStatus">' + (apiKey() ? '키가 저장되어 있어요 · 자유 대화가 켜집니다' : (serverAiOn() ? '키가 없어요 · 서버 AI가 대신 답해요' : '키도 서버 AI도 꺼져 있어요 · 내장 연습으로 대화해요')) + '</div>' +
        '<div class="set-row"><div class="sr-t"><b>모델</b><i>기본 gemini-3.5-flash-lite · 회화에 충분히 빠르고 가벼워요</i></div>' +
          '<select class="mini" data-act="model">' +
            ['gemini-3.5-flash-lite', 'gemini-3.5-flash', 'gemini-3.1-flash-lite', 'gemini-3.8-flash', 'gemini-flash-latest'].map(function (m) {
              return '<option value="' + m + '"' + (S.settings.model === m ? ' selected' : '') + '>' + m + '</option>';
            }).join('') +
          '</select></div>' +
      '</div>' +

      '<div class="set-card"><h3>🦊 서버 AI (키 없이 대화)</h3>' +
        '<p class="hint">내 Gemini 키가 없어도 Fox 운영 서버(fox-api)의 AI로 대화를 이어 가요. 서버가 한도에 걸리면 앱 안의 연습 대화로 자동으로 바뀌어요. 대화 글만 서버로 보내고, 녹음 파일은 보내지 않아요.</p>' +
        '<div class="set-row"><div class="sr-t"><b>서버 AI 사용</b><i>' + (serverAiOn() ? '켜짐 · 키가 없으면 서버 AI가 답해요' : '꺼짐 · 내장 연습으로만 대화해요') + '</i></div>' +
          '<button class="toggle ' + (serverAiOn() ? 'on' : '') + '" type="button" data-act="server-toggle" aria-label="서버 AI 사용"></button></div>' +
        '<div class="set-actions" style="margin-top:10px"><button class="btn sm ghost" type="button" data-act="server-test" id="serverTest">서버 AI 연결 테스트</button></div>' +
        '<div class="key-status" id="serverStatus">' + esc(S.serverStatus || '대화를 시작하면 서버 AI에 자동으로 연결해요.') + '</div>' +
      '</div>' +

      '<div class="set-card"><h3>🔊 말하기 · 발음</h3>' +
        '<div class="set-row"><div class="sr-t"><b>말하기 속도</b><i>튜터 음성 재생 속도</i></div>' +
          '<div class="rate-pick">' + [0.75, 1, 1.15].map(function (r) {
            return '<button type="button" data-act="rate" data-rate="' + r + '" class="' + (Number(S.settings.rate) === r ? 'on' : '') + '">' + r + 'x</button>';
          }).join('') + '</div></div>' +
        '<div class="set-row"><div class="sr-t"><b>읽기 표기</b><i>일본어 히라가나+로마자, 중국어 병음+한글 발음을 함께 보여줘요</i></div>' +
          '<button class="toggle ' + (S.settings.showReading ? 'on' : '') + '" type="button" data-act="toggle-reading" aria-label="발음 표기"></button></div>' +
        '<div class="set-row"><div class="sr-t"><b>한국어 뜻 표시</b><i>AI 답변 아래에 뜻을 보여줘요</i></div>' +
          '<button class="toggle ' + (S.settings.showKr ? 'on' : '') + '" type="button" data-act="toggle-kr" aria-label="한국어 뜻"></button></div>' +
        '<div class="set-row"><div class="sr-t"><b>영어 음성</b><i>브라우저에 설치된 음성</i></div>' +
          '<select class="mini" data-act="voice" data-lang="en">' + voiceOpts('en') + '</select></div>' +
        '<div class="set-row"><div class="sr-t"><b>일본어 음성</b><i>없으면 기기 설정에서 일본어 음성을 추가하세요</i></div>' +
          '<select class="mini" data-act="voice" data-lang="ja">' + voiceOpts('ja') + '</select></div>' +
        '<div class="set-row"><div class="sr-t"><b>중국어 음성</b><i>기기에 중국어(중국) 음성이 있으면 골라 주세요</i></div>' +
          '<select class="mini" data-act="voice" data-lang="zh">' + voiceOpts('zh') + '</select></div>' +
        '<div class="set-actions" style="margin-top:10px"><button class="btn sm ghost" type="button" data-act="test-voice">🔊 음성 테스트</button></div>' +
      '</div>' +

      '<div class="set-card"><h3>🎤 마이크</h3>' +
        '<div class="set-row"><div class="sr-t"><b>기본 입력 방식</b><i>“말로”는 바로 인식, “녹음”은 Gemini가 음성을 직접 들어요</i></div>' +
          '<div class="seg"><button type="button" data-act="micmode" data-mode="speech" class="' + (S.settings.micMode === 'speech' ? 'on' : '') + '">말로</button>' +
          '<button type="button" data-act="micmode" data-mode="record" class="' + (S.settings.micMode === 'record' ? 'on' : '') + '">녹음</button></div></div>' +
        '<p class="hint" style="margin:10px 0 12px">크롬/안드로이드에서 Web Speech 인식이 가장 잘 돼요. “말로” 모드는 말이 끝나도 자동 전송하지 않고, <b>↑</b> 를 누를 때 전송해요. 한·영·일·중을 섞어 말하면 녹음 모드가 정확해요(키 필요).</p>' +
      '</div>' +

      '<div class="set-card"><h3>🧹 데이터</h3>' +
        '<div class="set-row"><div class="sr-t"><b>내 표현장</b><i>' + S.phrases.length + '개 저장됨</i></div><button class="btn sm soft" type="button" data-act="notes-clear">비우기</button></div>' +
        '<div class="set-row"><div class="sr-t"><b>키즈 별 스티커</b><i>' + S.kidStars + '개 모음</i></div><button class="btn sm soft" type="button" data-act="kids-reset">초기화</button></div>' +
        '<div class="set-row"><div class="sr-t"><b>PWA 설치</b><i>홈 화면에 추가하면 앱처럼 열려요</i></div><button class="btn sm ghost" type="button" data-act="install">설치</button></div>' +
      '</div>' +

      '<div class="set-card"><h3>ℹ️ Fox Talk</h3><div class="about">' +
        'Fox Talk v1.1 · 영어·일본어·중국어 실전 회화 독립 웹앱<br/>' +
        '장면 그림·캐릭터·패턴은 모두 앱에 내장되어 오프라인에서도 열려요. 대화 기록은 저장되지 않고, 표현장·설정만 이 브라우저에 남아요.<br/>' +
        '내 키로 대화할 때는 입력한 문장·음성이 Gemini로, 키 없이 서버 AI로 대화할 때는 입력한 글만 fox-api 서버로 전송되어 답변이 만들어집니다(녹음 파일은 서버로 보내지 않아요).<br/>' +
        '© Fox Signal' +
      '</div></div>' +
    '</div>';
  }

  /* ================= 모의시험 ================= */
  function shuffle(a) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  function examLang() { return S.exam && S.exam.type === 'sjpt' ? 'ja' : S.exam && S.exam.type === 'tsc' ? 'zh' : 'en'; }
  function examTypeOf(type) { return type || (S.exam && S.exam.type) || 'opic'; }
  function examLevels() { return S.examOpts.level || (S.examOpts.level = { opic: 'mid', sjpt: 'mid', tsc: 'mid' }); }
  function examLevel(type) { var l = examLevels(); return l[examTypeOf(type)] || 'mid'; }
  function levelName(lv) { return lv === 'basic' ? '초급' : lv === 'adv' ? '고급' : '중급'; }
  function qParts(q) {
    var lg = examLang();
    if (lg === 'zh') return { text: q.q.zh, reading: q.q.zhP || '', kr: q.q.kr || '' };
    var ja = lg === 'ja';
    return { text: ja ? q.q.ja : q.q.en, reading: ja ? (q.q.jaR || '') : '', kr: q.q.kr || '' };
  }
  function levelLabel(lv) {
    if (examLang() === 'ja') return lv === 'basic' ? '🌱 초급 · Lv.3~4' : lv === 'mid' ? '🌿 중급 · Lv.5~6' : '🔥 고급 · Lv.7+';
    if (examLang() === 'zh') return lv === 'basic' ? '🌱 초급 · Lv.1~4' : lv === 'mid' ? '🌿 중급 · Lv.5~7' : '🔥 고급 · Lv.8~10';
    return lv === 'basic' ? '🌱 초급 · IM1~2' : lv === 'mid' ? '🌿 중급 · IH' : '🔥 고급 · AL';
  }
  function examName() {
    if (S.exam && S.exam.type === 'sjpt') return 'SJPT 모의시험';
    if (S.exam && S.exam.type === 'tsc') return 'TSC 모의시험';
    return 'OPIc 모의시험';
  }
  function examTypeName(type) { return type === 'sjpt' ? 'SJPT' : type === 'tsc' ? 'TSC' : 'OPIc'; }
  function examLangFor(type) { return type === 'sjpt' ? 'ja' : type === 'tsc' ? 'zh' : 'en'; }

  /* ---- 난이도 태그: 시험 시작 때 고른 단계(basic/mid/adv)로 문제 풀을 고른다 ---- */
  function qTag(type, q) {
    if (!q) return 'mid';
    if (q.lv) return q.lv;
    var id = q.id || '';
    if (type === 'opic') {
      if (id === 'op-intro') return 'all';
      var m = /^rp-(\d+)$/.exec(id);
      if (m) { var n = Number(m[1]); return n <= 5 ? 'basic' : n <= 10 ? 'mid' : 'adv'; }
      if (/^sp-/.test(id)) return 'adv';
      if (/-1$/.test(id)) return 'basic';
      if (/-2$/.test(id)) return 'mid';
      if (/-3$/.test(id)) return 'adv';
      return 'mid';
    }
    if (type === 'sjpt') {
      m = /^sj-d(\d+)$/.exec(id);
      if (m) return Number(m[1]) <= 8 ? 'basic' : 'mid';
      m = /^sj-p(\d+)$/.exec(id);
      if (m) return Number(m[1]) <= 5 ? 'basic' : 'mid';
      m = /^sj-s(\d+)$/.exec(id);
      if (m) { var sn = Number(m[1]); return sn <= 4 ? 'basic' : sn <= 8 ? 'mid' : 'adv'; }
      if (/^sj-o/.test(id)) return ({ 'sj-o1': 'mid', 'sj-o2': 'mid', 'sj-o4': 'mid', 'sj-o6': 'mid', 'sj-o9': 'mid', 'sj-o11': 'mid' })[id] || 'adv';
      return 'mid';
    }
    return q.lv || 'mid';
  }
  function levelPool(list, type, lv) {
    var hit = (list || []).filter(function (q) { return qTag(type, q) === lv; });
    return hit.length ? hit : (list || []).slice();
  }
  /* 난이도별 문항 수 — 화면 버튼 라벨에도 그대로 쓴다 */
  function examPlan(type, mode, lv) {
    lv = lv || 'mid';
    if (type === 'opic') {
      var main = lv === 'basic' ? 2 : lv === 'mid' ? 4 : 6;
      var extra = (mode === 'full' ? 1 : 0) + (lv === 'adv' && mode === 'full' ? 1 : 0);
      return 1 + main + extra;
    }
    if (type === 'sjpt') return lv === 'basic' ? 4 : 5;
    return lv === 'basic' ? 5 : lv === 'mid' ? 7 : 10;
  }

  function renderExam() {
    if (S.exam && S.exam.phase === 'run') return renderExamRun();
    if (S.exam && S.exam.phase === 'result') return renderExamResult();
    return renderExamIntro();
  }

  function levelPick(type) {
    var cur = examLevel(type);
    var opts = [['basic', '🌱 초급', type === 'opic' ? 'IM1 이하' : type === 'sjpt' ? 'Lv.3~4' : 'Lv.1~4'],
      ['mid', '🌿 중급', type === 'opic' ? 'IM2~IH' : type === 'sjpt' ? 'Lv.5~6' : 'Lv.5~7'],
      ['adv', '🔥 고급', type === 'opic' ? 'AL' : type === 'sjpt' ? 'Lv.7+' : 'Lv.8~10']];
    return '<div class="lv-pick" role="group" aria-label="난이도">' + opts.map(function (o) {
      return '<button type="button" data-act="exam-level" data-type="' + type + '" data-lv="' + o[0] + '" class="' + (cur === o[0] ? 'on' : '') + '">' +
        '<b>' + o[1] + '</b><i>' + o[2] + '</small></i></button>';
    }).join('') + '</div>';
  }

  function renderExamIntro() {
    var opicTopics = (window.FT_EXAM_OPIC && window.FT_EXAM_OPIC.topics) || [];
    var sel = S.examOpts.topics || [];
    var lvO = examLevel('opic'), lvS = examLevel('sjpt'), lvZ = examLevel('tsc');
    return '<div class="wrap">' +
      '<div class="exam-hero">' +
        '<span class="eh-emo">🎯</span>' +
        '<h2>실전처럼 말해 보는 모의시험</h2>' +
        '<p>난이도를 고르면 <b>그 단계에 맞는 문제</b>가 나와요. 질문을 듣고 제한 시간 안에 마이크로 답하면, 끝나면 문항별 <b>내 답변 · 교정 포인트 · 3단계 모범 답안</b>을 받아요.</p>' +
        '<div class="eh-badges"><span class="eh-badge">🌱🌿🔥 난이도별 출제</span><span class="eh-badge">⏱ 답변 타이머</span><span class="eh-badge">🎙 녹음·STT</span><span class="eh-badge">📊 AI 참고 등급</span></div>' +
      '</div>' +
      '<div class="exam-select">' +
        '<div class="exam-card">' +
          '<div class="ec-head"><span class="flag">🇺🇸</span><b>OPIc</b><i>ENGLISH</i></div>' +
          '<p class="ec-flow">자기소개 → 관심 주제 콤보(묘사·루틴·과거) → 롤플레이 → 돌발 질문</p>' +
          '<p class="ec-lv-label">난이도 · 출제 문제</p>' + levelPick('opic') +
          '<div class="exam-chips">' + opicTopics.map(function (t) {
            return '<button class="exam-chip' + (sel.indexOf(t.id) >= 0 ? ' on' : '') + '" type="button" data-act="exam-topic" data-id="' + t.id + '">' + esc(t.name) + '</button>';
          }).join('') + '</div>' +
          '<div class="ec-actions">' +
            '<button class="btn primary" type="button" data-act="exam-start" data-type="opic" data-mode="full">실전 ' + examPlan('opic', 'full', lvO) + '문항 · ' + levelName(lvO) + ' 시작</button>' +
            '<button class="btn ghost" type="button" data-act="exam-start" data-type="opic" data-mode="quick">빠른 ' + examPlan('opic', 'quick', lvO) + '문항</button>' +
          '</div>' +
          '<p class="exam-note">초급은 짧은 묘사·일상 질문, 고급은 사회·비교·돌발·복합 상황까지 나와요. 주제를 고르지 않으면 매회 무작위(최대 2개).</p>' +
        '</div>' +
        '<div class="exam-card">' +
          '<div class="ec-head"><span class="flag">🇯🇵</span><b>SJPT</b><i>日本語</i></div>' +
          '<p class="ec-flow">일상 응답 2문항 → 그림 묘사 → 상황 대처 → 의견 말하기</p>' +
          '<p class="ec-lv-label">난이도 · 출제 문제</p>' + levelPick('sjpt') +
          '<div class="exam-chips"><span class="eh-badge">🖼 그림 묘사 포함</span><span class="eh-badge">후리가나 모범 답안</span><span class="eh-badge">Lv.1~10 참고</span></div>' +
          '<div class="ec-actions"><button class="btn primary" type="button" data-act="exam-start" data-type="sjpt" data-mode="full">SJPT ' + examPlan('sjpt', 'full', lvS) + '문항 · ' + levelName(lvS) + ' 시작</button></div>' +
          '<p class="exam-note">초급은 하루 일상 질문 위주, 고급은 의견·비교·복합 상황 위주로 출제돼요. 그림은 앱에 내장된 SVG라 인터넷 없이도 보여요.</p>' +
        '</div>' +
        '<div class="exam-card">' +
          '<div class="ec-head"><span class="flag">🇨🇳</span><b>TSC</b><i>中文 · 汉语口语</i></div>' +
          '<p class="ec-flow">자기소개 → 일상 응답 → 그림 묘사 → 상황 대처 → 의견 말하기</p>' +
          '<p class="ec-lv-label">난이도 · 출제 문제</p>' + levelPick('tsc') +
          '<div class="exam-chips"><span class="eh-badge">30문항 은행</span><span class="eh-badge">병음 + 한글 발음</span><span class="eh-badge">Lv.1~10 참고</span></div>' +
          '<div class="ec-actions"><button class="btn primary" type="button" data-act="exam-start" data-type="tsc" data-mode="full">TSC ' + examPlan('tsc', 'full', lvZ) + '문항 · ' + levelName(lvZ) + ' 시작</button></div>' +
          '<p class="exam-note">문항마다 초급·중급·고급 모범 답안에 병음과 한글 발음을 함께 붙였어요.</p>' +
        '</div>' +
      '</div>' +
      '<p class="exam-tip">💡 결과의 등급은 <b>연습용 참고 등급</b>이에요. 실제 OPIc·SJPT·TSC는 공인 평가기관의 채점으로 매겨지며, 이 앱의 등급과 다를 수 있습니다. 답변은 저장되지 않으니 필요하면 표현장에 저장해 두세요.</p>' +
    '</div>';
  }

  /* 최근 회차에 나온 문제는 뒤로 미룬다 — 매 회차 문제가 달라지게 */
  function pickFresh(list, n) {
    var recent = S.examOpts.recent || [];
    var fresh = list.filter(function (q) { return q && recent.indexOf(q.id) < 0; });
    var pool = fresh.length >= n ? fresh : list;
    return shuffle(pool).slice(0, n);
  }
  function rememberQs(qs) {
    var ids = qs.map(function (q) { return q && q.id; }).filter(Boolean);
    S.examOpts.recent = ids.concat(S.examOpts.recent || []).slice(0, 12);
  }
  function combosFor(t, lv, count) {
    var order = ['basic', 'mid', 'adv'];
    var out = [];
    for (var i = 0; i < count; i++) {
      var want = order[i] || 'adv';
      var hit = t.combos.filter(function (c) { return qTag('opic', c) === want && out.indexOf(c) < 0; })[0];
      if (!hit) hit = t.combos.filter(function (c) { return out.indexOf(c) < 0; })[0];
      if (hit) out.push(hit);
    }
    return out;
  }
  function buildOpicQuestions(mode, lv) {
    var OP = window.FT_EXAM_OPIC;
    var all = OP.topics;
    lv = lv || 'mid';
    var wantTopics = mode === 'full' ? 2 : 1;
    var picked = (S.examOpts.topics || []).slice(0, 2);
    if (!picked.length) picked = pickFresh(all, wantTopics).map(function (t) { return t.id; });
    if (mode === 'full' && picked.length === 1) {
      var rest = all.map(function (t) { return t.id; }).filter(function (id) { return picked.indexOf(id) < 0; });
      if (rest.length) picked.push(shuffle(rest)[0]);
    }
    if (mode !== 'full') picked = picked.slice(0, 1);
    var per = lv === 'basic' ? 1 : lv === 'mid' ? 2 : 3;
    var qs = [OP.intro];
    picked.forEach(function (id) {
      var t = all.filter(function (x) { return x.id === id; })[0];
      if (!t) return;
      combosFor(t, lv, per).forEach(function (c) { qs.push(c); });
    });
    if (mode === 'full') qs = qs.concat(pickFresh(levelPool(OP.rollplay, 'opic', lv), 1));
    if (lv === 'adv' && mode === 'full') qs = qs.concat(pickFresh(levelPool(OP.surprise, 'opic', 'adv'), 1));
    rememberQs(qs);
    return qs;
  }
  function buildSjptQuestions(mode, lv) {
    var SJ = window.FT_EXAM_SJPT;
    lv = lv || 'mid';
    var dailyLv = lv === 'adv' ? 'mid' : lv;
    var qs = pickFresh(levelPool(SJ.daily, 'sjpt', dailyLv), 2)
      .concat(pickFresh(levelPool(SJ.picture, 'sjpt', dailyLv), 1))
      .concat(pickFresh(levelPool(SJ.situation, 'sjpt', lv), 1));
    if (lv !== 'basic') qs = qs.concat(pickFresh(levelPool(SJ.opinion, 'sjpt', lv === 'adv' ? 'adv' : 'mid'), 1));
    rememberQs(qs);
    return qs;
  }
  function buildTscQuestions(mode, lv) {
    var T = window.FT_EXAM_TSC || { intro: [], daily: [], picture: [], situation: [], opinion: [] };
    lv = lv || 'mid';
    var qs = [].concat(pickFresh(levelPool(T.intro, 'tsc', 'basic'), 1));
    var dailyLv = lv === 'adv' ? 'mid' : lv;
    qs = qs.concat(pickFresh(levelPool(T.daily, 'tsc', dailyLv), lv === 'basic' ? 2 : lv === 'mid' ? 2 : 3));
    qs = qs.concat(pickFresh(levelPool(T.picture, 'tsc', lv === 'basic' ? 'basic' : 'adv'), lv === 'basic' ? 1 : 2));
    qs = qs.concat(pickFresh(levelPool(T.situation, 'tsc', lv === 'basic' ? 'basic' : 'adv'), lv === 'basic' ? 1 : lv === 'mid' ? 1 : 2));
    if (lv !== 'basic') qs = qs.concat(pickFresh(levelPool(T.opinion, 'tsc', lv === 'adv' ? 'adv' : 'mid'), lv === 'adv' ? 2 : 1));
    rememberQs(qs);
    return qs;
  }
  function buildExamQuestions(type, mode, lv) {
    if (type === 'sjpt') return buildSjptQuestions(mode, lv);
    if (type === 'tsc') return buildTscQuestions(mode, lv);
    return buildOpicQuestions(mode, lv);
  }

  function startExam(type, mode, lv) {
    var lang = examLangFor(type);
    lv = lv || examLevel(type);
    if (S.lang !== lang) {
      S.lang = lang;
      if (S.session) S.session = null;
      document.querySelectorAll('#langSwitch button').forEach(function (b) { b.classList.toggle('on', b.dataset.lang === lang); });
      toast((type === 'sjpt' ? 'SJPT는 일본어로' : type === 'tsc' ? 'TSC는 중국어로' : 'OPIc는 영어로') + ' 진행돼요');
    }
    var qs = buildExamQuestions(type, mode, lv);
    S.exam = {
      type: type, mode: mode, lv: lv, qs: qs, idx: 0, answers: [], drafts: {}, audio: {},
      phase: 'run', recording: false, timer: null, ai: null, aiError: '', evaluating: !!apiKey(),
      started: Date.now(), level: null
    };
    S.view = 'exam'; setNav('exam');
    view.innerHTML = renderExamRun();
    bindExamInput();
    view.scrollTop = 0;
    setTimeout(examSpeakQuestion, 320);
  }

  function renderExamRun() {
    var ex = S.exam, q = ex.qs[ex.idx];
    var p = qParts(q);
    var lg = examLang();
    var pct = Math.round((ex.idx) / ex.qs.length * 100);
    var picture = q.scene ? '<div class="pic-frame">' + sceneOf(q.scene) + '<span class="pic-tag">🖼 상황 그림</span></div>' : '';
    var hint = q.hint ? '<div class="q-hint">' + q.hint.split(' · ').map(function (h) { return '<span>' + esc(h) + '</span>'; }).join('') + '</div>' : '';
    var dots = ex.qs.map(function (_, i) {
      return '<i class="' + (i < ex.idx ? 'done' : i === ex.idx ? 'now' : '') + '"></i>';
    }).join('');
    return '<div class="wrap exam-wrap">' +
      '<div class="exam-top"><button class="ex-x" type="button" data-act="exam-quit" aria-label="나가기">✕</button>' +
        '<div class="ex-t"><b>' + examName() + ' · ' + levelName(ex.lv) + '</b><i>' + (ex.idx + 1) + ' / ' + ex.qs.length + ' 문항 · ' + esc(q.kind) + '</i></div>' +
        '<span class="pill">참고용</span></div>' +
      '<div class="exam-progress"><i style="width:' + pct + '%"></i></div>' +
      '<div class="qcard"><div class="qcard-body">' +
        '<span class="q-badge">' + esc(q.kind) + '</span><span class="q-num">Q' + (ex.idx + 1) + '</span>' +
        '<p class="q-text ' + lg + '">' + esc(p.text) + '</p>' +
        (S.settings.showReading && p.reading ? '<p class="q-reading">' + esc(p.reading) + '</p>' : '') +
        (p.kr ? '<p class="q-kr">' + esc(p.kr) + '</p>' : '') +
        hint + picture +
        '<div class="q-tools"><button class="btn soft" type="button" data-act="exam-replay">🔊 질문 다시 듣기</button>' +
          '<button class="btn soft" type="button" data-act="exam-peek" id="examPeek">💡 모범 답안 3단계 보기</button>' +
          '<small>실전은 1회 재생 · 연습은 반복 가능</small></div>' +
        '<div class="q-models" id="qModels" style="display:none">' +
          '<div class="qm-head">💡 모범 답안 3단계 <span>' + levelName(ex.lv) + ' 답안을 먼저 보세요</span></div>' +
          '<div class="models">' + modelCards(q, lg) + '</div>' +
        '</div>' +
      '</div></div>' +
      '<div class="exam-answer">' +
        '<div class="timer-row"><span>답변 제한 시간</span><b id="examTime">' + fmtTime(q.limit) + '</b></div>' +
        '<div class="exam-bar"><i id="examBar" style="width:100%"></i></div>' +
        '<textarea class="exam-text" id="examText" placeholder="답변이 여기에 기록돼요. 마이크가 안 되면 직접 입력해도 됩니다.">' + esc(ex.drafts[ex.idx] || '') + '</textarea>' +
        '<div class="exam-live" id="examLive"></div>' +
        '<div class="exam-actions">' +
          '<button class="btn exam-mic" type="button" id="examMic" data-act="exam-answer">🎙 답변 시작</button>' +
          '<button class="btn ghost" type="button" id="examNext" data-act="exam-next">' + (ex.idx + 1 === ex.qs.length ? '시험 종료 · 채점' : '다음 문항 →') + '</button>' +
        '</div>' +
        '<p class="exam-mic-note">마이크를 켜면 말이 끝나도 자동으로 넘어가지 않아요. 다 말한 뒤 <b>답변 종료</b>를 누르고, 필요하면 직접 고쳐 쓰세요.</p>' +
        '<div class="exam-count">' + dots + '</div>' +
      '</div>' +
    '</div>';
  }
  function fmtTime(s) {
    s = Math.max(0, Math.ceil(s));
    return Math.floor(s / 60) + ':' + ('0' + (s % 60)).slice(-2);
  }
  function examCurrentQ() { return S.exam ? S.exam.qs[S.exam.idx] : null; }
  function examSpeakQuestion() {
    var q = examCurrentQ(); if (!q) return;
    var p = qParts(q);
    speak(p.text, { lang: examLang() });
  }
  function modelCards(q, lg) {
    if (!q || !q.models) return '';
    var pick = (S.exam && S.exam.lv) || 'mid';
    return ['basic', 'mid', 'adv'].map(function (lv) {
      var m = q.models[lv];
      if (!m || !m.t) return '';
      var rd = m.r || (lv === 'zh' ? '' : '');
      return '<div class="model ' + lv + (lv === pick ? ' pick' : '') + '">' +
        '<span class="m-lv">' + levelLabel(lv) + (lv === pick ? ' <em class="m-now">이번 난이도</em>' : '') + '</span>' +
        '<p class="m-text ' + (lg || cssLang()) + '">' + esc(m.t) + '</p>' +
        (S.settings.showReading && rd ? '<p class="m-rd">' + esc(rd) + '</p>' : '') +
        '<p class="m-kr">' + esc(m.kr) + '</p>' +
        '<div class="m-acts"><button type="button" data-act="model-play-inline" data-q="' + esc(q.id) + '" data-lv="' + lv + '">🔊 듣기</button></div>' +
        '</div>';
    }).join('');
  }

  function bindExamInput() {
    var ta = $('examText');
    if (!ta) return;
    ta.addEventListener('input', function () {
      if (S.exam) S.exam.drafts[S.exam.idx] = ta.value;
    });
  }

  function examStartAnswer() {
    var ex = S.exam; if (!ex || ex.phase !== 'run') return;
    if (ex.recording) { examStopAnswer(); return; }
    var q = examCurrentQ();
    ex.recording = true; ex.answerStart = Date.now(); ex.pendingAudio = null;
    var mic = $('examMic');
    if (mic) { mic.classList.add('rec'); mic.textContent = '■ 답변 종료'; }
    var next = $('examNext'); if (next) next.disabled = true;
    var total = q.limit;
    var timer = setInterval(function () {
      var left = total - (Date.now() - ex.answerStart) / 1000;
      var tEl = $('examTime'), bEl = $('examBar');
      if (tEl) { tEl.textContent = fmtTime(left); tEl.classList.toggle('warn', left <= 10); }
      if (bEl) { bEl.style.width = Math.max(0, left / total * 100) + '%'; bEl.classList.toggle('warn', left <= 10); }
      if (left <= 0) { examStopAnswer(); toast('⏰ 답변 시간이 끝났어요. 다음 문항으로 넘어가세요.'); }
    }, 200);
    ex.timer = timer;
    /* 말로 모드: 브라우저 음성인식만 쓴다(MediaRecorder 와 마이크를 동시에 잡으면 모바일 크롬에서 인식이 죽는다).
       녹음 모드: 음성 파일만 녹음하고, 답변 글은 직접 입력한다. */
    if (S.settings.micMode === 'record') {
      startRecording(function (a) {
        if (a && S.exam) S.exam.pendingAudio = 'data:' + a.mime + ';base64,' + a.data;
      }, function () {});
      setExamLive('● 녹음 중 · 다 말한 뒤 “■ 답변 종료”를 누르세요');
    } else {
      examListen();
    }
  }
  function setExamLive(html) {
    var live = $('examLive');
    if (live) live.innerHTML = html;
  }
  function examListen() {
    var ex = S.exam; if (!ex || !ex.recording) return;
    var ok = streamStart({
      lang: examLang(),
      onText: function (chunk) {
        var ta = $('examText');
        if (!ta || !S.exam) return;
        ta.value = joinSpeak(ta.value, chunk.trim());
        S.exam.drafts[S.exam.idx] = ta.value;
        setExamLive('<span class="rec-dot"></span> 듣는 중… ' + (ta.value ? '기록 ' + ta.value.length + '자 · ' : ''));
      },
      onInterim: function (interim) {
        setExamLive('<span class="rec-dot"></span> 듣는 중… ' + esc(interim || ''));
      },
      onStop: function () { setExamLive(''); }
    });
    if (ok) setExamLive('<span class="rec-dot"></span> 듣는 중… 말이 끝나도 계속 들어요. 다 말하면 “■ 답변 종료”');
    else setExamLive('마이크를 쓸 수 없어요. 아래 칸에 직접 입력해도 채점돼요.');
  }
  function examStopAnswer() {
    var ex = S.exam; if (!ex) return;
    ex.recording = false;
    if (ex.timer) { clearInterval(ex.timer); ex.timer = null; }
    streamStop(true);
    stopRecognition();
    stopRecording();
    var mic = $('examMic');
    if (mic) { mic.classList.remove('rec'); mic.textContent = '🎙 답변 다시 하기'; }
    var next = $('examNext'); if (next) next.disabled = false;
    setExamLive('');
    var ta = $('examText'); if (ta) ex.drafts[ex.idx] = ta.value;
    if (ex.answerStart) ex.seconds = Math.min(ex.qs[ex.idx].limit, Math.round((Date.now() - ex.answerStart) / 1000));
    ex.answerStart = null;
  }
  function examNext() {
    var ex = S.exam; if (!ex) return;
    if (ex.recording) {
      examStopAnswer();
      setTimeout(examCommitAndGo, 420);
      return;
    }
    examCommitAndGo();
  }
  function examCommitAndGo() {
    var ex = S.exam; if (!ex) return;
    var ta = $('examText');
    var text = ta ? ta.value.trim() : (ex.drafts[ex.idx] || '');
    ex.drafts[ex.idx] = text;
    ex.answers[ex.idx] = { text: text, seconds: ex.seconds || 0, audio: ex.pendingAudio || ex.audio[ex.idx] || '' };
    if (ex.pendingAudio) ex.audio[ex.idx] = ex.pendingAudio;
    ex.pendingAudio = null; ex.seconds = 0;
    if (ex.idx + 1 < ex.qs.length) {
      ex.idx++;
      view.innerHTML = renderExamRun();
      bindExamInput();
      view.scrollTop = 0;
      setTimeout(examSpeakQuestion, 350);
    } else {
      finishExam();
    }
  }
  function finishExam() {
    var ex = S.exam; if (!ex) return;
    stopSpeak(); stopRecognition(); streamStop(true); stopRecording();
    if (ex.timer) clearInterval(ex.timer);
    ex.phase = 'result';
    ex.level = heuristicExam(ex);
    S.examLast = true;
    render();
    view.scrollTop = 0;
    if (apiKey()) examEvaluate();
    else ex.evaluating = false;
  }

  function heuristicExam(ex) {
    var lang = ex.type === 'sjpt' ? 'ja' : ex.type === 'tsc' ? 'zh' : 'en';
    var answered = 0, totalUnits = 0;
    var units = ex.qs.map(function (q, i) {
      var t = ((ex.answers[i] || {}).text || '').trim();
      var u = lang === 'en' ? (t ? t.split(/\s+/).filter(Boolean).length : 0) : t.replace(/\s/g, '').length;
      if (t) { answered++; totalUnits += u; }
      return u;
    });
    var avg = answered ? totalUnits / answered : 0;
    var level, summary;
    if (lang === 'en') {
      level = avg >= 110 ? 'AL' : avg >= 90 ? 'IH' : avg >= 72 ? 'IM3' : avg >= 55 ? 'IM2' : avg >= 40 ? 'IM1' : avg >= 25 ? 'IL' : avg >= 12 ? 'NH' : 'NL';
      if (answered < Math.ceil(ex.qs.length * 0.6) && level !== 'NL') level = { 'AL': 'IH', 'IH': 'IM3', 'IM3': 'IM2', 'IM2': 'IM1', 'IM1': 'IL', 'IL': 'NH' }[level] || level;
      summary = ex.qs.length + '문항 중 ' + answered + '문항에 답했고, 답변 한 개의 평균 길이는 약 ' + Math.round(avg) + '단어예요. ' +
        (avg >= 55 ? '문장을 이어 붙이는 힘이 좋아요. 이제 접속사(because, however, so)로 이유와 반전을 더해 보세요.' : avg >= 30 ? '기본 문장은 잘 나와요. “왜?”에 해당하는 이유 문장을 한 줄 더 붙이면 등급이 올라가요.' : '답변이 짧아요. 질문에 한 문장 더해 “이유 + 경험”을 말하는 연습을 해 보세요.');
    } else if (lang === 'zh') {
      level = avg >= 60 ? 'Lv.9' : avg >= 48 ? 'Lv.8' : avg >= 38 ? 'Lv.7' : avg >= 28 ? 'Lv.6' : avg >= 20 ? 'Lv.5' : avg >= 14 ? 'Lv.4' : avg >= 9 ? 'Lv.3' : avg >= 5 ? 'Lv.2' : 'Lv.1';
      summary = ex.qs.length + '문항 중 ' + answered + '문항에 답했고, 답변 한 개의 평균 길이는 약 ' + Math.round(avg) + '자(글자)예요. ' +
        (avg >= 40 ? '문장을 이어 말하는 힘이 좋아요. 因为(because)·但是(but)로 이유와 반전을 붙이면 더 좋아져요.' : avg >= 22 ? '기본 문장은 나와요. “为什么?”에 해당하는 이유를 한 문장 더 붙여 보세요.' : '짧게라도 소리 내어 답하는 것부터. 모범 답안 초급을 따라 말해 보세요.');
    } else {
      level = avg >= 65 ? 'Lv.8' : avg >= 52 ? 'Lv.7' : avg >= 40 ? 'Lv.6' : avg >= 30 ? 'Lv.5' : avg >= 22 ? 'Lv.4' : avg >= 14 ? 'Lv.3' : avg >= 8 ? 'Lv.2' : 'Lv.1';
      summary = ex.qs.length + '문항 중 ' + answered + '문항에 답했고, 답변 한 개의 평균 길이는 약 ' + Math.round(avg) + '자예요. ' +
        (avg >= 35 ? '문장을 자연스럽게 이어 말하고 있어요. “~ので / ~が”로 이유와 반전을 붙이면 더 좋아요.' : avg >= 20 ? '짧은 문장은 정확해요. 한 문장을 “이유 + 행동”으로 늘려 보세요.' : '한 문장으로 또박또박 말하는 것부터 시작해요. 모범 답안 초급을 소리 내어 따라 해 보세요.');
    }
    return { level: level, summary: summary, per: units.map(function (u, i) {
      var q = ex.qs[i];
      var txt = (ex.answers[i] || {}).text || '';
      if (!txt) return { i: i, verdict: '답변 기록이 없어요. 실제 시험에서는 시간이 끝나기 전에 반드시 입을 떼는 연습이 필요해요.', tip: (q.points || [])[0] || '' };
      var short = lang === 'en' ? u < 25 : u < 18;
      return { i: i, verdict: short ? '답변이 조금 짧아요. 질문에 대한 답 + 이유 한 문장을 더하면 훨씬 안정적으로 들려요.' : '답변 길이는 충분해요. 다만 같은 단어 반복을 줄이고 구체적인 예를 하나 넣어 보세요.', tip: (q.points || [])[0] || '' };
    }) };
  }

  function renderExamResult() {
    var ex = S.exam; if (!ex) return '';
    var lang = examLang();
    var ai = ex.ai;
    var level = (ai && ai.level) ? ai.level : (ex.level ? ex.level.level : '—');
    var summary = (ai && ai.summary) ? ai.summary : (ex.level ? ex.level.summary : '');
    var tips = (ai && ai.tips) || [];
    var answered = ex.answers.filter(function (a) { return a && a.text && a.text.trim(); }).length;
    var levelTitle = ex.type === 'sjpt' ? 'SJPT 참고 레벨' : ex.type === 'tsc' ? 'TSC 참고 레벨' : 'OPIc 참고 등급';
    var qhtml = ex.qs.map(function (q, i) {
      var p = qParts(q);
      var a = ex.answers[i] || {};
      var aiPer = null;
      if (ai && ai.per && ai.per.length) { for (var k = 0; k < ai.per.length; k++) if (Number(ai.per[k].i) === i) { aiPer = ai.per[k]; break; } }
      var hv = ex.level.per[i] || {};
      var verdict = (aiPer && aiPer.verdict) ? aiPer.verdict : hv.verdict;
      var tip = (aiPer && aiPer.tip) ? aiPer.tip : hv.tip;
      var fixed = (aiPer && aiPer.fixed) ? aiPer.fixed : '';
      return '<article class="qres">' +
        '<div class="qres-head"><span class="qres-num">' + (i + 1) + '</span><div class="qh-t"><b>[' + esc(q.kind) + '] ' + esc(p.text) + '</b>' +
          '<i>' + (a.text ? ('내 답변' + (a.seconds ? ' ' + a.seconds + '초' : ' · 직접 입력')) : '답변 없음') + '</i></div></div>' +
        '<div class="my-answer"><div class="ma-k">🎤 내 답변</div>' +
          (a.text ? '<p>' + esc(a.text) + '</p>' : '<p class="ma-none">기록된 답변이 없습니다.</p>') +
          (a.audio ? '<div class="ma-actions"><button type="button" data-act="exam-play-answer" data-i="' + i + '">🔊 내 답변 다시 듣기</button></div>' : '') +
        '</div>' +
        '<div class="feedback"><div class="fb-k">🧭 교정 포인트</div><p>' + esc(verdict || '') + '</p>' +
          (fixed ? '<div class="fixed"><b>이렇게 말하면 더 좋아요</b>' + esc(fixed) + '</div>' : '') +
          (tip ? '<p style="margin-top:6px;color:#6E8B72;font-size:11px">💡 ' + esc(tip) + '</p>' : '') +
        '</div>' +
        '<div class="qm-head">💡 모범 답안 3단계</div>' +
        '<div class="models" data-qmodels="' + i + '">' +
          ['basic', 'mid', 'adv'].map(function (lv) {
          var m = q.models[lv];
          return '<div class="model ' + lv + (ex.lv === lv ? ' pick' : '') + '"><span class="m-lv">' + levelLabel(lv) + '</span>' +
            '<p class="m-text ' + lang + '">' + esc(m.t) + '</p>' +
            (S.settings.showReading && m.r ? '<p class="m-rd">' + esc(m.r) + '</p>' : '') +
            '<p class="m-kr">' + esc(m.kr) + '</p>' +
            '<div class="m-acts"><button type="button" data-act="exam-model-play" data-q="' + i + '" data-lv="' + lv + '">🔊 듣기</button>' +
            '<button type="button" data-act="exam-model-save" data-q="' + i + '" data-lv="' + lv + '">⭐ 표현장</button></div></div>';
        }).join('') + '</div>' +
      '</article>';
    }).join('');
    return '<div class="wrap">' +
      '<div class="result-hero"><span class="rh-emo">🎯</span><div class="rh-t"><b>' + examName() + ' 결과</b>' +
        '<i>' + new Date().toLocaleDateString('ko-KR') + ' · ' + ex.qs.length + '문항 중 ' + answered + '문항 답변</i></div>' +
        '<div class="level-badge"><b>' + esc(level) + '</b><span>' + levelTitle + '</span></div></div>' +
      '<p class="disclaimer">※ 이 등급은 연습을 돕기 위한 <b>AI·휴리스틱 참고 등급</b>이며 공식 점수가 아닙니다. 실제 OPIc·SJPT·TSC는 평가기관의 채점 기준과 응시 상황에 따라 다르게 매겨집니다.</p>' +
      '<div class="summary-card"><p>' + esc(summary) + '</p>' +
        (tips.length ? '<ul>' + tips.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>' : '') +
        '<div class="eval-line">' + (ex.evaluating ? '<span class="spinner"></span> AI가 답변을 채점하고 있어요…' : (ai ? '✅ AI 피드백 반영됨' : (ex.aiError ? '⚠️ AI 채점을 못 했어요 · 내장 기준으로 평가' : '내장 기준으로 평가했어요'))) + '</div></div>' +
      '<div class="h-title"><div><h2>문항별 피드백</h2><p>내 답변 → 교정 포인트 → 3단계 모범 답안 순서로 복습해요</p></div>' +
        '<button class="link-btn" type="button" data-act="exam-models-all" id="modelsAllBtn">모범 답안 접기</button></div>' +
      qhtml +
      '<div class="exam-foot"><button class="btn primary" type="button" data-act="exam-restart">같은 시험 다시 보기</button><button class="btn ghost" type="button" data-act="exam-new">다른 시험 보기</button></div>' +
    '</div>';
  }

  function geminiJSON(system, userText, schema, maxTokens) {
    var key = apiKey();
    if (!key) return Promise.reject(new Error('NO_KEY'));
    var model = S.settings.model;
    var url = 'https://generativelanguage.googleapis.com/v1beta/models/' + encodeURIComponent(model) + ':generateContent';
    function body(plain) {
      var cfg = { temperature: 0.35, maxOutputTokens: maxTokens || 2048 };
      if (!plain) { cfg.responseMimeType = 'application/json'; cfg.responseSchema = schema; }
      if (model.indexOf('2.5') === 0) cfg.thinkingConfig = { thinkingBudget: 0 };
      return { systemInstruction: { parts: [{ text: system + (plain ? '\nReturn only JSON.' : '') }] }, contents: [{ role: 'user', parts: [{ text: userText }] }], generationConfig: cfg };
    }
    return fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key }, body: JSON.stringify(body(false)) })
      .then(function (res) {
        if (!res.ok) return res.json().catch(function () { return {}; }).then(function (j) {
          var msg = (j.error && j.error.message) || ('HTTP ' + res.status);
          if (res.status === 400) return fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key }, body: JSON.stringify(body(true)) }).then(function (r2) { return r2.json(); });
          var e = new Error(msg); e.status = res.status; throw e;
        });
        return res.json();
      })
      .then(function (data) {
        var cand = (data.candidates || [])[0];
        var text = cand && cand.content && cand.content.parts ? cand.content.parts.map(function (p) { return p.text || ''; }).join('') : '';
        text = text.trim().replace(/^```(?:json)?/i, '').replace(/```$/, '').trim();
        try { return JSON.parse(text); } catch (e) { throw new Error('PARSE'); }
      });
  }

  function examEvaluate() {
    var ex = S.exam; if (!ex) return;
    var isOpic = ex.type === 'opic', isTsc = ex.type === 'tsc';
    var lang = isOpic ? 'English' : isTsc ? 'Simplified Chinese' : 'Japanese';
    var sys = 'You are an experienced ' + (isOpic ? 'OPIc' : isTsc ? 'TSC (Chinese speaking test)' : 'SJPT') + ' practice rater for Korean learners. Give warm, specific practice feedback (not an official score). ' +
      (isOpic ? 'Estimate an OPIc level among NH, IL, IM1, IM2, IM3, IH, AL based on fluency, coherence, and vocabulary.'
        : isTsc ? 'Estimate a TSC level among Lv.1 to Lv.10 based on pronunciation clarity, grammar, vocabulary, and how fully the answer addresses the question.'
          : 'Estimate an SJPT level among Lv.1 to Lv.10 based on pronunciation-friendly phrasing, grammar, and content.') +
      ' Answer in Korean for explanations, and write the improved sentence in ' + lang + ' only.';
    var lines = ex.qs.map(function (q, i) {
      var p = qParts(q);
      var a = (ex.answers[i] || {}).text || '(답변 없음)';
      return 'Q' + (i + 1) + ' [' + q.kind + '] ' + p.text + '\nLearner answer: ' + a;
    }).join('\n\n');
    var user = 'Mock exam: ' + (isOpic ? 'OPIc (English)' : isTsc ? 'TSC (Chinese)' : 'SJPT (Japanese)') + '\n\n' + lines + '\n\nReturn JSON with: level (string), summary (Korean, 2-3 sentences), tips (array of 2-3 Korean strings), per (array for each question: {i (number), verdict (Korean 1-2 sentences), fixed (improved ' + lang + ' sentence), tip (Korean one line)}).';
    var schema = {
      type: 'OBJECT',
      properties: {
        level: { type: 'STRING' },
        summary: { type: 'STRING' },
        tips: { type: 'ARRAY', items: { type: 'STRING' } },
        per: {
          type: 'ARRAY', items: {
            type: 'OBJECT', properties: {
              i: { type: 'INTEGER' }, verdict: { type: 'STRING' }, fixed: { type: 'STRING' }, tip: { type: 'STRING' }
            }, required: ['i', 'verdict']
          }
        }
      },
      required: ['level', 'summary', 'per']
    };
    geminiJSON(sys, user, schema, 2600).then(function (d) {
      if (!S.exam || S.exam !== ex) return;
      ex.ai = d; ex.evaluating = false;
      render(); view.scrollTop = 0;
    }).catch(function (e) {
      if (!S.exam || S.exam !== ex) return;
      ex.evaluating = false; ex.aiError = errMsg(e);
      render();
      toast('AI 채점을 못 했어요. 내장 기준 결과를 보여드려요.', 'err');
    });
  }

  /* ================= nav / render ================= */
  function setNav(name) {
    document.querySelectorAll('#bottomNav button').forEach(function (b) {
      b.classList.toggle('on', b.dataset.view === name);
      if (b.dataset.view === name) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current');
    });
  }
  function render() {
    stopSpeak(); stopRecognition(); streamStop(true); setListenUI(false);
    setNav(S.view);
    if (S.view === 'talk') view.innerHTML = S.session ? renderChat() : renderHome();
    else if (S.view === 'study') view.innerHTML = renderStudy();
    else if (S.view === 'exam') view.innerHTML = renderExam();
    else if (S.view === 'kids') view.innerHTML = renderKids();
    else if (S.view === 'notes') view.innerHTML = renderNotes();
    else if (S.view === 'settings') view.innerHTML = renderSettings();
    view.scrollTop = 0;
    if (S.view === 'talk') {
      if (S.session) { bindInput(); rebuildChat(); }
    }
  }
  function rebuildChat() {
    var box = $('msgs'); if (!box || !S.session) return;
    box.innerHTML = '';
    S.session.msgs.forEach(function (m) { appendMsg(m); });
    var lastAi = null;
    for (var i = S.session.msgs.length - 1; i >= 0; i--) if (S.session.msgs[i].role === 'ai') { lastAi = S.session.msgs[i]; break; }
    setSuggest(lastAi ? lastAi.hints : []);
    scrollBottom();
  }
  function switchView(name) {
    if (name === 'talk' && S.session && !S.session.msgs.length) S.session = null;
    /* 진행 중인 모의시험을 두고 다른 탭으로 가면 그 회차는 끝난 것으로 본다 —
       타이머·마이크를 끄지 않으면 다른 탭에서도 마이크가 살아 있고 언어 전환도 막힌다. */
    if (name !== 'exam' && S.exam && S.exam.phase === 'run') {
      examStopAnswer();
      stopSpeak();
      S.exam = null;
    }
    S.view = name;
    render();
  }

  /* ================= scoring ================= */
  function kanaToHira(s) {
    return s.replace(/[\u30a1-\u30f6]/g,function (c){ return String.fromCharCode(c.charCodeAt(0) - 0x60); });
  }
  function norm(s, lang) {
    s = String(s || '').toLowerCase();
    s = s.replace(/[、。．，,.!?！？「」『』（）()\[\]~〜・:;'"“”‘’\-]/g, '').replace(/\s+/g, '');
    if (lang === 'ja') s = kanaToHira(s);
    return s;
  }
  function lcsRatio(a, b) {
    if (!a || !b) return 0;
    if (a === b) return 1;
    var la = a.length, lb = b.length;
    if (la > 160 || lb > 160) { return (a.indexOf(b) >= 0 || b.indexOf(a) >= 0) ? 0.8 : 0; }
    var prev = new Array(lb + 1).fill(0), cur = new Array(lb + 1).fill(0);
    for (var i = 1; i <= la; i++) {
      for (var j = 1; j <= lb; j++) {
        cur[j] = a[i - 1] === b[j - 1] ? prev[j - 1] + 1 : Math.max(prev[j], cur[j - 1]);
      }
      var t = prev; prev = cur; cur = t; cur[0] = 0;
    }
    return prev[lb] / Math.max(la, lb);
  }
  function similarity(heard, target, reading, lang) {
    var h = norm(heard, lang);
    var a = norm(target, lang);
    var s1 = lcsRatio(h, a);
    var s2 = 0;
    if (lang === 'ja' && reading) {
      var rd = reading.replace(/\([^)]*\)/g, '');
      s2 = lcsRatio(h, norm(rd, 'ja'));
    }
    return Math.max(s1, s2);
  }

  function practice(text, reading, lang, onResult) {
    if (!SR) { toast('따라 말하기는 크롬 마이크에서 동작해요.', 'err'); return; }
    startRecognition(function (heard) {
      var sim = similarity(heard, text, reading, lang);
      var pct = Math.round(sim * 100);
      if (pct > 98) pct = 98;
      pct = Math.max(5, pct);
      onResult({ pct: pct, heard: heard });
    }, null, function () {}, lang);
  }

  /* ================= save phrase ================= */
  function savePhrase(o) {
    var exists = S.phrases.some(function (p) { return p.text === o.text && p.lang === o.lang; });
    if (exists) { toast('이미 표현장에 있어요.'); return; }
    var t = o.topicId ? topicById(o.topicId) : null;
    S.phrases.push({
      id: 'p' + Date.now() + Math.floor(Math.random() * 99),
      text: o.text, reading: o.reading || '', kr: o.kr || '', lang: o.lang || S.lang,
      topic: o.topicId || '', topicName: t ? t.name : '',
      date: new Date().toISOString().slice(5, 10).replace('-', '.')
    });
    savePhrases();
    toast('⭐ 표현장에 저장했어요.', 'ok');
  }

  /* ================= actions ================= */
  function msgAt(i) { return S.session ? S.session.msgs[Number(i)] : null; }

  document.addEventListener('click', function (ev) {
    var el = ev.target.closest('[data-act]');
    if (!el) return;
    var act = el.dataset.act;

    if (act === 'exam-topic') {
      var tid = el.dataset.id;
      var arr = S.examOpts.topics;
      var at = arr.indexOf(tid);
      if (at >= 0) arr.splice(at, 1);
      else { arr.push(tid); if (arr.length > 2) arr.shift(); }
      render();
      return;
    }
    if (act === 'exam-start') { startExam(el.dataset.type, el.dataset.mode || 'full', examLevel(el.dataset.type)); return; }
    if (act === 'exam-level') {
      var lvT = el.dataset.type || 'opic';
      examLevels()[lvT] = el.dataset.lv || 'mid';
      render();
      return;
    }
    if (act === 'model-play-inline') {
      var qi = examCurrentQ();
      var mv = qi && qi.models && qi.models[el.dataset.lv];
      if (mv) speak(mv.t, { lang: examLang() });
      return;
    }
    if (act === 'exam-quit') {
      if (confirm('시험을 그만둘까요? 지금까지의 답변은 저장되지 않아요.')) { stopSpeak(); stopRecognition(); streamStop(true); stopRecording(); S.exam = null; render(); }
      return;
    }
    if (act === 'exam-replay') { examSpeakQuestion(); return; }
    if (act === 'exam-peek') {
      var qm = $('qModels');
      if (!qm) return;
      var opened = qm.style.display === 'none';
      qm.style.display = opened ? '' : 'none';
      el.textContent = opened ? '🙈 모범 답안 접기' : '💡 모범 답안 3단계 보기';
      if (opened) {
        try { qm.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); } catch (e) {}
      }
      return;
    }
    if (act === 'exam-models-all') {
      var boxes = document.querySelectorAll('.qres .models');
      if (!boxes.length) return;
      var hideAll = false;
      for (var bi = 0; bi < boxes.length; bi++) { if (boxes[bi].style.display !== 'none') { hideAll = true; break; } }
      for (var bj = 0; bj < boxes.length; bj++) boxes[bj].style.display = hideAll ? 'none' : '';
      el.textContent = hideAll ? '모범 답안 펼치기' : '모범 답안 접기';
      return;
    }
    if (act === 'exam-answer') { examStartAnswer(); return; }
    if (act === 'exam-next') { examNext(); return; }
    if (act === 'exam-restart') {
      if (!S.exam) { render(); return; }
      var t0 = S.exam.type, m0 = S.exam.mode, l0 = S.exam.lv;
      startExam(t0, m0, l0);
      return;
    }
    if (act === 'exam-new') { S.exam = null; render(); view.scrollTop = 0; return; }
    if (act === 'exam-play-answer') {
      if (!S.exam) return;
      var au = (S.exam.answers[Number(el.dataset.i)] || {}).audio;
      if (au) { try { new Audio(au).play(); } catch (e) { toast('녹음을 재생할 수 없어요.'); } }
      return;
    }
    if (act === 'exam-model-play' || act === 'exam-model-save') {
      if (!S.exam) return;
      var qq = S.exam.qs[Number(el.dataset.q)];
      if (!qq) return;
      var mm = qq.models[el.dataset.lv];
      if (!mm) return;
      var lng = examLang();
      if (act === 'exam-model-play') { speak(mm.t, { lang: lng }); return; }
      savePhrase({ text: mm.t, reading: mm.r || '', kr: mm.kr, lang: lng, topicId: '' });
      el.textContent = '⭐ 저장됨';
      return;
    }

    if (act === 'start-free') { startSession({ topicId: 'free' }); return; }
    if (act === 'start-topic') { startSession({ topicId: el.dataset.id }); return; }
    if (act === 'start-custom') {
      var ci = $('customInput');
      var v = ci ? ci.value.trim() : '';
      if (!v) { toast('주제를 적어 주세요. 예) 후쿠오카 가족 여행 체크인'); if (ci) ci.focus(); return; }
      startSession({ custom: v });
      return;
    }
    if (act === 'scroll-topics') { var g = $('topicGrid'); if (g) g.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
    if (act === 'leave') { S.session = null; stopSpeak(); render(); return; }
    if (act === 'to-study') {
      S.study.mode = '';
      if (S.session) {
        S.study.topicId = S.session.topicId;
        if (S.session.custom) S.study.topicId = null;
      }
      S.view = 'study'; render(); return;
    }
    if (act === 'go-study') { if (S.view !== 'study') { S.study.mode = ''; S.study.topicId = null; S.study.quiz = null; } S.view = 'study'; render(); return; }
    if (act === 'go-exam') { S.view = 'exam'; render(); return; }
    if (act === 'go-kids') { S.view = 'kids'; render(); return; }
    if (act === 'go-talk') { S.view = 'talk'; render(); return; }
    if (act === 'open-settings') { S.view = 'settings'; render(); return; }

    if (act === 'send') {
      var inp = $('msgInput');
      stopChatListen();
      sendMessage(inp ? inp.value : '');
      return;
    }
    if (act === 'mic') { chatMic(); return; }
    if (act === 'micmode') { setMicMode(el.dataset.mode); return; }
    if (act === 'miclang') {
      S.micLang = S.micLang === 'ko' ? 'target' : 'ko';
      el.textContent = '🎤 ' + (S.micLang === 'ko' ? '한' : (S.lang === 'en' ? 'EN' : S.lang === 'zh' ? 'ZH' : 'JA'));
      toast(S.micLang === 'ko' ? '한국어로 말하기 · 질문은 AI가 알아들어요' : '학습 언어로 말하기');
      return;
    }
    if (act === 'rate') {
      var r = Number(el.dataset.rate);
      S.settings.rate = r; saveSettings();
      document.querySelectorAll('[data-act="rate"]').forEach(function (b) {
        b.classList.toggle('on', Number(b.dataset.rate) === r);
      });
      toast('말하기 속도 ' + r + 'x');
      return;
    }
    if (act === 'toggle-reading') {
      S.settings.showReading = !S.settings.showReading; saveSettings();
      document.body.classList.toggle('hide-reading', !S.settings.showReading);
      document.querySelectorAll('[data-act="toggle-reading"]').forEach(function (b) {
        if (/발음/.test(b.textContent)) b.textContent = '발음 ' + (S.settings.showReading ? 'ON' : 'OFF');
      });
      if (S.view === 'talk' && S.session) rebuildChat(); else render();
      toast('발음 표기 ' + (S.settings.showReading ? 'ON' : 'OFF'));
      return;
    }
    if (act === 'toggle-kr') {
      S.settings.showKr = !S.settings.showKr; saveSettings();
      document.body.classList.toggle('hide-kr', !S.settings.showKr);
      if (S.view === 'talk' && S.session) rebuildChat(); else render();
      toast('한국어 뜻 ' + (S.settings.showKr ? 'ON' : 'OFF'));
      return;
    }
    if (act === 'play-msg') {
      var mm = msgAt(el.dataset.i);
      if (mm && mm.text) speak(mm.text, { btn: el });
      return;
    }
    if (act === 'save-msg') {
      var ms = msgAt(el.dataset.i);
      if (ms) savePhrase({ text: ms.text, reading: ms.reading, kr: ms.kr, lang: S.lang, topicId: S.session ? S.session.topicId : '' });
      return;
    }
    if (act === 'coach-play') { speak(el.dataset.expr); return; }
    if (act === 'coach-save') {
      savePhrase({ text: el.dataset.expr, reading: el.dataset.rd, kr: el.dataset.kr, lang: S.lang, topicId: S.session ? S.session.topicId : '' });
      return;
    }
    if (act === 'coach-mic') {
      practice(el.dataset.expr, '', S.lang, function (res) {
        toast(res.pct >= 55 ? '훌륭해요! ' + res.pct + '% 일치' : '조금 더 또박또박! ' + res.pct + '% 일치', res.pct >= 55 ? 'ok' : '');
      });
      return;
    }
    if (act === 'chip') {
      speak(el.dataset.text);
      var input = $('msgInput');
      if (input) { input.value = el.dataset.text; input.focus(); }
      return;
    }

    if (act === 'say') { speak(el.dataset.t); return; }
    if (act === 'study-home') { S.study.mode = ''; S.study.topicId = null; S.study.quiz = null; S.study.cur = null; S.study.practiced = {}; S.study.score = {}; render(); return; }
    if (act === 'study-topics') {
      S.study.mode = ''; S.study.topicId = null; render();
      var tg = document.querySelector('.topic-grid');
      if (tg) tg.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    if (act === 'study-pattern') { S.study.mode = 'pattern'; S.study.quiz = null; S.study.cur = null; S.study.practiced = {}; S.study.score = {}; render(); return; }
    if (act === 'study-bundle') { S.study.mode = 'bundle'; S.study.quiz = null; S.study.cur = null; S.study.practiced = {}; S.study.score = {}; render(); return; }
    if (act === 'uni-cat') { S.study.uCat = Number(el.dataset.i) || 0; S.study.practiced = {}; S.study.score = {}; render(); return; }
    if (act === 'bundle-pick') { S.study.bundleId = el.dataset.id; S.study.practiced = {}; S.study.score = {}; render(); return; }
    if (act === 'phr-play') {
      var pl = (S.study.cur || [])[Number(el.dataset.i)]; if (!pl) return;
      speak(pickTxt(pl), { btn: el });
      return;
    }
    if (act === 'phr-mic') {
      var pm = (S.study.cur || [])[Number(el.dataset.i)]; if (!pm) return;
      var pidx = Number(el.dataset.i);
      var pcard = document.querySelector('.phr[data-p="' + pidx + '"]');
      if (pcard) pcard.classList.add('practicing');
      practice(pickTxt(pm), pm.jaR, S.lang, function (res) {
        if (pcard) { pcard.classList.remove('practicing'); if (res.pct >= 45) pcard.classList.add('done'); }
        var sb = document.getElementById('phrscore-' + pidx);
        if (sb) { sb.innerHTML = scoreInner(res); sb.classList.add('show'); }
        if (res.pct >= 45) confetti(el, 8);
        toast(res.pct >= 80 ? '🤩 ' + res.pct + '% · 완벽해요!' : res.pct >= 55 ? '😄 ' + res.pct + '% · 좋아요!' : '💪 ' + res.pct + '% · 한 번 더!', res.pct >= 55 ? 'ok' : '');
      });
      return;
    }
    if (act === 'phr-save') {
      var ps = (S.study.cur || [])[Number(el.dataset.i)]; if (!ps) return;
      savePhrase({ text: pickTxt(ps), reading: pickRd(ps), kr: ps.kr, lang: S.lang, topicId: S.study.topicId || '' });
      el.classList.add('on');
      return;
    }
    if (act === 'quiz-start') { startQuiz(); return; }
    if (act === 'quiz-answer') {
      var qz = S.study.quiz; if (!qz || qz.pick >= 0) return;
      var cq = qz.qs[qz.idx]; if (!cq) return;
      qz.pick = Number(el.dataset.i);
      cq.rightWas = qz.pick === cq.answer;
      if (cq.rightWas) { qz.right++; speak(pickTxt(cq.item)); }
      render();
      return;
    }
    if (act === 'quiz-play') {
      var qp = S.study.quiz; if (!qp) return;
      var qc = qp.qs[qp.idx]; if (!qc) return;
      var sayWhat = qp.pick >= 0 ? pickTxt(qc.item) : (qc.dir === 'kr2t' ? qc.item.kr : pickTxt(qc.item));
      speak(sayWhat);
      return;
    }
    if (act === 'quiz-next') {
      var qn = S.study.quiz; if (!qn) return;
      qn.idx++; qn.pick = -1; render();
      return;
    }

    if (act === 'study-topic') { S.study.mode = ''; S.study.topicId = el.dataset.id; S.study.practiced = {}; S.study.score = {}; render(); return; }
    if (act === 'study-back') { S.study.topicId = null; S.study.mode = ''; render(); return; }
    if (act === 'study-start') { if (S.study.topicId) startSession({ topicId: S.study.topicId }); return; }
    if (act === 'pat-play') {
      var t = topicById(S.study.topicId); if (!t) return;
      var p = t.patterns[Number(el.dataset.i)]; if (!p) return;
      speak(pickTxt(p), { btn: el });
      return;
    }
    if (act === 'pat-mic') {
      var t2 = topicById(S.study.topicId); if (!t2) return;
      var idx = Number(el.dataset.i), p2 = t2.patterns[idx];
      var card = document.querySelector('.pat[data-pat="' + idx + '"]');
      if (card) card.classList.add('practicing');
      practice(pickTxt(p2), p2.jaR, S.lang, function (res) {
        if (card) card.classList.remove('practicing');
        S.study.score[idx] = res;
        if (res.pct >= 45) S.study.practiced[idx] = true;
        var sc = document.getElementById('score-' + idx);
        if (sc) { sc.innerHTML = scoreInner(res); sc.classList.add('show'); }
        if (card && res.pct >= 45) card.classList.add('done');
        if (res.pct >= 45) {
          var steps = document.querySelectorAll('.steps .step');
          if (steps[1]) steps[1].classList.add('on');
          var doneN = Object.keys(S.study.practiced).filter(function (k) { return S.study.practiced[k]; }).length;
          if (doneN >= 3 && steps[2]) steps[2].classList.add('on');
          confetti(el, 8);
        }
        toast(res.pct >= 80 ? '🤩 ' + res.pct + '% · 완벽해요!' : res.pct >= 55 ? '😄 ' + res.pct + '% · 좋아요!' : '💪 ' + res.pct + '% · 한 번 더!', res.pct >= 55 ? 'ok' : '');
      });
      return;
    }
    if (act === 'pat-save') {
      var t3 = topicById(S.study.topicId); if (!t3) return;
      var p3 = t3.patterns[Number(el.dataset.i)];
      savePhrase({ text: pickTxt(p3), reading: pickRd(p3), kr: p3.kr, lang: S.lang, topicId: t3.id });
      el.classList.add('on');
      return;
    }

    if (act === 'kid-cat') { S.kids.cat = Number(el.dataset.i); S.kids.idx = 0; render(); return; }
    if (act === 'kid-prev') { var cat0 = D.kids[S.kids.cat]; S.kids.idx = (S.kids.idx - 1 + cat0.items.length) % cat0.items.length; render(); return; }
    if (act === 'kid-next') { var cat1 = D.kids[S.kids.cat]; S.kids.idx = (S.kids.idx + 1) % cat1.items.length; render(); return; }
    if (act === 'kid-play') {
      var cat2 = D.kids[S.kids.cat], it = cat2.items[S.kids.idx];
      speak(pickTxt(it), { btn: el });
      return;
    }
    if (act === 'kid-mic') { kidPractice(el); return; }

    if (act === 'note-play') {
      var ph = S.phrases.find(function (x) { return x.id === el.dataset.id; });
      if (ph) speak(ph.text, { btn: el, lang: ph.lang });
      return;
    }
    if (act === 'note-mic') {
      var ph2 = S.phrases.find(function (x) { return x.id === el.dataset.id; });
      if (!ph2) return;
      practice(ph2.text, ph2.reading, ph2.lang, function (res) {
        toast(res.pct + '% 일치 · ' + (res.pct >= 55 ? '좋아요!' : '한 번 더 말해 봐요'), res.pct >= 55 ? 'ok' : '');
        document.body.classList.add('tmp');
      });
      return;
    }
    if (act === 'note-del') {
      S.phrases = S.phrases.filter(function (x) { return x.id !== el.dataset.id; });
      savePhrases(); render(); toast('삭제했어요.');
      return;
    }
    if (act === 'note-filter') { S.notesFilter = el.dataset.f; render(); return; }
    if (act === 'notes-clear') {
      if (!S.phrases.length) return;
      if (confirm('표현장을 모두 비울까요?')) { S.phrases = []; savePhrases(); render(); toast('표현장을 비웠어요.'); }
      return;
    }
    if (act === 'kids-reset') {
      S.kidStars = 0; S.kidDone = {}; saveKids(); render(); toast('별을 초기화했어요.');
      return;
    }

    if (act === 'key-save') {
      var ki = $('keyInput'); S.settings.key = (ki ? ki.value : '').trim(); saveSettings();
      var st = $('keyStatus'); if (st) { st.className = 'key-status ok'; st.textContent = S.settings.key ? '키를 저장했어요 · 자유 대화가 켜집니다' : '키를 지웠어요 · 내장 시나리오 모드'; }
      toast(S.settings.key ? 'Gemini 키를 저장했어요.' : '키를 비웠어요.', 'ok');
      return;
    }
    if (act === 'key-toggle') {
      var ki2 = $('keyInput'); if (!ki2) return;
      ki2.type = ki2.type === 'password' ? 'text' : 'password';
      el.textContent = ki2.type === 'password' ? '보기' : '숨기기';
      return;
    }
    if (act === 'key-clear') {
      S.settings.key = ''; saveSettings();
      var ki3 = $('keyInput'); if (ki3) ki3.value = '';
      var st2 = $('keyStatus'); if (st2) { st2.className = 'key-status'; st2.textContent = '키를 지웠어요 · 내장 시나리오 모드로 연습해요'; }
      toast('키를 삭제했어요.');
      return;
    }
    if (act === 'key-test') { testKey(el); return; }
    if (act === 'server-toggle') {
      S.settings.serverAi = !serverAiOn();
      saveSettings();
      serverDownUntil = 0;
      S.serverStatus = '';
      render();
      toast(S.settings.serverAi ? '서버 AI를 켰어요 · 키 없이도 AI와 대화해요' : '서버 AI를 껐어요 · 내장 연습으로 대화해요', 'ok');
      return;
    }
    if (act === 'server-test') { testServer(el); return; }
    if (act === 'test-voice') {
      var msg = S.lang === 'ja' ? 'こんにちは。いっしょに話しましょう。' : S.lang === 'zh' ? '你好，我们一起练习说中文吧。' : 'Hi! Let’s practice speaking together.';
      speak(msg);
      return;
    }
    if (act === 'install') { promptInstall(); return; }
  });

  document.addEventListener('change', function (ev) {
    var el = ev.target.closest('[data-act]');
    if (!el) return;
    if (el.dataset.act === 'model') { S.settings.model = el.value; saveSettings(); toast('모델: ' + el.value); }
    if (el.dataset.act === 'voice') {
      if (el.dataset.lang === 'ja') S.settings.voiceJa = el.value;
      else if (el.dataset.lang === 'zh') S.settings.voiceZh = el.value;
      else S.settings.voiceEn = el.value;
      saveSettings(); toast('음성을 바꿨어요.');
    }
  });

  /* ================= server AI test ================= */
  function testServer(btn) {
    var st = $('serverStatus');
    if (!serverAiOn()) { if (st) { st.className = 'key-status err'; st.textContent = '서버 AI가 꺼져 있어요. 위 토글을 켜 주세요.'; } return; }
    if (btn) { btn.disabled = true; btn.textContent = '확인 중…'; }
    callServerTalk([], 'connection test', true).then(function (d) {
      if (btn) { btn.disabled = false; btn.textContent = '서버 AI 연결 테스트'; }
      S.serverStatus = '✅ 연결 성공 · “' + String(d.reply || '').slice(0, 40) + '”';
      if (st) { st.className = 'key-status ok'; st.textContent = S.serverStatus; }
      toast('서버 AI 연결 성공!', 'ok');
    }).catch(function (e) {
      if (btn) { btn.disabled = false; btn.textContent = '서버 AI 연결 테스트'; }
      S.serverStatus = '❌ ' + serverErrText(e);
      if (st) { st.className = 'key-status err'; st.textContent = S.serverStatus; }
    });
  }

  /* ================= key test ================= */
  function testKey(btn) {
    var key = (S.settings.key || '').trim();
    var ki = $('keyInput'); if (ki) key = ki.value.trim();
    var st = $('keyStatus');
    if (!key) { if (st) { st.className = 'key-status err'; st.textContent = '키를 먼저 입력해 주세요.'; } return; }
    btn.disabled = true; btn.textContent = '확인 중…';
    fetch('https://generativelanguage.googleapis.com/v1beta/models/' + encodeURIComponent(S.settings.model) + ':generateContent', {
      method: 'POST', headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
      body: JSON.stringify({ contents: [{ role: 'user', parts: [{ text: 'Reply with the single word OK.' }] }], generationConfig: { maxOutputTokens: 10, temperature: 0 } })
    }).then(function (r) {
      return r.json().then(function (j) { return { ok: r.ok, status: r.status, j: j }; });
    }).then(function (res) {
      btn.disabled = false; btn.textContent = '연결 테스트';
      if (res.ok) {
        if (st) { st.className = 'key-status ok'; st.textContent = '✅ 연결 성공 · ' + S.settings.model + ' 응답 확인'; }
        S.settings.key = key; saveSettings(); toast('Gemini 연결 성공!', 'ok');
      } else {
        var m = (res.j.error && res.j.error.message) || ('HTTP ' + res.status);
        if (st) { st.className = 'key-status err'; st.textContent = '❌ 실패: ' + m; }
        toast('연결 실패: ' + m, 'err');
      }
    }).catch(function () {
      btn.disabled = false; btn.textContent = '연결 테스트';
      if (st) { st.className = 'key-status err'; st.textContent = '❌ 네트워크 오류로 확인하지 못했어요.'; }
    });
  }

  /* ================= kids practice ================= */
  function kidPractice(btn) {
    var cat = D.kids[S.kids.cat], item = cat.items[S.kids.idx];
    var txt = pickTxt(item);
    var rd = pickRd(item);
    btn.classList.add('rec'); btn.textContent = '듣는 중…';
    practice(txt, rd, S.lang, function (res) {
      btn.classList.remove('rec'); btn.textContent = '🎤 따라 말하기';
      var box = $('kidScore');
      var face = res.pct >= 80 ? '🤩' : res.pct >= 55 ? '😄' : res.pct >= 30 ? '🙂' : '💪';
      var stars = res.pct >= 70 ? 3 : res.pct >= 45 ? 2 : res.pct >= 25 ? 1 : 0;
      var label = stars ? '잘했어요! 별 ' + stars + '개를 받았어요' : '조금만 더 크게 말해 볼까요?';
      if (box) {
        box.classList.add('show');
        box.innerHTML = '<div class="row"><span class="face">' + face + '</span><div style="flex:1"><b>' + label + '</b><span>“' + esc(res.heard) + '” · ' + res.pct + '% 일치</span></div></div>' +
          '<div class="starline">' + '⭐'.repeat(Math.max(1, stars)) + '<span style="font-size:11px;color:#8A6A4E;margin-left:6px">+' + stars + '</span></div>';
      }
      if (stars) {
        var first = !S.kidDone[item.id];
        S.kidStars += first ? stars : 1;
        S.kidDone[item.id] = true; saveKids();
        var sc = $('kidStars'); if (sc) sc.textContent = S.kidStars;
        confetti(btn, 10);
        toast(first ? '⭐ 별 ' + stars + '개 획득!' : '⭐ 별 1개 추가!', 'ok');
      }
    });
  }
  function confetti(anchor, n) {
    var host = anchor.closest('.kid-stage') || anchor.closest('.pat') || anchor.parentElement;
    if (!host) return;
    var r = anchor.getBoundingClientRect(), hr = host.getBoundingClientRect();
    for (var i = 0; i < n; i++) {
      var s = document.createElement('span');
      s.className = 'spark';
      s.textContent = ['⭐', '✨', '🌟', '💫'][i % 4];
      s.style.left = (r.left - hr.left + r.width / 2) + 'px';
      s.style.top = (r.top - hr.top + 10) + 'px';
      s.style.setProperty('--dx', (Math.random() * 160 - 80) + 'px');
      s.style.setProperty('--dy', (-60 - Math.random() * 90) + 'px');
      s.style.animationDelay = (i * 0.03) + 's';
      host.appendChild(s);
      setTimeout(function (node) { return function () { node.remove(); }; }(s), 1400);
    }
  }

  /* ================= PWA ================= */
  var deferredPrompt = null;
  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault(); deferredPrompt = e;
  });
  function promptInstall() {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      deferredPrompt.userChoice.then(function () { deferredPrompt = null; });
    } else {
      toast('브라우저 메뉴 → “홈 화면에 추가”로 설치할 수 있어요. (이미 설치됐다면 앱으로 열려요)');
    }
  }
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('sw.js').catch(function () {});
    });
  }

  /* ================= init ================= */
  load();
  $('brandLogo').innerHTML = ART.logo;
  document.querySelectorAll('#langSwitch button').forEach(function (b) {
    b.classList.toggle('on', b.dataset.lang === S.lang);
  });
  document.querySelectorAll('#bottomNav button').forEach(function (b) {
    b.addEventListener('click', function () {
      if (S.session && (b.dataset.view === 'study' || b.dataset.view === 'kids' || b.dataset.view === 'notes')) {
        // keep session so user can return
      }
      switchView(b.dataset.view);
    });
  });
  $('langSwitch').addEventListener('click', function (e) {
    var b = e.target.closest('button[data-lang]');
    if (!b) return;
    if (S.exam && S.exam.phase === 'run') { toast('시험 중에는 언어를 바꿀 수 없어요. 시험을 마치거나 나간 뒤 바꿔 주세요.'); return; }
    var lang = b.dataset.lang;
    if (lang === S.lang) return;
    S.lang = lang;
    document.querySelectorAll('#langSwitch button').forEach(function (x) { x.classList.toggle('on', x.dataset.lang === lang); });
    saveSettings();
    stopSpeak();
    var hadSession = !!S.session;
    if (S.session) {
      var tid = S.session.topicId, custom = S.session.custom;
      S.session = null;
      startSession(custom ? { custom: custom } : { topicId: tid });
    } else {
      render();
    }
    toast((lang === 'en' ? '영어' : lang === 'zh' ? '중국어' : '일본어') + '로 바꿨어요' + (hadSession ? ' · 새 대화를 시작합니다' : ''));
  });
  $('brandBtn').addEventListener('click', function () { S.view = 'talk'; render(); });
  document.body.classList.toggle('hide-reading', !S.settings.showReading);
  document.body.classList.toggle('hide-kr', !S.settings.showKr);
  render();
})();
