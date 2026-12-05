/* Fox Talk · 확장 콘텐츠 (1/n) — 새 주제 · 주제별 이어가기 풀 · 키즈 · 내장 엔진
   압축 표기 도우미:
     T(...) 이어가기 풀 1턴   {en, ja, jaR, kr, k, h}
     S(...) 스크립트 1턴      {ai:{...}, you:{...}, say:[[en,ja,kr,level], …]}
     P(...) 핵심 패턴 1개     {en, ja, jaR, kr}
   뜻: h 는 [영어, 일본어, 한국어, 난이도(b|m)]
*/
(function () {
  'use strict';
  var E = (window.FT_EXT = window.FT_EXT || {});
  var FTX = (window.FTX = window.FTX || {});

  FTX.P = function (en, ja, jaR, kr) { return { en: en, ja: ja, jaR: jaR, kr: kr }; };
  /* 이어가기 풀 1턴 — kw 는 '|' 로 구분한 키워드(영/한 혼용) */
  FTX.T = function (en, ja, jaR, kr, kw, h1, h2, h3) {
    var hs = [h1, h2, h3].filter(function (x) { return x && x.length; });
    return { en: en, ja: ja, jaR: jaR, kr: kr, k: (kw || '').split('|').filter(Boolean), h: hs };
  };
  /* 스크립트 1턴 — 상대역 대사(ai) + 추천 답변(say) */
  FTX.S = function (en, ja, jaR, kr, h1, h2, h3) {
    var say = [h1, h2, h3].filter(function (x) { return x && x.length; });
    return {
      ai: { en: en, ja: ja, jaR: jaR, kr: kr },
      you: { en: say[0][0], ja: say[0][1], jaR: '', kr: say[0][2] },
      say: say
    };
  };

  E.topics = (E.topics || []).concat([
    /* ---------------- 병원 · 약국 ---------------- */
    {
      id: 'clinic', name: '병원 · 약국', sub: '증상 · 처방 · 약 복용', scene: 'clinic', icon: 'cross', group: '여행',
      tip: '증상은 “아파요”보다 “언제부터 · 어디가 · 어떻게”로 나눠 말하면 진료가 빨라져요.',
      patterns: [
        FTX.P('I have a sore throat and a fever.', '喉が痛くて熱があります。', 'のどがいたくてねつがあります (nodo ga itakute netsu ga arimasu)', '목이 아프고 열이 나요.'),
        FTX.P('I have had a headache since yesterday.', '昨日から頭が痛いです。', 'きのうからあたまがいたいです (kinō kara atama ga itai desu)', '어제부터 머리가 아파요.'),
        FTX.P('Could I get something for a cold?', '風邪薬をもらえますか？', 'かぜぐすりをもらえますか (kaze gusuri o moraemasu ka)', '감기약 좀 받을 수 있을까요?'),
        FTX.P('I am allergic to penicillin.', 'ペニシリンにアレルギーがあります。', 'ぺにしりんにあれるぎーがあります (penishirin ni arerugī ga arimasu)', '페니실린 알레르기가 있어요.'),
        FTX.P('How often should I take this medicine?', 'この薬は一日何回飲めばいいですか？', 'このくすりはいちにちなんかいのめばいいですか (kono kusuri wa ichinichi nankai nomeba ii desu ka)', '이 약은 하루에 몇 번 먹어야 해요?'),
        FTX.P('Do I need a prescription for this?', 'これは処方箋が必要ですか？', 'これはしょほうせんがひつようですか (kore wa shohōsen ga hitsuyō desu ka)', '이건 처방전이 필요한가요?')
      ],
      script: [
        FTX.S('Good morning. Do you have an appointment with Dr. Kim?', 'おはようございます。キム先生のご予約はありますか？', 'おはようございます。きむせんせいのごよやくはありますか (ohayō gozaimasu. Kimu sensei no goyoyaku wa arimasu ka)', '안녕하세요. 김 선생님 예약 있으세요?',
          ['Yes, I booked online this morning.', 'はい、今朝ネットで予約しました。', '네, 오늘 아침 온라인으로 예약했어요.'],
          ['Yes, under the name Lee.', 'はい、イーで予約しています。', '네, 이 이름으로 예약했어요.']),
        FTX.S('Please fill out this form and take a seat.', 'この用紙に記入して、お座りください。', 'このようしにきにゅうして、おすわりください (kono yōshi ni kinyū shite, osuwari kudasai)', '이 서류를 작성하시고 앉아 계세요.',
          ['Thank you. Can I write in English?', 'ありがとうございます。英語で書いてもいいですか？', '고맙습니다. 영어로 써도 되나요?'],
          ['Sure. Could I borrow a pen?', 'はい。ペンを借りてもいいですか？', '네. 펜 좀 빌릴 수 있을까요?']),
        FTX.S('What seems to be the problem?', 'どうされましたか？', 'どうされましたか (dō saremashita ka)', '어디가 불편하세요?',
          ['I have a sore throat and a fever since yesterday.', '昨日から喉が痛くて熱があります。', '어제부터 목이 아프고 열이 나요.'],
          ['I have a headache and I cannot sleep well.', '頭が痛くて、よく眠れません。', '머리가 아프고 잠을 잘 못 자요.']),
        FTX.S('Do you have any allergies?', 'アレルギーはありますか？', 'あれるぎーはありますか (arerugī wa arimasu ka)', '알레르기가 있으세요?',
          ['I am allergic to penicillin.', 'ペニシリンにアレルギーがあります。', '페니실린 알레르기가 있어요.'],
          ['No, not that I know of.', 'いいえ、特にありません。', '아니요, 특별히 없어요.']),
        FTX.S('It looks like a cold. Take this medicine three times a day after meals.', '風邪のようです。この薬を一日三回、食後に飲んでください。', 'かぜのようです。このくすりをいちにちさんかい、しょくごにのんでください (kaze no yō desu. kono kusuri o ichinichi sankai, shokugo ni nonde kudasai)', '감기 같네요. 이 약을 하루 세 번 식후에 드세요.',
          ['How many days should I take it?', '何日間飲めばいいですか？', '며칠 동안 먹어야 하나요?'],
          ['Is it okay to drink coffee with this?', 'この薬とコーヒーを一緒に飲んでも大丈夫ですか？', '이 약이랑 커피 같이 마셔도 되나요?']),
        FTX.S('Five days. If the fever continues, please come back.', '五日間です。熱が続くようなら、また来てください。', 'いつかかんです。ねつがつづくようなら、またきてください (itsukakan desu. netsu ga tsuzuku yō nara, mata kite kudasai)', '5일분이에요. 열이 계속되면 다시 오세요.',
          ['Thank you, doctor. I will come back if it gets worse.', 'ありがとうございます。悪くなったらまた来ます。', '감사합니다. 더 안 좋아지면 다시 올게요.'],
          ['Should I go to work tomorrow?', '明日は仕事に行ってもいいですか？', '내일 출근해도 될까요?'])
      ],
      more: [
        FTX.T('How long have you had these symptoms?', 'その症状はいつから続いていますか？', 'そのしょうじょうはいつからつづいていますか (sono shōjō wa itsu kara tsuzuite imasu ka)', '그 증상은 언제부터 계속됐나요?', 'since|yesterday|days|언제|부터|계속|증상',
          ['Since yesterday morning.', '昨日の朝からです。', '어제 아침부터요.'], ['For about three days.', '三日ほど続いています。', '사흘 정도 됐어요.']),
        FTX.T('Do you have a fever right now?', '今、熱がありますか？', 'いま、ねつがありますか (ima, netsu ga arimasu ka)', '지금 열이 있나요?', 'fever|hot|열|체온',
          ['I think so. My body feels hot.', 'はい。体が熱い感じがします。', '그런 것 같아요. 몸이 뜨거워요.'], ['I checked this morning. It was 38 degrees.', '今朝測ったら38度ありました。', '아침에 쟀는데 38도였어요.']),
        FTX.T('Do you have insurance or a health card?', '保険証はお持ちですか？', 'ほけんしょうはおもちですか (hokenshō wa omochi desu ka)', '보험증 있으세요?', 'insurance|card|보험|카드',
          ['Yes, here is my card.', 'はい、これが保険証です。', '네, 여기 보험증이에요.'], ['No, I do not have one with me.', 'いいえ、持っていません。', '아니요, 안 가지고 왔어요.']),
        FTX.T('How much will it cost today?', '今日はいくらかかりますか？', 'きょうはいくらかかりますか (kyō wa ikura kakarimasu ka)', '오늘 비용은 얼마인가요?', 'cost|price|how much|얼마|비용',
          ['About thirty thousand won.', '三万ウォンくらいです。', '3만 원 정도예요.'], ['It depends on the test.', '検査によります。', '검사에 따라 달라져요.']),
        FTX.T('The pharmacy is right next door. Show them this paper.', '薬局はすぐ隣です。この紙を見せてください。', 'やっきょくはすぐとなりです。このかみをみせてください (yakkyoku wa sugu tonari desu. kono kami o misete kudasai)', '약국은 바로 옆이에요. 이 종이를 보여 주세요.', 'pharmacy|약국|drugstore|종이|paper',
          ['Thank you. Do they speak English?', 'ありがとうございます。英語は通じますか？', '감사합니다. 영어 통하나요?'], ['Is it open now?', '今開いていますか？', '지금 문 열었어요?']),
        FTX.T('Please take this medicine after meals.', 'この薬は食後に飲んでください。', 'このくすりはしょくごにのんでください (kono kusuri wa shokugo ni nonde kudasai)', '이 약은 식사 후에 드세요.', 'medicine|after|식후|약',
          ['Understood. Three times a day, right?', 'わかりました。一日三回ですね？', '알겠습니다. 하루 세 번이죠?'], ['Can I take it with milk?', 'ミルクと一緒に飲んでもいいですか？', '우유랑 같이 먹어도 되나요?']),
        FTX.T('Do you have any pain now?', '今、痛みはありますか？', 'いま、いたみはありますか (ima, itami wa arimasu ka)', '지금 통증이 있으세요?', 'pain|hurt|아프|통증|아파',
          ['A little, when I swallow.', '少し。飲み込むときです。', '조금요. 삼킬 때요.'], ['Not now, but at night it hurts.', '今はないですが、夜に痛くなります。', '지금은 없는데 밤에 아파요.']),
        FTX.T('Please open your mouth and say ah.', '口を開けて「あー」と言ってください。', 'くちをあけて「あー」といってください (kuchi o akete "ā" to itte kudasai)', '입을 벌리고 “아” 해 보세요.', 'mouth|come|입|아|벌려',
          ['Okay. Ah.', 'はい。あー。', '네. 아~'], ['Is it serious?', 'ひどいですか？', '심한가요?']),
        FTX.T('I will give you a prescription. Please get it at the pharmacy.', '処方箋を出します。薬局でもらってください。', 'しょほうせんをだします。やっきょくでもらってください (shohōsen o dashimasu. yakkyoku de moratte kudasai)', '처방전을 드릴게요. 약국에서 받으세요.', 'prescription|처방|pharmacy|약국',
          ['Thank you. Where is the pharmacy?', 'ありがとうございます。薬局はどこですか？', '감사합니다. 약국이 어디예요?'], ['How long does it take to get it?', '薬をもらうのにどのくらいかかりますか？', '약 받는 데 얼마나 걸려요?']),
        FTX.T('You should rest at home for a day or two.', '一、二日は家で休んでください。', 'いち、にちはいいえでやすんでください (ichi, nichii wa ie de yasunde kudasai)', '하루 이틀은 집에서 쉬세요.', 'rest|home|쉬|집|휴식',
          ['I will do that. Thank you.', 'そうします。ありがとうございます。', '그럴게요. 감사합니다.'], ['Can I go to work tomorrow?', '明日は仕事に行けますか？', '내일 출근할 수 있을까요?']),
        FTX.T('If it gets worse, please come back anytime.', '悪くなったら、いつでも来てください。', 'わるくなったら、いつでもきてください (waruku nattara, itsudemo kite kudasai)', '더 나빠지면 언제든 다시 오세요.', 'worse|again|come|나빠|다시|오',
          ['I will. Thank you very much.', 'はい。ありがとうございます。', '그럴게요. 정말 감사합니다.'], ['Should I call first?', '先に電話したほうがいいですか？', '먼저 전화해야 하나요?']),
        FTX.T('Do you need a doctor note for work?', '仕事用の診断書は必要ですか？', 'しごとようのしんだんしょはひつようですか (shigoto yō no shindansho wa hitsuyō desu ka)', '회사용 진단서 필요하세요?', 'note|work|certificate|진단서|회사|서류',
          ['Yes, please. My company needs one.', 'はい、お願いします。会社に必要なので。', '네, 부탁드려요. 회사에 필요해요.'], ['No, I do not need it.', 'いいえ、必要ありません。', '아니요, 필요 없어요.']),
        FTX.T('Are you taking any other medicine now?', '今、ほかに飲んでいる薬はありますか？', 'いま、ほかにのんでいるくすりはありますか (ima, hoka ni nonde iru kusuri wa arimasu ka)', '지금 다른 약 드시는 게 있나요?', 'medicine|other|약|다른',
          ['Just vitamins.', 'ビタミンだけです。', '비타민만요.'], ['Yes, for blood pressure.', 'はい、血圧の薬を飲んでいます。', '네, 혈압약을 먹어요.'])
      ]
    },

    /* ---------------- 택시 · 지하철 ---------------- */
    {
      id: 'taxi', name: '택시 · 지하철', sub: '목적지 · 환승 · 요금', scene: 'taxi', icon: 'car', group: '여행',
      tip: '목적지는 주소보다 건물 이름·역 이름으로 말하면 훨씬 정확해요.',
      patterns: [
        FTX.P('Could you take me to this address?', 'この住所までお願いします。', 'このじゅうしょまでおねがいします (kono jūsho made onegai shimasu)', '이 주소까지 가 주세요.'),
        FTX.P('How long does it take to the station?', '駅までどのくらいかかりますか？', 'えきまでどのくらいかかりますか (eki made dono kurai kakarimasu ka)', '역까지 얼마나 걸려요?'),
        FTX.P('Which line goes to Shinjuku?', '新宿へは何線ですか？', 'しんじゅくへはなにせんですか (Shinjuku e wa nanisen desu ka)', '신주쿠는 몇 호선이에요?'),
        FTX.P('Do I need to transfer?', '乗り換えは必要ですか？', 'のりかえはひつようですか (norikae wa hitsuyō desu ka)', '환승해야 하나요?'),
        FTX.P('Please stop here, in front of the shop.', 'この店の前で止めてください。', 'このみせのまえでとめてください (kono mise no mae de tomete kudasai)', '이 가게 앞에서 세워 주세요.'),
        FTX.P('Can I pay by card?', 'カードで払えますか？', 'かーどではらえますか (kādo de haraemasu ka)', '카드로 계산할 수 있나요?')
      ],
      script: [
        FTX.S('Yes, where would you like to go?', 'はい、どちらまで行きますか？', 'はい、どちらまでいきますか (hai, dochira made ikimasu ka)', '네, 어디까지 가시나요?',
          ['Could you take me to this address?', 'この住所までお願いします。', '이 주소까지 가 주세요.'],
          ['To the central station, please.', '中央駅までお願いします。', '중앙역까지 부탁해요.']),
        FTX.S('It will take about twenty minutes. Please fasten your seatbelt.', '二十分ほどかかります。シートベルトをお締めください。', 'にじゅっぷんほどかかります。しーとべるとをおしめください (nijuppun hodo kakarimasu. shītoberuto o oshime kudasai)', '20분쯤 걸려요. 안전벨트를 매 주세요.',
          ['Okay. How much will it cost?', 'はい。いくらぐらいかかりますか？', '네. 요금이 얼마쯤 나와요?'],
          ['Sure. Please take the fastest route.', '네. 가장 빠른 길로 가 주세요.', '네. 가장 빠른 길로 가 주세요.']),
        FTX.S('This is the busiest time, so there is traffic.', '今は一番混む時間なので、渋滞しています。', 'いまはいちばんこむじかんなので、じゅうたいしています (ima wa ichiban komu jikan nanode, jūtai shite imasu)', '지금이 가장 붐비는 시간이라 차가 막혀요.',
          ['No problem. I am not in a hurry.', '大丈夫です。急いでいません。', '괜찮아요. 급하지 않아요.'],
          ['Is there a faster way? I have to be there by five.', 'もっと早い道はありますか？五時までに着きたいので。', '더 빠른 길 있나요? 5시까지 도착해야 해요.']),
        FTX.S('Are you visiting Japan for sightseeing?', '日本へは観光ですか？', 'にほんへはかんこうですか (nihon e wa kankō desu ka)', '일본에는 관광차 오셨어요?',
          ['Yes, with my family.', 'はい、家族と来ました。', '네, 가족과 왔어요.'],
          ['Yes, for three days. Do you have any recommendations?', 'はい、三日間です。おすすめはありますか？', '네, 3일 일정이에요. 추천할 곳 있나요?']),
        FTX.S('Here we are. That will be one thousand yen.', '着きました。千円です。', 'つきました。せんえんです (tsukimashita. sen en desu)', '도착했어요. 1,000엔이에요.',
          ['Here you are. Can I pay by card?', 'はい、どうぞ。カードで払えますか？', '여기요. 카드로 계산할 수 있나요?'],
          ['Thank you. Could I get a receipt?', 'ありがとうございます。領収書をもらえますか？', '감사합니다. 영수증 받을 수 있을까요?']),
        FTX.S('Have a nice day! The station is on your left.', 'よい一日を！駅は左側です。', 'よいいちにちを！えきはひだりがわです (yoi ichinichi o! eki wa hidarigawa desu)', '좋은 하루 보내세요! 역은 왼쪽이에요.',
          ['Thank you very much.', 'ありがとうございました。', '정말 감사합니다.'],
          ['One more thing, where is the entrance?', 'もう一つ、入り口はどこですか？', '하나만 더요, 입구가 어디예요?'])
      ],
      more: [
        FTX.T('Which station do you want to get off at?', 'どの駅で降りますか？', 'どのえきでおりますか (dono eki de orimasu ka)', '어느 역에서 내리세요?', 'station|get off|역|내려',
          ['The next one, please.', '次の駅です。', '다음 역이요.'], ['Shinjuku station, if possible.', 'できれば新宿駅です。', '가능하면 신주쿠역이요.']),
        FTX.T('Take exit two and go straight.', '二番出口を出て、まっすぐ行ってください。', 'にばんでぐちをでて、まっすぐいってください (niban deguchi o dete, massugu itte kudasai)', '2번 출구로 나가서 직진하세요.', 'exit|straight|출구|직진',
          ['Thank you. Is it far?', 'ありがとうございます。遠いですか？', '감사합니다. 먼가요?'], ['Should I turn right at the corner?', '角を右に曲がるんですか？', '모퉁이에서 오른쪽으로 도나요?']),
        FTX.T('You need to change at the next station.', '次の駅で乗り換えてください。', 'つぎのえきでのりかえてください (tsugi no eki de norikaete kudasai)', '다음 역에서 갈아타세요.', 'transfer|change|환승|갈아',
          ['Which line should I take?', '何線に乗ればいいですか？', '몇 호선으로 타야 해요?'], ['Is the transfer far?', '乗り換えは遠いですか？', '환승이 먼가요?']),
        FTX.T('The fare is two hundred twenty yen.', '運賃は二百二十円です。', 'うんちんはにひゃくにじゅうえんです (unchin wa nihyaku nijū en desu)', '요금은 220엔이에요.', 'fare|price|요금|얼마',
          ['Can I use my IC card?', 'ICカードは使えますか？', '아이씨 카드 써도 되나요?'], ['Where do I buy a ticket?', '切符はどこで買いますか？', '표는 어디서 사요?']),
        FTX.T('Please watch your step at the platform.', 'ホームでは足元にご注意ください。', 'ほーむではあしもとにごちゅういください (hōmu de wa ashimoto ni gochūi kudasai)', '승강장에서는 발밑을 조심하세요.', 'platform|step|승강장|조심',
          ['Thank you. Which direction is it?', 'ありがとうございます。どちらの方向ですか？', '감사합니다. 어느 방향이에요?'], ['Is this the right platform for Osaka?', 'これは大阪方面のホームですか？', '이게 오사카 방면 승강장이에요?']),
        FTX.T('It is cheaper to walk. It is only five minutes.', '歩いたほうが安いです。五分だけです。', 'あるいたほうがやすいです。ごふんだけです (aruita hō ga yasui desu. gofun dake desu)', '걸어가는 게 더 싸요. 5분밖에 안 걸려요.', 'walk|minutes|걸어|분',
          ['Then I will walk. Thank you.', 'では歩きます。ありがとう。', '그럼 걸어갈게요. 고마워요.'], ['Is it easy to find?', 'わかりやすいですか？', '찾기 쉬워요?']),
        FTX.T('Sorry, I do not know that place. Let me use the map.', 'すみません、その場所は分かりません。地図で調べます。', 'すみません、そのばしょはわかりません。ちずでしらべます (sumimasen, sono basho wa wakarimasen. chizu de shirabemasu)', '죄송해요, 그곳은 몰라요. 지도로 찾아볼게요.', 'map|know|지도|모르',
          ['That is fine, take your time.', '大丈夫です、ゆっくりどうぞ。', '괜찮아요, 천천히 하세요.'], ['I can show you on my phone.', '私の携帯で地図をお見せできます。', '제 폰으로 지도 보여 드릴게요.']),
        FTX.T('Do you want me to wait here?', 'ここで待っていましょうか？', 'ここでまっていましょうか (koko de matte imashō ka)', '여기서 기다려 드릴까요?', 'wait|here|기다|여기',
          ['Yes, please. Ten minutes.', 'はい、お願いします。十分だけ。', '네, 부탁해요. 10분만요.'], ['No, I will take the subway.', 'いいえ、地下鉄に乗ります。', '아니요, 지하철 탈게요.']),
        FTX.T('Subway is faster than the bus at this time.', 'この時間はバスより地下鉄のほうが速いです。', 'このじかんはばすよりちかてつのほうがはやいです (kono jikan wa basu yori chikatetsu no hō ga hayai desu)', '이 시간엔 버스보다 지하철이 빨라요.', 'subway|bus|지하철|버스|빠르',
          ['Then I will take the subway.', 'では地下鉄にします。', '그럼 지하철로 할게요.'], ['Where is the closest station?', '一番近い駅はどこですか？', '가장 가까운 역이 어디예요?']),
        FTX.T('Do you have small change?', '小銭はありますか？', 'こぜにはありますか (kozeni wa arimasu ka)', '잔돈 있으세요?', 'change|cash|잔돈|현금',
          ['I only have a big bill.', '大きいお札しかありません。', '큰 지폐밖에 없어요.'], ['Yes, I have coins.', 'はい、小銭があります。', '네, 잔돈 있어요.']),
        FTX.T('Please be careful, the doors are closing.', 'ご注意ください、ドアが閉まります。', 'ごちゅういください、どあがしまります (gochūi kudasai, doa ga shimarimasu)', '조심하세요, 문이 닫힙니다.', 'door|close|문|닫',
          ['Thank you, I will hurry.', 'ありがとう、急ぎます。', '고마워요, 서두를게요.'], ['Excuse me, let me through.', 'すみません、通してください。', '죄송해요, 좀 지나갈게요.']),
        FTX.T('You can see the tower from here.', 'ここからタワーが見えます。', 'ここからたわーがみえます (koko kara tawā ga miemasu)', '여기서 탑이 보여요.', 'tower|see|탑|보여',
          ['Wow, it is beautiful.', 'わあ、きれいですね。', '와, 아름답네요.'], ['Can we stop for a photo?', '写真のために止まれますか？', '사진 찍으려고 잠깐 세울 수 있어요?'])
      ]
    }
  ]);
})();

/* ================= 확장 콘텐츠 (2/n) — 환불·교환 · 회사 미팅 · 전화 예약 ================= */
(function () {
  'use strict';
  var E = (window.FT_EXT = window.FT_EXT || {});
  var P = window.FTX.P, T = window.FTX.T, S = window.FTX.S;

  E.topics = (E.topics || []).concat([
    /* ---------------- 환불 · 교환 ---------------- */
    {
      id: 'refund', name: '환불 · 교환', sub: '사이즈 · 영수증 · 결제 취소', scene: 'shopping', icon: 'bag', group: '여행',
      tip: '영수증·태그·포장을 그대로 가져가면 대부분 바로 처리돼요. “exchange(교환)”와 “refund(환불)”를 구분해서 말하세요.',
      patterns: [
        P('I would like to return this shirt.', 'このシャツを返品したいです。', 'このしゃつをへんぴんしたいです (kono shatsu o henpin shitai desu)', '이 셔츠를 반품하고 싶어요.'),
        P('Do you have this in a bigger size?', 'これのもっと大きいサイズはありますか？', 'これのもっとおおきいさいずはありますか (kore no motto ōkii saizu wa arimasu ka)', '이거 더 큰 사이즈 있나요?'),
        P('Can I exchange it for another color?', '他の色と交換できますか？', 'ほかのいろとこうかんできますか (hoka no iro to kōkan dekimasu ka)', '다른 색으로 교환할 수 있나요?'),
        P('The zipper is broken.', 'ファスナーが壊れています。', 'ふぁすなーがこわれています (fasunā ga kowarete imasu)', '지퍼가 고장 났어요.'),
        P('Do I need the receipt?', 'レシートは必要ですか？', 'れしーとはひつようですか (reshīto wa hitsuyō desu ka)', '영수증이 필요한가요?'),
        P('Could I get a refund instead?', '代わりに返金してもらえますか？', 'かわりにへんきんしてもらえますか (kawari ni henkin shite moraemasu ka)', '대신 환불받을 수 있을까요?')
      ],
      script: [
        S('Hello! Can I help you find something?', 'いらっしゃいませ。何かお探しですか？', 'いらっしゃいませ。なにかおさがしですか (irasshaimase. nanika osagashi desu ka)', '어서 오세요! 뭘 찾으세요?',
          ['I would like to return this shirt.', 'このシャツを返品したいです。', '이 셔츠를 반품하고 싶어요.'],
          ['Do you have this in a bigger size?', 'これのもっと大きいサイズはありますか？', '이거 더 큰 사이즈 있나요?']),
        S('Of course. May I see the receipt?', 'かしこまりました。レシートを見せていただけますか？', 'かしこまりました。れしーとをみせていただけますか (kashikomarimashita. reshīto o misete itadakemasu ka)', '네. 영수증 좀 보여 주시겠어요?',
          ['Here it is, in the bag.', 'はい、袋の中にあります。', '여기, 봉투 안에 있어요.'],
          ['I am sorry, I lost the receipt.', 'すみません、レシートをなくしました。', '죄송해요, 영수증을 잃어버렸어요.']),
        S('Is there a problem with the item?', '商品に問題がありましたか？', 'しょうひんにもんだいがありましたか (shōhin ni mondai ga arimashita ka)', '상품에 문제가 있었나요?',
          ['It is too small for me.', '私には小さすぎました。', '저한테 너무 작아요.'],
          ['The zipper is broken.', 'ファスナーが壊れていました。', '지퍼가 고장 나 있었어요.']),
        S('I can offer an exchange or a refund. Which would you prefer?', '交換か返金ができます。どちらになさいますか？', 'こうかんかへんきんができます。どちらになさいますか (kōkan ka henkin ga dekimasu. dochira ni nasaimasu ka)', '교환이나 환불이 가능해요. 어느 쪽이 좋으세요?',
          ['I would like to exchange it for a bigger size.', '大きいサイズと交換したいです。', '더 큰 사이즈로 교환하고 싶어요.'],
          ['Could I get a refund, please?', '返金してもらえますか？', '환불해 주시겠어요?']),
        S('Sure. It will be refunded to your card in three days.', 'はい。三日以内にカードに返金されます。', 'はい。みっか以内にカードにへんきんされます (hai. mikka inai ni kādo ni henkin saremitsu)', '네. 3일 안에 카드로 환불돼요.',
          ['That is fine. Thank you.', 'わかりました。ありがとうございます。', '괜찮아요. 감사합니다.'],
          ['Will I get a confirmation email?', '確認メールは届きますか？', '확인 메일이 오나요?']),
        S('Please sign here. Would you like a bag?', 'ここにサインをお願いします。袋はご入用ですか？', 'ここにさいんをおねがいします。ふくろはごにゅうようですか (koko ni sain o onegai shimasu. fukuro wa gonyūyō desu ka)', '여기 서명해 주세요. 봉투 필요하세요?',
          ['No bag, thank you.', '袋はいりません。ありがとう。', '봉투는 괜찮아요. 감사합니다.'],
          ['Yes, one bag please.', 'はい、袋を一つお願いします。', '네, 봉투 하나 주세요.'])
      ],
      more: [
        T('Do you have the original packaging?', '元の箱はありますか？', 'もとのはこはありますか (moto no hako wa arimasu ka)', '원래 포장 있으세요?', 'packaging|box|포장|박스',
          ['Yes, everything is here.', 'はい、全部あります。', '네, 다 있어요.'], ['No, I threw it away.', 'いいえ、捨ててしまいました。', '아니요, 버렸어요.']),
        T('Would you like to look at other sizes?', '他のサイズも見ますか？', 'ほかのさいずもみますか (hoka no saizu mo mimasu ka)', '다른 사이즈도 보시겠어요?', 'size|other|사이즈|다른',
          ['Yes, please. Medium, if you have it.', 'はい。Mサイズがあればお願いします。', '네. 미디엄 있으면 주세요.'], ['Just the refund, thank you.', '返金だけで大丈夫です。', '환불만 해 주세요.']),
        T('There is a sale item policy. It cannot be returned.', 'セール品は返品できません。', 'せーるひんはへんぴんできません (sēruhin wa henpin dekimasen)', '세일 상품은 반품이 안 돼요.', 'sale|return|세일|반품',
          ['I understand. Thank you for telling me.', 'わかりました。教えてくれてありがとう。', '알겠습니다. 알려 주셔서 고마워요.'], ['But it was damaged when I bought it.', 'でも買ったときから壊れていました。', '그런데 살 때부터 망가져 있었어요.']),
        T('Could I see your ID, please?', '身分証明書を見せていただけますか？', 'みぶんしょうめいしょをみせていただけますか (mibun shōmeisho o misete itadakemasu ka)', '신분증 좀 보여 주시겠어요?', 'id|passport|신분증|여권',
          ['Sure, here is my passport.', 'はい、パスポートです。', '네, 여권이에요.'], ['I do not have it with me.', '今持っていません。', '지금 안 가지고 있어요.']),
        T('It will take three to five business days.', '三〜五日かかります。', 'さんからいつかかかります (san kara itsuka kakarimasu)', '3~5영업일 걸려요.', 'days|business|며칠|영업일',
          ['That is okay.', '大丈夫です。', '괜찮아요.'], ['Can it be faster?', 'もっと早くできますか？', '더 빨리 될 수 있나요?']),
        T('Do you want the same item in another color?', '同じ商品の別の色はいかがですか？', 'おなじしょうひんのべつのいろはいかがですか (onaji shōhin no betsu no iro wa ikaga desu ka)', '같은 상품 다른 색은 어떠세요?', 'color|same|색|같은',
          ['Do you have it in navy?', '紺色はありますか？', '네이비 있나요?'], ['I will just take the refund.', '返金だけでいいです。', '그냥 환불할게요.']),
        T('The fitting room is over there.', '試着室はあちらです。', 'しちゃくしつはあちらです (shichakushitsu wa achira desu)', '탈의실은 저쪽이에요.', 'fitting|room|탈의실|입어',
          ['Thank you. Can I try two items?', 'ありがとう。二つ試着できますか？', '감사합니다. 두 개 입어봐도 되나요?'], ['Is there a limit?', '制限はありますか？', '제한 있나요?']),
        T('This size fits you well.', 'このサイズはよくお似合いです。', 'このさいずはよくおにあいです (kono saizu wa yoku oniai desu)', '이 사이즈가 잘 맞네요.', 'fit|good|맞|어울',
          ['It feels a little tight.', '少しきつい感じがします。', '조금 타이트한 것 같아요.'], ['I like this one. I will take it.', 'これがいいです。これにします。', '이게 좋아요. 이걸로 할게요.']),
        T('We can also exchange it in our online store.', 'オンラインストアでも交換できます。', 'おんらいんすとあでもこうかんできます (onrainsutoa demo kōkan dekimasu)', '온라인 스토어에서도 교환할 수 있어요.', 'online|exchange|온라인|교환',
          ['That is convenient. How do I do that?', '便利ですね。どうやるんですか？', '편리하네요. 어떻게 해요?'], ['I prefer to do it here.', 'ここでやりたいです。', '여기서 하고 싶어요.']),
        T('Is there anything else I can help with?', 'ほかに何かお手伝いできますか？', 'ほかになにかおてつだいできますか (hoka ni nanika otetsudai dekimasu ka)', '또 도와드릴 일 있으세요?', 'else|help|또|도와',
          ['No, that is all. Thank you.', 'いいえ、以上です。ありがとう。', '아니요, 다 됐어요. 감사합니다.'], ['Yes, where is the elevator?', 'はい、エレベーターはどこですか？', '네, 엘리베이터가 어디예요?']),
        T('Please keep the tag on the item.', 'タグは付けたままでお願いします。', 'たぐはつけたままでおねがいします (tagu wa tsuketa mama de onegai shimasu)', '택은 떼지 말아 주세요.', 'tag|택|떼',
          ['I have not removed it.', 'まだ外していません。', '아직 안 뗐어요.'], ['I already cut the tag.', 'もう切ってしまいました。', '이미 잘라 버렸어요.']),
        T('I am sorry for the trouble.', 'ご迷惑をおかけしました。', 'ごめいわくをおかけしました (gomeiwaku o okake shimashita)', '번거롭게 해 드려 죄송해요.', 'sorry|trouble|죄송|번거',
          ['No problem at all.', '全然大丈夫です。', '전혀 괜찮아요.'], ['Thank you for handling it quickly.', '早く対応してくれてありがとう。', '빨리 처리해 주셔서 고마워요.'])
      ]
    },

    /* ---------------- 회사 미팅 ---------------- */
    {
      id: 'meeting', name: '회사 미팅', sub: '안건 · 질문 · 정리', scene: 'business', icon: 'briefcase', group: '비즈니스',
      tip: '회의에서는 “질문 → 확인 → 정리” 세 마디만 준비하면 대부분 해결돼요.',
      patterns: [
        P('Shall we get started?', '始めましょうか？', 'はじめましょうか (hajimemashō ka)', '시작할까요?'),
        P('Could you walk me through the data?', 'データを説明してもらえますか？', 'でーたをせつめいしてもらえますか (dēta o setsumei shite moraemasu ka)', '데이터를 설명해 주시겠어요?'),
        P('I have a question about the schedule.', 'スケジュールについて質問があります。', 'すけじゅーるについてしつもんがあります (sukejūru ni tsuite shitsumon ga arimasu)', '일정에 대해 질문이 있어요.'),
        P('That is a good point.', 'いい指摘ですね。', 'いいしてきですね (ii shiteki desu ne)', '좋은 지적이에요.'),
        P('Let me summarize what we decided.', '決まったことをまとめます。', 'きまったことをまとめます (kimatta koto o matomemasu)', '정해진 내용을 정리하겠습니다.'),
        P('I will follow up by email.', 'メールで改めて連絡します。', 'めーるであらためてれんらくします (mēru de aratamete renraku shimasu)', '메일로 다시 연락드릴게요.')
      ],
      script: [
        S('Thank you for joining. Shall we get started?', 'お集まりいただきありがとうございます。始めましょうか？', 'おあつまりいただきありがとうございます。はじめましょうか (oatsumari itadaki arigatō gozaimasu. hajimemashō ka)', '와 주셔서 감사합니다. 시작할까요?',
          ['Yes, let us begin.', 'はい、始めましょう。', '네, 시작하죠.'],
          ['Before we start, may I introduce myself?', '始める前に自己紹介してもいいですか？', '시작 전에 자기소개 해도 될까요?']),
        S('First, let me share the agenda.', 'まず議題を共有します。', 'まずぎだいをきょうゆうします (mazu gidai o kyōyū shimasu)', '먼저 안건을 공유하겠습니다.',
          ['Thank you. I have one question about the first item.', 'ありがとうございます。最初の項目について質問があります。', '감사합니다. 첫 항목에 질문이 하나 있어요.'],
          ['Could you send the agenda by email too?', '議題をメールでも送ってもらえますか？', '안건을 메일로도 보내 주시겠어요?']),
        S('Our sales grew ten percent last quarter.', '前四半期、売上は十パーセント伸びました。', 'ぜんしはんき、うりあげはじゅっぱーせんとのびました (zen shihanki, uriake wa juppāsento nobimashita)', '지난 분기 매출이 10% 성장했습니다.',
          ['That is good news. What drove the growth?', 'いいニュースですね。何が成長をけん引しましたか？', '좋은 소식이네요. 무엇이 성장을 이끌었나요?'],
          ['Could you walk me through the data?', 'データを説明してもらえますか？', '데이터를 설명해 주시겠어요?']),
        S('Good question. We launched a new product in Asia.', 'いい質問ですね。アジアで新製品を発売しました。', 'いいしつもんですね。あじあでしんせいひんをはつばいしました (ii shitsumon desu ne. Ajia de shinseihin o hatsubai shimashita)', '좋은 질문이에요. 아시아에서 신제품을 출시했습니다.',
          ['I see. Is it available in Korea too?', 'なるほど。韓国でも販売していますか？', '그렇군요. 한국에서도 판매하나요?'],
          ['How is the response from customers?', 'お客様の反応はどうですか？', '고객 반응은 어떤가요?']),
        S('Let me summarize what we decided today.', '今日決まったことをまとめます。', 'きょうきまったことをまとめます (kyō kimatta koto o matomemasu)', '오늘 정한 내용을 정리하겠습니다.',
          ['Thank you. I will follow up by email.', 'ありがとうございます。メールで改めて連絡します。', '감사합니다. 메일로 다시 연락드릴게요.'],
          ['Could we set the next meeting date?', '次の会議の日程を決められますか？', '다음 회의 날짜를 정할 수 있을까요?']),
        S('Great. Thank you everyone for your time.', 'ありがとうございました。お時間をいただき感謝します。', 'ありがとうございました。おじかんをいただきかんしゃします (arigatō gozaimashita. ojikan o itadaki kansha shimasu)', '좋습니다. 시간 내 주셔서 감사합니다.',
          ['Thank you. Have a good day.', 'こちらこそ。よい一日を。', '감사합니다. 좋은 하루 보내세요.'],
          ['I will send the minutes by tomorrow.', '議事録は明日までに送ります。', '회의록은 내일까지 보낼게요.'])
      ],
      more: [
        T('Could you go back to the previous slide?', '前のスライドに戻ってもらえますか？', 'まえのすらいどにもどってもらえますか (mae no suraido ni modotte moraemasu ka)', '이전 슬라이드로 돌아가 주시겠어요?', 'slide|back|슬라이드|돌아',
          ['Sure, here it is.', 'はい、こちらです。', '네, 여기요.'], ['One moment, please.', '少々お待ちください。', '잠시만요.']),
        T('What is the deadline for this task?', 'この作業の締め切りはいつですか？', 'このさぎょうのしめきりはいつですか (kono sagyō no shimekiri wa itsu desu ka)', '이 작업 마감이 언제인가요?', 'deadline|when|마감|언제',
          ['By the end of this month.', '今月末までです。', '이번 달 말까지요.'], ['Next Friday, if possible.', 'できれば来週の金曜です。', '가능하면 다음 주 금요일이요.']),
        T('Who is in charge of this part?', 'この部分の担当は誰ですか？', 'このぶぶんのたんとうはだれですか (kono bubun no tantō wa dare desu ka)', '이 부분 담당이 누구세요?', 'charge|who|담당|누구',
          ['I am in charge of it.', '私が担当しています。', '제가 담당하고 있어요.'], ['The design team is in charge.', 'デザインチームが担当です。', '디자인팀이 담당이에요.']),
        T('I am afraid we are running out of time.', '申し訳ないのですが、時間が足りません。', 'もうしわけないのですが、じかんがたりません (mōshiwake nai no desu ga, jikan ga tarimasen)', '죄송하지만 시간이 부족해요.', 'time|short|시간|부족',
          ['Could we continue next week?', '来週続きをしてもいいですか？', '다음 주에 이어서 해도 될까요?'], ['Let us finish this item first.', 'まずこの項目を終えましょう。', '먼저 이 항목을 끝냅시다.']),
        T('Let us take a short break.', '少し休憩しましょう。', 'すこしきゅうけいしましょう (sukoshi kyūkei shimashō)', '잠깐 쉬죠.', 'break|rest|쉬|휴식',
          ['Good idea. Ten minutes?', 'いいですね。十分ですか？', '좋아요. 10분이요?'], ['I am fine, let us continue.', '저는 괜찮으니 계속합시다.', '저는 괜찮으니 계속해요.']),
        T('Could you speak a little louder?', 'もう少し大きな声で話してもらえますか？', 'もうすこしおおきなこえではなしてもらえますか (mō sukoshi ōkina koe de hanashite moraemasu ka)', '조금만 더 크게 말씀해 주시겠어요?', 'louder|voice|크게|목소리',
          ['Sorry, is this better?', 'すみません、これで聞こえますか？', '죄송해요, 이제 들리세요?'], ['I will use the microphone.', 'マイクを使います。', '마이크 쓸게요.']),
        T('Can we move this to next week?', 'これを来週に回せますか？', 'これをらいしゅうにまわせますか (kore o raishū ni mawasemasu ka)', '이건 다음 주로 미룰 수 있을까요?', 'next week|move|다음 주|미루',
          ['Yes, that works for me.', 'はい、大丈夫です。', '네, 괜찮아요.'], ['I need to check my schedule.', '予定を確認します。', '일정 확인해 볼게요.']),
        T('I will send the file after the meeting.', '会議の後でファイルを送ります。', 'かいぎのあとでふぁいるをおくります (kaigi no ato de fairu o okurimasu)', '회의 끝나고 파일 보낼게요.', 'file|send|파일|보내',
          ['Thank you, that helps.', 'ありがとう、助かります。', '고마워요, 도움 돼요.'], ['Could you share it with the team?', 'チームにも共有してもらえますか？', '팀에도 공유해 주시겠어요?']),
        T('Is everyone okay with this plan?', 'この計画で皆さん大丈夫ですか？', 'このけいかくでみなさんだいじょうぶですか (kono keikaku de minasan daijōbu desu ka)', '이 계획으로 다들 괜찮으세요?', 'plan|ok|계획|괜찮',
          ['Yes, I think so.', 'はい、大丈夫だと思います。', '네, 괜찮다고 생각해요.'], ['I have a small concern.', '少し気になる点があります。', '조금 걱정되는 부분이 있어요.']),
        T('How do you handle this in Korea?', '韓国ではこれをどうしていますか？', 'かんこくではこれをどうしていますか (Kankoku de wa kore o dō shite imasu ka)', '한국에서는 이걸 어떻게 처리하나요?', 'korea|handle|한국|처리',
          ['We usually check it twice.', '普段は二回確認します。', '보통 두 번 확인해요.'], ['We have a separate team for it.', '別のチームが担当しています。', '별도 팀이 담당해요.']),
        T('Could you explain that again with an example?', '例を挙げてもう一度説明してもらえますか？', 'れいをあげてもういちどせつめいしてもらえますか (rei o agete mō ichido setsumei shite moraemasu ka)', '예를 들어 다시 설명해 주시겠어요?', 'example|again|예|다시',
          ['Sure. For example, last year we had a similar case.', 'はい。例えば去年も似た例がありました。', '네. 예를 들어 작년에도 비슷한 사례가 있었어요.'], ['Let me find a good example.', 'いい例を探してみます。', '좋은 예를 찾아볼게요.']),
        T('The meeting is going well so far.', '会議は今のところ順調です。', 'かいぎはいまのところじゅんちょうです (kaigi wa ima no tokoro junchō desu)', '회의가 지금까지는 잘 진행되고 있어요.', 'meeting|good|회의|잘',
          ['I agree. The discussion is useful.', 'そうですね。有意義な議論です。', '동의해요. 유익한 논의예요.'], ['We should keep the pace.', 'このペースで進めましょう。', '이 속도로 진행해요.']),
        T('Shall I write the minutes?', '議事録を書きますか？', 'ぎじろくをかきますか (gijiroku o kakimasu ka)', '회의록 제가 작성할까요?', 'minutes|write|회의록|작성',
          ['Yes, please. That would help.', 'はい、お願いします。助かります。', '네, 부탁해요. 도움돼요.'], ['I will do it today.', '今日中にやります。', '오늘 중에 할게요.'])
      ]
    },

    /* ---------------- 전화 · 예약 변경 ---------------- */
    {
      id: 'phonecall', name: '전화 · 예약 변경', sub: '연결 · 일정 변경 · 취소', scene: 'phonecall', icon: 'phone', group: '비즈니스',
      tip: '전화는 얼굴이 안 보여서 “이름 → 용건 → 확인” 순서로 짧게 말하는 게 가장 좋아요.',
      patterns: [
        P('Hello, this is Taesu Lee speaking.', 'もしもし、イー・テスと申します。', 'もしもし、いー・てすともうします (moshi moshi, Ī Tesu to mōshimasu)', '여보세요, 이태수입니다.'),
        P('I am calling to change my reservation.', '予約を変更したくてお電話しました。', 'よやくをへんこうしたくておでんわしました (yoyaku o henkō shitakute odenwa shimashita)', '예약을 바꾸려고 전화드렸어요.'),
        P('Could I speak to Mr. Tanaka?', '田中さんをお願いします。', 'たなかさんをおねがいします (Tanaka san o onegai shimasu)', '다나카 씨 부탁드려요.'),
        P('I am sorry, the line is breaking up.', 'すみません、電波が悪いようです。', 'すみません、でんぱがわるいようです (sumimasen, denpa ga warui yō desu)', '죄송해요, 전화가 끊기는 것 같아요.'),
        P('Is it possible to move it to Friday?', '金曜日に変更できますか？', 'きんようびにへんこうできますか (kinyōbi ni henkō dekimasu ka)', '금요일로 옮길 수 있을까요?'),
        P('Is there a cancellation fee?', 'キャンセル料はかかりますか？', 'きゃんせるりょうはかかりますか (kyanseru ryō wa kakarimasu ka)', '취소 수수료가 있나요?')
      ],
      script: [
        S('Good afternoon, Harbor Hotel. How may I help you?', 'はい、ハーバーホテルでございます。', 'はい、はーばーほてるでございます (hai, hābā hoteru de gozaimasu)', '안녕하세요, 하버 호텔입니다. 무엇을 도와드릴까요?',
          ['Hello, this is Taesu Lee. I have a reservation for Friday.', 'もしもし、イー・テスです。金曜日の予約があります。', '여보세요, 이태수입니다. 금요일 예약이 있어요.'],
          ['Hello, I am calling to change my reservation.', 'もしもし、予約を変更したくてお電話しました。', '여보세요, 예약을 바꾸려고 전화드렸어요.']),
        S('Could you give me your reservation number?', '予約番号を教えていただけますか？', 'よやくばんごうをおしえていただけますか (yoyaku bangō o oshiete itadakemasu ka)', '예약 번호를 알려 주시겠어요?',
          ['One moment, please. It is 4821.', '少々お待ちください。4821です。', '잠시만요. 4821이에요.'],
          ['I do not have it. Can you find it by my name?', '番号が分かりません。名前で探してもらえますか？', '번호를 모르겠어요. 이름으로 찾아 주실 수 있나요?']),
        S('Thank you. You have a room for two nights from Friday.', 'ありがとうございます。金曜から二泊のご予約ですね。', 'ありがとうございます。きんようからにはくのごよやくですね (arigatō gozaimasu. kinyō kara nihaku no goyoyaku desu ne)', '감사합니다. 금요일부터 2박 예약이시네요.',
          ['Yes, but I need to change it to Saturday.', 'はい、でも土曜に変更したいです。', '네, 그런데 토요일로 바꾸고 싶어요.'],
          ['That is right. Is it possible to add one more night?', 'そうです。もう一泊追加できますか？', '맞아요. 하루 더 추가할 수 있나요?']),
        S('Let me check availability. One moment, please.', '空き状況を確認します。少々お待ちください。', 'あきじょうきょうをかくにんします。しょうしょうおまちください (akijōkyō o kakunin shimasu. shōshō omachi kudasai)', '가능한지 확인해 볼게요. 잠시만 기다려 주세요.',
          ['Thank you, I will wait.', 'ありがとうございます。待ちます。', '감사합니다. 기다릴게요.'],
          ['Sorry, the line is breaking up. Could you repeat that?', 'すみません、電波が悪いようです。もう一度お願いできますか？', '죄송해요, 전화가 끊겨요. 다시 말씀해 주시겠어요?']),
        S('We can move it to Saturday. The rate is the same.', '土曜日に変更できます。料金は同じです。', 'どようびにへんこうできます。りょうきんはおなじです (doyōbi ni henkō dekimasu. ryōkin wa onaji desu)', '토요일로 옮길 수 있어요. 요금은 같습니다.',
          ['Great. Please change it.', 'よかったです。変更をお願いします。', '좋아요. 변경해 주세요.'],
          ['Is there any extra charge?', '追加料金はかかりますか？', '추가 요금이 있나요?']),
        S('It is done. We will send a confirmation by email.', '完了しました。確認メールをお送りします。', 'かんりょうしました。かくにんめーるをおおくりします (kanryō shimashita. kakunin mēru o ookuri shimasu)', '처리 완료했습니다. 확인 메일을 보내 드릴게요.',
          ['Thank you for your help.', 'お手数をおかけしました。ありがとうございます。', '도와주셔서 감사합니다.'],
          ['Could you send it to my phone instead?', 'メールではなく携帯に送ってもらえますか？', '메일 대신 휴대폰으로 보내 주실 수 있나요?'])
      ],
      more: [
        T('Could you hold for a moment?', '少々お待ちいただけますか？', 'しょうしょうおまちいただけますか (shōshō omachi itadakemasu ka)', '잠시만 기다려 주시겠어요?', 'hold|wait|기다|잠시',
          ['Sure, no problem.', 'はい、大丈夫です。', '네, 괜찮아요.'], ['I will wait. Thank you.', '待ちます。ありがとう。', '기다릴게요. 감사합니다.']),
        T('I am sorry, he is not available right now.', '申し訳ありません、ただいま席を外しています。', 'もうしわけありません、ただいませきをはずしています (mōshiwake arimasen, tadaima seki o hazushite imasu)', '죄송합니다, 지금 자리에 없어요.', 'not available|away|자리|없',
          ['When will he be back?', 'いつ戻りますか？', '언제 돌아오나요?'], ['Could you ask him to call me back?', '折り返し電話をお願いできますか？', '다시 전화해 달라고 전해 주시겠어요?']),
        T('Would you like to leave a message?', '伝言をお願いできますか？', 'でんごんをおねがいできますか (dengon o onegai dekimasu ka)', '메시지 남기시겠어요?', 'message|leave|메시지|남겨',
          ['Yes, please tell him I called.', 'はい、電話したと伝えてください。', '네, 전화했다고 전해 주세요.'], ['No, I will call again later.', 'いいえ、後でまた電話します。', '아니요, 나중에 다시 걸게요.']),
        T('What date would work for you?', 'どの日がご都合よろしいですか？', 'どのひがごつごうよろしいですか (dono hi ga gotsugō yoroshii desu ka)', '어느 날이 괜찮으세요?', 'date|day|날짜|언제',
          ['Saturday would be perfect.', '土曜日がいいです。', '토요일이 좋아요.'], ['Any day next week is fine.', '来週ならいつでも大丈夫です。', '다음 주는 아무 날이나 괜찮아요.']),
        T('There is a cancellation fee of ten percent.', '十パーセントのキャンセル料がかかります。', 'じゅっぱーせんとのきゃんせるりょうがかかります (juppāsento no kyanseru ryō ga kakarimasu)', '10% 취소 수수료가 붙어요.', 'fee|cancel|수수료|취소',
          ['I understand. Please cancel it.', 'わかりました。キャンセルしてください。', '알겠습니다. 취소해 주세요.'], ['Is it free if I change the date instead?', '日にちを変えるなら無料ですか？', '날짜를 바꾸면 무료인가요?']),
        T('Could you confirm your phone number?', 'お電話番号を確認させてください。', 'おでんわばんごうをかくにんさせてください (odenwa bangō o kakunin sasete kudasai)', '전화번호를 확인해 주시겠어요?', 'phone|number|전화|번호',
          ['It is zero one zero, two two seven, one three one eight.', '010-4227-1318です。', '010-4227-1318이에요.'], ['Let me check. I will call you back.', '確認して折り返します。', '확인하고 다시 걸게요.']),
        T('Thank you for waiting. I found your booking.', 'お待たせしました。ご予約を確認できました。', 'おまたせしました。ごよやくをかくにんできました (omatase shimashita. goyoyaku o kakunin dekimashita)', '기다려 주셔서 감사합니다. 예약 확인됐어요.', 'found|booking|확인|예약',
          ['Great, thank you.', 'よかったです、ありがとう。', '잘됐네요, 감사합니다.'], ['Could you check the name spelling?', '名前のつづりを確認してもらえますか？', '이름 철자 확인해 주시겠어요?']),
        T('Do you need a taxi to the airport?', '空港までのタクシーは必要ですか？', 'くうこうまでのたくしーはひつようですか (kūkō made no takushī wa hitsuyō desu ka)', '공항까지 택시 필요하세요?', 'taxi|airport|택시|공항',
          ['Yes, please. Early morning.', 'はい、お願いします。早朝です。', '네, 부탁해요. 이른 아침이요.'], ['No, I will take the train.', 'いいえ、電車で行きます。', '아니요, 기차로 갈게요.']),
        T('I am afraid that time is fully booked.', '申し訳ありません、その時間は満席です。', 'もうしわけありません、そのじかんはまんせきです (mōshiwake arimasen, sono jikan wa manseki desu)', '죄송하지만 그 시간은 예약이 다 찼어요.', 'full|booked|만석|찼',
          ['What time is available?', '空いている時間はいつですか？', '가능한 시간은 언제예요?'], ['Then please put me on the waiting list.', 'ではキャンセル待ちをお願いします。', '그럼 대기 명단에 올려 주세요.']),
        T('Could I have your name again, please?', 'お名前をもう一度お願いできますか？', 'おなまえをもういちどおねがいできますか (onamae o mō ichido onegai dekimasu ka)', '성함을 다시 한 번 말씀해 주시겠어요?', 'name|again|이름|다시',
          ['It is Lee, L-E-E.', 'イー、L-E-Eです。', '이, L-E-E예요.'], ['Taesu Lee. Shall I spell it?', 'イー・テスです。つづりましょうか？', '이태수예요. 철자 말해 드릴까요?']),
        T('You can also change it on our website.', 'ホームページからも変更できます。', 'ほーむぺーじからもへんこうできます (hōmupēji kara mo henkō dekimasu)', '홈페이지에서도 변경할 수 있어요.', 'website|online|홈페이지|온라인',
          ['I did not know that. Thank you.', '知りませんでした。ありがとう。', '몰랐어요. 고마워요.'], ['I prefer to do it by phone.', '電話でやりたいです。', '전화로 하고 싶어요.']),
        T('Have a good evening. Goodbye.', 'よい夜をお過ごしください。失礼します。', 'よいよるをおすごしください。しつれいします (yoi yoru o osugoshi kudasai. shitsurei shimasu)', '좋은 저녁 보내세요. 안녕히 계세요.', 'bye|evening|안녕|저녁',
          ['You too, thank you.', 'そちらも。ありがとう。', '그쪽도요. 감사합니다.'], ['Goodbye.', '失礼します。', '안녕히 계세요.'])
      ]
    }
  ]);
})();

/* ================= 확장 콘텐츠 (3/n) — 이차전지 업무 · 주말·취미 · 가족 나들이 · 분실·긴급 ================= */
(function () {
  'use strict';
  var E = (window.FT_EXT = window.FT_EXT || {});
  var P = window.FTX.P, T = window.FTX.T, S = window.FTX.S;

  E.topics = (E.topics || []).concat([
    /* ---------------- 이차전지 · 업무 소개 ---------------- */
    {
      id: 'battery', name: '이차전지 · 업무 소개', sub: '직무 소개 · 공정 · 품질', scene: 'business', icon: 'bolt', group: '비즈니스',
      tip: '내 일을 소개할 때는 “무엇을 → 어떻게 → 왜 중요하게” 세 단계로 말하면 전문가처럼 들려요.',
      patterns: [
        P('I work on battery cell development.', '電池セルの開発をしています。', 'でんちせるのかいはつをしています (denchi seru no kaihatsu o shite imasu)', '배터리 셀 개발을 하고 있어요.'),
        P('I have been in this field for over ten years.', 'この分野で十年以上働いています。', 'このぶんやでじゅうねんいじょうはたらいています (kono bunya de jūnen ijō hataraite imasu)', '이 분야에서 10년 넘게 일했어요.'),
        P('Our team is working on anode materials.', '私たちのチームは負極材料に取り組んでいます。', 'わたしたちのちーむはふきょくざいりょうにとりくんでいます (watashitachi no chīmu wa fukyoku zairyō ni torikunde imasu)', '우리 팀은 음극 소재를 연구하고 있어요.'),
        P('We are trying to improve energy density.', 'エネルギー密度を高めようとしています。', 'えねるぎーみつどをたかめようとしています (enerugī mitsudo o takameyō to shite imasu)', '에너지 밀도를 높이려고 하고 있어요.'),
        P('Could you explain the test results?', '試験結果を説明してもらえますか？', 'しけんけっかをせつめいしてもらえますか (shiken kekka o setsumei shite moraemasu ka)', '시험 결과를 설명해 주시겠어요?'),
        P('We need to check the defect rate again.', '不良率をもう一度確認する必要があります。', 'ふりょうりつをもういちどかくにんするひつようがあります (furyōritsu o mō ichido kakunin suru hitsuyō ga arimasu)', '불량률을 다시 확인해야 해요.')
      ],
      script: [
        S('Nice to meet you. What do you do at your company?', 'はじめまして。会社ではどんなお仕事をされていますか？', 'はじめまして。かいしゃではどんなおしごとをされていますか (hajimemashite. kaisha de wa donna oshigoto o sarete imasu ka)', '반갑습니다. 회사에서 무슨 일을 하세요?',
          ['I work on battery cell development.', '電池セルの開発をしています。', '배터리 셀 개발을 하고 있어요.'],
          ['I am an engineer in the battery division.', '電池部門のエンジニアです。', '배터리 부서 엔지니어예요.']),
        S('Interesting. How long have you worked in that field?', 'なるほど。その分野はどのくらいですか？', 'なるほど。そのぶんやはどのくらいですか (naruhodo. sono bunya wa dono kurai desu ka)', '흥미롭네요. 그 분야에서 얼마나 일하셨어요?',
          ['For over ten years now.', '十年以上になります。', '10년 넘었어요.'],
          ['About twelve years, mostly on materials.', '十二年ほど、主に材料をやってきました。', '12년 정도요, 주로 소재를 했어요.']),
        S('What kind of materials do you study?', 'どんな材料を研究していますか？', 'どんなざいりょうをけんきゅうしていますか (donna zairyō o kenkyū shite imasu ka)', '어떤 소재를 연구하세요?',
          ['Our team works on anode materials.', '私たちのチームは負極材料に取り組んでいます。', '우리 팀은 음극 소재를 연구해요.'],
          ['Mostly electrode materials for faster charging.', '主に急速充電のための電極材料です。', '주로 급속 충전을 위한 전극 소재예요.']),
        S('What is the biggest challenge these days?', '最近の一番の課題は何ですか？', 'さいきんのいちばんのかだいはなんですか (saikin no ichiban no kadai wa nan desu ka)', '요즘 가장 큰 과제가 뭐예요?',
          ['We are trying to improve energy density.', 'エネルギー密度を高めようとしています。', '에너지 밀도를 높이려고 하고 있어요.'],
          ['Keeping quality stable at high speed is hard.', '高速でも品質を安定させるのが難しいです。', '고속에서도 품질을 안정시키는 게 어려워요.']),
        S('How do you check the quality on the line?', 'ラインではどう品質を確認していますか？', 'らいんではどうひんしつをかくにんしていますか (rain de wa dō hinshitsu o kakunin shite imasu ka)', '라인에서 품질은 어떻게 확인하세요?',
          ['We check the defect rate after every batch.', 'バッチごとに不良率を確認しています。', '배치마다 불량률을 확인해요.'],
          ['We measure thickness and weight in real time.', '厚さと重さをリアルタイムで測っています。', '두께와 무게를 실시간으로 측정해요.']),
        S('Thank you, that was very clear. Let us talk again soon.', 'ありがとうございます。とても分かりやすかったです。また話しましょう。', 'ありがとうございます。とてもわかりやすかったです。またはなしましょう (arigatō gozaimasu. totemo wakariyasui desu. mata hanashimashō)', '감사합니다. 아주 명확했어요. 곧 다시 이야기해요.',
          ['Thank you. It was nice talking with you.', 'ありがとうございます。お話しできてよかったです。', '감사합니다. 이야기 나눠서 좋았어요.'],
          ['Any time. I can share our data next week.', 'いつでも。来週データを共有できます。', '언제든요. 다음 주에 데이터 공유할 수 있어요.'])
      ],
      more: [
        T('How large is your team?', 'チームは何人くらいですか？', 'ちーむはなんにんくらいですか (chīmu wa nannin kurai desu ka)', '팀은 몇 명 정도예요?', 'team|people|팀|몇 명',
          ['About fifteen people.', '十五人くらいです。', '15명 정도요.'], ['Five engineers and two researchers.', 'エンジニア五人と研究者二人です。', '엔지니어 다섯, 연구원 둘이에요.']),
        T('What process are you responsible for?', 'どの工程を担当していますか？', 'どのこうていをたんとうしていますか (dono kōtei o tantō shite imasu ka)', '어떤 공정을 담당하세요?', 'process|charge|공정|담당',
          ['The coating process.', '塗工工程です。', '코팅 공정이에요.'], ['I oversee the assembly line.', '組立ラインを見ています。', '조립 라인을 봐요.']),
        T('Could you show me the data one more time?', 'データをもう一度見せてもらえますか？', 'でーたをもういちどみせてもらえますか (dēta o mō ichido misete moraemasu ka)', '데이터를 한 번 더 보여 주시겠어요?', 'data|show|데이터|보여',
          ['Sure, here is the chart.', 'はい、これがグラフです。', '네, 이게 그래프예요.'], ['I will send it after the meeting.', '会議の後で送ります。', '회의 후에 보낼게요.']),
        T('What is the target for next year?', '来年の目標は何ですか？', 'らいねんのもくひょうはなんですか (rainen no mokuhyō wa nan desu ka)', '내년 목표가 뭐예요?', 'target|next year|목표|내년',
          ['Five percent higher efficiency.', '効率を五パーセント上げることです。', '효율 5% 향상이에요.'], ['We want to cut the cost by ten percent.', 'コストを十パーセント下げたいです。', '원가를 10% 줄이고 싶어요.']),
        T('How do you handle safety issues?', '安全の問題はどう対応していますか？', 'あんぜんのもんだいはどうたいおうしていますか (anzen no mondai wa dō taiō shite imasu ka)', '안전 문제는 어떻게 대응하세요?', 'safety|issue|안전|문제',
          ['We test every cell twice.', 'すべてのセルを二回試験します。', '모든 셀을 두 번 시험해요.'], ['There is a safety team on site.', '現場に安全チームがあります。', '현장에 안전팀이 있어요.']),
        T('Is it possible to visit the factory?', '工場を見学できますか？', 'こうじょうをけんがくできますか (kōjō o kengaku dekimasu ka)', '공장 견학이 가능한가요?', 'factory|visit|공장|견학',
          ['Yes, next month would be good.', 'はい、来月なら大丈夫です。', '네, 다음 달이면 괜찮아요.'], ['I will check the schedule.', '予定を確認します。', '일정 확인해 볼게요.']),
        T('This result looks different from last time.', 'この結果は前回と違うようですね。', 'このけっかはぜんかいとちがうようですね (kono kekka wa zenkai to chigau yō desu ne)', '이 결과가 지난번과 다른 것 같네요.', 'result|different|결과|다르',
          ['Yes, the conditions were changed.', 'はい、条件を変えました。', '네, 조건을 바꿨어요.'], ['Let me check the measurement.', '測定を確認します。', '측정을 확인해 볼게요.']),
        T('Can we reduce the cost by five percent?', 'コストを五パーセント下げられますか？', 'こすとをごぱーせんとさげられますか (kosuto o gopāsento sageraremasu ka)', '원가를 5% 낮출 수 있을까요?', 'cost|reduce|원가|낮',
          ['That is difficult but possible.', '難しいですが可能です。', '어렵지만 가능해요.'], ['We need more time to study it.', '検討する時間が必要です。', '검토할 시간이 필요해요.']),
        T('Could you send me the test report?', '試験レポートを送ってもらえますか？', 'しけんれぽーとをおくってもらえますか (shiken repōto o okutte moraemasu ka)', '시험 보고서를 보내 주시겠어요?', 'report|send|보고서|보내',
          ['Of course, by Friday.', 'もちろん、金曜までに。', '물론이죠, 금요일까지요.'], ['I will share the link.', 'リンクを共有します。', '링크 공유할게요.']),
        T('What does this number mean?', 'この数字はどういう意味ですか？', 'このすうじはどういういみですか (kono sūji wa dō iu imi desu ka)', '이 숫자는 무슨 의미예요?', 'number|mean|숫자|의미',
          ['It is the average per line.', 'ラインごとの平均です。', '라인별 평균이에요.'], ['It shows the change from last month.', '先月からの変化です。', '지난달 대비 변화예요.']),
        T('We should share this with the quality team.', 'これは品質チームと共有したほうがいいですね。', 'これはひんしつちーむときょうゆうしたほうがいいですね (kore wa hinshitsu chīmu to kyōyū shita hō ga ii desu ne)', '이건 품질팀과 공유하는 게 좋겠어요.', 'share|quality|공유|품질',
          ['I will do it today.', '今日やります。', '오늘 할게요.'], ['Let us make a short summary.', '短くまとめましょう。', '짧게 정리해요.']),
        T('It was a very productive meeting.', 'とても有意義な会議でした。', 'とてもゆういぎなかいぎでした (totemo yūigi na kaigi deshita)', '아주 유익한 회의였어요.', 'meeting|good|회의|유익',
          ['I agree. Thank you for your time.', '同感です。お時間ありがとうございました。', '동감이에요. 시간 내 주셔서 감사합니다.'], ['Let us keep in touch.', 'また連絡を取りましょう。', '계속 연락해요.']),
        T('I will prepare the slides for tomorrow.', '明日のスライドを準備します。', 'あしたのすらいどをじゅんびします (ashita no suraido o junbi shimasu)', '내일 발표 자료를 준비할게요.', 'slides|prepare|자료|준비',
          ['Thank you, that helps a lot.', 'ありがとう、とても助かります。', '고마워요, 많이 도움돼요.'], ['Please keep it short.', '短めにお願いします。', '짧게 부탁해요.'])
      ]
    },

    /* ---------------- 날씨 · 취미 · 주말 ---------------- */
    {
      id: 'hobby', name: '날씨 · 취미 · 주말', sub: '가벼운 대화 · 근황', scene: 'smalltalk', icon: 'chat', group: '일상',
      tip: '날씨 한마디로 시작해 “요즘 뭐 해요?”로 넘어가면 5분 대화가 저절로 이어져요.',
      patterns: [
        P('What do you usually do on weekends?', '週末は普段何をしていますか？', 'しゅうまつはふだんなにをしていますか (shūmatsu wa fudan nani o shite imasu ka)', '주말엔 보통 뭐 하세요?'),
        P('I like walking by the river on weekends.', '週末は川沿いを歩くのが好きです。', 'しゅうまつはかわぞいをあるくのがすきです (shūmatsu wa kawazoi o aruku no ga suki desu)', '주말엔 강변을 걷는 걸 좋아해요.'),
        P('Have you started any new hobbies lately?', '最近何か新しい趣味を始めましたか？', 'さいきんなにかあたらしいしゅみをはじめましたか (saikin nanika atarashii shumi o hajimemashita ka)', '요즘 새로 시작한 취미 있어요?'),
        P('The weather is perfect for a walk.', '散歩にちょうどいい天気ですね。', 'さんぽにちょうどいいてんきですね (sanpo ni chōdo ii tenki desu ne)', '산책하기 딱 좋은 날씨네요.'),
        P('I usually stay home when it rains.', '雨の日はたいてい家にいます。', 'あめのひはたいていいえにいます (ame no hi wa taitei ie ni imasu)', '비 오는 날은 보통 집에 있어요.'),
        P('I am planning a short trip next month.', '来月小さな旅行を計画しています。', 'らいげつちいさなりょこうをけいかくしています (raigetsu chiisana ryokō o keikaku shite imasu)', '다음 달에 짧은 여행을 계획하고 있어요.')
      ],
      script: [
        S('It is really nice weather today, isn’t it?', '今日は本当にいい天気ですね。', 'きょうはほんとうにいいきょうきですね (kyō wa hontō ni ii tenki desu ne)', '오늘 날씨 정말 좋네요, 그죠?',
          ['Yes, it is perfect for a walk.', 'はい、散歩にちょうどいいですね。', '네, 산책하기 딱 좋아요.'],
          ['It is a little hot for me.', '私には少し暑いです。', '저한테는 조금 더워요.']),
        S('Do you often go out on weekends?', '週末はよく出かけますか？', 'しゅうまつはよくでかけますか (shūmatsu wa yoku dekakemasu ka)', '주말에 자주 나가세요?',
          ['I like walking by the river with my family.', '家族と川沿いを歩くのが好きです。', '가족과 강변을 걷는 걸 좋아해요.'],
          ['Usually I stay home and rest.', 'たいてい家で休みます。', '보통 집에서 쉬어요.']),
        S('That sounds nice. Do you have any hobbies?', 'いいですね。趣味はありますか？', 'いいですね。しゅみはありますか (ii desu ne. shumi wa arimasu ka)', '좋네요. 취미 있어요?',
          ['I enjoy movies and small trips.', '映画と小さな旅行が好きです。', '영화랑 짧은 여행을 좋아해요.'],
          ['I started learning English recently.', '最近英語の勉強を始めました。', '최근에 영어 공부를 시작했어요.']),
        S('How do you study? Do you use an app?', 'どうやって勉強していますか？アプリを使いますか？', 'どうやってべんきょうしていますか。あぷりをつかいますか (dō yatte benkyō shite imasu ka. apuri o tsukaimasu ka)', '어떻게 공부하세요? 앱 쓰세요?',
          ['I practice speaking a little every day.', '毎日少しずつ話す練習をしています。', '매일 조금씩 말하기 연습을 해요.'],
          ['I listen to short dialogues on the way to work.', '通勤中に短い会話を聞いています。', '출근길에 짧은 대화를 들어요.']),
        S('That is a good habit. Do you have any plans for next weekend?', 'いい習慣ですね。来週の週末は予定がありますか？', 'いいしゅうかんです。らいしゅうのしゅうまつはよていがありますか (ii shūkan desu ne. raishū no shūmatsu wa yotei ga arimasu ka)', '좋은 습관이네요. 다음 주말 계획 있어요?',
          ['I am planning a short trip with my kids.', '子どもと小さな旅行を計画しています。', '아이들과 짧은 여행을 계획하고 있어요.'],
          ['Nothing special yet. Maybe I will rest.', 'まだ特にないです。たぶん休みます。', '아직 특별한 건 없어요. 아마 쉴 거예요.']),
        S('Sounds fun. Have a great weekend!', '楽しそうですね。いい週末を！', 'たのしそうですね。いいしゅうまつを (tanoshisō desu ne. ii shūmatsu o)', '재밌겠네요. 좋은 주말 보내세요!',
          ['Thank you, you too!', 'ありがとう、そちらも！', '고마워요, 그쪽도요!'],
          ['Thanks. See you next week.', 'ありがとう。また来週。', '고마워요. 다음 주에 봐요.'])
      ],
      more: [
        T('It has been raining a lot lately.', '最近よく雨が降りますね。', 'さいきんよくあめがふりますね (saikin yoku ame ga furimasu ne)', '요즘 비가 많이 오네요.', 'rain|lately|비|요즘',
          ['Yes, I always carry an umbrella now.', 'はい、最近はいつも傘を持っています。', '네, 요즘은 항상 우산을 챙겨요.'], ['I like rainy days, actually.', '実は雨の日が好きです。', '사실 비 오는 날이 좋아요.']),
        T('It is getting colder. Do you like winter?', '寒くなってきましたね。冬は好きですか？', 'さむくなってきましたね。ふゆはすきですか (samuku natte kimashita ne. fuyu wa suki desu ka)', '추워지네요. 겨울 좋아하세요?', 'cold|winter|춥|겨울',
          ['I like winter better than summer.', '夏より冬のほうが好きです。', '여름보다 겨울이 좋아요.'], ['I do not like the cold.', '寒いのは苦手です。', '추위는 싫어요.']),
        T('What kind of music do you listen to?', 'どんな音楽を聞きますか？', 'どんなおんがくをききますか (donna ongaku o kikimasu ka)', '어떤 음악 들어요?', 'music|listen|음악|듣',
          ['Mostly quiet music in the morning.', '朝は静かな音楽が多いです。', '아침엔 조용한 음악을 많이 들어요.'], ['I like old pop songs.', '昔のポップスが好きです。', '옛날 팝송을 좋아해요.']),
        T('Do you watch any series these days?', '最近ドラマを見ますか？', 'さいきんどらまをみますか (saikin dorama o mimasu ka)', '요즘 드라마 봐요?', 'series|drama|드라마|봐',
          ['I watch one with my wife at night.', '夜に妻と一つ見ています。', '밤에 아내와 하나 봐요.'], ['Not really, I am too busy.', 'あまり。忙しすぎます。', '별로요, 너무 바빠서요.']),
        T('How was your weekend?', '週末はどうでしたか？', 'しゅうまつはどうでしたか (shūmatsu wa dō deshita ka)', '주말 어땠어요?', 'weekend|how|주말|어땠',
          ['It was relaxing. We went to the park.', 'ゆっくりできました。公園に行きました。', '편안했어요. 공원에 갔어요.'], ['Busy, but good.', '忙しかったですが、よかったです。', '바빴지만 좋았어요.']),
        T('Do you exercise regularly?', '普段運動していますか？', 'ふだんうんどうしていますか (fudan undō shite imasu ka)', '평소 운동하세요?', 'exercise|sport|운동|헬스',
          ['I walk every morning.', '毎朝歩いています。', '매일 아침 걸어요.'], ['I should, but I do not have time.', 'したいですが、時間がありません。', '해야 하는데 시간이 없어요.']),
        T('What do you do to relax?', 'リラックスするときは何をしますか？', 'りらっくすするときはなにをしますか (rirakkusu suru toki wa nani o shimasu ka)', '쉴 때 뭐 하세요?', 'relax|rest|쉬|휴식',
          ['I read a book before bed.', '寝る前に本を読みます。', '자기 전에 책을 읽어요.'], ['I take a short walk.', '少し散歩します。', '짧게 산책해요.']),
        T('Do you have any plans for the holidays?', '連休の予定はありますか？', 'れんきゅうのよていはありますか (renkyū no yotei wa arimasu ka)', '연휴 계획 있어요?', 'holiday|plan|연휴|계획',
          ['We are going to my parents’ house.', '実家に行きます。', '본가에 가요.'], ['Just rest at home.', '家で休むだけです。', '집에서 쉬기만 할 거예요.']),
        T('Is there a good cafe near here?', 'この近くにいいカフェはありますか？', 'このちかくにいいかふぇはありますか (kono chikaku ni ii kafe wa arimasu ka)', '이 근처에 괜찮은 카페 있어요?', 'cafe|coffee|카페|커피',
          ['Yes, there is a quiet one around the corner.', 'はい、角に静かな店があります。', '네, 모퉁이에 조용한 데가 있어요.'], ['The one by the station is good.', '駅の近くの店がいいです。', '역 근처 데가 괜찮아요.']),
        T('How do you usually spend Sunday evenings?', '日曜の夜は普段どうしていますか？', 'にちようのよるはふだんどうしていますか (nichiyō no yoru wa fudan dō shite imasu ka)', '일요일 저녁엔 보통 뭐 해요?', 'sunday|evening|일요일|저녁',
          ['I prepare for the week with my kids.', '子どもと一週間の準備をします。', '아이들과 한 주를 준비해요.'], ['I just watch a movie.', '映画を見るだけです。', '그냥 영화 봐요.']),
        T('The cherry blossoms will be beautiful next month.', '来月は桜がきれいでしょうね。', 'らいげつはさくらがきれいでしょうね (raigetsu wa sakura ga kirei deshō ne)', '다음 달엔 벚꽃이 예쁘겠네요.', 'cherry|blossom|벚꽃|봄',
          ['I want to see them with my family.', '家族と見たいです。', '가족과 보고 싶어요.'], ['Where is a good place to see them?', 'どこがいい場所ですか？', '어디가 좋은 곳이에요?']),
        T('It was nice talking with you.', 'お話しできてよかったです。', 'おはなしできてよかったです (ohanashi dekite yokatta desu)', '이야기 나눠서 좋았어요.', 'nice|talk|좋|이야기',
          ['Same here. See you soon.', 'こちらこそ。また会いましょう。', '저도요. 곧 봐요.'], ['Let us have coffee next time.', '今度コーヒーでも飲みましょう。', '다음에 커피 한잔해요.'])
      ]
    },

    /* ---------------- 가족 · 아이와 나들이 ---------------- */
    {
      id: 'family', name: '가족 · 아이 나들이', sub: '아이 소개 · 놀이터 · 외식', scene: 'park', icon: 'tree', group: '일상',
      tip: '아이 이야기는 상대가 가장 좋아하는 주제예요. 아이 나이와 좋아하는 것 한 가지만 말해도 대화가 열려요.',
      patterns: [
        P('We have two children.', '子どもが二人います。', 'こどもがふたりいます (kodomo ga futari imasu)', '아이가 둘이에요.'),
        P('My daughter is in elementary school.', '娘は小学生です。', 'むすめはしょうがくせいです (musume wa shōgakusei desu)', '딸이 초등학생이에요.'),
        P('Is there a playground near here?', 'この近くに遊び場はありますか？', 'このちかくにあそびばはありますか (kono chikaku ni asobiba wa arimasu ka)', '이 근처에 놀이터가 있나요?'),
        P('Do you have a kids menu?', 'お子様メニューはありますか？', 'おこさまめにゅーはありますか (okosama menyū wa arimasu ka)', '어린이 메뉴 있나요?'),
        P('Could we get a table for four?', '四人ですが、席はありますか？', 'よにんですが、せきはありますか (yonin desu ga, seki wa arimasu ka)', '네 명 자리 있을까요?'),
        P('My kids love animals.', '子どもたちは動物が大好きです。', 'こどもたちはどうぶつがだいすきです (kodomo-tachi wa dōbutsu ga daisuki desu)', '아이들이 동물을 정말 좋아해요.')
      ],
      script: [
        S('Your family looks happy. How many children do you have?', '楽しそうなご家族ですね。お子さんは何人ですか？', 'たのしそうなごかぞくですね。おこさんはなんにんですか (tanoshisō na gokazoku desu ne. okosan wa nannin desu ka)', '즐거워 보이시네요. 아이가 몇 명이세요?',
          ['We have two children.', '子どもが二人います。', '아이가 둘이에요.'],
          ['Two. My daughter is eight and my son is four.', '二人です。娘が八歳、息子が四歳です。', '둘이에요. 딸이 여덟, 아들이 넷이에요.']),
        S('That is a nice age. Are they in school?', 'いい年齢ですね。学校には通っていますか？', 'いいねんれいですね。がっこうにはかよっていますか (ii nenrei desu ne. gakkō ni wa kayotte imasu ka)', '좋은 나이네요. 학교 다니나요?',
          ['My daughter is in elementary school.', '娘は小学生です。', '딸이 초등학생이에요.'],
          ['The younger one goes to kindergarten.', '下の子は幼稚園です。', '둘째는 유치원 다녀요.']),
        S('Do they like this park?', 'この公園は好きですか？', 'このこうえんはすきですか (kono kōen wa suki desu ka)', '이 공원 좋아하나요?',
          ['Yes, they love the slide.', 'はい、滑り台が大好きです。', '네, 미끄럼틀을 정말 좋아해요.'],
          ['They love animals more than the slide.', '滑り台より動物のほうが好きです。', '미끄럼틀보다 동물을 더 좋아해요.']),
        S('There is a small zoo inside the park. It is free for kids.', '公園の中に小さな動物園があります。子どもは無料です。', 'こうえんのなかにちいさなどうぶつえんがあります。こどもはむりょうです (kōen no naka ni chiisana dōbutsuen ga arimasu. kodomo wa muryō desu)', '공원 안에 작은 동물원이 있어요. 아이는 무료예요.',
          ['That is great. Let us go there first.', 'いいですね。まずそこに行きます。', '좋아요. 먼저 거기 가 볼게요.'],
          ['Is it open in the afternoon?', '午後も開いていますか？', '오후에도 열어요?']),
        S('Are you having lunch here? There is a family restaurant nearby.', 'ここで昼食ですか？近くにファミリーレストランがあります。', 'ここでちゅうしょくですか。ちかくにふぁみりーれすとらんがあります (koko de chūshoku desu ka. chikaku ni famirī resutoran ga arimasu)', '여기서 점심 드세요? 근처에 패밀리 레스토랑이 있어요.',
          ['Do they have a kids menu?', 'お子様メニューはありますか？', '어린이 메뉴 있어요?'],
          ['We need a table for four.', '四人分の席が必要です。', '네 명 자리 필요해요.']),
        S('Enjoy your day with your family!', 'ご家族とよい一日を！', 'ごかぞくとよいいちにちを (gokazoku to yoi ichinichi o)', '가족과 좋은 하루 보내세요!',
          ['Thank you very much.', 'ありがとうございます。', '정말 감사합니다.'],
          ['Thanks! Have a nice day too.', 'ありがとう！そちらもよい一日を。', '감사합니다! 그쪽도 좋은 하루 보내세요.'])
      ],
      more: [
        T('How old is your daughter?', 'お嬢さんは何歳ですか？', 'おじょうさんはなんさいですか (ojōsan wa nansai desu ka)', '딸이 몇 살이에요?', 'old|age|몇 살|나이',
          ['She is eight years old.', '八歳です。', '여덟 살이에요.'], ['She just turned nine.', '九歳になったばかりです。', '아홉 살이 된 지 얼마 안 됐어요.']),
        T('Are they good eaters?', 'よく食べますか？', 'よくたべますか (yoku tabemasu ka)', '아이들이 잘 먹나요?', 'eat|food|먹|식사',
          ['My son eats everything.', '息子は何でも食べます。', '아들은 뭐든 잘 먹어요.'], ['My daughter is picky.', '娘は好き嫌いが多いです。', '딸은 편식이 심해요.']),
        T('How do you keep them busy on rainy days?', '雨の日はどうやって過ごさせますか？', 'あめのひはどうやってすごさせますか (ame no hi wa dō yatte sugosasemasu ka)', '비 오는 날은 아이들과 뭐 하세요?', 'rain|day|비|날',
          ['We do crafts at home.', '家で工作をします。', '집에서 만들기 해요.'], ['We watch cartoons together.', '一緒にアニメを見ます。', '같이 만화 봐요.']),
        T('Is it okay for kids to feed the animals?', '子どもが動物に餌をあげても大丈夫ですか？', 'こどもがどうぶつにえさをあげてもだいじょうぶですか (kodomo ga dōbutsu ni esa o agete mo daijōbu desu ka)', '아이가 동물에게 먹이 줘도 되나요?', 'feed|animal|먹이|동물',
          ['Yes, but only with the food we sell.', 'はい、でも売っている餌だけです。', '네, 하지만 판매하는 먹이만요.'], ['Please ask the staff first.', '先にスタッフに聞いてください。', '먼저 직원에게 물어봐 주세요.']),
        T('Do you have a high chair?', '子ども用の椅子はありますか？', 'こどもようのいすはありますか (kodomo yō no isu wa arimasu ka)', '아이 의자 있나요?', 'chair|baby|의자|아기',
          ['Yes, I will bring one.', 'はい、お持ちします。', '네, 가져다 드릴게요.'], ['We are all out right now.', '今は全部使っています。', '지금은 다 사용 중이에요.']),
        T('The playground is closed today, unfortunately.', '残念ですが、遊び場は今日休みです。', 'ざんねんですが、あそびばはきょうやすみです (zannen desu ga, asobiba wa kyō yasumi desu)', '아쉽지만 놀이터는 오늘 쉬어요.', 'playground|closed|놀이터|휴무',
          ['Oh, do you know another one nearby?', 'そうですか。近くに別の場所はありますか？', '아, 근처에 다른 곳 있어요?'], ['That is okay, we will walk around.', '大丈夫です、散歩します。', '괜찮아요, 그냥 산책할게요.']),
        T('Do you need a stroller?', 'ベビーカーは必要ですか？', 'べびーかーはひつようですか (bebīkā wa hitsuyō desu ka)', '유모차 필요하세요?', 'stroller|baby|유모차',
          ['Yes, our youngest is tired.', 'はい、下の子が疲れていて。', '네, 막내가 지쳐서요.'], ['No, we brought our own.', 'いいえ、持ってきました。', '아니요, 가져왔어요.']),
        T('Your kids are very well-behaved.', 'お子さんたちはとてもお行儀がいいですね。', 'おこさんたちはとてもおぎょうぎがいいですね (okosan-tachi wa totemo ogyōgi ga ii desu ne)', '아이들이 정말 예절 바르네요.', 'kids|polite|아이|예절',
          ['Thank you, they try.', 'ありがとうございます、頑張っています。', '감사합니다, 노력 중이에요.'], ['They are usually louder than this.', '普段はもっと騒がしいです。', '보통은 더 시끄러워요.']),
        T('Where is a good place for a family photo?', '家族写真にいい場所はどこですか？', 'かぞくしゃしんにいいばしょはどこですか (kazoku shashin ni ii basho wa doko desu ka)', '가족사진 찍기 좋은 곳이 어디예요?', 'photo|family|사진|가족',
          ['In front of the big tree.', '大きな木の前がいいです。', '큰 나무 앞이 좋아요.'], ['Near the fountain over there.', 'あちらの噴水の近くです。', '저쪽 분수 근처요.']),
        T('Shall we take a short break?', '少し休みましょうか？', 'すこしやすみましょうか (sukoshi yasumimashō ka)', '잠깐 쉴까요?', 'break|rest|쉬|휴식',
          ['Yes, the kids are hungry.', 'はい、子どもたちがお腹を空かせています。', '네, 아이들이 배고파해요.'], ['Let us find a bench.', 'ベンチを探しましょう。', '벤치를 찾아요.']),
        T('Do you come here often?', 'ここにはよく来ますか？', 'ここにはよくきますか (koko ni wa yoku kimasu ka)', '여기 자주 오세요?', 'often|here|자주|여기',
          ['Almost every weekend.', 'ほぼ毎週末です。', '거의 매주말이요.'], ['This is our first time.', '初めてです。', '처음이에요.']),
        T('Let me know if you need anything.', '何か必要なら知らせてください。', 'なにかひつようならしらせてください (nanika hitsuyō nara shirasete kudasai)', '필요한 것 있으면 알려 주세요.', 'need|anything|필요|알려',
          ['Thank you, that is kind.', 'ありがとう、親切ですね。', '감사합니다, 친절하시네요.'], ['We are fine, thank you.', '大丈夫です、ありがとう。', '괜찮아요, 감사합니다.'])
      ]
    },

    /* ---------------- 분실 · 긴급 ---------------- */
    {
      id: 'lost', name: '분실 · 긴급', sub: '여권 · 가방 · 안내소', scene: 'lost', icon: 'help', group: '여행',
      tip: '급할수록 “무엇을 · 어디서 · 언제” 세 가지만 또박또박. 여권을 잃으면 영사관과 경찰서 순서예요.',
      patterns: [
        P('I think I left my bag on the train.', '電車にかばんを忘れたようです。', 'でんしゃにかばんをわすれたようです (densha ni kaban o wasureta yō desu)', '기차에 가방을 두고 내린 것 같아요.'),
        P('I lost my passport this morning.', '今朝パスポートをなくしました。', 'けさぱすぽーとをなくしました (kesa pasupōto o nakushimashita)', '오늘 아침 여권을 잃어버렸어요.'),
        P('Could you help me find it?', '探すのを手伝ってもらえますか？', 'さがすのをてつだってもらえますか (sagasu no o tetsudatte moraemasu ka)', '찾는 것 좀 도와주시겠어요?'),
        P('Where is the lost and found office?', '遺失物取扱所はどこですか？', 'いしつぶつとりあつかいじょはどこですか (ishitsubutsu toriatsukaijo wa doko desu ka)', '분실물 보관소가 어디예요?'),
        P('I need to report it to the police.', '警察に届け出る必要があります。', 'けいさつにとどけでるひつようがあります (keisatsu ni todokederu hitsuyō ga arimasu)', '경찰에 신고해야 해요.'),
        P('Could you write down the address for me?', '住所を書いてもらえますか？', 'じゅうしょをかいてもらえますか (jūsho o kaite moraemasu ka)', '주소를 적어 주시겠어요?')
      ],
      script: [
        S('Hello, how can I help you?', 'こんにちは、どうされましたか？', 'こんにちは、どうされましたか (konnichiwa, dō saremashita ka)', '안녕하세요, 무슨 일로 오셨어요?',
          ['I think I left my bag on the train.', '電車にかばんを忘れたようです。', '기차에 가방을 두고 내린 것 같아요.'],
          ['I lost my passport this morning.', '今朝パスポートをなくしました。', '오늘 아침 여권을 잃어버렸어요.']),
        S('I am sorry to hear that. Which train did you take?', 'それは大変でしたね。どの電車に乗りましたか？', 'それはたいへんでしたね。どのでんしゃにのりましたか (sore wa taihen deshita ne. dono densha ni norimashita ka)', '안타깝네요. 어느 기차를 타셨어요?',
          ['The express from the airport, around ten.', '空港からの急行で、十時ごろです。', '공항에서 온 급행, 10시쯤이에요.'],
          ['The local train to the city. I got off at Central.', '市内行きの各駅停車です。中央で降りました。', '시내행 완행이요. 센트럴에서 내렸어요.']),
        S('What does the bag look like?', 'かばんはどんな物ですか？', 'かばんはどんなものですか (kaban wa donna mono desu ka)', '가방은 어떻게 생겼나요?',
          ['It is a black backpack with a sticker.', 'ステッカーの付いた黒いリュックです。', '스티커가 붙은 검은 백팩이에요.'],
          ['A small brown bag with my notebook inside.', '中にノートが入った茶色の小さいかばんです。', '안에 노트가 든 갈색 작은 가방이에요.']),
        S('Please fill in this form. We will call you if we find it.', 'この用紙に記入してください。見つかったらお電話します。', 'このようしにきにゅうしてください。みつかったらおでんわします (kono yōshi ni kinyū shite kudasai. mitsukattara odenwa shimasu)', '이 서류를 작성해 주세요. 찾으면 전화드릴게요.',
          ['Thank you. How long does it usually take?', 'ありがとうございます。普通どのくらいかかりますか？', '감사합니다. 보통 얼마나 걸려요?'],
          ['Can I check again this evening?', '夕方にもう一度確認に来てもいいですか？', '저녁에 다시 확인하러 와도 될까요?']),
        S('You should also report it to the police for your insurance.', '保険のために警察にも届け出たほうがいいです。', 'ほけんのためにけいさつにもとどけでたほうがいいです (hoken no tame ni keisatsu ni mo todokede ta hō ga ii desu)', '보험 때문에 경찰에도 신고하시는 게 좋아요.',
          ['Where is the nearest police station?', '一番近い警察署はどこですか？', '가장 가까운 경찰서가 어디예요?'],
          ['Could you write down the address for me?', '住所を書いてもらえますか？', '주소를 적어 주시겠어요?']),
        S('Here is our phone number. Please call us anytime.', 'こちらが電話番号です。いつでもお電話ください。', 'こちらがでんわばんごうです。いつでもおでんわください (kochira ga denwa bangō desu. itsudemo odenwa kudasai)', '여기 저희 전화번호예요. 언제든 전화 주세요.',
          ['Thank you for your help.', 'お手数をおかけしました。ありがとうございます。', '도와주셔서 감사합니다.'],
          ['I will call this evening. Thank you.', '夕方電話します。ありがとう。', '저녁에 전화할게요. 감사합니다.'])
      ],
      more: [
        T('What was inside the bag?', 'かばんの中には何が入っていましたか？', 'かばんのなかにはなにがはいっていましたか (kaban no naka ni wa nani ga haitte imashita ka)', '가방 안에 뭐가 들어 있었어요?', 'inside|bag|안|가방',
          ['My wallet and a charger.', '財布と充電器です。', '지갑과 충전기요.'], ['My passport and some clothes.', 'パスポートと服です。', '여권과 옷이요.']),
        T('Do you remember the car number?', '車両番号は覚えていますか？', 'しゃりょうばんごうはおぼえていますか (sharyō bangō wa oboete imasu ka)', '차량 번호 기억나세요?', 'number|remember|번호|기억',
          ['I am sorry, I do not remember.', 'すみません、覚えていません。', '죄송해요, 기억이 안 나요.'], ['It started with two.', '二から始まっていました。', '2로 시작했어요.']),
        T('Have you called your embassy yet?', '大使館にはもう連絡しましたか？', 'たいしかんにはもうれんらくしましたか (taishikan ni wa mō renraku shimashita ka)', '대사관에는 연락하셨어요?', 'embassy|call|대사관|연락',
          ['Not yet. Could you give me the number?', 'まだです。番号を教えてもらえますか？', '아직요. 번호 알려 주실 수 있나요?'], ['Yes, they asked me to come tomorrow.', 'はい、明日来るように言われました。', '네, 내일 오라고 했어요.']),
        T('We found a bag that matches your description.', '説明に合うかばんが見つかりました。', 'せつめいにあうかばんがみつかりました (setsumei ni au kaban ga mitsukarimashita)', '설명과 맞는 가방을 찾았어요.', 'found|bag|찾|가방',
          ['That is wonderful news!', 'それはよかったです！', '정말 다행이에요!'], ['Can I pick it up now?', '今取りに行けますか？', '지금 찾으러 가도 되나요?']),
        T('Could you describe the person who helped you?', '対応してくれた人を説明できますか？', 'たいおうしてくれたひとをせつめいできますか (taiō shite kureta hito o setsumei dekimasu ka)', '도와준 사람을 설명해 주시겠어요?', 'person|describe|사람|설명',
          ['A woman with short hair.', '短い髪の女性でした。', '짧은 머리의 여성이었어요.'], ['I do not remember well.', 'よく覚えていません。', '잘 기억 안 나요.']),
        T('Do you need a copy of the report?', '報告書のコピーは必要ですか？', 'ほうこくしょのこぴーはひつようですか (hōkokusho no kopī wa hitsuyō desu ka)', '신고서 사본 필요하세요?', 'copy|report|사본|신고서',
          ['Yes, for my insurance.', 'はい、保険のために。', '네, 보험 때문에요.'], ['No, one is enough.', 'いいえ、一つで足ります。', '아니요, 하나면 돼요.']),
        T('Please stay calm. We will do our best.', '落ち着いてください。最善を尽くします。', 'おちついてください。さいぜんをつくします (ochitsuite kudasai. saizen o tsukushimasu)', '진정하세요. 최선을 다할게요.', 'calm|best|진정|최선',
          ['Thank you. I feel a little better.', 'ありがとう。少し安心しました。', '고마워요. 조금 안심이 돼요.'], ['I am worried about my flight.', '飛行機が心配です。', '비행기가 걱정돼요.']),
        T('Is there anything valuable inside?', '中に貴重品はありますか？', 'なかにきちょうひんはありますか (naka ni kichōhin wa arimasu ka)', '안에 귀중품 있나요?', 'valuable|inside|귀중품|안',
          ['My passport and some cash.', 'パスポートと現金です。', '여권과 현금이요.'], ['No, just clothes.', 'いいえ、服だけです。', '아니요, 옷뿐이에요.']),
        T('You can also check our website for found items.', 'ホームページでも遺失物を確認できます。', 'ほーむぺーじでもいしつぶつをかくにんできます (hōmupēji demo ishitsubutsu o kakunin dekimasu)', '홈페이지에서도 분실물을 확인할 수 있어요.', 'website|online|홈페이지|확인',
          ['I will check it now.', '今すぐ確認します。', '지금 확인해 볼게요.'], ['What is the address?', 'アドレスは何ですか？', '주소가 뭐예요?']),
        T('Do you have a photo of the item?', 'その品物の写真はありますか？', 'そのしなもののしゃしんはありますか (sono shinamono no shashin wa arimasu ka)', '그 물건 사진 있어요?', 'photo|item|사진|물건',
          ['Yes, here on my phone.', 'はい、携帯にあります。', '네, 폰에 있어요.'], ['No, but I can describe it.', 'いいえ、でも説明できます。', '아니요, 하지만 설명할 수 있어요.']),
        T('We will contact you by tomorrow morning.', '明日の朝までにご連絡します。', 'あしたのあさまでにごれんらくします (ashita no asa made ni gorenraku shimasu)', '내일 아침까지 연락드릴게요.', 'tomorrow|contact|내일|연락',
          ['Thank you. I will wait for your call.', 'ありがとう。電話を待っています。', '감사합니다. 전화 기다릴게요.'], ['Could you send an email instead?', 'メールでもらえますか？', '메일로 받을 수 있을까요?']),
        T('I hope you find it soon.', '早く見つかるといいですね。', 'はやくみつかるといいですね (hayaku mitsukaru to ii desu ne)', '빨리 찾으면 좋겠네요.', 'hope|find|바라|찾',
          ['Thank you for your kindness.', 'ご親切にありがとうございます。', '친절히 도와주셔서 감사합니다.'], ['I hope so too.', '私もそう願っています。', '저도 그러길 바라요.'])
      ]
    }
  ]);
})();

/* ================= 확장 콘텐츠 (4/n) — 기존 주제 이어가기 풀 (공항 · 호텔 · 식당) ================= */
(function () {
  'use strict';
  var E = (window.FT_EXT = window.FT_EXT || {});
  var T = window.FTX.T;
  E.more = E.more || {};

  E.more.airport = [
    T('May I see your boarding pass, please?', '搭乗券を見せていただけますか？', 'とうじょうけんをみせていただけますか (tōjōken o misete itadakemasu ka)', '탑승권 좀 보여 주시겠어요?', 'boarding|pass|탑승권|보여',
      ['Here it is on my phone.', 'はい、携帯にあります。', '여기 폰에 있어요.'], ['Sure, one moment.', 'はい、少々お待ちください。', '네, 잠시만요.']),
    T('Please put your bag on the scale.', 'かばんをはかりに乗せてください。', 'かばんをはかりにのせてください (kaban o hakari ni nosete kudasai)', '가방을 저울 위에 올려 주세요.', 'bag|scale|가방|무게',
      ['Is it too heavy?', '重すぎますか？', '너무 무거워요?'], ['Can I move something to my carry-on?', '一部を手荷物に移せますか？', '일부를 기내 가방으로 옮겨도 되나요?']),
    T('You have a window seat, 24A.', '窓側の24Aのお席です。', 'まどがわのにじゅうよんえーのおせきです (madogawa no nijūyon ē no oseki desu)', '창가 24A 좌석이에요.', 'seat|window|좌석|창가',
      ['Great, thank you.', 'よかったです、ありがとう。', '좋아요, 감사합니다.'], ['Is it near the front?', '前のほうですか？', '앞쪽인가요?']),
    T('Your flight is delayed by thirty minutes.', '飛行機は三十分遅れています。', 'ひこうきはさんじゅっぷんおくれています (hikōki wa sanjuppun okurete imasu)', '비행기가 30분 지연됐어요.', 'delay|late|지연|늦',
      ['Is the gate the same?', 'ゲートは同じですか？', '게이트는 그대로예요?'], ['Thank you for letting me know.', '教えてくれてありがとう。', '알려 주셔서 감사합니다.']),
    T('Please go through security at gate 12.', '12番ゲートで保安検査を受けてください。', 'じゅうにばんげーとでほあんけんさをうけてください (jūniban gēto de hoanken o ukete kudasai)', '12번 게이트에서 보안 검색을 받으세요.', 'security|gate|보안|게이트',
      ['Do I need to take out my laptop?', 'ノートパソコンは出す必要がありますか？', '노트북 꺼내야 하나요?'], ['Is water allowed through?', '水は持ち込めますか？', '물은 반입돼요?']),
    T('Please take out your liquids and laptop.', '液体とノートパソコンを出してください。', 'えきたいとのーとぱそこんをだしてください (ekitai to nōtopasokon o dashite kudasai)', '액체류와 노트북을 꺼내 주세요.', 'liquid|laptop|액체|노트북',
      ['Okay, here they are.', 'はい、これです。', '네, 여기요.'], ['Do I need to remove my belt?', 'ベルトも外しますか？', '벨트도 풀어야 해요?']),
    T('Boarding will begin in ten minutes.', '搭乗は十分後に始まります。', 'とうじょうはじゅっぷんごにはじまります (tōjō wa juppun go ni hajimarimasu)', '탑승은 10분 뒤 시작해요.', 'boarding|minutes|탑승|분',
      ['Where should I wait?', 'どこで待てばいいですか？', '어디서 기다려요?'], ['Thank you. I will be back.', 'ありがとう。戻ります。', '감사합니다. 금방 돌아올게요.']),
    T('Would you like a window or aisle seat?', '窓側と通路側、どちらがいいですか？', 'まどがわとつうろがわ、どちらがいいですか (madogawa to tsūrogawa, dochira ga ii desu ka)', '창가와 복도 중 어디가 좋으세요?', 'seat|window|aisle|좌석',
      ['Aisle, please. I need to walk.', '通路側で。歩きたいので。', '복도 쪽이요. 걸어야 해서요.'], ['Window, if possible.', 'できれば窓側で。', '가능하면 창가요.']),
    T('I am sorry, this flight is fully booked.', '申し訳ありません、この便は満席です。', 'もうしわけありません、このびんはまんせきです (mōshiwake arimasen, kono bin wa manseki desu)', '죄송합니다, 이 항공편은 만석이에요.', 'full|booked|만석|자리',
      ['Is there another flight today?', '今日の別の便はありますか？', '오늘 다른 편 있어요?'], ['Could you put me on the waiting list?', 'キャンセル待ちにできますか？', '대기 명단에 올려 주실 수 있나요?']),
    T('Do you have any bags to check?', 'お預けの荷物はありますか？', 'おあずけのにもつはありますか (oazuke no nimotsu wa arimasu ka)', '부치실 짐 있으세요?', 'bag|check|짐|부치',
      ['Just this one, please.', 'この一つだけです。', '이거 하나만요.'], ['Two bags, please.', '二つです。', '두 개요.']),
    T('Here is your boarding pass. Have a good flight.', 'こちらが搭乗券です。よい旅を。', 'こちらがとうじょうけんです。よいたびを (kochira ga tōjōken desu. yoi tabi o)', '여기 탑승권이에요. 좋은 여행 되세요.', 'boarding|pass|탑승권|여행',
      ['Thank you very much.', 'ありがとうございます。', '정말 감사합니다.'], ['Where is the tax refund desk?', '免税の手続きはどこですか？', '세금 환급 데스크가 어디예요?']),
    T('Please keep your passport in your hand.', 'パスポートは手元においてください。', 'ぱすぽーとはてもとにおいてください (pasupōto wa temoto ni oite kudasai)', '여권은 손에 들고 계세요.', 'passport|hand|여권|손',
      ['Okay, I will.', 'はい、そうします。', '네, 그럴게요.'], ['Do I need it at the gate?', 'ゲートでも必要ですか？', '게이트에서도 필요해요?'])
  ];

  E.more.hotel = [
    T('How many nights will you stay?', '何泊のご予定ですか？', 'なんぱくのごよていですか (nanpaku no goyotei desu ka)', '며칠 묵으시나요?', 'nights|stay|며칠|숙박',
      ['Two nights, please.', '二泊です。', '2박이요.'], ['Three nights, until Sunday.', '三泊、日曜までです。', '3박, 일요일까지요.']),
    T('Would you like a room with a view?', '眺めのいいお部屋はいかがですか？', 'ながめのいいおへやはいかがですか (nagame no ii oheya wa ikaga desu ka)', '전망 좋은 방으로 하시겠어요?', 'view|room|전망|방',
      ['Yes, if it is not much more.', 'はい、あまり高くなければ。', '네, 너무 비싸지 않으면요.'], ['A quiet room is better for us.', '静かな部屋のほうがいいです。', '조용한 방이 더 좋아요.']),
    T('Breakfast is served from seven to ten.', '朝食は七時から十時までです。', 'ちょうしょくはしちじからじゅうじまでです (chōshoku wa shichiji kara jūji made desu)', '조식은 7시부터 10시까지예요.', 'breakfast|time|조식|시간',
      ['Is it included in the price?', '料金に含まれていますか？', '요금에 포함되어 있나요?'], ['Where is the restaurant?', 'レストランはどこですか？', '식당이 어디예요?']),
    T('The Wi-Fi password is on your key card.', 'Wi-Fiのパスワードはカードに書いてあります。', 'わいふぁいのぱすわーどはかーどにかいてあります (waifai no pasuwādo wa kādo ni kaite arimasu)', '와이파이 비밀번호는 카드에 적혀 있어요.', 'wifi|password|와이파이|비밀번호',
      ['Thank you. Is it free?', 'ありがとう。無料ですか？', '감사합니다. 무료인가요?'], ['It is not connecting. Can you help?', 'つながりません。助けてもらえますか？', '연결이 안 돼요. 도와주실 수 있나요?']),
    T('Could I have two more towels?', 'タオルをもう二枚もらえますか？', 'たおるをもうにまいもらえますか (taoru o mō nimai moraemasu ka)', '수건 두 장만 더 주시겠어요?', 'towel|more|수건|더',
      ['Of course, right away.', 'もちろん、すぐに。', '물론이죠, 바로요.'], ['Also, could you check the air conditioner?', 'あと、エアコンも見てもらえますか？', '그리고 에어컨도 확인해 주시겠어요?']),
    T('Is late check-out possible?', 'レイトチェックアウトはできますか？', 'れいとちぇっくあうとはできますか (reito chekkuauto wa dekimasu ka)', '늦게 체크아웃할 수 있나요?', 'checkout|late|체크아웃|늦',
      ['Yes, until two o’clock.', 'はい、二時までなら。', '네, 2시까지는요.'], ['Is there an extra charge?', '追加料金はかかりますか？', '추가 요금 있나요?']),
    T('Could you call a taxi for us?', 'タクシーを呼んでもらえますか？', 'たくしーをよんでもらえますか (takushī o yonde moraemasu ka)', '택시 좀 불러 주시겠어요?', 'taxi|call|택시|불러',
      ['Yes, in ten minutes?', 'はい、十分後でいいですか？', '네, 10분 뒤에 될까요?'], ['We need a bigger car, we have kids.', '子どもがいるので大きい車がいいです。', '아이가 있어서 큰 차가 필요해요.']),
    T('Would you like us to keep your luggage?', 'お荷物をお預かりしましょうか？', 'おにもつをおあずかりしましょうか (onimotsu o oazukari shimashō ka)', '짐을 맡아 드릴까요?', 'luggage|keep|짐|맡',
      ['Yes, until this evening.', 'はい、夕方まで。', '네, 저녁까지요.'], ['No, we will take it with us.', 'いいえ、持って行きます。', '아니요, 가지고 갈게요.']),
    T('I am sorry, your room is not ready yet.', '申し訳ありません、お部屋の準備がまだです。', 'もうしわけありません、おへやのじゅんびがまだです (mōshiwake arimasen, oheya no junbi ga mada desu)', '죄송합니다, 방 준비가 아직 안 됐어요.', 'room|ready|방|준비',
      ['That is fine. Can we leave our bags?', '大丈夫です。荷物を置いてもいいですか？', '괜찮아요. 짐을 맡길 수 있나요?'], ['How long will it take?', 'どのくらいかかりますか？', '얼마나 걸려요?']),
    T('Could I see your passport, please?', 'パスポートを見せていただけますか？', 'ぱすぽーとをみせていただけますか (pasupōto o misete itadakemasu ka)', '여권 좀 보여 주시겠어요?', 'passport|여권',
      ['Here you are.', 'はい、どうぞ。', '여기요.'], ['Do you need all of our passports?', '家族全員のパスポートが必要ですか？', '가족 전부 여권 필요해요?']),
    T('The elevator is on your left.', 'エレベーターは左側です。', 'えれべーたーはひだりがわです (erebētā wa hidarigawa desu)', '엘리베이터는 왼쪽이에요.', 'elevator|left|엘리베이터|왼쪽',
      ['Thank you. Which floor is breakfast on?', 'ありがとう。朝食は何階ですか？', '고마워요. 조식은 몇 층이에요?'], ['Is there a laundry room?', 'ランドリーはありますか？', '세탁실 있나요?']),
    T('We hope you enjoy your stay.', 'ご滞在をお楽しみください。', 'ごたいざいをおたのしみください (gotazai o otanoshimi kudasai)', '즐거운 숙박 되시길 바라요.', 'stay|enjoy|숙박|즐거',
      ['Thank you very much.', 'ありがとうございます。', '감사합니다.'], ['Could you recommend a good restaurant?', 'いいレストランを教えてもらえますか？', '괜찮은 식당 추천해 주시겠어요?']),
    T('Is there a convenience store nearby?', '近くにコンビニはありますか？', 'ちかくにこんびにはありますか (chikaku ni konbini wa arimasu ka)', '근처에 편의점 있나요?', 'store|nearby|편의점|근처',
      ['Yes, just around the corner.', 'はい、角を曲がってすぐです。', '네, 모퉁이만 돌면 있어요.'], ['Is it open at night?', '夜も開いていますか？', '밤에도 열어요?'])
  ];

  E.more.restaurant = [
    T('Would you like to see the menu?', 'メニューをご覧になりますか？', 'めにゅーをごらんになりますか (menyū o goran ni narimasu ka)', '메뉴 보시겠어요?', 'menu|see|메뉴|보',
      ['Yes, please. Do you have an English menu?', 'はい。英語のメニューはありますか？', '네. 영어 메뉴 있어요?'], ['What do you recommend?', 'おすすめは何ですか？', '추천 메뉴가 뭐예요?']),
    T('Today’s special is grilled fish.', '今日のおすすめは焼き魚です。', 'きょうのおすすめはやきざかなです (kyō no osusume wa yakizakana desu)', '오늘의 특선은 생선구이예요.', 'special|recommend|추천|특선',
      ['That sounds good. I will have that.', 'よさそうですね。それにします。', '좋네요. 그걸로 할게요.'], ['Is it spicy?', '辛いですか？', '매워요?']),
    T('Are you ready to order?', 'ご注文はお決まりですか？', 'ごちゅうもんはおきまりですか (gochūmon wa okimari desu ka)', '주문하시겠어요?', 'order|ready|주문|결정',
      ['Yes, two of this, please.', 'はい、これ二つお願いします。', '네, 이거 두 개 주세요.'], ['One more minute, please.', 'もう少し待ってください。', '조금만 더 기다려 주세요.']),
    T('Do you have any allergies?', 'アレルギーはありますか？', 'あれるぎーはありますか (arerugī wa arimasu ka)', '알레르기 있으세요?', 'allergy|알레르기',
      ['I cannot eat nuts.', 'ナッツが食べられません。', '견과류를 못 먹어요.'], ['No allergies, thank you.', 'アレルギーはありません。', '알레르기 없어요.']),
    T('Would you like something to drink?', 'お飲み物はいかがですか？', 'おのみものはいかがですか (onomono wa ikaga desu ka)', '마실 것 드릴까요?', 'drink|마실|음료',
      ['Water, please.', 'お水でお願いします。', '물로 주세요.'], ['Two beers, please.', 'ビール二つお願いします。', '맥주 두 개 주세요.']),
    T('How would you like your steak?', 'ステーキの焼き加減はいかがしますか？', 'すてーきのやきかげんはいかがしますか (sutēki no yakikagen wa ikaga shimasu ka)', '스테이크 굽기는 어떻게 해 드릴까요?', 'steak|how|스테이크|굽기',
      ['Medium, please.', 'ミディアムでお願いします。', '미디엄으로 해 주세요.'], ['Well done, please.', 'よく焼いてください。', '웰던으로 해 주세요.']),
    T('Would you like rice or bread with that?', 'ライスかパン、どちらになさいますか？', 'らいすかぱん、どちらになさいますか (raisu ka pan, dochira ni nasaimasu ka)', '밥과 빵 중 어느 쪽으로 드릴까요?', 'rice|bread|밥|빵',
      ['Rice, please.', 'ライスでお願いします。', '밥으로 주세요.'], ['Bread for me, please.', 'パンでお願いします。', '저는 빵으로요.']),
    T('Would you like to split the bill?', 'お会計は別々になさいますか？', 'おかいけいはべつべつになさいますか (okaikei wa betsubetsu ni nasaimasu ka)', '계산 따로 하시겠어요?', 'bill|split|계산|따로',
      ['Yes, separately please.', 'はい、別々でお願いします。', '네, 따로 해 주세요.'], ['Together, please.', '一緒でお願いします。', '같이 계산할게요.']),
    T('Would you like a box for the leftovers?', '残りをお持ち帰りになりますか？', 'のこりをおもちかえりになりますか (nokori o omochikaeri ni narimasu ka)', '남은 음식 포장해 드릴까요?', 'box|leftover|포장|남은',
      ['Yes, please. Thank you.', 'はい、お願いします。', '네, 부탁해요. 감사합니다.'], ['No, that is okay.', 'いいえ、大丈夫です。', '아니요, 괜찮아요.']),
    T('Is this seat okay for you?', 'こちらの席でよろしいですか？', 'こちらのせきでよろしいですか (kochira no seki de yoroshii desu ka)', '이 자리 괜찮으세요?', 'seat|좌석|자리',
      ['Yes, by the window would be nice.', 'はい、窓際がいいです。', '네, 창가면 좋아요.'], ['Could we sit outside?', '外の席はできますか？', '밖자리 앉을 수 있나요?']),
    T('Could I get some more water?', 'お水をもう少しもらえますか？', 'おみずをもうすこしもらえますか (omizu o mō sukoshi moraemasu ka)', '물 좀 더 주시겠어요?', 'water|more|물|더',
      ['Of course, right away.', 'はい、すぐに。', '물론이죠, 바로요.'], ['Also, could we get napkins?', 'あと、ナプキンももらえますか？', '그리고 냅킨도 주시겠어요?']),
    T('Would you like dessert today?', '今日はデザートはいかがですか？', 'きょうはでざーとはいかがですか (kyō wa dezāto wa ikaga desu ka)', '오늘 디저트 드실래요?', 'dessert|디저트',
      ['Maybe after the meal.', '食事の後でお願いします。', '식사 후에 할게요.'], ['What desserts do you have?', 'どんなデザートがありますか？', '디저트 뭐가 있어요?'])
  ];
})();

/* ================= 확장 콘텐츠 (5/n) — 기존 주제 이어가기 풀 (편의점 · 쇼핑 · 길찾기) ================= */
(function () {
  'use strict';
  var E = (window.FT_EXT = window.FT_EXT || {});
  var T = window.FTX.T;
  E.more = E.more || {};

  E.more.convenience = [
    T('Do you need a bag?', '袋はご入用ですか？', 'ふくろはごにゅうようですか (fukuro wa gonyūyō desu ka)', '봉투 필요하세요?', 'bag|봉투',
      ['No bag, thank you.', '袋はいりません。', '봉투는 괜찮아요.'], ['Yes, a small one please.', 'はい、小さいのでお願いします。', '네, 작은 걸로 주세요.']),
    T('Would you like it heated?', '温めますか？', 'あたためますか (atatamemasu ka)', '데워 드릴까요?', 'heat|warm|데워|따뜻',
      ['Yes, please heat it.', 'はい、お願いします。', '네, 데워 주세요.'], ['No, it is fine.', 'いいえ、大丈夫です。', '아니요, 괜찮아요.']),
    T('Is this all for you today?', '今日はこれだけですか？', 'きょうはこれだけですか (kyō wa kore dake desu ka)', '오늘 이게 다인가요?', 'all|today|다|오늘',
      ['Yes, that is all.', 'はい、以上です。', '네, 그게 다예요.'], ['One more thing, please.', 'もう一つお願いします。', '하나만 더요.']),
    T('Do you have a point card?', 'ポイントカードはお持ちですか？', 'ぽいんとかーどはおもちですか (pointo kādo wa omochi desu ka)', '포인트 카드 있으세요?', 'card|point|포인트|카드',
      ['No, I do not.', 'いいえ、持っていません。', '아니요, 없어요.'], ['Yes, here it is.', 'はい、これです。', '네, 여기요.']),
    T('The total is one thousand five hundred yen.', '合計で千五百円です。', 'ごうけいでせんごひゃくえんです (gōkei de sen gohyaku en desu)', '합계 1,500엔이에요.', 'total|price|합계|얼마',
      ['Here you are.', 'はい、どうぞ。', '여기요.'], ['Can I pay by card?', 'カードで払えますか？', '카드로 계산할 수 있어요?']),
    T('Which one would you like, chicken or beef?', '鶏肉と牛肉、どちらになさいますか？', 'とりにくとぎゅうにく、どちらになさいますか (toriniku to gyūniku, dochira ni nasaimasu ka)', '치킨과 소고기 중 어느 쪽이요?', 'chicken|beef|치킨|소고기',
      ['Chicken, please.', '鶏肉でお願いします。', '치킨으로 주세요.'], ['Beef, please.', '牛肉でお願いします。', '소고기로 주세요.']),
    T('The restroom is in the back.', 'お手洗いは奥です。', 'おてあらいはおくです (otearai wa oku desu)', '화장실은 안쪽에 있어요.', 'restroom|back|화장실|안',
      ['Thank you. Is there a code?', 'ありがとう。暗証番号は必要ですか？', '고마워요. 비밀번호 필요한가요?'], ['Do you have a trash can?', 'ゴミ箱はありますか？', '쓰레기통 있어요?']),
    T('We are out of stock for that item.', 'その商品は品切れです。', 'そのしょうひんはしなぎれです (sono shōhin wa shinagire desu)', '그 상품은 품절이에요.', 'stock|out|품절|없',
      ['When will it come in?', 'いつ入りますか？', '언제 들어와요?'], ['Is there a similar one?', '似た商品はありますか？', '비슷한 거 있어요?']),
    T('You can pay at the counter over there.', 'あちらのカウンターで払えます。', 'あちらのかうんたーではらえます (achira no kauntā de haraemasu)', '저쪽 카운터에서 계산할 수 있어요.', 'counter|pay|카운터|계산',
      ['Thank you. Do I need to wait?', 'ありがとう。待つ必要がありますか？', '고마워요. 기다려야 해요?'], ['Is that line for the ATM?', 'あの列はATMですか？', '저 줄은 ATM이에요?']),
    T('Do you want chopsticks or a spoon?', 'お箸とスプーン、どちらにしますか？', 'おはしとすぷーん、どちらにしますか (ohashi to supūn, dochira ni shimasu ka)', '젓가락과 숟가락 중 어느 걸 드릴까요?', 'chopsticks|spoon|젓가락|숟가락',
      ['Chopsticks, please.', 'お箸でお願いします。', '젓가락 주세요.'], ['Both, please.', '両方お願いします。', '둘 다 주세요.']),
    T('It is buy one, get one free today.', '今日は一つ買うと一つ無料です。', 'きょうはひとつかうとひとつむりょうです (kyō wa hitotsu kau to hitotsu muryō desu)', '오늘은 하나 사면 하나 더 무료예요.', 'free|one|무료|하나',
      ['Then I will take two.', 'では二つにします。', '그럼 두 개 할게요.'], ['Is it for all drinks?', 'すべての飲み物が対象ですか？', '모든 음료가 대상이에요?']),
    T('Please take a hot drink from the warmer.', 'ホットドリンクは温蔵庫からどうぞ。', 'ほっとどりんくはおんぞうこからどうぞ (hotto dorinku wa onzōko kara dōzo)', '따뜻한 음료는 온장고에서 꺼내세요.', 'drink|hot|음료|따뜻',
      ['Thank you. Which one is sweet?', 'ありがとう。甘いのはどれですか？', '고마워요. 단 거는 뭐예요?'], ['Is it okay to eat here?', 'ここで食べてもいいですか？', '여기서 먹어도 되나요?']),
    T('Have a good day!', 'よい一日を！', 'よいいちにちを (yoi ichinichi o)', '좋은 하루 보내세요!', 'bye|day|안녕|하루',
      ['You too, thank you.', 'そちらも、ありがとう。', '그쪽도요, 감사합니다.'], ['See you tomorrow.', 'また明日。', '내일 봐요.'])
  ];

  E.more.shopping = [
    T('What size are you looking for?', 'どのサイズをお探しですか？', 'どのさいずをおさがしですか (dono saizu o osagashi desu ka)', '어떤 사이즈 찾으세요?', 'size|찾|사이즈',
      ['Medium, please.', 'Mサイズでお願いします。', '미디엄이요.'], ['I am not sure. Could you measure me?', 'よく分かりません。測ってもらえますか？', '잘 모르겠어요. 재 주실 수 있나요?']),
    T('This color suits you well.', 'この色はよくお似合いです。', 'このいろはよくおにあいです (kono iro wa yoku oniai desu)', '이 색 잘 어울리세요.', 'color|suit|색|어울',
      ['Thank you. Do you have it in blue?', 'ありがとう。青はありますか？', '감사합니다. 파란색 있어요?'], ['I prefer a darker color.', 'もっと暗い色がいいです。', '더 어두운 색이 좋아요.']),
    T('Would you like to try it on?', '試着なさいますか？', 'しちゃくなさいますか (shichaku nasaimasu ka)', '입어 보시겠어요?', 'try|fitting|입어|시착',
      ['Yes, please. Where is the fitting room?', 'はい。試着室はどこですか？', '네. 탈의실이 어디예요?'], ['No, I will take it as is.', 'いいえ、このまま買います。', '아니요, 그냥 살게요.']),
    T('It is made of cotton.', '綿でできています。', 'めんでできています (men de dekite imasu)', '면 소재예요.', 'cotton|material|면|소재',
      ['Is it machine washable?', '洗濯機で洗えますか？', '세탁기로 빨 수 있어요?'], ['Does it shrink?', '縮みますか？', '줄어들어요?']),
    T('We have a ten percent discount today.', '今日は十パーセント引きです。', 'きょうはじゅっぱーせんとびきです (kyō wa juppāsento biki desu)', '오늘 10% 할인이에요.', 'discount|sale|할인|세일',
      ['That is nice. I will take two.', 'いいですね。二つ買います。', '좋네요. 두 개 살게요.'], ['Is it for everything?', '全部が対象ですか？', '전부 대상이에요?']),
    T('Would you like it gift wrapped?', 'ギフト包装にしますか？', 'ぎふとほうそうにしますか (gifuto hōsō ni shimasu ka)', '선물 포장 해 드릴까요?', 'gift|wrap|선물|포장',
      ['Yes, please. It is a gift.', 'はい、お願いします。プレゼントなので。', '네, 부탁해요. 선물이에요.'], ['No need, thank you.', '大丈夫です、ありがとう。', '괜찮아요, 감사합니다.']),
    T('The fitting room is full right now.', '試着室は今いっぱいです。', 'しちゃくしつはいまいっぱいです (shichakushitsu wa ima ippai desu)', '탈의실이 지금 꽉 찼어요.', 'fitting|full|탈의실|찼',
      ['That is okay, I will wait.', '大丈夫です、待ちます。', '괜찮아요, 기다릴게요.'], ['How long do you think it will take?', 'どのくらいかかりそうですか？', '얼마나 걸릴 것 같아요?']),
    T('We can order it online for you.', 'オンラインで取り寄せできます。', 'おんらいんでとりよせできます (onrain de toriyose dekimasu)', '온라인으로 주문해 드릴 수 있어요.', 'online|order|온라인|주문',
      ['Yes, please. How long does it take?', 'はい、お願いします。どのくらいかかりますか？', '네, 부탁해요. 얼마나 걸려요?'], ['I will look somewhere else first.', '他の店を先に見てみます。', '다른 데 먼저 볼게요.']),
    T('Do you want a paper bag?', '紙袋はご入用ですか？', 'かみぶくろはごにゅうようですか (kamibukuro wa gonyūyō desu ka)', '종이봉투 필요하세요?', 'bag|종이|봉투',
      ['Yes, please.', 'はい、お願いします。', '네, 부탁해요.'], ['No, I have my own bag.', 'いいえ、自分の袋があります。', '아니요, 제 가방 있어요.']),
    T('This is our most popular item.', 'これが一番人気の商品です。', 'これがいちばんにんきのしょうひんです (kore ga ichiban ninki no shōhin desu)', '이게 가장 인기 있는 상품이에요.', 'popular|인기|상품',
      ['Why is it popular?', 'なぜ人気なんですか？', '왜 인기예요?'], ['Do you have it in another size?', '他のサイズもありますか？', '다른 사이즈도 있어요?']),
    T('Would you like to open a membership?', '会員登録なさいますか？', 'かいいんとうろくなさいますか (kaiin tōroku nasaimasu ka)', '멤버십 가입하시겠어요?', 'member|가입|회원',
      ['What are the benefits?', '特典は何ですか？', '혜택이 뭐예요?'], ['No, maybe next time.', 'いいえ、また今度。', '아니요, 다음에 할게요.']),
    T('The elevator is behind the stairs.', 'エレベーターは階段の後ろです。', 'えれべーたーはかいだんのうしろです (erebētā wa kaidan no ushiro desu)', '엘리베이터는 계단 뒤에 있어요.', 'elevator|stairs|엘리베이터|계단',
      ['Thank you. Where is the cashier?', 'ありがとう。レジはどこですか？', '고마워요. 계산대가 어디예요?'], ['Is there a restroom on this floor?', 'この階にトイレはありますか？', '이 층에 화장실 있어요?']),
    T('Thank you for shopping with us.', 'ご来店ありがとうございました。', 'ごらいてんありがとうございました (goraiten arigatō gozaimashita)', '이용해 주셔서 감사합니다.', 'thanks|shopping|감사|이용',
      ['Thank you. Have a good day.', 'こちらこそ。よい一日を。', '감사합니다. 좋은 하루 보내세요.'], ['I will come again.', 'また来ます。', '또 올게요.'])
  ];

  E.more.directions = [
    T('Go straight and turn left at the corner.', 'まっすぐ行って、角を左に曲がってください。', 'まっすぐいって、かどをひだりにまがってください (massugu itte, kado o hidari ni magatte kudasai)', '직진해서 모퉁이에서 왼쪽으로 도세요.', 'straight|left|corner|직진|왼쪽',
      ['Thank you. Is it far?', 'ありがとう。遠いですか？', '감사합니다. 먼가요?'], ['Is there a landmark?', '目印はありますか？', '눈에 띄는 표지가 있나요?']),
    T('It is about ten minutes on foot.', '歩いて十分くらいです。', 'あるいてじゅっぷんくらいです (aruite juppun kurai desu)', '걸어서 10분 정도예요.', 'minutes|walk|분|걷',
      ['That is fine. Thank you.', '大丈夫です。ありがとう。', '괜찮네요. 감사합니다.'], ['Can I take a bus?', 'バスでも行けますか？', '버스로도 갈 수 있어요?']),
    T('I am sorry, I do not know this area well.', 'すみません、この辺はよく分かりません。', 'すみません、このへんはよくわかりません (sumimasen, kono hen wa yoku wakarimasen)', '죄송해요, 이 근처는 잘 몰라요.', 'know|area|몰라|근처',
      ['That is okay, thank you.', '大丈夫です、ありがとう。', '괜찮아요, 감사합니다.'], ['Could you check on your phone?', '携帯で調べてもらえますか？', '폰으로 찾아봐 주실 수 있나요?']),
    T('Do you mean this street with the yellow sign?', '黄色い看板のあるこの通りですか？', 'きいろいかんばんのあるこのとおりですか (kiiroi kanban no aru kono tōri desu ka)', '노란 간판이 있는 이 길 말씀이세요?', 'street|sign|길|간판',
      ['Yes, exactly.', 'はい、その通りです。', '네, 맞아요.'], ['No, the next one.', 'いいえ、次の通りです。', '아니요, 다음 길이요.']),
    T('You can see the station from here.', 'ここから駅が見えます。', 'ここからえきがみえます (koko kara eki ga miemasu)', '여기서 역이 보여요.', 'station|see|역|보여',
      ['I see it now. Thank you.', '見えました。ありがとう。', '이제 보여요. 감사합니다.'], ['Is that the north exit?', 'あれは北口ですか？', '저게 북쪽 출구예요?']),
    T('Cross the street at the traffic light.', '信号で道を渡ってください。', 'しんごうでみちをわたってください (shingō de michi o watatte kudasai)', '신호등에서 길을 건너세요.', 'cross|light|건너|신호',
      ['Okay. Is there a crosswalk?', 'はい。横断歩道はありますか？', '네. 횡단보도 있어요?'], ['Which side should I go?', 'どちら側に行けばいいですか？', '어느 쪽으로 가야 해요?']),
    T('You are going the wrong way.', '逆の方向に行っていますよ。', 'ぎゃくのほうこうにいっていますよ (gyaku no hōkō ni itte imasu yo)', '반대 방향으로 가고 계세요.', 'wrong|way|반대|방향',
      ['Oh, thank you for telling me.', 'あ、教えてくれてありがとう。', '아, 알려 주셔서 감사합니다.'], ['Then which way should I go?', 'ではどちらに行けばいいですか？', '그럼 어느 쪽으로 가요?']),
    T('There is a taxi stand in front of the station.', '駅の前にタクシー乗り場があります。', 'えきのまえにたくしーのりばがあります (eki no mae ni takushī noriba ga arimasu)', '역 앞에 택시 승강장이 있어요.', 'taxi|stand|택시|승강장',
      ['Thank you. Is it busy now?', 'ありがとう。今混んでいますか？', '감사합니다. 지금 붐비나요?'], ['How much to the airport?', '空港までいくらですか？', '공항까지 얼마예요?']),
    T('The entrance is on the other side of the building.', '入り口は建物の反対側です。', 'いりぐちはたてもののはんたいがわです (iriguchi wa tatemono no hantai gawa desu)', '입구는 건물 반대편에 있어요.', 'entrance|building|입구|건물',
      ['I see. Thank you.', 'なるほど。ありがとう。', '아, 그렇군요. 감사합니다.'], ['Can I go through the building?', '建物の中を通れますか？', '건물 안으로 지나갈 수 있어요?']),
    T('It is next to the coffee shop.', 'コーヒーショップの隣です。', 'こーひーしょっぷのとなりです (kōhī shoppu no tonari desu)', '커피숍 옆에 있어요.', 'next|coffee|옆|커피',
      ['I know that shop. Thank you.', 'その店は知っています。ありがとう。', '그 가게 알아요. 감사합니다.'], ['Is it on the first floor?', '一階ですか？', '1층이에요?']),
    T('Could you show me on the map?', '地図で示してもらえますか？', 'ちずでしめしてもらえますか (chizu de shimeshite moraemasu ka)', '지도에서 표시해 주시겠어요?', 'map|show|지도|표시',
      ['Sure, here is the spot.', 'はい、ここです。', '네, 여기예요.'], ['Can you write the address?', '住所を書いてもらえますか？', '주소를 적어 주실 수 있나요?']),
    T('Have a safe trip.', 'お気をつけて。', 'おきをつけて (oki o tsukete)', '조심히 가세요.', 'safe|trip|조심|여행',
      ['Thank you for your help.', '助けてくれてありがとう。', '도와주셔서 감사합니다.'], ['You too, take care.', 'そちらもお元気で。', '그쪽도 건강하세요.'])
  ];
})();

/* ================= 확장 콘텐츠 (6/n) — 기존 주제 이어가기 풀 (비즈니스 · 스몰토크 · 주식) ================= */
(function () {
  'use strict';
  var E = (window.FT_EXT = window.FT_EXT || {});
  var T = window.FTX.T;
  E.more = E.more || {};

  E.more.business = [
    T('Could you send the proposal by Friday?', '金曜日までに提案書を送ってもらえますか？', 'きんようびまでにていあんしょをおくってもらえますか (kinyōbi made ni teiansho o okutte moraemasu ka)', '금요일까지 제안서를 보내 주시겠어요?', 'proposal|friday|제안서|금요일',
      ['Yes, I will send it by Friday.', 'はい、金曜までに送ります。', '네, 금요일까지 보내겠습니다.'], ['Friday is a little tight. Can we do Monday?', '金曜は少し厳しいです。月曜ではだめですか？', '금요일은 조금 빡빡해요. 월요일은 안 될까요?']),
    T('Let us set up a call next week.', '来週電話会議を設定しましょう。', 'らいしゅうでんわかいぎをせっていしましょう (raishū denwa kaigi o settei shimashō)', '다음 주에 통화 일정을 잡죠.', 'call|next week|통화|다음 주',
      ['Tuesday morning works for me.', '火曜の午前なら大丈夫です。', '화요일 오전이 괜찮아요.'], ['Could you send an invitation?', '招待を送ってもらえますか？', '초대를 보내 주시겠어요?']),
    T('Could you explain the process once more?', '工程をもう一度説明してもらえますか？', 'こうていをもういちどせつめいしてもらえますか (kōtei o mō ichido setsumei shite moraemasu ka)', '공정을 한 번 더 설명해 주시겠어요?', 'process|again|공정|다시',
      ['Sure. First we check the sample.', 'はい。まずサンプルを確認します。', '네. 먼저 샘플을 확인해요.'], ['Which part is the most important?', 'どの部分が一番重要ですか？', '어느 부분이 가장 중요해요?']),
    T('I agree with the direction.', '方向性には賛成です。', 'ほうこうせいにはさんせいです (hōkōsei ni wa sansei desu)', '방향에는 동의해요.', 'agree|direction|동의|방향',
      ['Thank you. Any concerns?', 'ありがとうございます。気になる点は？', '감사합니다. 걱정되는 점 있나요?'], ['I have one small question.', '小さな質問が一つあります。', '작은 질문이 하나 있어요.']),
    T('Let me confirm the numbers before we decide.', '決める前に数字を確認させてください。', 'きめるまえにすうじをかくにんさせてください (kimeru mae ni sūji o kakunin sasete kudasai)', '결정 전에 숫자를 확인할게요.', 'numbers|confirm|숫자|확인',
      ['Of course, take your time.', 'もちろん、ゆっくりどうぞ。', '물론이죠, 천천히 하세요.'], ['I will send the data now.', '今データを送ります。', '지금 데이터 보낼게요.']),
    T('Please keep me updated.', '進捗を教えてください。', 'しんちょくをおしえてください (shinchoku o oshiete kudasai)', '진행 상황을 알려 주세요.', 'update|progress|진행|알려',
      ['I will send an update every Monday.', '毎週月曜に連絡します。', '매주 월요일에 알려 드릴게요.'], ['Should I call instead?', '電話のほうがいいですか？', '전화가 나을까요?']),
    T('We need to finish this by the end of the month.', '今月末までに終わらせる必要があります。', 'こんげつまつまでにおわらせるひつようがあります (kongetsumatsu made ni owaraseru hitsuyō ga arimasu)', '이번 달 말까지 끝내야 해요.', 'finish|month|끝|이번 달',
      ['Is that possible with our team?', '私たちのチームで可能ですか？', '우리 팀으로 가능할까요?'], ['We may need more help.', 'もう少し人手が必要かもしれません。', '사람이 조금 더 필요할 수 있어요.']),
    T('Could you share the file with everyone?', 'ファイルを全員と共有してもらえますか？', 'ふぁいるをぜんいんときょうゆうしてもらえますか (fairu o zenin to kyōyū shite moraemasu ka)', '파일을 모두와 공유해 주시겠어요?', 'file|share|파일|공유',
      ['Yes, I will send the link.', 'はい、リンクを送ります。', '네, 링크 보낼게요.'], ['Which folder should I use?', 'どのフォルダを使えばいいですか？', '어느 폴더에 올리면 돼요?']),
    T('The client asked for a small change.', 'お客様から小さな変更の依頼がありました。', 'おきゃくさまからちいさなへんこうのいらいがありました (okyakusama kara chiisana henkō no irai ga arimashita)', '고객이 작은 변경을 요청했어요.', 'client|change|고객|변경',
      ['What kind of change?', 'どんな変更ですか？', '어떤 변경이에요?'], ['Can we do it without delaying the schedule?', '日程を遅らせずにできますか？', '일정 늦추지 않고 가능해요?']),
    T('Let us summarize this in three points.', 'これを三つにまとめましょう。', 'これをみっつにまとめましょう (kore o mittsu ni matomemashō)', '세 가지로 정리해 봅시다.', 'summarize|points|정리|세',
      ['Good idea. I will take notes.', 'いいですね。メモします。', '좋아요. 메모할게요.'], ['Can you do the summary?', 'まとめてもらえますか？', '정리해 주실 수 있어요?']),
    T('Do you have a few minutes after this?', 'この後少し時間はありますか？', 'このあとすこしじかんはありますか (kono ato sukoshi jikan wa arimasu ka)', '이따 잠깐 시간 있으세요?', 'minutes|after|시간|이따',
      ['Yes, about ten minutes.', 'はい、十分くらいなら。', '네, 10분 정도는요.'], ['Could we talk tomorrow instead?', '代わりに明日話せますか？', '대신 내일 이야기할 수 있어요?']),
    T('Thank you for your quick reply.', '早い返信をありがとうございます。', 'はやいへんしんをありがとうございます (hayai henshin o arigatō gozaimasu)', '빠른 회신 감사합니다.', 'reply|thanks|회신|감사',
      ['You are welcome. Let me know if you need more.', 'どういたしまして。もっと必要なら言ってください。', '천만에요. 더 필요하면 알려 주세요.'], ['I will get back to you tomorrow.', '明日ご返信します。', '내일 다시 연락드릴게요.'])
  ];

  E.more.smalltalk = [
    T('Have you been to this cafe before?', 'このカフェに来たことはありますか？', 'このかふぇにきたことはありますか (kono kafe ni kita koto wa arimasu ka)', '이 카페 와 본 적 있어요?', 'cafe|before|카페|전에',
      ['No, this is my first time.', 'いいえ、初めてです。', '아니요, 처음이에요.'], ['Yes, I come here often.', 'はい、よく来ます。', '네, 자주 와요.']),
    T('What are you drinking?', '何を飲んでいるんですか？', 'なにをのんでいるんですか (nani o nonde iru n desu ka)', '뭐 마시고 있어요?', 'drink|what|뭐|마시',
      ['Iced americano, no sugar.', 'アイスアメリカノ、砂糖なしです。', '아이스 아메리카노, 설탕 없이요.'], ['A warm latte.', '温かいラテです。', '따뜻한 라테예요.']),
    T('The weather is getting warmer lately.', '最近だんだん暖かくなってきましたね。', 'さいきんだんだんあたたかくなってきましたね (saikin dandan atatakaku natte kimashita ne)', '요즘 점점 따뜻해지네요.', 'weather|warm|날씨|따뜻',
      ['Yes, spring is coming.', 'はい、春が来ますね。', '네, 봄이 오네요.'], ['I still feel a little cold.', 'まだ少し寒いです。', '아직 조금 추워요.']),
    T('Do you live near here?', 'この近くに住んでいるんですか？', 'このちかくにすんでいるんですか (kono chikaku ni sunde iru n desu ka)', '이 근처에 사세요?', 'live|near|살아|근처',
      ['I live about ten minutes away.', '十分くらいのところに住んでいます。', '10분 거리에 살아요.'], ['I am just visiting this area.', 'この辺りに来たばかりです。', '이 근처에 잠깐 왔어요.']),
    T('How is your week going?', '今週はどうですか？', 'こんしゅうはどうですか (konshū wa dō desu ka)', '이번 주 어떻게 지내세요?', 'week|how|이번 주|지내',
      ['Busy, but okay.', '忙しいですが、大丈夫です。', '바쁘지만 괜찮아요.'], ['Pretty good, thank you.', 'かなりいいです、ありがとう。', '괜찮아요, 감사합니다.']),
    T('Do you come here to work?', 'ここで仕事をされているんですか？', 'ここでしごとをされているんですか (koko de shigoto o sarete iru n desu ka)', '여기서 일하세요?', 'work|job|일|회사',
      ['Yes, I usually bring my laptop.', 'はい、よくパソコンを持ってきます。', '네, 노트북을 자주 가져와요.'], ['No, just taking a break.', 'いいえ、ただ休憩しています。', '아니요, 그냥 쉬는 중이에요.']),
    T('Do you have any recommendations here?', 'ここでおすすめはありますか？', 'ここでおすすめはありますか (koko de osusume wa arimasu ka)', '여기 추천 메뉴 있어요?', 'recommend|추천',
      ['The cheesecake is good.', 'チーズケーキがおいしいです。', '치즈케이크가 맛있어요.'], ['I always get the same thing.', '私はいつも同じものを頼みます。', '저는 항상 같은 걸 시켜요.']),
    T('That sounds like a nice plan.', 'いい計画ですね。', 'いいけいかくですね (ii keikaku desu ne)', '좋은 계획이네요.', 'plan|좋|계획',
      ['Yes, I am looking forward to it.', 'はい、楽しみにしています。', '네, 기대돼요.'], ['Would you like to join us?', '一緒に行きませんか？', '같이 가실래요?']),
    T('How do you usually get to work?', '普段どうやって通勤していますか？', 'ふだんどうやってつうきんしていますか (fudan dō yatte tsūkin shite imasu ka)', '출근은 보통 어떻게 해요?', 'work|commute|출근|통근',
      ['By subway, about forty minutes.', '地下鉄で四十分くらいです。', '지하철로 40분 정도요.'], ['I drive every day.', '毎日車です。', '매일 차로 가요.']),
    T('It was nice meeting you.', 'お会いできてよかったです。', 'おあいできてよかったです (oaidekite yokatta desu)', '만나서 반가웠어요.', 'meet|nice|만나|반가',
      ['Nice meeting you too.', 'こちらこそ、お会いできてよかったです。', '저도 반가웠어요.'], ['Let us exchange numbers.', '番号を交換しましょう。', '번호 교환해요.']),
    T('Do you like living in this city?', 'この街に住むのは好きですか？', 'このまちにすむのはすきですか (kono machi ni sumu no wa suki desu ka)', '이 도시에 사는 것 좋아하세요?', 'city|live|도시|살',
      ['Yes, it is quiet and convenient.', 'はい、静かで便利です。', '네, 조용하고 편리해요.'], ['It is a little noisy for me.', '私には少し騒がしいです。', '저한테는 조금 시끄러워요.']),
    T('See you next time.', 'また今度お会いしましょう。', 'またこんどおあいしましょう (mata kondo oai shimashō)', '다음에 또 봐요.', 'see|next|또|다음',
      ['See you. Take care.', 'またね。お元気で。', '또 봐요. 건강하세요.'], ['Have a nice day.', 'よい一日を。', '좋은 하루 보내세요.'])
  ];

  E.more.stock = [
    T('Are you interested in the market these days?', '最近、相場に興味がありますか？', 'さいきん、そうばにきょうみがありますか (saikin, sōba ni kyōmi ga arimasu ka)', '요즘 시장에 관심 있으세요?', 'market|stock|시장|주식',
      ['A little. I check it before work.', '少し。出勤前に見ます。', '조금요. 출근 전에 봐요.'], ['Not really. It is too stressful.', 'あまり。ストレスが多いので。', '별로요. 너무 스트레스라서요.']),
    T('Which sector do you follow?', 'どのセクターを見ていますか？', 'どのせくたーをみていますか (dono sekutā o mite imasu ka)', '어떤 섹터를 보세요?', 'sector|분야|섹터',
      ['Mostly batteries and tech.', '主に電池とテクノロジーです。', '주로 배터리와 기술주요.'], ['I look at the whole market.', '市場全体を見ています。', '시장 전체를 봐요.']),
    T('The market was very volatile today.', '今日は市場の変動が大きかったです。', 'きょうはいちばのへんどうがおおきかったです (kyō wa ichiba no hendō ga ōkikatta desu)', '오늘 시장 변동이 컸어요.', 'volatile|market|변동|시장',
      ['Yes, it went up and down all day.', 'はい、一日中上下しました。', '네, 하루 종일 오르내렸어요.'], ['I did not trade today.', '今日は取引しませんでした。', '오늘은 매매 안 했어요.']),
    T('Do you invest for the long term?', '長期で投資していますか？', 'ちょうきでとうししていますか (chōki de tōshi shite imasu ka)', '장기 투자 하세요?', 'invest|long|투자|장기',
      ['Mostly short term, actually.', '実は主に短期です。', '사실 주로 단기예요.'], ['Yes, I hold for years.', 'はい、何年も持ちます。', '네, 몇 년씩 보유해요.']),
    T('How do you decide when to buy?', 'いつ買うかはどう決めていますか？', 'いつかうかはどうきめていますか (itsu kau ka wa dō kimete imasu ka)', '언제 살지 어떻게 정하세요?', 'buy|decide|사|결정',
      ['I watch the volume and the trend.', '出来高とトレンドを見ます。', '거래량과 추세를 봐요.'], ['I wait for a clear signal.', '明確なシグナルを待ちます。', '확실한 신호를 기다려요.']),
    T('Be careful, that stock is very risky.', '気をつけて、その株はリスクが高いです。', 'きをつけて、そのかぶはりすくがたかいです (ki o tsukete, sono kabu wa risuku ga takai desu)', '조심하세요, 그 주식은 위험이 커요.', 'risky|careful|위험|조심',
      ['Thank you. I will be careful.', 'ありがとう。気をつけます。', '감사합니다. 조심할게요.'], ['I know, but I like the company.', '分かっていますが、その会社が好きです。', '알아요, 그런데 그 회사를 좋아해요.']),
    T('Do you read the news before trading?', '売買の前にニュースを読みますか？', 'ばいばいのまえににゅーすをよみますか (baibai no mae ni nyūsu o yomimasu ka)', '매매 전에 뉴스 읽으세요?', 'news|read|뉴스|읽',
      ['Yes, every morning.', 'はい、毎朝。', '네, 매일 아침요.'], ['I only check company reports.', '会社の報告書だけ見ます。', '회사 보고서만 봐요.']),
    T('What do you think about the exchange rate?', '為替はどう思いますか？', 'かわせはどうおもいますか (kawase wa dō omoimasu ka)', '환율은 어떻게 생각하세요?', 'exchange|rate|환율|달러',
      ['It is moving a lot these days.', '最近よく動いています。', '요즘 많이 움직여요.'], ['It affects my company too.', 'うちの会社にも影響します。', '우리 회사에도 영향이 있어요.']),
    T('I lost a little money last month.', '先月少し損をしました。', 'せんげつすこしそんをしました (sengetsu sukoshi son o shimashita)', '지난달에 조금 손해 봤어요.', 'lose|money|손해|잃',
      ['It happens to everyone.', '誰にでもありますよ。', '누구에게나 있는 일이에요.'], ['I hope this month is better.', '今月はよくなるといいですね。', '이번 달은 나으면 좋겠네요.']),
    T('Can you recommend a good book about investing?', '投資のいい本を教えてもらえますか？', 'とうしのいいほんをおしえてもらえますか (tōshi no ii hon o oshiete moraemasu ka)', '투자 관련 좋은 책 추천해 주실 수 있나요?', 'book|recommend|책|추천',
      ['There is one I like a lot.', '好きな本が一つあります。', '제가 좋아하는 책이 하나 있어요.'], ['I mostly read articles.', '主に記事を読みます。', '주로 기사를 읽어요.']),
    T('I usually check the market after dinner.', '普段は夕食の後に相場を確認します。', 'ふだんはゆうしょくのあとにそうばをかくにんします (fudan wa yūshoku no ato ni sōba o kakunin shimasu)', '보통 저녁 먹고 시장을 확인해요.', 'market|check|시장|확인',
      ['That is a good habit.', 'いい習慣ですね。', '좋은 습관이네요.'], ['Do you check it at work too?', '仕事中も見ますか？', '일할 때도 봐요?']),
    T('Let us talk about something else.', '別の話をしましょう。', 'べつのはなしをしましょう (betsu no hanashi o shimashō)', '다른 이야기 하죠.', 'else|talk|다른|이야기',
      ['Good idea. How is your family?', 'いいですね。ご家族はどうですか？', '좋아요. 가족은 어떻게 지내세요?'], ['Sure. What are you watching lately?', 'はい。最近何を見ていますか？', '네. 요즘 뭐 보세요?'])
  ];
})();

/* ================= 확장 콘텐츠 (7/n) — 기존 주제 스크립트 연장 (3~4턴 → 6턴) ================= */
(function () {
  'use strict';
  var E = (window.FT_EXT = window.FT_EXT || {});
  var S = window.FTX.S;
  E.scriptAdd = E.scriptAdd || {};

  E.scriptAdd.airport = [
    S('Next, please put your bag on the belt for security.', '次のかた、かばんをベルトに載せてください。', 'つぎのかた、かばんをべるとにのせてください (tsugi no kata, kaban o beruto ni nosete kudasai)', '다음 분, 가방을 벨트 위에 올려 주세요.',
      ['Okay. Do I need to take out my laptop?', 'はい。パソコンは出す必要がありますか？', '네. 노트북 꺼내야 하나요?'],
      ['Sure. Should I remove my belt too?', 'はい。ベルトも外しますか？', '네. 벨트도 풀어야 해요?']),
    S('Your gate is on the second floor, near the cafe.', 'ゲートは二階、カフェの近くです。', 'げーとはにかい、かふぇのちかくです (gēto wa nikai, kafe no chikaku desu)', '게이트는 2층 카페 근처예요.',
      ['Thank you. When does boarding start?', 'ありがとうございます。搭乗はいつ始まりますか？', '감사합니다. 탑승은 언제 시작해요?'],
      ['Is there a place to charge my phone?', '携帯を充電できる場所はありますか？', '폰 충전할 곳이 있나요?'])
  ];

  E.scriptAdd.hotel = [
    S('Your room number is 705. Here is your key card.', 'お部屋は705号室です。こちらがカードキーです。', 'おへやはななまるごごうしつです。こちらがかーどきーです (oheya wa nanamaru gogōshitsu desu. kochira ga kādokī desu)', '객실은 705호입니다. 카드 키 여기 있습니다.',
      ['Thank you. What time is check-out?', 'ありがとうございます。チェックアウトは何時ですか？', '감사합니다. 체크아웃은 몇 시예요?'],
      ['Could I get two key cards?', 'カードキーを二枚もらえますか？', '카드 키 두 장 받을 수 있을까요?']),
    S('Is there anything else you need for your room?', 'お部屋に必要なものはほかにありますか？', 'おへやにひつようなものはほかにありますか (oheya ni hitsuyō na mono wa hoka ni arimasu ka)', '방에 더 필요한 것 있으세요?',
      ['Could we get an extra pillow?', '枕をもう一つもらえますか？', '베개 하나 더 주시겠어요?'],
      ['Yes, where can I get hot water?', 'はい、お湯はどこでもらえますか？', '네, 뜨거운 물은 어디서 받아요?']),
    S('Enjoy your stay. Please call us if you need anything.', 'ごゆっくりお過ごしください。何かあればお電話ください。', 'ごゆっくりおすごしください。なにかあればおでんわください (goyukkuri osugoshi kudasai. nanika areba odenwa kudasai)', '편히 지내세요. 필요한 게 있으면 전화 주세요.',
      ['We will. Thank you very much.', 'そうします。ありがとうございます。', '그럴게요. 정말 감사합니다.'],
      ['Could you recommend a place for dinner?', '夕食におすすめの場所はありますか？', '저녁 식사할 곳 추천해 주실 수 있나요?'])
  ];

  E.scriptAdd.restaurant = [
    S('Do you have any allergies, or is everything okay?', 'アレルギーがありますか、それとも大丈夫ですか？', 'あれるぎーがありますか、それともだいじょうぶですか (arerugī ga arimasu ka, soretomo daijōbu desu ka)', '알레르기 있으신가요, 아니면 괜찮으세요?',
      ['No allergies. Everything is fine.', 'アレルギーはありません。大丈夫です。', '알레르기 없어요. 괜찮아요.'],
      ['I cannot eat nuts. Is this okay?', 'ナッツが食べられません。これは大丈夫ですか？', '견과류를 못 먹어요. 이건 괜찮나요?']),
    S('Would you like dessert or coffee after your meal?', 'お食事の後にデザートかコーヒーはいかがですか？', 'おしょくじのあとにでざーとかこーひーはいかがですか (oshokuji no ato ni dezāto ka kōhī wa ikaga desu ka)', '식사 후에 디저트나 커피 드릴까요?',
      ['Just coffee, please.', 'コーヒーだけでお願いします。', '커피만 주세요.'],
      ['Could we see the dessert menu?', 'デザートメニューを見せてもらえますか？', '디저트 메뉴 볼 수 있을까요?'])
  ];

  E.scriptAdd.convenience = [
    S('Do you want chopsticks or a spoon with that?', 'お箸かスプーン、どちらにしますか？', 'おはしかすぷーん、どちらにしますか (ohashi ka supūn, dochira ni shimasu ka)', '젓가락과 숟가락 중 어느 걸 드릴까요?',
      ['Chopsticks, please.', 'お箸でお願いします。', '젓가락 주세요.'],
      ['Both, please. We are two people.', '両方お願いします。二人なので。', '둘 다 주세요. 두 명이에요.']),
    S('Would you like a receipt?', 'レシートはご入用ですか？', 'れしーとはごにゅうようですか (reshīto wa gonyūyō desu ka)', '영수증 필요하세요?',
      ['No, thank you.', 'いいえ、大丈夫です。', '아니요, 괜찮아요.'],
      ['Yes, please. I need it for expenses.', 'はい、お願いします。経費で必要なので。', '네, 부탁해요. 경비 처리해야 해서요.']),
    S('The ATM is next to the door.', 'ATMはドアの隣です。', 'えーてぃーえむはどあのとなりです (ētīemu wa doa no tonari desu)', 'ATM은 문 옆에 있어요.',
      ['Thank you. Does it work with foreign cards?', 'ありがとう。外国のカードでも使えますか？', '감사합니다. 외국 카드도 되나요?'],
      ['Is there a fee?', '手数料はかかりますか？', '수수료 있나요?'])
  ];

  E.scriptAdd.shopping = [
    S('Would you like to try it on? The fitting room is over there.', '試着なさいますか？試着室はあちらです。', 'しちゃくなさいますか。しちゃくしつはあちらです (shichaku nasaimasu ka. shichakushitsu wa achira desu)', '입어 보시겠어요? 탈의실은 저쪽이에요.',
      ['Yes, please. I will try this one.', 'はい。これを試着します。', '네. 이거 입어 볼게요.'],
      ['No, but do you have a larger size?', 'いいえ、でも大きいサイズはありますか？', '아니요, 그런데 더 큰 사이즈 있어요?']),
    S('This one is thirty thousand won.', 'こちらは三万ウォンです。', 'こちらはさんまんうぉんです (kochira wa sanman won desu)', '이건 3만 원이에요.',
      ['That is reasonable. I will take it.', '手ごろですね。これにします。', '적당하네요. 이걸로 할게요.'],
      ['Is there a cheaper option?', 'もっと安いのはありますか？', '더 저렴한 것도 있나요?']),
    S('How would you like to pay?', 'お会計はどうなさいますか？', 'おかいけいはどうなさいますか (okaikei wa dō nasaimasu ka)', '결제는 어떻게 하시겠어요?',
      ['By card, please.', 'カードでお願いします。', '카드로 할게요.'],
      ['Can I pay in cash?', '現金でもいいですか？', '현금으로 해도 되나요?'])
  ];

  E.scriptAdd.directions = [
    S('Where are you trying to go?', 'どちらへ行かれますか？', 'どちらへいかれますか (dochira e ikaremasu ka)', '어디로 가시려고요?',
      ['I am looking for the central station.', '中央駅を探しています。', '중앙역을 찾고 있어요.'],
      ['I am looking for this hotel on the map.', '地図のこのホテルを探しています。', '지도에 있는 이 호텔을 찾고 있어요.']),
    S('Walk two blocks and you will see a big sign.', '二ブロック歩くと大きな看板が見えます。', 'にぶろっくあるくとおおきなかんばんがみえます (ni burokku aruku to ōkina kanban ga miemasu)', '두 블록 걷다 보면 큰 간판이 보여요.',
      ['Thank you. Is it on the right side?', 'ありがとう。右側ですか？', '감사합니다. 오른쪽에 있어요?'],
      ['Is it easy to find at night?', '夜でも分かりやすいですか？', '밤에도 찾기 쉬워요?']),
    S('You can also take the bus number seven.', '七番のバスでも行けます。', 'ななばんのばすでもいけます (nanaban no basu demo ikemasu)', '7번 버스로도 갈 수 있어요.',
      ['Where do I get on the bus?', 'バスはどこで乗れますか？', '버스는 어디서 타요?'],
      ['How much is the bus fare?', 'バスの運賃はいくらですか？', '버스 요금은 얼마예요?'])
  ];

  E.scriptAdd.business = [
    S('Could you introduce yourself briefly?', '簡単に自己紹介をお願いできますか？', 'かんたんにじこしょうかいをおねがいできますか (kantan ni jikoshōkai o onegai dekimasu ka)', '간단히 자기소개 부탁드려도 될까요?',
      ['Sure. I am Taesu Lee, an engineer on battery cells.', 'はい。電池セルのエンジニア、イー・テスです。', '네. 배터리 셀 엔지니어 이태수입니다.'],
      ['Of course. I have worked here for twelve years.', 'もちろんです。ここで十二年働いています。', '물론이죠. 여기서 12년 일했어요.']),
    S('What do you think about the timeline?', 'スケジュールについてどう思いますか？', 'すけじゅーるについてどうおもいますか (sukejūru ni tsuite dō omoimasu ka)', '일정에 대해 어떻게 생각하세요?',
      ['It is tight, but we can manage.', '厳しいですが、何とかできます。', '빡빡하지만 해낼 수 있어요.'],
      ['We may need one more week.', 'もう一週間必要かもしれません。', '일주일이 더 필요할 수 있어요.']),
    S('Let us decide the next step today.', '今日、次のステップを決めましょう。', 'きょう、つぎのすてっぷをきめましょう (kyō, tsugi no suteppu o kimemashō)', '오늘 다음 단계를 정합시다.',
      ['I agree. I will send a summary.', '賛成です。まとめを送ります。', '동의해요. 요약 보내 드릴게요.'],
      ['Could we share the tasks first?', 'まず作業を分担できますか？', '먼저 업무를 나눌 수 있을까요?'])
  ];

  E.scriptAdd.smalltalk = [
    S('How was your weekend?', '週末はどうでしたか？', 'しゅうまつはどうでしたか (shūmatsu wa dō deshita ka)', '주말 어땠어요?',
      ['It was relaxing. I stayed home.', 'ゆっくりしました。家にいました。', '편안했어요. 집에 있었어요.'],
      ['Busy. We went to the park with the kids.', '忙しかったです。子どもと公園に行きました。', '바빴어요. 아이들과 공원에 갔어요.']),
    S('Do you have any plans for the holidays?', '連休は何か予定がありますか？', 'れんきゅうはなにかよていがありますか (renkyū wa nanika yotei ga arimasu ka)', '연휴에 계획 있어요?',
      ['We are going to see my parents.', '両親に会いに行きます。', '부모님 뵈러 가요.'],
      ['Nothing yet. Maybe a short trip.', 'まだです。たぶん小旅行です。', '아직요. 짧은 여행일 것 같아요.']),
    S('It was nice talking with you. See you next time.', 'お話しできてよかったです。また今度。', 'おはなしできてよかったです。またこんど (ohanashi dekite yokatta desu. mata kondo)', '이야기 나눠서 좋았어요. 다음에 또 봐요.',
      ['Same here. Take care.', 'こちらこそ。お元気で。', '저도요. 건강하세요.'],
      ['See you. Have a good week.', 'またね。よい一週間を。', '또 봐요. 좋은 한 주 보내세요.'])
  ];

  E.scriptAdd.stock = [
    S('What do you think about the market this week?', '今週の相場はどう思いますか？', 'こんしゅうのそうばはどうおもいますか (konshū no sōba wa dō omoimasu ka)', '이번 주 시장 어떻게 보세요?',
      ['It looks like it is waiting for news.', 'ニュース待ちのようです。', '뉴스를 기다리는 것 같아요.'],
      ['Volume is low, so I am being careful.', '出来高が少ないので慎重にしています。', '거래량이 적어서 조심하고 있어요.']),
    S('Which sector are you watching?', 'どのセクターを見ていますか？', 'どのせくたーをみていますか (dono sekutā o mite imasu ka)', '어떤 섹터 보세요?',
      ['Battery and semiconductor names.', '電池と半導体です。', '배터리와 반도체요.'],
      ['I follow the leading stocks only.', '主導株だけ見ています。', '주도주만 봐요.']),
    S('The market closed a little higher today.', '今日は市場は少し高く終わりました。', 'きょうはいちばはすこしたかくおわりました (kyō wa ichiba wa sukoshi takaku owarimashita)', '오늘 시장은 조금 올라 마감했어요.',
      ['I saw that. My stocks were flat.', '見ました。私の株は変わらなかったです。', '봤어요. 제 종목은 보합이었어요.'],
      ['Do you think it will continue tomorrow?', '明日も続くと思いますか？', '내일도 이어질까요?'])
  ];
})();

/* ================= 확장 콘텐츠 (8/n) — 키즈 모드 (6코스 24문장 → 10코스 72문장) ================= */
(function () {
  'use strict';
  var E = (window.FT_EXT = window.FT_EXT || {});
  function K(id, em, en, ja, jaR, kr) { return { id: id, em: em, en: en, ja: ja, jaR: jaR, kr: kr }; }

  E.kids = (E.kids || []).concat([
    { id: 'hello', items: [
      K('nice', '🤝', 'Nice to meet you!', 'はじめまして', 'はじめまして (hajimemashite)', '만나서 반가워!'),
      K('night', '🌙', 'Good night!', 'おやすみ', 'おやすみ (oyasumi)', '잘 자!'),
      K('howareyou', '😊', 'How are you?', 'げんき？', 'げんき？ (genki?)', '잘 지내?'),
      K('seeyou', '👋', 'See you later!', 'またね', 'またね (mata ne)', '또 봐!')
    ] },
    { id: 'animals', items: [
      K('fish', '🐟', 'It is a fish!', 'さかなだよ', 'さかなだよ (sakana da yo)', '물고기야!'),
      K('bear', '🐻', 'It is a bear!', 'くまだよ', 'くまだよ (kuma da yo)', '곰이야!'),
      K('elephant', '🐘', 'It is an elephant!', 'ぞうだよ', 'ぞうだよ (zō da yo)', '코끼리야!'),
      K('lion', '🦁', 'It is a lion!', 'らいおんだよ', 'らいおんだよ (raion da yo)', '사자야!')
    ] },
    { id: 'fruits', items: [
      K('orange', '🍊', 'It is an orange!', 'オレンジだよ', 'おれんじだよ (orenji da yo)', '오렌지야!'),
      K('watermelon', '🍉', 'It is a watermelon!', 'すいかだよ', 'すいかだよ (suika da yo)', '수박이야!')
    ] },
    { id: 'colors', items: [
      K('black', '⚫', 'It is black!', 'くろだよ', 'くろだよ (kuro da yo)', '검은색이야!'),
      K('white', '⚪', 'It is white!', 'しろだよ', 'しろだよ (shiro da yo)', '흰색이야!'),
      K('pink', '🩷', 'It is pink!', 'ピンクだよ', 'ぴんくだよ (pinku da yo)', '분홍색이야!'),
      K('purple', '🟣', 'It is purple!', 'むらさきだよ', 'むらさきだよ (murasaki da yo)', '보라색이야!')
    ] },
    { id: 'food', items: [
      K('egg', '🥚', 'It is an egg!', 'たまごだよ', 'たまごだよ (tamago da yo)', '달걀이야!'),
      K('water', '💧', 'This is water!', 'みずだよ', 'みずだよ (mizu da yo)', '물이야!'),
      K('cake', '🍰', 'It is cake!', 'けーきだよ', 'けーきだよ (kēki da yo)', '케이크야!'),
      K('noodles', '🍜', 'It is noodles!', 'めんだよ', 'めんだよ (men da yo)', '국수야!')
    ] },
    { id: 'feelings', items: [
      K('angry', '😠', 'I am angry.', 'おこってる', 'おこってる (okotteru)', '화났어.'),
      K('hungry', '😋', 'I am hungry!', 'おなかすいた', 'おなかすいた (onaka suita)', '배고파!')
    ] },
    { id: 'numbers', name: '숫자', emoji: '🔢', items: [
      K('one', '1️⃣', 'One!', 'いち', 'いち (ichi)', '하나!'),
      K('two', '2️⃣', 'Two!', 'に', 'に (ni)', '둘!'),
      K('three', '3️⃣', 'Three!', 'さん', 'さん (san)', '셋!'),
      K('four', '4️⃣', 'Four!', 'よん', 'よん (yon)', '넷!'),
      K('five', '5️⃣', 'Five!', 'ご', 'ご (go)', '다섯!'),
      K('six', '6️⃣', 'Six!', 'ろく', 'ろく (roku)', '여섯!'),
      K('seven', '7️⃣', 'Seven!', 'なな', 'なな (nana)', '일곱!'),
      K('ten', '🔟', 'Ten!', 'じゅう', 'じゅう (jū)', '열!')
    ] },
    { id: 'play', name: '놀이', emoji: '🎠', items: [
      K('ball', '⚽', 'Let us play ball!', 'ぼーるであそぼう', 'ぼーるであそぼう (bōru de asobō)', '공놀이 하자!'),
      K('slide', '🛝', 'I like the slide!', 'すべりだいがすき', 'すべりだいがすき (suberidai ga suki)', '미끄럼틀 좋아해!'),
      K('swing', '🎢', 'Push me, please!', 'おして', 'おして (oshite)', '밀어 줘!'),
      K('bike', '🚲', 'I can ride a bike!', 'じてんしゃにのれるよ', 'じてんしゃにのれるよ (jitensha ni noreru yo)', '자전거 탈 수 있어!'),
      K('hide', '🙈', 'Let us play hide-and-seek!', 'かくれんぼしよう', 'かくれんぼしよう (kakurenbo shiyō)', '숨바꼭질 하자!'),
      K('tag', '🏃', 'Catch me!', 'つかまえて', 'つかまえて (tsukamaete)', '잡아 봐!'),
      K('blocks', '🧱', 'Let us build a tower!', 'つみきでたかくしよう', 'つみきでたかくしよう (tsumiki de takaku shiyō)', '블록으로 높이 쌓자!'),
      K('drawing', '🖍️', 'I am drawing a fox.', 'きつねをかいてる', 'きつねをかいてる (kitsune o kaiteru)', '여우 그리고 있어.')
    ] },
    { id: 'weather', name: '날씨', emoji: '☀️', items: [
      K('sunny', '☀️', 'It is sunny!', 'はれだよ', 'はれだよ (hare da yo)', '맑아!'),
      K('rainy', '🌧️', 'It is raining!', 'あめがふってる', 'あめがふってる (ame ga futteru)', '비 와!'),
      K('snowy', '❄️', 'It is snowing!', 'ゆきがふってる', 'ゆきがふってる (yuki ga futteru)', '눈 와!'),
      K('windy', '💨', 'It is windy!', 'かぜがつよい', 'かぜがつよい (kaze ga tsuyoi)', '바람이 세!'),
      K('cloudy', '☁️', 'It is cloudy.', 'くもりだよ', 'くもりだよ (kumori da yo)', '흐려.'),
      K('rainbow', '🌈', 'Look, a rainbow!', 'にじだ！', 'にじだ (niji da)', '무지개다!')
    ] },
    { id: 'family', name: '가족', emoji: '👨‍👩‍👧', items: [
      K('mom', '👩', 'This is my mom.', 'これはママだよ', 'これはまま (kore wa mama)', '이건 우리 엄마야.'),
      K('dad', '👨', 'This is my dad.', 'これはパパだよ', 'これはぱぱ (kore wa papa)', '이건 우리 아빠야.'),
      K('sister', '👧', 'She is my sister.', 'おねえちゃんだよ', 'おねえちゃんだよ (onēchan da yo)', '언니야.'),
      K('brother', '👦', 'He is my brother.', 'おにいちゃんだよ', 'おにいちゃんだよ (onīchan da yo)', '형이야.'),
      K('grandma', '👵', 'I love my grandma.', 'おばあちゃんがすき', 'おばあちゃんがすき (obāchan ga suki)', '할머니 좋아해.'),
      K('grandpa', '👴', 'I love my grandpa.', 'おじいちゃんがすき', 'おじいちゃんがすき (ojīchan ga suki)', '할아버지 좋아해.')
    ] }
  ]);
})();

/* ================= 확장 콘텐츠 (9/n) — 내장 대화 엔진 풀 (turns +20 / generic +8 / scene +10, 영어·일본어) ================= */
(function () {
  'use strict';
  var E = (window.FT_EXT = window.FT_EXT || {});
  E.demo = E.demo || {};

  E.demo.en = {
    turns: [
      { k: ['morning', 'wake', 'early', '아침', '일찍', '일어나'],
        t: 'I am not a morning person either. What time do you usually wake up?',
        kr: '저도 아침형은 아니에요. 보통 몇 시에 일어나세요?',
        h: [['Around six thirty.', '여섯 시 반쯤이에요.', 'b'], ['Usually after seven.', '보통 일곱 시 넘어서요.', 'b']] },
      { k: ['traffic', 'commute', 'subway', 'bus', '교통', '출근', '막히'],
        t: 'The traffic near the office is terrible in the morning. How do you commute?',
        kr: '아침에 회사 근처 교통이 정말 심해요. 어떻게 통근하세요?',
        h: [['I take the subway.', '지하철을 타요.', 'b'], ['I drive, but it takes an hour.', '운전하는데 한 시간 걸려요.', 'm']] },
      { k: ['price', 'expensive', 'cheap', 'cost', '가격', '비싸', '싸'],
        t: 'Prices have gone up a lot this year. Do you feel it too?',
        kr: '올해 물가가 많이 올랐어요. 체감되세요?',
        h: [['Yes, especially food.', '네, 특히 먹거리가요.', 'b'], ['Definitely. Eating out costs much more.', '그럼요. 외식비가 훨씬 비싸졌어요.', 'm']] },
      { k: ['homework', 'study', 'kids study', '숙제', '공부', '아이 공부'],
        t: 'Do you help your kids with homework?',
        kr: '아이들 숙제를 도와주세요?',
        h: [['A little, mostly reading.', '조금요, 주로 책 읽기요.', 'b'], ['My wife does most of it.', '주로 아내가 해요.', 'b']] },
      { k: ['company', 'change job', 'career', '회사', '이직', '직장'],
        t: 'Many people around me are thinking about changing jobs. How about you?',
        kr: '주변에 이직을 고민하는 사람이 많아요. 요즘 어떠세요?',
        h: [['I am happy where I am.', '지금 회사에 만족해요.', 'b'], ['I think about it sometimes.', '가끔 생각해요.', 'm']] },
      { k: ['dinner', 'invite', 'together', '저녁', '초대', '같이'],
        t: 'Would you like to have dinner together sometime?',
        kr: '언제 같이 저녁 먹어요?',
        h: [['I would love to.', '좋아요.', 'b'], ['Next week would work for me.', '다음 주가 괜찮아요.', 'm']] },
      { k: ['parking', 'car', 'drive', '주차', '차', '운전'],
        t: 'Parking in this area is hard. Do you drive to work every day?',
        kr: '이 근처는 주차가 어려워요. 매일 운전해서 출근하세요?',
        h: [['Yes, but I leave early.', '네, 그런데 일찍 나와요.', 'b'], ['No, I gave up driving last year.', '아니요, 작년에 운전은 그만뒀어요.', 'm']] },
      { k: ['visa', 'abroad', 'passport', '비자', '해외', '여권'],
        t: 'Have you ever traveled abroad with your family?',
        kr: '가족과 해외여행 가 본 적 있어요?',
        h: [['Yes, we went to Japan last year.', '네, 작년에 일본에 갔어요.', 'b'], ['Not yet. We are planning one.', '아직요. 계획 중이에요.', 'm']] },
      { k: ['neighbor', 'noise', 'apartment', '이웃', '소리', '아파트'],
        t: 'How are your neighbors? Ours are very quiet.',
        kr: '이웃은 어때요? 저희 옆집은 아주 조용해요.',
        h: [['Ours are kind but a bit noisy.', '친절한데 조금 시끄러워요.', 'm'], ['We rarely see each other.', '서로 잘 안 봐요.', 'b']] },
      { k: ['move', 'house', 'apartment new', '이사', '집', '새 집'],
        t: 'Are you thinking about moving to a new place?',
        kr: '새 집으로 이사 생각하세요?',
        h: [['Maybe next year, for the kids.', '내년쯤, 아이들 때문에요.', 'm'], ['No, we like it here.', '아니요, 여기가 좋아요.', 'b']] },
      { k: ['pet', 'dog', 'cat', '반려', '강아지', '고양이'],
        t: 'Do you have any pets at home?',
        kr: '집에서 반려동물 키우세요?',
        h: [['We have a small dog.', '작은 개 한 마리 키워요.', 'b'], ['No, my kids want a cat though.', '아니요, 아이들은 고양이를 원해요.', 'm']] },
      { k: ['sport', 'soccer', 'baseball', 'game watch', '운동', '축구', '야구'],
        t: 'Do you follow any sports?',
        kr: '무슨 스포츠 보세요?',
        h: [['Baseball, when I have time.', '시간 되면 야구요.', 'b'], ['I like watching soccer with friends.', '친구들과 축구 보는 걸 좋아해요.', 'm']] },
      { k: ['youtube', 'video', 'watch', '유튜브', '영상', '구독'],
        t: 'What kind of videos do you watch these days?',
        kr: '요즘 어떤 영상 보세요?',
        h: [['Mostly short cooking videos.', '주로 짧은 요리 영상이요.', 'b'], ['Business and market news.', '경제·시장 뉴스요.', 'm']] },
      { k: ['budget', 'save money', 'spending', '예산', '저축', '소비'],
        t: 'Do you keep a budget for your family?',
        kr: '가족 예산을 정해서 쓰세요?',
        h: [['Yes, mostly for food and trips.', '네, 주로 식비와 여행에요.', 'm'], ['Not really, we just save first.', '딱히요, 저축을 먼저 해요.', 'm']] },
      { k: ['birthday', 'party', 'celebrate', '생일', '파티', '축하'],
        t: 'How do you usually celebrate birthdays in your family?',
        kr: '가족 생일은 보통 어떻게 챙기세요?',
        h: [['We have a small cake at home.', '집에서 작은 케이크로 해요.', 'b'], ['We go out for dinner together.', '같이 외식해요.', 'b']] },
      { k: ['housework', 'clean', 'laundry', '집안일', '청소', '빨래'],
        t: 'Who does most of the housework at your home?',
        kr: '집안일은 주로 누가 하세요?',
        h: [['We share it.', '같이 나눠 해요.', 'b'], ['My wife does more than me.', '아내가 저보다 많이 해요.', 'm']] },
      { k: ['friend', 'meet', 'coffee', '친구', '만나', '커피'],
        t: 'Do you meet your friends often?',
        kr: '친구들을 자주 만나세요?',
        h: [['About once a month.', '한 달에 한 번쯤요.', 'b'], ['Less than before, but we text.', '예전보다 적지만 메시지는 해요.', 'm']] },
      { k: ['umbrella', 'forecast', 'rainy season', '우산', '장마', '예보'],
        t: 'They say it will rain all week. Do you carry an umbrella every day?',
        kr: '이번 주 내내 비가 온대요. 우산 매일 챙기세요?',
        h: [['Yes, I keep one at the office.', '네, 회사에 하나 둬요.', 'b'], ['I usually forget it.', '보통 잊어버려요.', 'b']] },
      { k: ['cold', 'doctor', 'medicine', 'sick', '감기', '병원', '약'],
        t: 'A lot of people have colds now. Are you okay?',
        kr: '요즘 감기가 유행이에요. 괜찮으세요?',
        h: [['I had a cold last week.', '지난주에 감기 걸렸어요.', 'b'], ['I am fine, just a little tired.', '괜찮아요, 조금 피곤할 뿐이에요.', 'm']] },
      { k: ['goal', 'this year', 'plan next', '목표', '올해', '계획'],
        t: 'Do you have any goals for this year?',
        kr: '올해 목표 있어요?',
        h: [['I want to speak English better.', '영어를 더 잘하고 싶어요.', 'b'], ['I am trying to exercise every day.', '매일 운동하려고 해요.', 'm']] }
    ],
    generic: [
      { t: 'Oh, really? Tell me a little more.', kr: '아, 정말요? 조금만 더 말해 주세요.',
        h: [['Sure. Here is what happened.', '네. 이랬어요.', 'b'], ['It is a little complicated.', '조금 복잡해요.', 'm']] },
      { t: 'I did not know that. That is interesting.', kr: '몰랐어요. 흥미롭네요.',
        h: [['I was surprised too.', '저도 놀랐어요.', 'b'], ['I learned it recently.', '최근에 알았어요.', 'b']] },
      { t: 'How did that make you feel?', kr: '그때 기분이 어땠어요?',
        h: [['I felt relieved.', '안심됐어요.', 'b'], ['Honestly, I was a little worried.', '솔직히 조금 걱정했어요.', 'm']] },
      { t: 'That sounds like a lot of work. Was it hard?', kr: '일이 많았겠네요. 힘들었어요?',
        h: [['It was, but I learned a lot.', '힘들었지만 많이 배웠어요.', 'm'], ['Not too bad, actually.', '사실 그렇게 힘들지 않았어요.', 'm']] },
      { t: 'What would you do differently next time?', kr: '다음엔 어떻게 다르게 하시겠어요?',
        h: [['I would start earlier.', '더 일찍 시작할 거예요.', 'b'], ['I would ask for help first.', '먼저 도움을 요청할 거예요.', 'm']] },
      { t: 'Do you do that often, or was it the first time?', kr: '자주 하는 일이에요, 처음이에요?',
        h: [['It was my first time.', '처음이었어요.', 'b'], ['I do it almost every week.', '거의 매주 해요.', 'b']] },
      { t: 'That is a good point. What happened after that?', kr: '좋은 지적이에요. 그다음엔 어떻게 됐어요?',
        h: [['We solved it the next day.', '다음 날 해결했어요.', 'b'], ['Nothing yet, we are still thinking.', '아직요, 아직 고민 중이에요.', 'm']] },
      { t: 'Thanks for sharing that with me.', kr: '이야기해 줘서 고마워요.',
        h: [['Thank you for listening.', '들어 줘서 고마워요.', 'b'], ['I am glad I could tell you.', '말할 수 있어서 좋았어요.', 'm']] }
    ],
    scene: [
      { t: 'I can check that for you right now.', kr: '지금 바로 확인해 드릴게요.',
        h: [['Thank you, that helps.', '감사합니다, 도움이 돼요.', 'b'], ['Please take your time.', '천천히 하세요.', 'b']] },
      { t: 'Would you like me to explain the options?', kr: '선택지를 설명해 드릴까요?',
        h: [['Yes, please. I am not sure.', '네, 부탁해요. 잘 모르겠어요.', 'b'], ['Just the cheapest one, please.', '가장 싼 것만 알려 주세요.', 'm']] },
      { t: 'I am sorry, we do not have that today.', kr: '죄송합니다, 오늘은 그게 없어요.',
        h: [['That is okay. What do you have?', '괜찮아요. 뭐가 있어요?', 'b'], ['When will it be available?', '언제쯤 구할 수 있어요?', 'm']] },
      { t: 'Could you wait just a moment?', kr: '잠시만 기다려 주시겠어요?',
        h: [['Sure, no problem.', '네, 괜찮아요.', 'b'], ['I am not in a hurry.', '급하지 않아요.', 'b']] },
      { t: 'This is the last one we have.', kr: '이게 마지막 재고예요.',
        h: [['Then I will take it.', '그럼 이걸로 할게요.', 'b'], ['Can I reserve it for tomorrow?', '내일 찾으러 와도 되나요?', 'm']] },
      { t: 'Would you like to add anything else?', kr: '더 추가하실 건가요?',
        h: [['No, that is all.', '아니요, 그게 다예요.', 'b'], ['Yes, one more of these.', '네, 이거 하나 더요.', 'b']] },
      { t: 'Please sign here when you are ready.', kr: '준비되시면 여기 서명해 주세요.',
        h: [['Okay, here you go.', '네, 여기요.', 'b'], ['Could you show me where?', '어디에 하는지 알려 주시겠어요?', 'm']] },
      { t: 'It will be ready in about ten minutes.', kr: '10분쯤이면 준비돼요.',
        h: [['Great, I will wait here.', '좋아요, 여기서 기다릴게요.', 'b'], ['Where should I wait?', '어디서 기다리면 돼요?', 'b']] },
      { t: 'Is there anything I can help you with?', kr: '도와드릴 게 있을까요?',
        h: [['I am just looking, thank you.', '그냥 구경 중이에요, 감사합니다.', 'b'], ['Yes, could you show me this one?', '네, 이거 보여 주시겠어요?', 'm']] },
      { t: 'Have a good day. Please come again.', kr: '좋은 하루 보내세요. 또 오세요.',
        h: [['Thank you, I will.', '감사합니다, 그럴게요.', 'b'], ['See you next week.', '다음 주에 봐요.', 'b']] }
    ]
  };

  E.demo.ja = {
    turns: [
      { k: ['morning', 'wake', 'early', '아침', '일찍', '일어나'],
        t: '私も朝は苦手です。普段は何時に起きますか？',
        kr: '저도 아침은 어려워요. 보통 몇 시에 일어나세요?',
        r: 'わたしもあさはにがてです。ふだんはなんじにおきますか (watashi mo asa wa nigate desu. fudan wa nanji ni okimasu ka)',
        h: [['六時半ごろです。', '여섯 시 반쯤이에요.', 'b'], ['たいてい七時を過ぎてからです。', '보통 일곱 시 넘어서요.', 'b']] },
      { k: ['traffic', 'commute', 'subway', 'bus', '교통', '출근', '막히'],
        t: '朝は会社の近くがとても混みますね。どうやって通勤していますか？',
        kr: '아침에 회사 근처가 정말 붐비죠. 어떻게 통근하세요?',
        r: 'あさはかいしゃのちかくがとてもこみますね。どうやってつうきんしていますか (asa wa kaisha no chikaku ga totemo komimasu ne. dō yatte tsūkin shite imasu ka)',
        h: [['地下鉄に乗ります。', '지하철을 타요.', 'b'], ['車ですが、一時間かかります。', '운전하는데 한 시간 걸려요.', 'm']] },
      { k: ['price', 'expensive', 'cheap', 'cost', '가격', '비싸', '싸'],
        t: '今年は物価がかなり上がりましたね。実感しますか？',
        kr: '올해 물가가 많이 올랐어요. 체감되세요?',
        r: 'ことしはぶっかがかなりあがりましたね。じっかんしますか (kotoshi wa bukka ga kanari agarimashita ne. jikkan shimasu ka)',
        h: [['はい、特に食べ物です。', '네, 특히 먹거리가요.', 'b'], ['外食がずっと高くなりました。', '외식이 훨씬 비싸졌어요.', 'm']] },
      { k: ['homework', 'study', 'kids study', '숙제', '공부', '아이 공부'],
        t: 'お子さんの宿題は手伝いますか？',
        kr: '아이들 숙제를 도와주세요?',
        r: 'おこさんのしゅくだいはてつだいますか (okosan no shukudai wa tetsudaimasu ka)',
        h: [['少しだけ、主に音読です。', '조금요, 주로 소리 내어 읽기요.', 'b'], ['たいてい妻がやっています。', '주로 아내가 해요.', 'b']] },
      { k: ['company', 'change job', 'career', '회사', '이직', '직장'],
        t: '周りに転職を考えている人が多いです。あなたはどうですか？',
        kr: '주변에 이직을 고민하는 사람이 많아요. 요즘 어떠세요?',
        r: 'まわりにてんしょくをかんがえているひとがおおいです。あなたはどうですか (mawari ni tenshoku o kangaete iru hito ga ōi desu. anata wa dō desu ka)',
        h: [['今の会社に満足しています。', '지금 회사에 만족해요.', 'b'], ['ときどき考えます。', '가끔 생각해요.', 'm']] },
      { k: ['dinner', 'invite', 'together', '저녁', '초대', '같이'],
        t: '今度一緒に夕食を食べませんか？',
        kr: '언제 같이 저녁 먹어요?',
        r: 'こんどいっしょにゆうしょくをたべませんか (kondo issho ni yūshoku o tabemasen ka)',
        h: [['ぜひお願いします。', '좋아요.', 'b'], ['来週なら大丈夫です。', '다음 주가 괜찮아요.', 'm']] },
      { k: ['parking', 'car', 'drive', '주차', '차', '운전'],
        t: 'この辺りは駐車が大変ですね。毎日車で通勤していますか？',
        kr: '이 근처는 주차가 어려워요. 매일 운전해서 출근하세요?',
        r: 'このあたりはちゅうしゃがたいへんですね。まいにちくるまでつうきんしていますか (kono atari wa chūsha ga taihen desu ne. mainichi kuruma de tsūkin shite imasu ka)',
        h: [['はい、でも早く出ます。', '네, 그런데 일찍 나와요.', 'b'], ['いいえ、去年から車をやめました。', '아니요, 작년부터 운전은 그만뒀어요.', 'm']] },
      { k: ['visa', 'abroad', 'passport', '비자', '해외', '여권'],
        t: 'ご家族で海外へ行ったことはありますか？',
        kr: '가족과 해외여행 가 본 적 있어요?',
        r: 'ごかぞくでかいがいへいったことはありますか (gokazoku de kaigai e itta koto wa arimasu ka)',
        h: [['はい、去年日本へ行きました。', '네, 작년에 일본에 갔어요.', 'b'], ['まだです。計画中です。', '아직요. 계획 중이에요.', 'm']] },
      { k: ['neighbor', 'noise', 'apartment', '이웃', '소리', '아파트'],
        t: 'ご近所の方はどんな方ですか？うちはとても静かです。',
        kr: '이웃은 어때요? 저희 쪽은 아주 조용해요.',
        r: 'ごきんじょのかたはどんなかたですか。うちはとてもしずかです (gokinjo no kata wa donna kata desu ka. uchi wa totemo shizuka desu)',
        h: [['親切ですが、少しうるさいです。', '친절한데 조금 시끄러워요.', 'm'], ['ほとんど会いません。', '서로 잘 안 봐요.', 'b']] },
      { k: ['move', 'house', 'apartment new', '이사', '집', '새 집'],
        t: '新しい家に引っ越すことを考えていますか？',
        kr: '새 집으로 이사 생각하세요?',
        r: 'あたらしいいえにひっこすことをかんがえていますか (atarashii ie ni hikkosu koto o kangaete imasu ka)',
        h: [['来年、子どものために考えています。', '내년쯤, 아이들 때문에요.', 'm'], ['いいえ、ここが気に入っています。', '아니요, 여기가 좋아요.', 'b']] },
      { k: ['pet', 'dog', 'cat', '반려', '강아지', '고양이'],
        t: '家でペットを飼っていますか？',
        kr: '집에서 반려동물 키우세요?',
        r: 'いえでぺっとをかっていますか (ie de petto o katte imasu ka)',
        h: [['小さい犬を一匹飼っています。', '작은 개 한 마리 키워요.', 'b'], ['いいえ、子どもは猫がほしいようです。', '아니요, 아이들은 고양이를 원해요.', 'm']] },
      { k: ['sport', 'soccer', 'baseball', 'game watch', '운동', '축구', '야구'],
        t: '何かスポーツを見ますか？',
        kr: '무슨 스포츠 보세요?',
        r: 'なにかすぽーつをみますか (nanika supōtsu o mimasu ka)',
        h: [['時間があれば野球です。', '시간 되면 야구요.', 'b'], ['友だちとサッカーを見るのが好きです。', '친구들과 축구 보는 걸 좋아해요.', 'm']] },
      { k: ['youtube', 'video', 'watch', '유튜브', '영상', '구독'],
        t: '最近はどんな動画を見ますか？',
        kr: '요즘 어떤 영상 보세요?',
        r: 'さいきんはどんなどうがをみますか (saikin wa donna dōga o mimasu ka)',
        h: [['短い料理の動画が多いです。', '주로 짧은 요리 영상이에요.', 'b'], ['経済や市場のニュースです。', '경제·시장 뉴스요.', 'm']] },
      { k: ['budget', 'save money', 'spending', '예산', '저축', '소비'],
        t: 'ご家庭で予算を決めて使っていますか？',
        kr: '가족 예산을 정해서 쓰세요?',
        r: 'ごかていでよさんをきめてつかっていますか (gokatei de yosan o kimete tsukatte imasu ka)',
        h: [['はい、主に食費と旅行です。', '네, 주로 식비와 여행이에요.', 'm'], ['特に。まず貯金します。', '딱히요. 저축을 먼저 해요.', 'm']] },
      { k: ['birthday', 'party', 'celebrate', '생일', '파티', '축하'],
        t: 'ご家族の誕生日はどうお祝いしますか？',
        kr: '가족 생일은 보통 어떻게 챙기세요?',
        r: 'ごかぞくのたんじょうびはどうおいわいしますか (gokazoku no tanjōbi wa dō oiwai shimasu ka)',
        h: [['家で小さいケーキで祝います。', '집에서 작은 케이크로 해요.', 'b'], ['みんなで外食します。', '같이 외식해요.', 'b']] },
      { k: ['housework', 'clean', 'laundry', '집안일', '청소', '빨래'],
        t: '家事は主にどなたがしますか？',
        kr: '집안일은 주로 누가 하세요?',
        r: 'かじはおもにどなたがしますか (kaji wa omoni donata ga shimasu ka)',
        h: [['二人で分担しています。', '같이 나눠 해요.', 'b'], ['妻のほうが多くやっています。', '아내가 저보다 많이 해요.', 'm']] },
      { k: ['friend', 'meet', 'coffee', '친구', '만나', '커피'],
        t: '友だちとはよく会いますか？',
        kr: '친구들을 자주 만나세요?',
        r: 'ともだちとはよくあいますか (tomodachi to wa yoku aimasu ka)',
        h: [['月に一度くらいです。', '한 달에 한 번쯤이요.', 'b'], ['前より少ないですが、連絡はします。', '예전보다 적지만 연락은 해요.', 'm']] },
      { k: ['umbrella', 'forecast', 'rainy season', '우산', '장마', '예보'],
        t: '今週はずっと雨だそうですね。毎日傘を持ち歩きますか？',
        kr: '이번 주 내내 비가 온대요. 우산 매일 챙기세요?',
        r: 'こんしゅうはずっとあめだそうですね。まいにちかさをもちあるきますか (konshū wa zutto ame da sō desu ne. mainichi kasa o mochiarukimasu ka)',
        h: [['はい、会社に一本置いています。', '네, 회사에 하나 둬요.', 'b'], ['たいてい忘れます。', '보통 잊어버려요.', 'b']] },
      { k: ['cold', 'doctor', 'medicine', 'sick', '감기', '병원', '약'],
        t: '今、風邪が流行っていますね。大丈夫ですか？',
        kr: '요즘 감기가 유행이에요. 괜찮으세요?',
        r: 'いま、かぜがはやっていますね。だいじょうぶですか (ima, kaze ga hayatte imasu ne. daijōbu desu ka)',
        h: [['先週風邪をひきました。', '지난주에 감기 걸렸어요.', 'b'], ['大丈夫です、少し疲れているだけです。', '괜찮아요, 조금 피곤할 뿐이에요.', 'm']] },
      { k: ['goal', 'this year', 'plan next', '목표', '올해', '계획'],
        t: '今年の目標はありますか？',
        kr: '올해 목표 있어요?',
        r: 'ことしのもくひょうはありますか (kotoshi no mokuhyō wa arimasu ka)',
        h: [['日本語をもっと上手になりたいです。', '일본어를 더 잘하고 싶어요.', 'b'], ['毎日運動しようとしています。', '매일 운동하려고 해요.', 'm']] }
    ],
    generic: [
      { t: 'そうなんですか。もう少し詳しく教えてください。', kr: '아, 정말요? 조금만 더 말해 주세요.',
        r: 'そうなんですか。もうすこしくわしくおしえてください (sō nan desu ka. mō sukoshi kuwashiku oshiete kudasai)',
        h: [['はい、こういうことでした。', '네, 이랬어요.', 'b'], ['少し複雑な話です。', '조금 복잡한 이야기예요.', 'm']] },
      { t: 'それは知りませんでした。面白いですね。', kr: '몰랐어요. 흥미롭네요.',
        r: 'それはしりませんでした。おもしろいですね (sore wa shirimasen deshita. omoshiroi desu ne)',
        h: [['私も驚きました。', '저도 놀랐어요.', 'b'], ['最近知ったんです。', '최근에 알았어요.', 'b']] },
      { t: 'そのときどう感じましたか？', kr: '그때 기분이 어땠어요?',
        r: 'そのときどうかんじましたか (sono toki dō kanjimashita ka)',
        h: [['安心しました。', '안심됐어요.', 'b'], ['正直、少し心配でした。', '솔직히 조금 걱정했어요.', 'm']] },
      { t: '大変でしたね。難しかったですか？', kr: '일이 많았겠네요. 힘들었어요?',
        r: 'たいへんでしたね。むずかしかったですか (taihen deshita ne. muzukashikatta desu ka)',
        h: [['大変でしたが、たくさん学びました。', '힘들었지만 많이 배웠어요.', 'm'], ['実はそれほどでもありませんでした。', '사실 그렇게 힘들지 않았어요.', 'm']] },
      { t: '次はどうしたらいいと思いますか？', kr: '다음엔 어떻게 하면 좋을까요?',
        r: 'つぎはどうしたらいいとおもいますか (tsugi wa dō shitara ii to omoimasu ka)',
        h: [['もっと早く始めたいです。', '더 일찍 시작하고 싶어요.', 'b'], ['まず助けを頼みたいです。', '먼저 도움을 요청하고 싶어요.', 'm']] },
      { t: 'よくするんですか、それとも初めてですか？', kr: '자주 하는 일이에요, 처음이에요?',
        r: 'よくするんですか、それともはじめてですか (yoku suru n desu ka, soretomo hajimete desu ka)',
        h: [['初めてでした。', '처음이었어요.', 'b'], ['ほぼ毎週しています。', '거의 매주 해요.', 'b']] },
      { t: 'なるほど。それからどうなりましたか？', kr: '좋은 지적이에요. 그다음엔 어떻게 됐어요?',
        r: 'なるほど。それからどうなりましたか (naruhodo. sore kara dō narimashita ka)',
        h: [['次の日に解決しました。', '다음 날 해결했어요.', 'b'], ['まだです、今考えています。', '아직요, 지금 고민 중이에요.', 'm']] },
      { t: '話してくれてありがとうございます。', kr: '이야기해 줘서 고마워요.',
        r: 'はなしてくれてありがとうございます (hanashite kurete arigatō gozaimasu)',
        h: [['聞いてくれてありがとう。', '들어 줘서 고마워요.', 'b'], ['話せてよかったです。', '말할 수 있어서 좋았어요.', 'm']] }
    ],
    scene: [
      { t: '今すぐ確認いたします。', kr: '지금 바로 확인해 드릴게요.',
        r: 'いますぐかくにんいたします (ima sugu kakunin itashimasu)',
        h: [['ありがとうございます、助かります。', '감사합니다, 도움이 돼요.', 'b'], ['ゆっくりで大丈夫です。', '천천히 하세요.', 'b']] },
      { t: 'いくつか選択肢をご説明しましょうか？', kr: '선택지를 설명해 드릴까요?',
        r: 'いくつかせんたくしをごせつめいしましょうか (ikutsuka sentakushi o gosetsumei shimashō ka)',
        h: [['はい、お願いします。よく分からないので。', '네, 부탁해요. 잘 모르겠어요.', 'b'], ['一番安いものだけでいいです。', '가장 싼 것만 알려 주세요.', 'm']] },
      { t: '申し訳ありません、今日はそれがありません。', kr: '죄송합니다, 오늘은 그게 없어요.',
        r: 'もうしわけありません、きょうはそれがありません (mōshiwake arimasen, kyō wa sore ga arimasen)',
        h: [['大丈夫です。何がありますか？', '괜찮아요. 뭐가 있어요?', 'b'], ['いつごろ入りますか？', '언제쯤 들어와요?', 'm']] },
      { t: '少々お待ちいただけますか？', kr: '잠시만 기다려 주시겠어요?',
        r: 'しょうしょうおまちいただけますか (shōshō omachi itadakemasu ka)',
        h: [['はい、大丈夫です。', '네, 괜찮아요.', 'b'], ['急いでいません。', '급하지 않아요.', 'b']] },
      { t: 'これが最後の在庫です。', kr: '이게 마지막 재고예요.',
        r: 'これがさいごのざいこです (kore ga saigo no zaiko desu)',
        h: [['では、それにします。', '그럼 이걸로 할게요.', 'b'], ['明日取り置きできますか？', '내일까지 맡아 둘 수 있나요?', 'm']] },
      { t: 'ほかにご注文はございますか？', kr: '더 추가하실 건가요?',
        r: 'ほかにごちゅうもんはございますか (hoka ni gochūmon wa gozaimasu ka)',
        h: [['いいえ、以上です。', '아니요, 그게 다예요.', 'b'], ['はい、これをもう一つ。', '네, 이거 하나 더요.', 'b']] },
      { t: 'お決まりでしたら、こちらにサインをお願いします。', kr: '준비되시면 여기 서명해 주세요.',
        r: 'おきまりでしたら、こちらにさいんをおねがいします (okimari deshitara, kochira ni sain o onegai shimasu)',
        h: [['はい、どうぞ。', '네, 여기요.', 'b'], ['どこに書けばいいですか？', '어디에 쓰면 돼요?', 'm']] },
      { t: '十分ほどでご用意できます。', kr: '10분쯤이면 준비돼요.',
        r: 'じゅっぷんほどでごよういできます (juppun hodo de goyōi dekimasu)',
        h: [['では、ここで待ちます。', '좋아요, 여기서 기다릴게요.', 'b'], ['どこで待てばいいですか？', '어디서 기다리면 돼요?', 'b']] },
      { t: '何かお探しですか？', kr: '뭘 찾으세요?',
        r: 'なにかおさがしですか (nanika osagashi desu ka)',
        h: [['見ているだけです、ありがとう。', '그냥 구경 중이에요, 감사합니다.', 'b'], ['はい、これをちょっと見せてください。', '네, 이거 좀 보여 주세요.', 'm']] },
      { t: 'よい一日を。またお越しください。', kr: '좋은 하루 보내세요. 또 오세요.',
        r: 'よいいちにちを。またおこしください (yoi ichinichi o. mata okoshi kudasai)',
        h: [['ありがとうございます、また来ます。', '감사합니다, 또 올게요.', 'b'], ['また来週お会いしましょう。', '다음 주에 또 봐요.', 'b']] }
    ]
  };
})();

/* 자유 회화 오프닝도 6턴으로 — 스크립트가 끝나면 내장 엔진 풀로 자연스럽게 넘어간다 */
(function () {
  'use strict';
  var E = (window.FT_EXT = window.FT_EXT || {});
  var S = window.FTX.S;
  E.scriptAdd = E.scriptAdd || {};
  E.scriptAdd.free = [
    S('Oh nice! When are you going?', 'いいですね！いつ行くんですか？', 'いいですね！いついくんですか (ii desu ne! itsu iku n desu ka)', '좋네요! 언제 가요?',
      ['Next spring, if the plan works out.', '来年の春、うまくいけば。', '내년 봄, 잘 되면요.'],
      ['Maybe in March. I am still looking for tickets.', 'たぶん三月です。まだチケットを探しています。', '아마 3월요. 아직 표를 알아보고 있어요.']),
    S('Spring is lovely in Japan. Have you been there before?', '日本の春はいいですよ。前に行ったことはありますか？', 'にほんのはるはいいですよ。まえにいったことはありますか (nihon no haru wa ii desu yo. mae ni itta koto wa arimasu ka)', '일본 봄은 정말 좋아요. 전에 가 본 적 있어요?',
      ['Once, but only for work.', '一度だけ、仕事で。', '한 번요, 일로만요.'],
      ['No, it will be my first time.', 'いいえ、初めてです。', '아니요, 처음이에요.']),
    S('Then you will love it. What do you want to see most?', 'きっと気に入りますよ。一番見たいものは何ですか？', 'きっときにいりますよ。いちばんみたいものはなんですか (kitto ki ni irimasu yo. ichiban mitai mono wa nan desu ka)', '분명 좋아하실 거예요. 가장 보고 싶은 게 뭐예요?',
      ['The cherry blossoms, with my kids.', '子どもたちと桜です。', '아이들과 벚꽃이요.'],
      ['Local food, and a quiet old town.', '地元の料理と静かな古い町です。', '현지 음식과 조용한 옛 마을이요.'])
  ];
})();
