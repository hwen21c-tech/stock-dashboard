/* Fox Talk · 아바타 · 아이콘 · 키즈 그림 (모두 인라인 SVG) */
(function () {
  'use strict';

  /* ---------- 브랜드 로고 (여우 머리) ---------- */
  var LOGO = '<svg viewBox="0 0 64 64" aria-hidden="true">' +
    '<path d="M10 10 L24 22 L40 22 L54 10 L52 34 C52 46 42 54 32 54 C22 54 12 46 12 34 Z" fill="#7B2433"/>' +
    '<path d="M24 22 L40 22 L38 30 L32 34 L26 30 Z" fill="#FFF6EA"/>' +
    '<circle cx="24" cy="34" r="3" fill="#FFF6EA"/><circle cx="40" cy="34" r="3" fill="#FFF6EA"/>' +
    '<path d="M32 38 l4 6 h-8 z" fill="#E0A85C"/>' +
    '<path d="M10 10 L24 22 L16 26 Z" fill="#9C3A46"/><path d="M54 10 L40 22 L48 26 Z" fill="#9C3A46"/>' +
    '</svg>';

  /* ---------- 튜터 아바타 ---------- */
  function tutor(lang) {
    var en = lang === 'en';
    var zh = lang === 'zh';
    var hair = en ? '#8A5A3B' : '#2E2624';
    var hair2 = en ? '#A06E4A' : '#443A36';
    var shirt = en ? '#4F7F7B' : zh ? '#3F6E6A' : '#8C3A46';
    var name = en ? 'Emma' : zh ? '小雨' : 'みか';
    var body = en
      ? '<path d="M34 152 q0 -30 26 -34 h20 q26 4 26 34 z" fill="' + shirt + '"/>' +
        '<path d="M66 118 h8 v16 h-8z" fill="#E9B98F"/>' +
        '<path d="M58 126 q2 20 12 20 q10 0 12 -20 q-12 8 -24 0z" fill="#FFF6EA" opacity=".9"/>'
      : '<path d="M34 152 q0 -30 26 -34 h20 q26 4 26 34 z" fill="' + shirt + '"/>' +
        '<path d="M66 118 h8 v16 h-8z" fill="#EFBE95"/>' +
        '<path d="M62 122 l8 8 l8 -8 l4 30 h-24z" fill="#FFF6EA" opacity=".92"/>';
    var backHair = en
      ? '<path d="M40 84 q0 -34 30 -34 q30 0 30 34 q6 26 -4 36 q-4 -22 -8 -30 q-18 10 -36 0 q-4 8 -8 30 q-10 -10 -4 -36z" fill="' + hair + '"/>'
      : '<path d="M42 86 q0 -36 28 -36 q28 0 28 36 q2 24 -6 30 l-4 -26 q-18 8 -36 0 l-4 26 q-8 -6 -6 -30z" fill="' + hair + '"/>';
    return '<svg viewBox="0 0 140 160" class="tutor-svg" role="img" aria-label="' + name + ' tutor">' +
      '<defs><radialGradient id="glow-' + lang + '" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#FFF6EA" stop-opacity=".95"/><stop offset="1" stop-color="#FFF6EA" stop-opacity="0"/></radialGradient></defs>' +
      '<circle cx="70" cy="86" r="66" fill="url(#glow-' + lang + ')"/>' +
      backHair +
      body +
      '<ellipse cx="70" cy="96" rx="29" ry="31" fill="#F3C9A4"/>' +
      '<ellipse cx="41" cy="98" rx="6" ry="8" fill="#F3C9A4"/><ellipse cx="99" cy="98" rx="6" ry="8" fill="#F3C9A4"/>' +
      '<path d="M44 82 q6 -26 26 -26 q20 0 26 26 q-14 -10 -26 -10 q-12 0 -26 10z" fill="' + hair + '"/>' +
      (en
        ? '<path d="M44 82 q-6 6 -2 16 q4 -8 6 -12z" fill="' + hair2 + '"/><path d="M96 82 q6 6 2 16 q-4 -8 -6 -12z" fill="' + hair2 + '"/>'
        : '<path d="M44 82 q-4 10 0 16 q2 -8 6 -12z" fill="' + hair2 + '"/><path d="M96 82 q4 10 0 16 q-2 -8 -6 -12z" fill="' + hair2 + '"/>' + (zh ? '<path d="M52 62 q18 -8 36 0" fill="none" stroke="#7FB3A8" stroke-width="3" stroke-linecap="round"/>' : '<rect x="86" y="60" width="16" height="5" rx="2.5" fill="#E0A85C" transform="rotate(-18 94 62)"/>')) +
      '<g class="eyes"><ellipse class="eye" cx="59" cy="94" rx="3.4" ry="4.2" fill="#3A2A25"/><ellipse class="eye" cx="81" cy="94" rx="3.4" ry="4.2" fill="#3A2A25"/>' +
      '<circle cx="60.4" cy="92.6" r="1.1" fill="#FFF"/><circle cx="82.4" cy="92.6" r="1.1" fill="#FFF"/></g>' +
      '<path d="M52 88 q6 -4 12 -1" fill="none" stroke="#6B4A3A" stroke-width="1.8" stroke-linecap="round" opacity=".75"/>' +
      '<path d="M76 87 q6 -3 12 1" fill="none" stroke="#6B4A3A" stroke-width="1.8" stroke-linecap="round" opacity=".75"/>' +
      '<ellipse cx="52" cy="105" rx="6" ry="3.6" fill="#E98A7A" opacity=".35"/><ellipse cx="88" cy="105" rx="6" ry="3.6" fill="#E98A7A" opacity=".35"/>' +
      '<path d="M67 103 q3 3 6 0" fill="none" stroke="#C98A6A" stroke-width="1.6" stroke-linecap="round"/>' +
      '<g class="mouth"><ellipse cx="70" cy="111" rx="7" ry="2.6" fill="#B34B4B"/></g>' +
      '<ellipse cx="70" cy="113" rx="4" ry="1.4" fill="#E98A7A" opacity=".6"/>' +
      '</svg>';
  }

  /* ---------- 주제 아이콘 ---------- */
  var ICONS = {
    plane: '<path d="M21 3 3 10.5l6.2 2.3L11.2 19 14 13.2 21 3z"/><path d="M9.2 12.8 21 3"/>',
    bed: '<path d="M3 18v-7h18v7M3 11V7m0 4h18M6 11a2 2 0 114 0M3 18v2m18-2v2"/>',
    utensils: '<path d="M7 3v7a2 2 0 01-2 2v9M7 3v6M11 3v6M5 3v6M17 3c2 2 2 5 0 7v11"/>',
    store: '<path d="M4 9h16v11H4zM3 9l2-5h14l2 5M9 20v-6h6v6"/>',
    bag: '<path d="M5 8h14l1 12H4L5 8zM9 8V6a3 3 0 016 0v2"/>',
    map: '<path d="M9 4L3 6v14l6-2 6 2 6-2V4l-6 2-6-2zM9 4v14M15 6v14"/>',
    briefcase: '<path d="M3 8h18v11H3zM9 8V5h6v3M3 13h18"/>',
    chat: '<path d="M4 5h16v11H9l-5 4V5zM8 9h8M8 12h5"/>',
    chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    spark: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3zM19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16z"/>',
    cross: '<path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z"/>',
    car: '<path d="M4 16h16M6 16v2m12-2v2M5 16l1.6-5.4A3 3 0 019.5 8h5a3 3 0 012.9 2.6L19 16M7.5 12h9M8 19h.01M16 19h.01"/>',
    phone: '<path d="M6 3h4l2 5-3 2a12 12 0 005 5l2-3 5 2v4a2 2 0 01-2 2A18 18 0 014 5a2 2 0 012-2z"/>',
    tree: '<path d="M12 3l5 7h-3l4 6H6l4-6H7l5-7zM12 16v5"/>',
    help: '<path d="M12 21a9 9 0 100-18 9 9 0 000 18zM9.5 9a2.5 2.5 0 013.9-2 2.4 2.4 0 01-.6 3.6c-.6.4-.9.8-.9 1.6v.3M12 16.5h.01"/>',
    bolt: '<path d="M13 2L4 14h6l-1 8 9-12h-6l1-8z"/>'
  };
  function icon(name, size) {
    return '<svg class="ic" viewBox="0 0 24 24" width="' + (size || 22) + '" height="' + (size || 22) + '" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICONS[name] || ICONS.spark) + '</svg>';
  }

  /* ---------- 키즈 그림 ---------- */
  function kid(bg, inner) {
    return '<svg viewBox="0 0 200 200" class="kid-art" role="img">' +
      '<circle cx="100" cy="100" r="94" fill="' + bg + '"/>' +
      '<circle cx="100" cy="100" r="94" fill="none" stroke="#FFFFFF" stroke-width="6" opacity=".55"/>' +
      '<ellipse cx="100" cy="168" rx="52" ry="9" fill="#4A2A1C" opacity=".09"/>' + inner + '</svg>';
  }
  var FACE = '<circle cx="76" cy="92" r="4.2" fill="#3A2A25"/><circle cx="124" cy="92" r="4.2" fill="#3A2A25"/>' +
    '<path d="M92 106 q8 7 16 0" fill="none" stroke="#3A2A25" stroke-width="3" stroke-linecap="round"/>' +
    '<circle cx="64" cy="102" r="6" fill="#E98A7A" opacity=".35"/><circle cx="136" cy="102" r="6" fill="#E98A7A" opacity=".35"/>';

  var ART = {
    hello: kid('#FFE9B8',
      '<circle cx="100" cy="104" r="42" fill="#F0954E"/>' +
      '<path d="M66 78 L60 44 L88 62 z" fill="#F0954E"/><path d="M68 74 L65 54 L81 64 z" fill="#F7CFC4"/>' +
      '<path d="M134 78 L140 44 L112 62 z" fill="#F0954E"/><path d="M132 74 L135 54 L119 64 z" fill="#F7CFC4"/>' +
      '<ellipse cx="100" cy="118" rx="28" ry="22" fill="#FFF6EA"/>' +
      '<circle cx="86" cy="98" r="4.5" fill="#3A2A25"/><circle cx="114" cy="98" r="4.5" fill="#3A2A25"/>' +
      '<path d="M94 112 h12 l-6 7z" fill="#3A2A25"/>' +
      '<path d="M92 124 q8 7 16 0" fill="none" stroke="#3A2A25" stroke-width="3" stroke-linecap="round"/>' +
      '<g transform="translate(146 128)"><path d="M0 0 q-14 -18 0 -30 q10 8 8 22 q10 -6 12 -18 q10 20 -6 30z" fill="#F3C9A4" stroke="#E0A87C" stroke-width="3"/><path d="M2 -2 q-8 -14 2 -22" fill="none" stroke="#E0A87C" stroke-width="3"/></g>' +
      '<g stroke="#C4703F" stroke-width="4" stroke-linecap="round" opacity=".45"><path d="M162 96 q12 8 14 20"/><path d="M170 88 q16 10 18 26"/></g>' +
      '<g fill="#FFF6EA"><path d="M44 60 l4 10 l10 4 l-10 4 l-4 10 l-4 -10 l-10 -4 l10 -4z"/><path d="M150 52 l3 8 l8 3 l-8 3 l-3 8 l-3 -8 l-8 -3 l8 -3z"/></g>'
    ),
    bye: kid('#DCEAF2',
      '<rect x="38" y="52" width="76" height="112" rx="8" fill="#C99A6B"/><rect x="46" y="60" width="60" height="96" rx="4" fill="#F6E3CF"/>' +
      '<circle cx="96" cy="110" r="4" fill="#7B2433"/>' +
      '<g transform="translate(134 118)"><path d="M0 0 q-16 -20 0 -34 q12 10 8 24 q10 -8 12 -20 q12 22 -8 34z" fill="#F3C9A4" stroke="#E0A87C" stroke-width="3"/></g>' +
      '<g stroke="#7B2433" stroke-width="4" stroke-linecap="round" opacity=".5"><path d="M150 60 q14 8 16 22"/><path d="M160 54 q18 10 20 30"/></g>' +
      '<g fill="#C4703F" opacity=".55"><ellipse cx="70" cy="176" rx="12" ry="6"/><ellipse cx="94" cy="182" rx="10" ry="5"/></g>'
    ),
    thanks: kid('#F7DFE2',
      '<path d="M100 156 C60 128 46 106 58 86 C68 70 90 72 100 88 C110 72 132 70 142 86 C154 106 140 128 100 156z" fill="#D9566A"/>' +
      '<path d="M76 100 q6 -12 18 -8" fill="none" stroke="#FFF6EA" stroke-width="5" stroke-linecap="round" opacity=".7"/>' +
      '<g transform="translate(100 118)"><circle cx="-34" cy="8" r="13" fill="#F3C9A4"/><circle cx="34" cy="8" r="13" fill="#F3C9A4"/><path d="M-34 8 q0 -14 14 -14 M34 8 q0 -14 -14 -14" fill="none" stroke="#E0A87C" stroke-width="3"/></g>' +
      '<g fill="#FFF6EA"><path d="M52 56 l3 8 l8 3 l-8 3 l-3 8 l-3 -8 l-8 -3 l8 -3z"/><path d="M152 60 l2.5 7 l7 2.5 l-7 2.5 l-2.5 7 l-2.5 -7 l-7 -2.5 l7 -2.5z"/></g>'
    ),
    morning: kid('#FFEBD0',
      '<circle cx="100" cy="94" r="38" fill="#FFD27A"/><g stroke="#F2B24E" stroke-width="4" stroke-linecap="round"><path d="M100 44v-12M100 156v-12M50 94H38M162 94h-12M65 59l-8-8M143 137l-8-8M135 59l8-8M57 137l8-8"/></g>' +
      '<circle cx="88" cy="88" r="4" fill="#8C5A12"/><circle cx="112" cy="88" r="4" fill="#8C5A12"/><path d="M90 104 q10 8 20 0" fill="none" stroke="#8C5A12" stroke-width="3" stroke-linecap="round"/>' +
      '<path d="M30 168 q30 -26 62 -10 q32 -20 76 8 v22 H30z" fill="#8FAE79"/>' +
      '<g fill="#FFF6EA" opacity=".9"><circle cx="146" cy="40" r="4"/><circle cx="160" cy="56" r="3"/><circle cx="44" cy="46" r="3"/></g>'
    ),
    cat: kid('#F6E0C8',
      '<path d="M64 128 q-6 34 36 36 q42 -2 36 -36z" fill="#F2A65F"/>' +
      '<circle cx="100" cy="100" r="40" fill="#F6B878"/>' +
      '<path d="M70 74 l-9 -30 l30 14z" fill="#F6B878"/><path d="M130 74 l9 -30 l-30 14z" fill="#F6B878"/>' +
      '<path d="M73 70 l-5 -18 l17 8z" fill="#F7CFC4"/><path d="M127 70 l5 -18 l-17 8z" fill="#F7CFC4"/>' +
      '<circle cx="86" cy="96" r="4.5" fill="#3A2A25"/><circle cx="114" cy="96" r="4.5" fill="#3A2A25"/>' +
      '<path d="M95 108 h10 l-5 6z" fill="#E2777B"/>' +
      '<path d="M91 118 q4 5 9 0 q5 5 9 0" fill="none" stroke="#3A2A25" stroke-width="2.5" stroke-linecap="round"/>' +
      '<g stroke="#B98A5E" stroke-width="2.5" stroke-linecap="round"><path d="M66 104 h-20M67 112 l-18 6M134 104 h20M133 112 l18 6"/></g>' +
      '<path d="M64 128 q36 14 72 0" fill="none" stroke="#E2914B" stroke-width="3" opacity=".5"/>'
    ),
    dog: kid('#E7E0F0',
      '<path d="M66 132 q-4 30 34 32 q38 -2 34 -32z" fill="#A5794E"/>' +
      '<circle cx="100" cy="100" r="38" fill="#C79A6B"/>' +
      '<path d="M64 82 q-20 -6 -20 22 q0 24 20 26z" fill="#8C5E38"/><path d="M136 82 q20 -6 20 22 q0 24 -20 26z" fill="#8C5E38"/>' +
      '<ellipse cx="100" cy="114" rx="22" ry="17" fill="#F3E2CC"/>' +
      '<circle cx="86" cy="94" r="4.5" fill="#3A2A25"/><circle cx="114" cy="94" r="4.5" fill="#3A2A25"/>' +
      '<ellipse cx="100" cy="110" rx="6" ry="4.5" fill="#3A2A25"/>' +
      '<path d="M100 115 v6 M100 121 q-7 6 -13 0 M100 121 q7 6 13 0" fill="none" stroke="#3A2A25" stroke-width="2.5" stroke-linecap="round"/>' +
      '<path d="M104 126 q6 10 14 6 q-2 -8 -8 -10z" fill="#E2777B"/>'
    ),
    rabbit: kid('#F2E4EE',
      '<circle cx="100" cy="112" r="36" fill="#FFF6EA"/>' +
      '<ellipse cx="82" cy="58" rx="11" ry="30" fill="#FFF6EA" transform="rotate(-10 82 58)"/><ellipse cx="118" cy="58" rx="11" ry="30" fill="#FFF6EA" transform="rotate(10 118 58)"/>' +
      '<ellipse cx="82" cy="60" rx="5" ry="20" fill="#F7CFC4" transform="rotate(-10 82 60)"/><ellipse cx="118" cy="60" rx="5" ry="20" fill="#F7CFC4" transform="rotate(10 118 60)"/>' +
      '<circle cx="87" cy="106" r="4.2" fill="#3A2A25"/><circle cx="113" cy="106" r="4.2" fill="#3A2A25"/>' +
      '<path d="M96 118 h8 l-4 5z" fill="#E2777B"/>' +
      '<path d="M92 126 q4 4 8 0 q4 4 8 0" fill="none" stroke="#3A2A25" stroke-width="2.5" stroke-linecap="round"/>' +
      '<g stroke="#D9C3B2" stroke-width="2" stroke-linecap="round"><path d="M64 116 h-16M65 124 l-14 5M136 116 h16M135 124 l14 5"/></g>'
    ),
    bird: kid('#DCEEF0',
      '<ellipse cx="100" cy="112" rx="46" ry="40" fill="#7FB3C7"/>' +
      '<path d="M76 112 q10 -18 30 -10 q-12 4 -14 14 q-8 6 -16 -4z" fill="#9FCDDD"/>' +
      '<circle cx="84" cy="88" r="4.5" fill="#2E3B3A"/>' +
      '<path d="M118 100 l24 8 l-24 8z" fill="#E0A85C"/>' +
      '<path d="M64 148 q6 12 18 8" fill="none" stroke="#E0A85C" stroke-width="4" stroke-linecap="round"/><path d="M136 148 q-6 12 -18 8" fill="none" stroke="#E0A85C" stroke-width="4" stroke-linecap="round"/>' +
      '<g fill="#FFF6EA" opacity=".8"><circle cx="54" cy="64" r="6"/><circle cx="68" cy="52" r="4"/><circle cx="150" cy="66" r="5"/></g>'
    ),
    apple: kid('#E5EFDD',
      '<path d="M100 82 q-40 -14 -44 30 q-4 44 30 52 q8 2 14 -2 q6 4 14 2 q34 -8 30 -52 q-4 -44 -44 -30z" fill="#D9564F"/>' +
      '<path d="M96 84 q-4 -22 12 -30 q4 20 -12 30z" fill="#7E9B6B"/>' +
      '<path d="M100 82 q-2 -18 4 -26" stroke="#8C4A2A" stroke-width="4" fill="none" stroke-linecap="round"/>' +
      '<path d="M78 104 q-8 12 -2 28" fill="none" stroke="#F08A82" stroke-width="5" stroke-linecap="round" opacity=".7"/>'
    ),
    banana: kid('#FBF0D8',
      '<path d="M62 60 q-10 62 40 84 q52 18 66 -22 q-28 12 -56 -6 q-26 -18 -24 -56 z" fill="#E8C24E"/>' +
      '<path d="M62 60 q8 -10 16 -2 q4 6 -2 12 z" fill="#C9A13A"/>' +
      '<path d="M78 76 q0 52 34 66" fill="none" stroke="#D9B23E" stroke-width="5" stroke-linecap="round" opacity=".8"/>' +
      '<path d="M160 122 q4 10 8 12 q-12 4 -8 -12z" fill="#8C6A2A"/>'
    ),
    strawberry: kid('#FBE3E6',
      '<path d="M100 158 C70 146 56 116 62 96 q6 -20 38 -16 q32 -4 38 16 q6 20 -38 62z" fill="#D9566A"/>' +
      '<path d="M72 86 q12 -18 28 -14 q16 -4 28 14 q-14 6 -28 2 q-14 4 -28 -2z" fill="#7E9B6B"/>' +
      '<path d="M100 70 q2 -10 10 -14" stroke="#6E8B5B" stroke-width="4" fill="none" stroke-linecap="round"/>' +
      '<g fill="#FFE9B8">' + [[80,108],[100,104],[120,110],[88,126],[110,128],[100,142]].map(function (p) {
        return '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="3" ry="4.5"/>';
      }).join('') + '</g>'
    ),
    grapes: kid('#EFE3F2',
      '<path d="M100 64 q2 -18 16 -24" stroke="#8C6A4A" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M108 58 q16 -16 34 -6 q-12 14 -34 6z" fill="#7E9B6B"/>' +
      '<g fill="#8E5AA0">' + [[78,92],[100,88],[122,94],[88,112],[110,112],[100,132],[80,130],[120,130],[100,150]].map(function (p, i) {
        return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="14" fill="' + (i % 2 ? '#8E5AA0' : '#9C6BB0') + '"/>';
      }).join('') + '</g>' +
      '<g fill="#FFF6EA" opacity=".45"><circle cx="74" cy="88" r="3.5"/><circle cx="96" cy="84" r="3.5"/><circle cx="84" cy="108" r="3"/></g>'
    ),
    red: kid('#FBE0DE', '<circle cx="100" cy="86" r="42" fill="#D9564F"/><circle cx="100" cy="86" r="42" fill="none" stroke="#FFF6EA" stroke-width="4" opacity=".5"/><ellipse cx="86" cy="72" rx="12" ry="8" fill="#FFF6EA" opacity=".45" transform="rotate(-24 86 72)"/><path d="M100 128 v22" stroke="#B34B4B" stroke-width="3"/><path d="M100 148 q-8 10 -2 18 q10 -4 2 -18z" fill="#B34B4B"/><path d="M100 148 q8 10 2 18 q-10 -4 -2 -18z" fill="#B34B4B"/>'),
    blue: kid('#DDEAF4', '<circle cx="100" cy="86" r="42" fill="#4F86B8"/><circle cx="100" cy="86" r="42" fill="none" stroke="#FFF6EA" stroke-width="4" opacity=".5"/><ellipse cx="86" cy="72" rx="12" ry="8" fill="#FFF6EA" opacity=".45" transform="rotate(-24 86 72)"/><path d="M100 128 v22" stroke="#3C6A96" stroke-width="3"/><path d="M100 148 q-8 10 -2 18 q10 -4 2 -18z" fill="#3C6A96"/><path d="M100 148 q8 10 2 18 q-10 -4 -2 -18z" fill="#3C6A96"/>'),
    yellow: kid('#FBF1D4', '<circle cx="100" cy="86" r="42" fill="#E8C24E"/><circle cx="100" cy="86" r="42" fill="none" stroke="#FFF6EA" stroke-width="4" opacity=".5"/><ellipse cx="86" cy="72" rx="12" ry="8" fill="#FFF6EA" opacity=".5" transform="rotate(-24 86 72)"/><path d="M100 128 v22" stroke="#C9A13A" stroke-width="3"/><path d="M100 148 q-8 10 -2 18 q10 -4 2 -18z" fill="#C9A13A"/><path d="M100 148 q8 10 2 18 q-10 -4 -2 -18z" fill="#C9A13A"/>'),
    green: kid('#E4EFDF', '<circle cx="100" cy="86" r="42" fill="#7E9B6B"/><circle cx="100" cy="86" r="42" fill="none" stroke="#FFF6EA" stroke-width="4" opacity=".5"/><ellipse cx="86" cy="72" rx="12" ry="8" fill="#FFF6EA" opacity=".45" transform="rotate(-24 86 72)"/><path d="M100 128 v22" stroke="#5F7E52" stroke-width="3"/><path d="M100 148 q-8 10 -2 18 q10 -4 2 -18z" fill="#5F7E52"/><path d="M100 148 q8 10 2 18 q-10 -4 -2 -18z" fill="#5F7E52"/>'),
    rice: kid('#FBF0DE',
      '<path d="M48 108 h104 q-6 46 -52 48 q-46 -2 -52 -48z" fill="#7B2433"/>' +
      '<path d="M48 108 h104" stroke="#FFF6EA" stroke-width="4" opacity=".55"/>' +
      '<ellipse cx="100" cy="104" rx="50" ry="14" fill="#FFF6EA"/>' +
      '<path d="M58 100 q10 -22 42 -22 q32 0 42 22 q-42 12 -84 0z" fill="#FFFDF6"/>' +
      '<g fill="#E9DFC9">' + [[78,92],[94,86],[110,90],[124,96],[86,100],[104,100],[118,102]].map(function (p) {
        return '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="4" ry="2.4" transform="rotate(-12 ' + p[0] + ' ' + p[1] + ')"/>';
      }).join('') + '</g>' +
      '<g stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" opacity=".85"><path d="M84 70 q5 -8 0 -14M100 66 q5 -8 0 -14M116 70 q5 -8 0 -14"/></g>' +
      '<path d="M140 100 l24 -18" stroke="#B9754A" stroke-width="4" stroke-linecap="round"/><path d="M146 104 l24 -14" stroke="#8C4A2A" stroke-width="4" stroke-linecap="round"/>'
    ),
    bread: kid('#F8EAD4',
      '<path d="M56 96 q-12 -36 22 -44 q22 -6 44 0 q34 8 22 44 v40 q0 10 -10 10 H66 q-10 0 -10 -10z" fill="#DDA45E"/>' +
      '<path d="M56 96 q0 -20 14 -30 q30 -14 60 0 q14 10 14 30 q-44 12 -88 0z" fill="#EFC084"/>' +
      '<path d="M72 116 q-4 20 2 32 M100 112 q-3 22 0 36 M128 116 q4 20 -2 32" fill="none" stroke="#C98A4A" stroke-width="3" stroke-linecap="round" opacity=".65"/>' +
      '<g fill="#FFF6EA" opacity=".55"><ellipse cx="82" cy="78" rx="6" ry="3"/><ellipse cx="104" cy="74" rx="8" ry="3.5"/><ellipse cx="124" cy="80" rx="5" ry="2.6"/></g>'
    ),
    milk: kid('#E6EEF4',
      '<path d="M68 62 h52 v18 l10 14 v66 q0 6 -6 6 H64 q-6 0 -6 -6 V94 l10 -14z" fill="#FFF8EC"/>' +
      '<path d="M68 62 l10 -12 h34 l8 12z" fill="#E7EDF2"/>' +
      '<path d="M58 96 h82 v26 H58z" fill="#C4703F"/>' +
      '<circle cx="86" cy="150" r="12" fill="#3A2A25" opacity=".12"/><circle cx="88" cy="148" r="6" fill="#3A2A25" opacity=".18"/>' +
      '<text x="100" y="114" font-size="14" text-anchor="middle" fill="#FFF6EA" font-family="sans-serif" font-weight="700">MILK</text>' +
      '<path d="M72 70 h44" stroke="#D9E2EA" stroke-width="3"/>'
    ),
    icecream: kid('#FBE7E2',
      '<path d="M78 104 L100 168 L122 104z" fill="#D9A76F"/>' +
      '<g stroke="#B98450" stroke-width="2.5"><path d="M86 118 l16 20 M96 112 l14 24 M104 110 l10 18 M80 108 l12 18"/></g>' +
      '<circle cx="100" cy="88" r="30" fill="#F7CFC4"/><circle cx="84" cy="96" r="20" fill="#FFF6EA"/><circle cx="116" cy="96" r="20" fill="#EFC084"/>' +
      '<circle cx="100" cy="66" r="9" fill="#D9564F"/><path d="M100 58 q2 -10 10 -12" stroke="#6E8B5B" stroke-width="3" fill="none" stroke-linecap="round"/>' +
      '<g fill="#FFF6EA" opacity=".7"><circle cx="88" cy="80" r="2.5"/><circle cx="110" cy="78" r="2"/><circle cx="96" cy="98" r="2"/></g>'
    ),
    happy: kid('#FFF0C9',
      '<circle cx="100" cy="100" r="52" fill="#FFD27A"/>' +
      '<circle cx="82" cy="92" r="5" fill="#7A5320"/><circle cx="118" cy="92" r="5" fill="#7A5320"/>' +
      '<path d="M80 114 q20 22 40 0" fill="none" stroke="#7A5320" stroke-width="4.5" stroke-linecap="round"/>' +
      '<circle cx="68" cy="106" r="8" fill="#F0A85C" opacity=".5"/><circle cx="132" cy="106" r="8" fill="#F0A85C" opacity=".5"/>' +
      '<g fill="#FFF6EA"><path d="M46 52 l4 10 l10 4 l-10 4 l-4 10 l-4 -10 l-10 -4 l10 -4z"/><path d="M156 60 l3 8 l8 3 l-8 3 l-3 8 l-3 -8 l-8 -3 l8 -3z"/></g>'
    ),
    sad: kid('#DDE8F2',
      '<circle cx="100" cy="100" r="52" fill="#B9CFE0"/>' +
      '<circle cx="82" cy="92" r="5" fill="#3E5568"/><circle cx="118" cy="92" r="5" fill="#3E5568"/>' +
      '<path d="M80 122 q20 -18 40 0" fill="none" stroke="#3E5568" stroke-width="4.5" stroke-linecap="round"/>' +
      '<path d="M122 106 q-6 14 2 20 q8 -6 -2 -20z" fill="#6FA3C9"/>' +
      '<path d="M74 108 q-4 10 0 14" fill="none" stroke="#6FA3C9" stroke-width="3" opacity=".4"/>'
    ),
    sleepy: kid('#E7E2F2',
      '<circle cx="100" cy="102" r="50" fill="#C7BEE0"/>' +
      '<path d="M72 94 q10 10 20 0" fill="none" stroke="#463C63" stroke-width="4" stroke-linecap="round"/><path d="M108 94 q10 10 20 0" fill="none" stroke="#463C63" stroke-width="4" stroke-linecap="round"/>' +
      '<ellipse cx="100" cy="120" rx="9" ry="6" fill="#463C63"/>' +
      '<g fill="#FFF6EA" font-family="sans-serif" font-weight="700"><text x="140" y="62" font-size="22">Z</text><text x="156" y="44" font-size="17">z</text><text x="168" y="30" font-size="13">z</text></g>' +
      '<path d="M60 130 q10 6 18 0" fill="none" stroke="#8C82B0" stroke-width="3" opacity=".6"/>'
    ),
    excited: kid('#FFF0D6',
      '<circle cx="100" cy="100" r="52" fill="#FFD27A"/>' +
      '<path d="M82 92 l4 9 l9 -4 l-6 8 l6 8 l-9 -4 l-4 9 l-4 -9 l-9 4 l6 -8 l-6 -8 l9 4z" fill="#B34B4B"/><path d="M118 92 l4 9 l9 -4 l-6 8 l6 8 l-9 -4 l-4 9 l-4 -9 l-9 4 l6 -8 l-6 -8 l9 4z" fill="#B34B4B"/>' +
      '<path d="M82 122 q18 20 36 0 q-18 8 -36 0z" fill="#B34B4B"/>' +
      '<g fill="#FFF6EA"><path d="M42 58 l4 10 l10 4 l-10 4 l-4 10 l-4 -10 l-10 -4 l10 -4z"/><path d="M158 62 l3 8 l8 3 l-8 3 l-3 8 l-3 -8 l-8 -3 l8 -3z"/><path d="M150 130 l2.5 7 l7 2.5 l-7 2.5 l-2.5 7 l-2.5 -7 l-7 -2.5 l7 -2.5z"/></g>'
    )
  };

  /* ---------- 키즈: 그림이 없는 항목은 큰 이모지 카드로 ---------- */
  var EMO_BG = ['#FFF0D6', '#E8F1EA', '#F3E7F1', '#E9EFF7', '#FBEDE2', '#F4EFD8', '#FDECEC', '#E7F2F2'];
  function emoArt(em, seed) {
    var bg = EMO_BG[Math.abs(Number(seed) || 0) % EMO_BG.length];
    return kid(bg,
      '<circle cx="100" cy="102" r="72" fill="#FFFDF7" opacity=".55"/>' +
      '<text x="100" y="142" font-size="98" text-anchor="middle" font-family="Apple Color Emoji,Noto Color Emoji,Segoe UI Emoji,sans-serif">' + (em || '🙂') + '</text>' +
      '<g fill="#FFF6EA" opacity=".9"><path d="M40 52 l3 8 l8 3 l-8 3 l-3 8 l-3 -8 l-8 -3 l8 -3z"/><path d="M160 58 l2.5 6.5 l6.5 2.5 l-6.5 2.5 l-2.5 6.5 l-2.5 -6.5 l-6.5 -2.5 l6.5 -2.5z"/></g>');
  }

  window.FT_ART = { logo: LOGO, tutor: tutor, icon: icon, kids: ART, emo: emoArt };
})();
