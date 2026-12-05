/* Fox Talk · 장면 일러스트 (인라인 SVG, 외부 이미지 없음)
   - 모든 장면은 800x300, 따뜻한 크림·버건디 톤의 플랫 일러스트
*/
(function () {
  'use strict';

  var SKIN = '#F1C59E', SKIN2 = '#E8B183';

  function person(x, y, s, o) {
    o = o || {};
    var shirt = o.shirt || '#7B2433';
    var skin = o.skin || SKIN;
    var hair = o.hair || '#3A2A25';
    var arm = o.arm || 'down';
    var arms;
    if (arm === 'wave') {
      arms = '<path d="M14 -62 q16 -2 16 -22" stroke="' + shirt + '" stroke-width="8" fill="none" stroke-linecap="round"/>' +
             '<circle cx="30" cy="-87" r="5" fill="' + skin + '"/>' +
             '<path d="M-14 -62 q-4 16 2 28" stroke="' + shirt + '" stroke-width="8" fill="none" stroke-linecap="round"/>' +
             '<circle cx="-12" cy="-32" r="4.5" fill="' + skin + '"/>';
    } else if (arm === 'point') {
      arms = '<path d="M14 -62 q14 -6 26 -18" stroke="' + shirt + '" stroke-width="8" fill="none" stroke-linecap="round"/>' +
             '<circle cx="43" cy="-82" r="5" fill="' + skin + '"/>' +
             '<path d="M-14 -62 q-4 16 2 28" stroke="' + shirt + '" stroke-width="8" fill="none" stroke-linecap="round"/>' +
             '<circle cx="-12" cy="-32" r="4.5" fill="' + skin + '"/>';
    } else if (arm === 'tray') {
      arms = '<path d="M14 -60 q16 0 20 -8" stroke="' + shirt + '" stroke-width="8" fill="none" stroke-linecap="round"/>' +
             '<path d="M-14 -60 q16 0 20 -8" stroke="' + shirt + '" stroke-width="8" fill="none" stroke-linecap="round"/>' +
             '<rect x="24" y="-78" width="30" height="6" rx="3" fill="#E7C79B"/>' +
             '<circle cx="32" cy="-82" r="4" fill="#FFF6EA"/><circle cx="45" cy="-82" r="4" fill="#FFF6EA"/>';
    } else {
      arms = '<path d="M-14 -62 q-5 16 1 28" stroke="' + shirt + '" stroke-width="8" fill="none" stroke-linecap="round"/>' +
             '<path d="M14 -62 q5 16 -1 28" stroke="' + shirt + '" stroke-width="8" fill="none" stroke-linecap="round"/>' +
             '<circle cx="-13" cy="-32" r="4.5" fill="' + skin + '"/><circle cx="13" cy="-32" r="4.5" fill="' + skin + '"/>';
    }
    var hairShape = o.style === 'bob'
      ? '<path d="M-14 -82 q0 -14 14 -14 t14 14 q-3 12 -2 18 h-6 q-2 -10 -6 -12 q-4 2 -6 12 h-6 q1 -6 -2 -18z" fill="' + hair + '"/>'
      : o.style === 'bun'
      ? '<circle cx="0" cy="-95" r="8" fill="' + hair + '"/><path d="M-14 -84 q3 -12 14 -12 t14 12 q-6 -6 -14 -6 t-14 6z" fill="' + hair + '"/>'
      : '<path d="M-14 -84 q2 -12 14 -12 t14 12 q-6 -7 -14 -7 t-14 7z" fill="' + hair + '"/>';
    var glasses = o.glasses ? '<g stroke="#3A2A25" stroke-width="1.6" fill="none"><circle cx="-4.5" cy="-80" r="5"/><circle cx="4.5" cy="-80" r="5"/><path d="M-.5 -80 h1"/></g>' : '';
    var apron = o.apron ? '<path d="M-10 -54 h20 v28 q0 4 -4 4 h-12 q-4 0 -4 -4z" fill="#FFF6EA" opacity=".9"/><path d="M-6 -54 v-6 h12 v6" fill="none" stroke="#FFF6EA" stroke-width="3"/>' : '';
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">' +
      '<ellipse cx="0" cy="1" rx="21" ry="5" fill="#4A2A1C" opacity=".14"/>' +
      '<rect x="-12" y="-24" width="10" height="24" rx="5" fill="#4B3A34"/>' +
      '<rect x="2" y="-24" width="10" height="24" rx="5" fill="#4B3A34"/>' +
      '<path d="M-17 -68 q0 -8 8 -8 h18 q8 0 8 8 v42 q0 6 -6 6 h-22 q-6 0 -6 -6z" fill="' + shirt + '"/>' +
      apron +
      arms +
      '<rect x="-3.5" y="-76" width="7" height="8" fill="' + skin + '"/>' +
      '<circle cx="0" cy="-82" r="13" fill="' + skin + '"/>' +
      hairShape + glasses +
      '<circle cx="-4.5" cy="-81" r="1.7" fill="#3A2A25"/><circle cx="4.5" cy="-81" r="1.7" fill="#3A2A25"/>' +
      '<path d="M-4 -76 q4 3.2 8 0" fill="none" stroke="#3A2A25" stroke-width="1.5" stroke-linecap="round"/>' +
      '<circle cx="-9" cy="-76.5" r="2" fill="#E98A7A" opacity=".45"/><circle cx="9" cy="-76.5" r="2" fill="#E98A7A" opacity=".45"/>' +
      '</g>';
  }

  function fox(x, y, s, o) {
    o = o || {};
    var flip = o.flip ? -1 : 1;
    var tail = '<path d="M-15 -34 c-22 4 -30 -12 -22 -28 c7 12 16 14 24 10z" fill="#E8813F"/><path d="M-35 -61 c-5 -4 -3 -9 1 -11 c2 4 4 6 8 7z" fill="#FFF6EA"/>';
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + (s * flip) + ' ' + s + ')">' +
      '<ellipse cx="0" cy="1" rx="19" ry="5" fill="#4A2A1C" opacity=".14"/>' +
      tail +
      '<rect x="-11" y="-20" width="9" height="20" rx="4" fill="#C96A33"/>' +
      '<rect x="2" y="-20" width="9" height="20" rx="4" fill="#C96A33"/>' +
      '<ellipse cx="0" cy="-36" rx="17" ry="22" fill="#E8813F"/>' +
      '<ellipse cx="2" cy="-33" rx="10" ry="14" fill="#FFF6EA"/>' +
      '<path d="M-19 -88 l-2 -18 l15 10z" fill="#E8813F"/><path d="M-17 -92 l-1 -10 l8 6z" fill="#F6C9A8"/>' +
      '<path d="M19 -88 l2 -18 l-15 10z" fill="#E8813F"/><path d="M17 -92 l1 -10 l-8 6z" fill="#F6C9A8"/>' +
      '<circle cx="0" cy="-70" r="17" fill="#F0954E"/>' +
      '<ellipse cx="0" cy="-64" rx="11" ry="9" fill="#FFF6EA"/>' +
      '<circle cx="-5.5" cy="-73" r="2" fill="#3A2A25"/><circle cx="5.5" cy="-73" r="2" fill="#3A2A25"/>' +
      '<circle cx="0" cy="-66.5" r="2.6" fill="#3A2A25"/>' +
      '<path d="M-4 -61 q4 3 8 0" fill="none" stroke="#3A2A25" stroke-width="1.4" stroke-linecap="round"/>' +
      '<path d="M-15 -54 q15 8 30 0" fill="none" stroke="#7B2433" stroke-width="5" stroke-linecap="round"/>' +
      '<path d="M13 -52 l8 6 l-9 2z" fill="#7B2433"/>' +
      '</g>';
  }

  function plant(x, y, s, color) {
    color = color || '#7E9B6B';
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">' +
      '<ellipse cx="0" cy="0" rx="20" ry="4" fill="#4A2A1C" opacity=".12"/>' +
      '<path d="M-12 -6 h24 l-3 22 h-18z" fill="#C4703F"/>' +
      '<path d="M0 -6 q-2 -18 -14 -24 q-2 16 14 24z" fill="' + color + '"/>' +
      '<path d="M0 -6 q3 -20 16 -26 q3 18 -16 26z" fill="#8FAE79"/>' +
      '<path d="M0 -8 q-10 -16 -4 -30 q10 12 4 30z" fill="' + color + '"/>' +
      '</g>';
  }

  function cup(x, y, s, steam) {
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">' +
      '<ellipse cx="0" cy="0" rx="12" ry="3.5" fill="#4A2A1C" opacity=".12"/>' +
      '<path d="M-10 -4 h20 v10 q0 8 -10 8 t-10 -8z" fill="#FFF8EC" stroke="#E2C7A8" stroke-width="1.5"/>' +
      '<path d="M10 -2 q8 0 8 6 t-8 5" fill="none" stroke="#FFF8EC" stroke-width="3"/>' +
      (steam ? '<path d="M-4 -10 q4 -6 0 -10 M3 -10 q4 -6 0 -10" fill="none" stroke="#FFFFFF" stroke-width="2" opacity=".8" stroke-linecap="round"/>' : '') +
      '</g>';
  }

  function city(sceneH, opacity) {
    return '<g opacity="' + (opacity || .14) + '" fill="#7B2433">' +
      '<rect x="20" y="120" width="52" height="90" rx="4"/><rect x="80" y="96" width="38" height="114" rx="4"/>' +
      '<rect x="126" y="134" width="58" height="76" rx="4"/><rect x="192" y="110" width="44" height="100" rx="4"/>' +
      '<rect x="244" y="128" width="34" height="82" rx="4"/><rect x="286" y="104" width="60" height="106" rx="4"/>' +
      '<rect x="354" y="140" width="42" height="70" rx="4"/><rect x="404" y="118" width="36" height="92" rx="4"/>' +
      '<rect x="448" y="132" width="52" height="78" rx="4"/>' +
      '</g>';
  }

  function scene(id, label, inner, sky1, sky2) {
    return '<svg class="scene-svg" viewBox="0 0 800 300" role="img" aria-label="' + label + '" preserveAspectRatio="xMidYMid slice">' +
      '<defs><linearGradient id="sky-' + id + '" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0" stop-color="' + (sky1 || '#FBE7CE') + '"/><stop offset="1" stop-color="' + (sky2 || '#F6D3B2') + '"/></linearGradient></defs>' +
      '<rect width="800" height="300" fill="url(#sky-' + id + ')"/>' +
      inner + '</svg>';
  }

  function floor(y, color) {
    return '<rect y="' + (y || 205) + '" width="800" height="' + (300 - (y || 205)) + '" fill="' + (color || '#E8CDAE') + '"/>' +
      '<rect y="' + (y || 205) + '" width="800" height="3" fill="#D9B994" opacity=".7"/>';
  }

  /* scene 문자열 안에서 쓰는 별칭 */
  var globals = { person: person, fox: fox, plant: plant, cup: cup };

  var S = {};

  /* ---------------- 공항 ---------------- */
  S.airport = scene('airport', '공항 체크인 카운터 장면',
    '<circle cx="690" cy="52" r="30" fill="#FFE7B8" opacity=".9"/>' +
    '<g opacity=".5" fill="#FFFFFF"><ellipse cx="120" cy="52" rx="46" ry="16"/><ellipse cx="152" cy="44" rx="30" ry="14"/><ellipse cx="470" cy="38" rx="38" ry="13"/></g>' +
    city(300, .1) +
    '<rect x="30" y="36" width="540" height="158" rx="16" fill="#E6F2F2" stroke="#FFFFFF" stroke-width="8"/>' +
    '<g stroke="#FFFFFF" stroke-width="5" opacity=".9"><path d="M210 40 v150"/><path d="M390 40 v150"/><path d="M30 118 h540"/></g>' +
    '<g transform="translate(300 120)"><path d="M-150 6 q40 -26 120 -26 h110 q52 0 70 20 q-30 14 -70 14 h-150 q-46 0 -80 -8z" fill="#FFFFFF"/><path d="M-30 -20 l-8 -34 l26 6 l10 28z" fill="#F4E6D6"/><path d="M-60 4 q20 -16 60 -16 h40 q-10 20 -40 22 h-50z" fill="#EADBCB"/><circle cx="60" cy="-14" r="5" fill="#9FC7CF"/><circle cx="78" cy="-14" r="5" fill="#9FC7CF"/><circle cx="96" cy="-14" r="5" fill="#9FC7CF"/><circle cx="114" cy="-14" r="5" fill="#9FC7CF"/><ellipse cx="150" cy="-2" rx="10" ry="20" fill="#DCC9B6"/><path d="M-150 12 q60 18 150 16 q90 2 190 -18 q-20 26 -80 28 h-160 q-60 0 -100 -26z" fill="#E4D2BE" opacity=".7"/></g>' +
    '<g><rect x="560" y="120" width="60" height="26" rx="8" fill="#7B2433"/><rect x="568" y="127" width="44" height="4" rx="2" fill="#F6E3CF"/><rect x="568" y="135" width="30" height="4" rx="2" fill="#F6E3CF"/><path d="M570 146 v-20 M610 146 v-20" stroke="#7B2433" stroke-width="3"/></g>' +
    floor(214) +
    '<rect x="500" y="150" width="290" height="64" rx="14" fill="#7B2433"/>' +
    '<rect x="500" y="150" width="290" height="12" rx="6" fill="#9C3A46"/>' +
    '<rect x="516" y="176" width="80" height="24" rx="6" fill="#FFF6EA" opacity=".18"/>' +
    globals.person(646, 214, 1.05, { shirt: '#8C3A46', style: 'bun', arm: 'down', apron: true }) +
    '<g><rect x="560" y="126" width="96" height="34" rx="8" fill="#FFF6EA" stroke="#7B2433" stroke-width="2"/><rect x="570" y="134" width="52" height="4" rx="2" fill="#7B2433" opacity=".55"/><rect x="570" y="142" width="70" height="4" rx="2" fill="#7B2433" opacity=".35"/><rect x="570" y="150" width="38" height="4" rx="2" fill="#7B2433" opacity=".35"/></g>' +
    globals.fox(300, 250, 1.05) +
    '<g transform="translate(352 250)"><rect x="0" y="-34" width="34" height="32" rx="8" fill="#C4703F"/><path d="M8 -34 v-8 q0 -5 5 -5 h8 q5 0 5 5 v8" fill="none" stroke="#8C4A2A" stroke-width="4"/><circle cx="10" cy="-1" r="3" fill="#3A2A25"/><circle cx="24" cy="-1" r="3" fill="#3A2A25"/><path d="M13 -20 h8" stroke="#F6D9B8" stroke-width="3" stroke-linecap="round"/></g>' +
    '<g opacity=".5"><rect x="60" y="18" width="120" height="8" rx="4" fill="#FFF6EA"/><rect x="240" y="18" width="80" height="8" rx="4" fill="#FFF6EA"/></g>'
  );

  /* ---------------- 호텔 ---------------- */
  S.hotel = scene('hotel', '호텔 로비 체크인 장면',
    '<circle cx="120" cy="60" r="34" fill="#FFE7B8" opacity=".65"/>' +
    '<rect x="30" y="40" width="220" height="150" rx="12" fill="#E4F0EF" stroke="#FFF8EC" stroke-width="7"/>' +
    '<g stroke="#FFF8EC" stroke-width="4"><path d="M140 40 v150"/><path d="M30 116 h220"/></g>' +
    city(300, .08) +
    '<rect x="290" y="30" width="250" height="180" rx="10" fill="#F9EBDA"/>' +
    '<g fill="#7B2433" opacity=".9"><rect x="310" y="50" width="210" height="10" rx="5"/><rect x="310" y="56" width="210" height="2" opacity=".2"/></g>' +
    '<g>' + [0,1,2].map(function (r) { return [0,1,2,3,4,5].map(function (c) {
      var x = 320 + c * 34, y = 76 + r * 28;
      return '<g transform="translate(' + x + ' ' + y + ')"><rect x="-6" y="0" width="12" height="14" rx="2" fill="#E9C9A2"/><circle cx="0" cy="4" r="2.4" fill="none" stroke="#7B2433" stroke-width="1.6"/><path d="M0 8 v5" stroke="#7B2433" stroke-width="1.6"/></g>';
    }).join(''); }).join('') + '</g>' +
    '<rect x="290" y="182" width="250" height="10" fill="#E3C4A4"/>' +
    floor(212, '#E7CDB0') +
    '<rect x="470" y="160" width="300" height="58" rx="14" fill="#7B2433"/>' +
    '<rect x="470" y="160" width="300" height="10" rx="5" fill="#9C3A46"/>' +
    '<rect x="486" y="186" width="46" height="18" rx="4" fill="#FFF6EA" opacity=".2"/>' +
    globals.person(600, 214, 1.05, { shirt: '#8C3A46', style: 'bob', apron: true }) +
    '<g transform="translate(0 0)">' + globals.plant(90, 214, 1.15) + '</g>' +
    '<g transform="translate(180 214)"><rect x="-40" y="-52" width="84" height="34" rx="14" fill="#D9A76F"/><rect x="-34" y="-48" width="72" height="26" rx="10" fill="#EFD3B2"/><rect x="-30" y="-18" width="10" height="18" rx="4" fill="#8C4A2A"/><rect x="24" y="-18" width="10" height="18" rx="4" fill="#8C4A2A"/></g>' +
    globals.fox(300, 254, 1.05) +
    '<g transform="translate(352 254)"><rect x="0" y="-44" width="40" height="42" rx="9" fill="#6E8B8A"/><path d="M10 -44 v-10 q0 -5 5 -5 h10 q5 0 5 5 v10" fill="none" stroke="#4E6A69" stroke-width="4"/><circle cx="12" cy="0" r="4" fill="#3A2A25"/><circle cx="28" cy="0" r="4" fill="#3A2A25"/><path d="M4 -28 h32" stroke="#8FA8A6" stroke-width="4"/></g>' +
    '<g opacity=".55"><rect x="560" y="16" width="150" height="8" rx="4" fill="#FFF6EA"/></g>' +
    '<g><rect x="600" y="30" width="120" height="6" rx="3" fill="#7B2433" opacity=".5"/><path d="M660 36 v14" stroke="#7B2433" stroke-width="2"/><circle cx="660" cy="54" r="9" fill="#FFE1A8" opacity=".9"/></g>'
  );

  /* ---------------- 식당 ---------------- */
  S.restaurant = scene('restaurant', '식당 테이블 주문 장면',
    '<rect width="800" height="300" fill="#F6E0C4"/>' +
    '<rect y="196" width="800" height="104" fill="#E3C29D"/>' +
    '<g opacity=".5" stroke="#D8B591" stroke-width="2">' + [0,1,2,3,4,5,6].map(function (i) { return '<path d="M' + (i * 130) + ' 300 L' + (i * 130 + 60) + ' 196"/>'; }).join('') + '</g>' +
    '<rect x="500" y="30" width="250" height="140" rx="10" fill="#EFD3B0" stroke="#FFF8EC" stroke-width="6"/>' +
    '<g stroke="#FFF8EC" stroke-width="4"><path d="M625 30 v140"/><path d="M500 100 h250"/></g>' +
    '<g opacity=".35"><rect x="516" y="48" width="90" height="8" rx="4" fill="#7B2433"/><rect x="640" y="48" width="60" height="8" rx="4" fill="#7B2433"/></g>' +
    '<g>' + [0,1,2].map(function (i) {
      var x = 250 + i * 180;
      return '<g transform="translate(' + x + ' 0)"><path d="M-2 0 v26" stroke="#7B2433" stroke-width="2"/><path d="M-26 26 h48 l-8 18 h-32z" fill="#7B2433"/><ellipse cx="-2" cy="50" rx="22" ry="8" fill="#FFE1A8" opacity=".55"/></g>';
    }).join('') + '</g>' +
    '<g><rect x="30" y="64" width="150" height="96" rx="10" fill="#7B2433"/><rect x="42" y="76" width="126" height="72" rx="6" fill="#8C3A46"/><g fill="#F6E3CF" opacity=".8"><rect x="54" y="86" width="60" height="5" rx="2"/><rect x="54" y="98" width="90" height="4" rx="2"/><rect x="54" y="108" width="76" height="4" rx="2"/><rect x="54" y="118" width="84" height="4" rx="2"/><rect x="54" y="128" width="50" height="4" rx="2"/></g></g>' +
    '<g><rect x="596" y="160" width="200" height="46" rx="12" fill="#B9754A"/>' +
    '<g transform="translate(646 152)">' + globals.cup(0, 0, 1, true) + '</g>' +
    '<g transform="translate(700 156)"><path d="M-16 0 h32 l-4 8 h-24z" fill="#FFF8EC"/><ellipse cx="0" cy="-2" rx="16" ry="5" fill="#FFF8EC"/><ellipse cx="0" cy="-3" rx="10" ry="3" fill="#E0A85C"/></g>' +
    '<g transform="translate(560 164)"><ellipse cx="0" cy="0" rx="26" ry="8" fill="#FFF8EC"/><ellipse cx="0" cy="-2" rx="18" ry="5" fill="#F0D7B4"/></g>' +
    globals.person(650, 214, 1.12, { shirt: '#6E8B8A', style: 'short', arm: 'tray', apron: true }) +
    '<rect x="380" y="166" width="300" height="14" rx="7" fill="#B9754A"/>' +
    '<rect x="400" y="180" width="14" height="60" rx="5" fill="#8C4A2A"/><rect x="640" y="180" width="14" height="60" rx="5" fill="#8C4A2A"/>' +
    '<g transform="translate(300 218)">' + globals.person(0, 0, 1.0, { shirt: '#C4703F', style: 'bob', arm: 'down' }) + '</g>' +
    '<g transform="translate(470 300)"><rect x="0" y="-96" width="16" height="96" rx="6" fill="#8C4A2A"/><rect x="0" y="-96" width="70" height="16" rx="7" fill="#8C4A2A"/><rect x="20" y="-124" width="60" height="30" rx="6" fill="#B9754A"/></g>' +
    globals.fox(150, 256, 1.08) +
    '<path d="M180 250 q30 -12 46 -4" stroke="#7B2433" stroke-width="0" fill="none"/>'
  );

  /* ---------------- 편의점 ---------------- */
  S.convenience = scene('convenience', '편의점 매장 장면',
    '<rect width="800" height="300" fill="#FBF1E2"/>' +
    '<rect y="200" width="800" height="100" fill="#EAD7BE"/>' +
    '<g stroke="#DCC5A8" stroke-width="2">' + [0,1,2,3,4,5,6,7].map(function (i) { return '<path d="M' + (i * 110) + ' 200 v100"/>'; }).join('') + '</g>' +
    '<g opacity=".9"><rect x="180" y="14" width="300" height="8" rx="4" fill="#FFF8EC"/><rect x="210" y="26" width="240" height="3" rx="2" fill="#FFE9C6"/></g>' +
    '<g><rect x="24" y="70" width="290" height="132" rx="8" fill="#F3E1C9" stroke="#D9BC98" stroke-width="3"/>' +
    [0,1,2].map(function (r) {
      var y = 82 + r * 40;
      var row = '<rect x="32" y="' + y + '" width="274" height="6" rx="3" fill="#D9BC98"/>';
      var prods = ['#C4703F','#7B2433','#6E8B8A','#E0A85C','#8FAE79','#9C6B9E','#C96A33','#5F7E9E'];
      for (var c = 0; c < 9; c++) {
        row += '<rect x="' + (38 + c * 29) + '" y="' + (y - 22) + '" width="18" height="22" rx="3" fill="' + prods[(c + r * 3) % 8] + '"/><rect x="' + (41 + c * 29) + '" y="' + (y - 17) + '" width="12" height="5" rx="2" fill="#FFF8EC" opacity=".75"/>';
      }
      return row;
    }).join('') + '</g>' +
    '<g><rect x="330" y="60" width="130" height="146" rx="8" fill="#CFE2E2" stroke="#FFF8EC" stroke-width="5"/>' +
    '<g stroke="#FFF8EC" stroke-width="4"><path d="M330 106 h130"/><path d="M330 152 h130"/></g>' +
    [0,1,2].map(function (r) { return [0,1,2,3].map(function (c) {
      return '<rect x="' + (340 + c * 30) + '" y="' + (72 + r * 46) + '" width="16" height="30" rx="7" fill="' + ['#E0A85C','#7B2433','#6E8B8A','#C4703F'][c] + '" opacity=".85"/>';
    }).join(''); }).join('') + '</g>' +
    '<g transform="translate(480 0)"><rect x="0" y="96" width="300" height="70" rx="12" fill="#7B2433"/><rect x="0" y="96" width="300" height="10" rx="5" fill="#9C3A46"/><rect x="24" y="126" width="60" height="20" rx="4" fill="#FFF6EA" opacity=".2"/></g>' +
    globals.person(660, 200, 1.02, { shirt: '#8C3A46', style: 'short', apron: true, arm: 'down' }) +
    globals.fox(180, 258, 1.1) +
    '<g transform="translate(232 252)"><path d="M0 -22 h34 l-4 22 h-26z" fill="#C4703F"/><path d="M0 -22 h34" stroke="#8C4A2A" stroke-width="3"/><path d="M18 -22 v-10 q0 -8 7 -8" fill="none" stroke="#8C4A2A" stroke-width="3"/><circle cx="14" cy="-14" r="3" fill="#FFF6EA"/></g>' +
    '<g transform="translate(120 250)"><rect x="-26" y="-30" width="52" height="30" rx="6" fill="#E9C9A2"/><rect x="-26" y="-30" width="52" height="8" rx="4" fill="#D9A76F"/></g>'
  );

  /* ---------------- 쇼핑 ---------------- */
  S.shopping = scene('shopping', '옷가게 쇼핑 장면',
    '<rect width="800" height="300" fill="#F9E9D6"/>' +
    '<rect y="204" width="800" height="96" fill="#E6CDB0"/>' +
    '<g opacity=".6" stroke="#D6B896" stroke-width="2">' + [0,1,2,3,4,5].map(function (i) { return '<path d="M' + (i * 160) + ' 300 L' + (i * 160 + 80) + ' 204"/>'; }).join('') + '</g>' +
    '<g><rect x="60" y="70" width="8" height="146" rx="4" fill="#8C6A4A"/><rect x="330" y="70" width="8" height="146" rx="4" fill="#8C6A4A"/><rect x="60" y="78" width="278" height="7" rx="3" fill="#8C6A4A"/>' +
    [0,1,2,3,4,5].map(function (i) {
      var x = 78 + i * 44;
      var c = ['#7B2433','#6E8B8A','#E0A85C','#C4703F','#8FAE79','#9C6B9E'][i];
      return '<path d="M' + x + ' 85 v10 M ' + (x + 26) + ' 85 v10" stroke="#8C6A4A" stroke-width="2"/><path d="M' + (x - 2) + ' 95 h30 l6 66 h-42z" fill="' + c + '" opacity=".92"/><path d="M' + (x + 6) + ' 95 q7 -8 14 0" fill="none" stroke="#FFF6EA" stroke-width="2" opacity=".6"/>';
    }).join('') + '</g>' +
    '<g><rect x="640" y="62" width="120" height="150" rx="60" fill="#EAF2F0" stroke="#FFF8EC" stroke-width="8"/><path d="M660 90 q-8 40 6 80" stroke="#FFFFFF" stroke-width="8" fill="none" opacity=".8"/><ellipse cx="700" cy="194" rx="34" ry="8" fill="#D9C3A6"/></g>' +
    '<g><rect x="430" y="80" width="120" height="124" rx="8" fill="#7B2433" opacity=".18"/><g stroke="#7B2433" stroke-width="3" opacity=".55">' + [0,1,2,3].map(function (i) { return '<path d="M' + (438 + i * 28) + ' 84 v116"/>'; }).join('') + '</g></g>' +
    '<g><rect x="560" y="168" width="160" height="40" rx="8" fill="#B9754A"/><g transform="translate(590 160)"><rect x="-14" y="-8" width="28" height="12" rx="3" fill="#FFF8EC"/><rect x="-2" y="-4" width="18" height="8" rx="2" fill="#7B2433" opacity=".35"/></g><g transform="translate(646 162)"><rect x="-12" y="-10" width="24" height="14" rx="3" fill="#6E8B8A"/></g></g>' +
    globals.person(676, 208, 1.08, { shirt: '#8C3A46', style: 'bun', arm: 'down', apron: true }) +
    globals.fox(210, 258, 1.05, { flip: true }) +
    '<g transform="translate(160 250)"><rect x="0" y="-26" width="30" height="26" rx="5" fill="#E0A85C"/><path d="M6 -26 v-8 q0 -6 6 -6 h6 q6 0 6 6 v8" fill="none" stroke="#A5713A" stroke-width="3"/><path d="M8 -14 h14" stroke="#FFF6EA" stroke-width="3" stroke-linecap="round"/></g>' +
    globals.plant(760, 268, 1.2, '#6E8B8A')
  );

  /* ---------------- 길찾기 · 렌터카 ---------------- */
  S.directions = scene('directions', '길찾기와 렌터카 거리 장면',
    '<rect width="800" height="300" fill="#FBE9CF"/>' +
    '<circle cx="120" cy="54" r="26" fill="#FFE7B8" opacity=".8"/>' +
    '<g opacity=".55" fill="#FFFFFF"><ellipse cx="600" cy="46" rx="52" ry="15"/><ellipse cx="640" cy="40" rx="30" ry="12"/></g>' +
    '<g opacity=".3" fill="#7B2433"><rect x="20" y="120" width="110" height="90" rx="5"/><rect x="140" y="96" width="80" height="114" rx="5"/><rect x="600" y="108" width="90" height="102" rx="5"/><rect x="700" y="130" width="90" height="80" rx="5"/></g>' +
    '<rect y="210" width="800" height="90" fill="#DCD3C2"/>' +
    '<path d="M0 258 h800" stroke="#FFF6EA" stroke-width="8" stroke-dasharray="44 26" opacity=".9"/>' +
    '<g><rect x="300" y="70" width="10" height="140" rx="5" fill="#8C6A4A"/>' +
    '<g transform="translate(305 84)"><path d="M0 0 h120 l16 16 l-16 16 h-120z" fill="#7B2433"/><rect x="16" y="11" width="66" height="4" rx="2" fill="#FFF6EA" opacity=".85"/><rect x="16" y="19" width="44" height="4" rx="2" fill="#FFF6EA" opacity=".6"/></g>' +
    '<g transform="translate(305 132)"><path d="M0 0 h96 l14 14 l-14 14 h-96z" fill="#C4703F"/><rect x="14" y="10" width="52" height="4" rx="2" fill="#FFF6EA" opacity=".9"/><rect x="14" y="17" width="34" height="4" rx="2" fill="#FFF6EA" opacity=".6"/></g></g>' +
    '<g transform="translate(480 150)"><rect x="0" y="0" width="150" height="100" rx="10" fill="#FFF8EC" stroke="#D9BC98" stroke-width="4"/><path d="M14 78 q30 -40 56 -18 q22 18 58 -30" fill="none" stroke="#7B2433" stroke-width="5" stroke-linecap="round"/><circle cx="128" cy="30" r="7" fill="#C4703F"/><path d="M120 84 l16 -16" stroke="#6E8B8A" stroke-width="4"/><rect x="14" y="10" width="60" height="6" rx="3" fill="#7B2433" opacity=".3"/></g>' +
    '<g transform="translate(430 268)"><rect x="0" y="-42" width="210" height="34" rx="14" fill="#7B2433"/><path d="M28 -42 q18 -26 66 -26 q46 0 62 26z" fill="#9C3A46"/><path d="M46 -42 q14 -16 48 -16 q32 0 46 16z" fill="#CFE2E2"/><circle cx="44" cy="-6" r="15" fill="#3A2A25"/><circle cx="44" cy="-6" r="6" fill="#E9D6BE"/><circle cx="166" cy="-6" r="15" fill="#3A2A25"/><circle cx="166" cy="-6" r="6" fill="#E9D6BE"/><rect x="98" y="-30" width="14" height="6" rx="3" fill="#FFF6EA" opacity=".5"/></g>' +
    globals.person(200, 258, 1.12, { shirt: '#6E8B8A', style: 'short', arm: 'point' }) +
    globals.fox(120, 266, 1.0) +
    '<g transform="translate(620 218)"><rect x="0" y="0" width="126" height="8" rx="4" fill="#FFF6EA" opacity=".55"/></g>'
  );

  /* ---------------- 회의실 ---------------- */
  S.business = scene('business', '회의실 비즈니스 장면',
    '<rect width="800" height="300" fill="#F5E5D1"/>' +
    '<rect y="198" width="800" height="102" fill="#E4CBAD"/>' +
    '<g opacity=".35"><rect x="0" y="0" width="800" height="14" fill="#7B2433"/></g>' +
    '<g><rect x="500" y="34" width="270" height="140" rx="10" fill="#DDEBEA" stroke="#FFF8EC" stroke-width="7"/><g stroke="#FFF8EC" stroke-width="4"><path d="M635 34 v140"/><path d="M500 104 h270"/></g>' + city(300, .12) + '</g>' +
    '<g><rect x="60" y="40" width="250" height="140" rx="8" fill="#FFF8EC" stroke="#D9BC98" stroke-width="4"/>' +
    '<g fill="#7B2433" opacity=".75"><rect x="84" y="120" width="26" height="40" rx="3"/><rect x="120" y="104" width="26" height="56" rx="3"/><rect x="156" y="128" width="26" height="32" rx="3"/><rect x="192" y="88" width="26" height="72" rx="3"/></g>' +
    '<path d="M92 108 q40 -26 78 -14 q34 10 62 -22" fill="none" stroke="#C4703F" stroke-width="4" stroke-linecap="round"/><circle cx="232" cy="72" r="5" fill="#C4703F"/>' +
    '<rect x="80" y="60" width="80" height="6" rx="3" fill="#7B2433" opacity=".35"/></g>' +
    '<g><rect x="180" y="172" width="440" height="18" rx="9" fill="#B9754A"/><rect x="200" y="190" width="16" height="56" rx="6" fill="#8C4A2A"/><rect x="584" y="190" width="16" height="56" rx="6" fill="#8C4A2A"/></g>' +
    globals.person(360, 196, 1.0, { shirt: '#4E5B6E', style: 'short', arm: 'down', glasses: true }) +
    globals.person(500, 196, 1.0, { shirt: '#6E8B8A', style: 'bob', arm: 'down' }) +
    '<g transform="translate(300 172)"><rect x="0" y="-10" width="46" height="10" rx="3" fill="#5A5A66"/><rect x="2" y="-24" width="42" height="16" rx="3" fill="#8A8A96"/><rect x="8" y="-21" width="30" height="10" rx="2" fill="#DCE6EC"/></g>' +
    '<g transform="translate(470 172)"><rect x="0" y="-8" width="40" height="8" rx="3" fill="#5A5A66"/><rect x="20" y="-22" width="20" height="16" rx="3" fill="#8A8A96"/></g>' +
    '<g transform="translate(430 170)">' + globals.cup(0, 0, .9, true) + '</g>' +
    globals.person(660, 208, 1.14, { shirt: '#7B2433', style: 'short', arm: 'point' }) +
    globals.fox(700, 262, 1.0, { flip: true }) +
    '<g><rect x="330" y="20" width="60" height="8" rx="4" fill="#FFF8EC" opacity=".85"/><rect x="410" y="20" width="40" height="8" rx="4" fill="#FFF8EC" opacity=".6"/></g>'
  );

  /* ---------------- 일상 수다 (카페) ---------------- */
  S.smalltalk = scene('smalltalk', '카페에서 일상 수다 장면',
    '<rect width="800" height="300" fill="#F8E4C9"/>' +
    '<rect y="206" width="800" height="94" fill="#E4C9A8"/>' +
    '<g opacity=".5" stroke="#D5B693" stroke-width="2">' + [0,1,2,3,4].map(function (i) { return '<path d="M' + (i * 200) + ' 300 L' + (i * 200 + 80) + ' 206"/>'; }).join('') + '</g>' +
    '<g><rect x="40" y="40" width="250" height="146" rx="10" fill="#E7F1EE" stroke="#FFF8EC" stroke-width="7"/><g stroke="#FFF8EC" stroke-width="4"><path d="M165 40 v146"/><path d="M40 112 h250"/></g><g opacity=".35" fill="#7B2433"><rect x="55" y="128" width="60" height="46" rx="3"/><rect x="180" y="120" width="46" height="54" rx="3"/><rect x="236" y="136" width="40" height="38" rx="3"/></g><circle cx="120" cy="74" r="20" fill="#FFE7B8" opacity=".7"/></g>' +
    '<g>' + [0,1,2].map(function (i) {
      return '<g transform="translate(' + (320 + i * 130) + ' 30)"><path d="M0 0 h44" stroke="#8C6A4A" stroke-width="3"/><path d="M8 0 q-2 30 14 30 q16 0 14 -30z" fill="#C4703F"/><path d="M14 24 q2 -14 8 -14 q6 0 8 14 q-8 4 -16 0z" fill="#8FAE79"/></g>';
    }).join('') + '</g>' +
    '<g><rect x="430" y="120" width="330" height="86" rx="10" fill="#7B2433"/><rect x="446" y="134" width="298" height="58" rx="6" fill="#9C3A46"/><g fill="#FFF6EA" opacity=".8"><rect x="462" y="146" width="80" height="5" rx="2"/><rect x="462" y="158" width="120" height="4" rx="2"/><rect x="462" y="168" width="60" height="4" rx="2"/></g><path d="M600 140 h28 v34 h-28z" fill="#E9D6BE" opacity=".35"/></g>' +
    '<g transform="translate(600 240)"><rect x="-54" y="-54" width="120" height="12" rx="6" fill="#B9754A"/><rect x="-44" y="-42" width="10" height="42" rx="4" fill="#8C4A2A"/><rect x="34" y="-42" width="10" height="42" rx="4" fill="#8C4A2A"/></g>' +
    '<g transform="translate(560 186)">' + globals.cup(0, 0, 1.1, true) + '</g>' +
    '<g transform="translate(636 186)">' + globals.cup(0, 0, 1.1, false) + '</g>' +
    globals.person(650, 244, 1.12, { shirt: '#6E8B8A', style: 'bun', arm: 'wave' }) +
    globals.fox(470, 258, 1.05) +
    '<g transform="translate(430 42)"><rect x="0" y="0" width="8" height="60" rx="4" fill="#8C6A4A"/><rect x="-2" y="-4" width="80" height="34" rx="6" fill="#FFF8EC" stroke="#D9BC98" stroke-width="3"/><rect x="8" y="6" width="50" height="4" rx="2" fill="#7B2433" opacity=".4"/><rect x="8" y="14" width="34" height="4" rx="2" fill="#7B2433" opacity=".3"/><rect x="8" y="22" width="42" height="4" rx="2" fill="#7B2433" opacity=".3"/></g>' +
    '<g opacity=".3"><path d="M300 0 l80 300 h-90z" fill="#FFE7B8"/></g>'
  );

  /* ---------------- 주식·뉴스 (모니터 있는 카페) ---------------- */
  S.stock = scene('stock', '차트 모니터가 있는 카페 장면',
    '<rect width="800" height="300" fill="#F4E1C8"/>' +
    '<rect y="206" width="800" height="94" fill="#E2C7A6"/>' +
    '<g><rect x="40" y="34" width="330" height="160" rx="12" fill="#2E3B3A"/><rect x="52" y="46" width="306" height="118" rx="6" fill="#25302F"/>' +
    '<g>' + (function () {
      var bars = '', line = '', n = 22, prev = 84;
      for (var i = 0; i < n; i++) {
        var h = 12 + Math.abs(Math.sin(i * 1.7) * 46) + (i > 14 ? 14 : 0);
        var x = 62 + i * 13.4;
        var up = i % 3 !== 0;
        bars += '<rect x="' + x + '" y="' + (152 - h) + '" width="5" height="' + h + '" rx="1" fill="' + (up ? '#7FBF8E' : '#D98B84') + '" opacity=".9"/>' +
          '<path d="M' + (x + 2.5) + ' ' + (152 - h - 6) + ' v6 M' + (x + 2.5) + ' 152 v4" stroke="' + (up ? '#7FBF8E' : '#D98B84') + '" stroke-width="1.2"/>';
        var y = 140 - h * 0.7;
        line += (i === 0 ? 'M' : 'L') + x + ' ' + y + ' ';
        prev = y;
      }
      return bars + '<path d="' + line + '" fill="none" stroke="#F0D9A8" stroke-width="2" stroke-linecap="round" opacity=".9"/>';
    })() + '</g>' +
    '<g fill="#8FA8A2" font-size="0"><rect x="64" y="54" width="70" height="6" rx="3"/><rect x="64" y="64" width="40" height="5" rx="2"/></g>' +
    '<rect x="250" y="54" width="90" height="16" rx="4" fill="#3E4E4C"/><rect x="262" y="59" width="60" height="5" rx="2" fill="#9CC7A8"/>' +
    '</g>' +
    '<g><rect x="120" y="196" width="10" height="12" fill="#3A4544"/><rect x="280" y="196" width="10" height="12" fill="#3A4544"/></g>' +
    '<g opacity=".5"><rect x="430" y="34" width="150" height="8" rx="4" fill="#FFF8EC"/><rect x="640" y="34" width="100" height="8" rx="4" fill="#FFF8EC"/></g>' +
    '<g transform="translate(540 190)"><rect x="-60" y="-70" width="140" height="70" rx="10" fill="#7B2433"/><rect x="-46" y="-56" width="112" height="8" rx="4" fill="#FFF6EA" opacity=".25"/><rect x="-46" y="-42" width="70" height="6" rx="3" fill="#FFF6EA" opacity=".18"/><g transform="translate(20 -30)">' + globals.cup(0, 0, 1.1, true) + '</g></g>' +
    '<g transform="translate(680 240)"><rect x="-40" y="-40" width="80" height="12" rx="6" fill="#B9754A"/><rect x="-30" y="-28" width="10" height="28" rx="4" fill="#8C4A2A"/><rect x="20" y="-28" width="10" height="28" rx="4" fill="#8C4A2A"/></g>' +
    globals.person(700, 196, 1.12, { shirt: '#4E5B6E', style: 'short', arm: 'point' }) +
    globals.fox(460, 262, 1.05, { flip: true }) +
    '<g transform="translate(300 240)">' + globals.plant(0, 0, 1.0, '#7E9B6B') + '</g>' +
    '<path d="M420 70 q40 20 60 60" stroke="#FFF6EA" stroke-width="2" opacity=".4" stroke-dasharray="6 8"/>'
  );

  /* ---------------- 병원 · 약국 ---------------- */
  S.clinic = scene('clinic', '약국 카운터에서 증상을 말하는 장면',
    '<rect width="800" height="300" fill="#F4F0E6"/>' +
    '<rect y="206" width="800" height="94" fill="#E3DAC8"/>' +
    '<g><rect x="40" y="30" width="330" height="150" rx="10" fill="#FFFDF7" stroke="#E7DCC9" stroke-width="4"/>' +
      '<g fill="#9C3A46" opacity=".85"><rect x="56" y="48" width="298" height="8" rx="4"/></g>' +
      [0,1,2].map(function (r) { return [0,1,2,3,4,5,6].map(function (c) {
        var x = 62 + c * 42, y = 70 + r * 34;
        return '<g transform="translate(' + x + ' ' + y + ')"><rect x="0" y="0" width="22" height="26" rx="4" fill="' + ['#D8E4DA','#F3DFC9','#E5D9E8','#F6E7CF'][(r + c) % 4] + '"/><rect x="3" y="4" width="16" height="7" rx="2" fill="#FFFDF7" opacity=".85"/></g>';
      }).join(''); }).join('') + '</g>' +
    '<g transform="translate(560 96)"><rect x="-34" y="-34" width="68" height="68" rx="14" fill="#FFFDF7" stroke="#7B2433" stroke-width="4"/><path d="M-12 0 h24 M0 -12 v24" stroke="#7B2433" stroke-width="9" stroke-linecap="round"/></g>' +
    '<g><rect x="420" y="150" width="330" height="58" rx="12" fill="#7B2433"/><rect x="420" y="150" width="330" height="11" rx="6" fill="#9C3A46"/></g>' +
    globals.person(660, 206, 1.05, { shirt: '#FFFDF7', style: 'bun', arm: 'down' }) +
    '<g transform="translate(470 148)"><rect x="-40" y="-26" width="80" height="26" rx="6" fill="#FFF6EA"/><rect x="-32" y="-20" width="34" height="4" rx="2" fill="#7B2433" opacity=".5"/><rect x="-32" y="-12" width="54" height="4" rx="2" fill="#7B2433" opacity=".32"/></g>' +
    globals.fox(300, 262, 1.02) +
    '<g transform="translate(200 250)">' + globals.plant(0, 0, 1.0, '#7E9B6B') + '</g>' +
    '<g opacity=".5"><rect x="600" y="26" width="140" height="8" rx="4" fill="#FFFDF7"/></g>'
  );

  /* ---------------- 택시 · 지하철 ---------------- */
  S.taxi = scene('taxi', '택시를 타고 목적지를 말하는 장면',
    '<rect width="800" height="300" fill="#F7E7D2"/>' + city(300, .12) +
    '<rect y="214" width="800" height="86" fill="#CFB79B"/>' +
    '<g stroke="#F6E7CF" stroke-width="5" opacity=".8"><path d="M0 258 h800" stroke-dasharray="44 34"/></g>' +
    '<g transform="translate(120 40)"><rect x="0" y="0" width="150" height="26" rx="6" fill="#7B2433"/><rect x="12" y="7" width="90" height="5" rx="2.5" fill="#FFF6EA" opacity=".7"/></g>' +
    '<g transform="translate(250 150)">' +
      '<path d="M-120 40 h240 q16 0 16 -16 v-24 q0 -14 -16 -18 l-40 -22 h-124 q-14 0 -18 14 l-16 26 q-6 10 -6 20 v4 q0 16 14 16z" fill="#E8C24E"/>' +
      '<path d="M-96 -34 h56 v26 h-70z" fill="#E7F1EE" opacity=".9"/>' +
      '<path d="M-32 -34 h52 v26 h-52z" fill="#E7F1EE" opacity=".9"/>' +
      '<rect x="-118" y="-2" width="228" height="10" rx="5" fill="#D9B13E" opacity=".8"/>' +
      '<circle cx="-74" cy="42" r="17" fill="#3A2A25"/><circle cx="-74" cy="42" r="7" fill="#E8CDAE"/>' +
      '<circle cx="76" cy="42" r="17" fill="#3A2A25"/><circle cx="76" cy="42" r="7" fill="#E8CDAE"/>' +
    '</g>' +
    '<g transform="translate(120 190)"><rect x="-4" y="-30" width="26" height="20" rx="4" fill="#FFFDF7"/><rect x="0" y="-26" width="18" height="4" rx="2" fill="#7B2433"/></g>' +
    globals.person(148, 214, 1.0, { shirt: '#4E5B6E', style: 'short', arm: 'point' }) +
    '<g transform="translate(560 60)"><rect x="0" y="0" width="200" height="120" rx="10" fill="#7B2433"/><rect x="14" y="16" width="172" height="8" rx="4" fill="#FFF6EA" opacity=".55"/><g fill="#FFF6EA" opacity=".35"><rect x="14" y="36" width="70" height="66" rx="6"/><rect x="96" y="36" width="90" height="30" rx="6"/><rect x="96" y="72" width="90" height="30" rx="6"/></g></g>' +
    globals.fox(680, 268, 1.05, { flip: true }) +
    '<g opacity=".35" fill="#7B2433"><rect x="330" y="286" width="60" height="6" rx="3"/></g>'
  );

  /* ---------------- 전화 통화 ---------------- */
  S.phonecall = scene('phonecall', '전화로 예약을 바꾸는 장면',
    '<rect width="800" height="300" fill="#F3E8DA"/>' +
    '<rect y="210" width="800" height="90" fill="#E0C7A8"/>' +
    '<g><rect x="60" y="36" width="250" height="150" rx="10" fill="#FBEFD9" stroke="#FFFDF7" stroke-width="6"/><rect x="76" y="140" width="90" height="36" rx="6" fill="#B9754A"/><rect x="176" y="140" width="118" height="36" rx="6" fill="#8C4A2A"/><g opacity=".3" fill="#7B2433"><rect x="80" y="54" width="60" height="46" rx="3"/><rect x="170" y="50" width="50" height="52" rx="3"/></g></g>' +
    '<g><rect x="430" y="150" width="300" height="60" rx="12" fill="#B9754A"/><rect x="430" y="150" width="300" height="10" rx="5" fill="#C98A5A"/><rect x="452" y="186" width="8" height="28" rx="4" fill="#8C4A2A"/><rect x="700" y="186" width="8" height="28" rx="4" fill="#8C4A2A"/></g>' +
    '<g transform="translate(470 132)">' + globals.cup(0, 0, 1.0, true) + '</g>' +
    '<g transform="translate(600 120)"><rect x="-16" y="-30" width="32" height="56" rx="8" fill="#4E5B6E"/><rect x="-11" y="-24" width="22" height="40" rx="3" fill="#E7F1EE"/><circle cx="0" cy="20" r="3" fill="#E7F1EE"/></g>' +
    globals.person(660, 210, 1.12, { shirt: '#6E8B8A', style: 'bob', arm: 'point' }) +
    '<g stroke="#7B2433" stroke-width="2" fill="none" opacity=".35"><path d="M596 96 q-20 -22 0 -40"/><path d="M616 96 q-20 -22 0 -40"/></g>' +
    globals.fox(330, 264, 1.05) +
    '<g transform="translate(120 250)">' + globals.plant(0, 0, 1.05, '#7E9B6B') + '</g>' +
    '<g opacity=".5"><rect x="430" y="28" width="130" height="8" rx="4" fill="#FFFDF7"/></g>'
  );

  /* ---------------- 공원 · 가족 나들이 ---------------- */
  S.park = scene('park', '공원에서 아이들과 나들이하는 장면',
    '<rect width="800" height="300" fill="#EAF3EC"/>' +
    '<circle cx="690" cy="54" r="30" fill="#FFE7B8" opacity=".9"/>' +
    '<g opacity=".55" fill="#FFFFFF"><ellipse cx="120" cy="52" rx="48" ry="16"/><ellipse cx="158" cy="44" rx="30" ry="13"/></g>' +
    '<rect y="196" width="800" height="104" fill="#CFDFC4"/>' +
    '<path d="M0 196 q120 -22 260 0 q140 22 300 -4 q120 -20 240 0 v8 H0z" fill="#BFD4B4"/>' +
    '<g>' + [0,1,2].map(function (i) {
      var x = 90 + i * 250, y = 196 - i * 4;
      return '<g transform="translate(' + x + ' ' + y + ')"><rect x="-6" y="-46" width="12" height="46" rx="5" fill="#8C6A4A"/><circle cx="0" cy="-66" r="30" fill="#7E9B6B"/><circle cx="-20" cy="-54" r="20" fill="#8FAE79"/><circle cx="22" cy="-56" r="22" fill="#8FAE79"/></g>';
    }).join('') + '</g>' +
    '<g transform="translate(360 214)"><rect x="0" y="-10" width="120" height="12" rx="5" fill="#B9754A"/><rect x="6" y="2" width="8" height="22" rx="3" fill="#8C4A2A"/><rect x="106" y="2" width="8" height="22" rx="3" fill="#8C4A2A"/><rect x="4" y="-40" width="112" height="8" rx="4" fill="#B9754A"/></g>' +
    '<g transform="translate(300 300)">' + globals.person(0, 0, 1.02, { shirt: '#7B2433', style: 'short', arm: 'wave' }) + '</g>' +
    '<g transform="translate(410 300)">' + globals.person(0, 0, .62, { shirt: '#E0A85C', style: 'bob', arm: 'wave' }) + '</g>' +
    '<g transform="translate(470 300)">' + globals.person(0, 0, .54, { shirt: '#6E8B8A', style: 'short' }) + '</g>' +
    '<g transform="translate(650 300)">' + globals.person(0, 0, 1.0, { shirt: '#6E8B8A', style: 'bob' }) + '</g>' +
    '<g transform="translate(600 250)"><circle cx="0" cy="0" r="12" fill="#FFFDF7" stroke="#E0A85C" stroke-width="3"/><path d="M0 -12 q10 -12 20 -6" stroke="#E0A85C" stroke-width="2" fill="none"/></g>' +
    globals.fox(200, 288, 1.0) +
    '<g opacity=".55"><circle cx="180" cy="250" r="7" fill="#F6C9C9"/><circle cx="700" cy="262" r="5" fill="#F6D9A8"/><circle cx="540" cy="272" r="4" fill="#E7C7E0"/></g>'
  );

  /* ---------------- 분실 · 안내소 ---------------- */
  S.lost = scene('lost', '역 안내소에서 물건을 찾는 장면',
    '<rect width="800" height="300" fill="#EDF1F2"/>' +
    '<rect y="204" width="800" height="96" fill="#DCD3C4"/>' +
    '<g><rect x="30" y="30" width="270" height="150" rx="10" fill="#E3EDEF" stroke="#FFFDF7" stroke-width="6"/><g stroke="#FFFDF7" stroke-width="4"><path d="M120 30 v150"/><path d="M210 30 v150"/></g></g>' +
    '<g transform="translate(400 60)"><rect x="-90" y="-22" width="180" height="44" rx="10" fill="#7B2433"/><text x="0" y="7" font-size="22" text-anchor="middle" fill="#FFF6EA" font-family="sans-serif" font-weight="700">INFORMATION</text></g>' +
    '<g transform="translate(400 110)"><rect x="-70" y="-14" width="140" height="28" rx="8" fill="#4E5B6E"/><text x="0" y="6" font-size="15" text-anchor="middle" fill="#FFF6EA" font-family="sans-serif">LOST &amp; FOUND</text></g>' +
    '<g><rect x="470" y="150" width="300" height="58" rx="12" fill="#4E5B6E"/><rect x="470" y="150" width="300" height="11" rx="6" fill="#5F7184"/></g>' +
    globals.person(700, 204, 1.1, { shirt: '#8C3A46', style: 'short', arm: 'down' }) +
    '<g transform="translate(520 146)"><rect x="-34" y="-24" width="68" height="24" rx="5" fill="#FFFDF7"/><rect x="-26" y="-18" width="26" height="4" rx="2" fill="#4E5B6E" opacity=".5"/><rect x="-26" y="-11" width="44" height="4" rx="2" fill="#4E5B6E" opacity=".3"/></g>' +
    globals.person(300, 204, 1.06, { shirt: '#C4703F', style: 'short', arm: 'point' }) +
    globals.fox(390, 262, 1.02, { flip: true }) +
    '<g transform="translate(150 262)"><rect x="-26" y="-22" width="52" height="34" rx="8" fill="#8C4A2A"/><path d="M-12 -22 v-8 q0 -6 6 -6 h12 q6 0 6 6 v8" stroke="#8C4A2A" stroke-width="4" fill="none"/><rect x="-4" y="-30" width="8" height="8" rx="2" fill="#7B2433"/></g>' +
    '<g opacity=".45" fill="#7B2433"><rect x="620" y="26" width="120" height="8" rx="4"/></g>'
  );

  /* ---------------- 자유 회화 ---------------- */
  S.free = scene('free', '아늑한 거실에서 자유 회화 장면',
    '<rect width="800" height="300" fill="#F9E7D2"/>' +
    '<rect y="204" width="800" height="96" fill="#E0BE99"/>' +
    '<g><rect x="60" y="40" width="230" height="140" rx="10" fill="#E7F1EE" stroke="#FFF8EC" stroke-width="7"/><g stroke="#FFF8EC" stroke-width="4"><path d="M175 40 v140"/><path d="M60 110 h230"/></g><circle cx="110" cy="80" r="22" fill="#FFE7B8" opacity=".8"/><g opacity=".3" fill="#7B2433"><rect x="70" y="126" width="60" height="46" rx="3"/><rect x="195" y="120" width="50" height="52" rx="3"/></g></g>' +
    '<g><rect x="330" y="40" width="190" height="120" rx="8" fill="#C99A6B"/><g fill="#7B2433" opacity=".55">' + [0,1,2,3].map(function (r) { return [0,1].map(function (c) {
      return '<rect x="' + (344 + c * 82) + '" y="' + (54 + r * 26) + '" width="18" height="20" rx="2" fill="' + ['#7B2433','#6E8B8A','#E0A85C','#8FAE79'][(r + c) % 4] + '"/>';
    }).join(''); }).join('') + '</g><rect x="342" y="146" width="166" height="6" rx="3" fill="#A5764A"/></g>' +
    '<g><rect x="560" y="40" width="200" height="150" rx="10" fill="#F0E0C8"/><path d="M570 150 q50 -60 90 -30 q40 30 80 -40" fill="none" stroke="#C4703F" stroke-width="4" stroke-linecap="round"/><circle cx="620" cy="92" r="16" fill="#FFE7B8" opacity=".8"/><g opacity=".25" fill="#7B2433"><rect x="580" y="160" width="50" height="18" rx="3"/><rect x="650" y="156" width="70" height="22" rx="3"/></g></g>' +
    '<g transform="translate(250 246)"><rect x="0" y="0" width="300" height="60" rx="18" fill="#7B2433"/><rect x="14" y="10" width="130" height="40" rx="12" fill="#9C3A46"/><rect x="156" y="10" width="130" height="40" rx="12" fill="#9C3A46"/><rect x="-10" y="16" width="26" height="44" rx="12" fill="#7B2433"/><rect x="284" y="16" width="26" height="44" rx="12" fill="#7B2433"/><rect x="30" y="-26" width="66" height="30" rx="10" fill="#C4703F"/><rect x="200" y="-26" width="66" height="30" rx="10" fill="#6E8B8A"/><rect x="30" y="-26" width="66" height="8" rx="4" fill="#FFF6EA" opacity=".25"/><rect x="200" y="-26" width="66" height="8" rx="4" fill="#FFF6EA" opacity=".2"/></g>' +
    '<g transform="translate(560 240)"><rect x="-46" y="-42" width="92" height="10" rx="5" fill="#B9754A"/><rect x="-36" y="-32" width="9" height="32" rx="4" fill="#8C4A2A"/><rect x="27" y="-32" width="9" height="32" rx="4" fill="#8C4A2A"/><g transform="translate(-14 -42)">' + globals.cup(0, 0, .9, true) + '</g></g>' +
    globals.person(640, 262, 1.08, { shirt: '#6E8B8A', style: 'bob', arm: 'down' }) +
    globals.fox(430, 264, 1.05) +
    globals.plant(740, 268, 1.25, '#7E9B6B') +
    '<g><rect x="40" y="196" width="150" height="10" rx="5" fill="#B9754A"/><rect x="50" y="206" width="8" height="24" rx="4" fill="#8C4A2A"/><rect x="170" y="206" width="8" height="24" rx="4" fill="#8C4A2A"/></g>'
  );

  window.FT_SCENES = S;
  window.FT_FOX = '<svg viewBox="-48 -102 96 106" aria-hidden="true">' + fox(0, 0, 1) + '</svg>';
})();
