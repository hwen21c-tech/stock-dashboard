/* Fox Talk · 내장 학습 콘텐츠 (주제·패턴·롤플레이·키즈)
   - 모든 표현은 오프라인에서도 동작하도록 앱에 내장
   - jaR: 히라가나 읽기 + 로마자 (발음 표기 토글용)
*/
(function () {
  'use strict';

  var TOPICS = [
    {
      id: 'airport', name: '공항 체크인', sub: '수속 · 수하물 · 탑승구', scene: 'airport', icon: 'plane',
      tip: '체크인 카운터에서는 여권부터 건네고, 짐·좌석 순서로 이야기하면 자연스러워요.',
      patterns: [
        { en: "I'd like to check in for my flight.", ja: 'チェックインをお願いします。', jaR: 'ちぇっくいんをおねがいします (chekkuin o onegai shimasu)', kr: '체크인하고 싶어요.' },
        { en: 'Where is the check-in counter for Korean Air?', ja: '大韓航空のチェックインカウンターはどこですか？', jaR: 'でいかんこうくうのちぇっくいんかうんたーはどこですか (daehan hanggong no chekkuin kauntā wa doko desu ka)', kr: '대한항공 체크인 카운터가 어디예요?' },
        { en: 'Can I have a window seat, please?', ja: '窓側の席をお願いします。', jaR: 'まどがわのせきをおねがいします (madogawa no seki o onegai shimasu)', kr: '창가 자리로 주세요.' },
        { en: 'I have one bag to check.', ja: '預ける荷物が一つあります。', jaR: 'あずけるにもつがひとつあります (azukeru nimotsu ga hitotsu arimasu)', kr: '부칠 짐이 하나 있어요.' },
        { en: 'Which gate does this flight leave from?', ja: 'この便は何番ゲートですか？', jaR: 'このびんはなんばんげーとですか (kono bin wa nanban gēto desu ka)', kr: '이 비행기는 몇 번 게이트에서 출발해요?' },
        { en: 'Is the flight delayed?', ja: '飛行機は遅れていますか？', jaR: 'ひこうきはおくれていますか (hikōki wa okurete imasu ka)', kr: '비행기가 연착됐나요?' }
      ],
      script: [
        { ai: { en: 'Good morning! May I see your passport, please?', ja: 'おはようございます。パスポートをお見せください。', jaR: 'おはようございます。ぱすぽーとをおみせください (ohayō gozaimasu. pasupōto o omise kudasai)', kr: '좋은 아침이에요! 여권 좀 보여주시겠어요?' },
          you: { en: 'Here you are.', ja: 'はい、どうぞ。', jaR: 'はい、どうぞ (hai, dōzo)', kr: '여기 있습니다.' },
          say: [['Here you are.', 'はい、どうぞ。', '여기요.'], ["Sure, here's my passport.", 'はい、パスポートです。', '네, 여권이요.']] },
        { ai: { en: 'Are you checking in any bags today?', ja: 'お預けになる荷物はありますか？', jaR: 'おあずけになるにもつはありますか (oazuke ni naru nimotsu wa arimasu ka)', kr: '오늘 부치실 짐이 있으세요?' },
          you: { en: 'Just this one, please.', ja: 'この一つだけです。', jaR: 'このひとつだけです (kono hitotsu dake desu)', kr: '이거 하나만요.' },
          say: [['Just this one, please.', 'この一つだけです。', '이거 하나만이요.'], ['Two bags, please.', '荷物は二つです。', '짐 두 개요.']] },
        { ai: { en: 'Would you prefer a window or an aisle seat?', ja: '窓側と通路側、どちらになさいますか？', jaR: 'まどがわとつうろがわ、どちらになさいますか (madogawa to tsūrogawa, dochira ni nasaimasu ka)', kr: '창가와 복도 중 어느 쪽이 좋으세요?' },
          you: { en: 'A window seat, please.', ja: '窓側でお願いします。', jaR: 'まどがわでおねがいします (madogawa de onegai shimasu)', kr: '창가로 주세요.' },
          say: [['A window seat, please.', '窓側でお願いします。', '창가로 주세요.'], ['An aisle seat, please.', '通路側でお願いします。', '복도 쪽으로 주세요.']] },
        { ai: { en: 'Your gate is number 12. Boarding starts at 10:20.', ja: 'ゲートは12番です。搭乗は10時20分からです。', jaR: 'げーとはじゅうにばんです。とうじょうはじゅうじにじゅっぷんからです (gēto wa jūni-ban desu. tōjō wa jūji nijuppun kara desu)', kr: '게이트는 12번이고, 탑승은 10시 20분부터예요.' },
          you: { en: 'Thank you very much.', ja: 'ありがとうございます。', jaR: 'ありがとうございます (arigatō gozaimasu)', kr: '정말 감사합니다.' },
          say: [['Thank you very much.', 'ありがとうございます。', '정말 감사합니다.'], ['Where is gate 12?', '12番ゲートはどこですか？', '12번 게이트가 어디예요?']] }
      ]
    },
    {
      id: 'hotel', name: '호텔 체크인', sub: '예약 · 조식 · 요청', scene: 'hotel', icon: 'bed',
      tip: '예약자 이름을 먼저 말하고, 이어서 조식 시간이나 짐 보관 같은 요청을 붙이면 좋아요.',
      patterns: [
        { en: "I have a reservation under the name Lee.", ja: 'イー・テスで予約しています。', jaR: 'いー・てすでよやくしています (Ī Tesu de yoyaku shite imasu)', kr: '이태수 이름으로 예약했어요.' },
        { en: 'Can I check in a little early?', ja: '少し早めにチェックインできますか？', jaR: 'すこしはやめにちぇっくいんできますか (sukoshi hayame ni chekkuin dekimasu ka)', kr: '조금 일찍 체크인할 수 있나요?' },
        { en: 'Could you keep my luggage until check-in?', ja: 'チェックインまで荷物を預かってもらえますか？', jaR: 'ちぇっくいんまでもつをあずかってもらえますか (chekkuin made nimotsu o azukatte moraemasu ka)', kr: '체크인까지 짐을 맡아 주실 수 있나요?' },
        { en: 'What time is breakfast?', ja: '朝食は何時からですか？', jaR: 'ちょうしょくはなんじからですか (chōshoku wa nanji kara desu ka)', kr: '조식은 몇 시부터예요?' },
        { en: 'The air conditioner is not working.', ja: 'エアコンが動きません。', jaR: 'えあこんがうごきません (eakon ga ugokimasen)', kr: '에어컨이 작동하지 않아요.' },
        { en: 'Could I get a late check-out?', ja: 'レイトチェックアウトはできますか？', jaR: 'れいとちぇっくあうとはできますか (reito chekkuauto wa dekimasu ka)', kr: '늦게 체크아웃할 수 있나요?' }
      ],
      script: [
        { ai: { en: 'Welcome to Harbor Hotel. Do you have a reservation?', ja: 'ハーバーホテルへようこそ。ご予約はありますか？', jaR: 'はーばーほてるへようこそ。ごよやくはありますか (hābā hoteru e yōkoso. goyoyaku wa arimasu ka)', kr: '하버 호텔에 오신 것을 환영합니다. 예약하셨나요?' },
          you: { en: 'Yes, under the name Lee.', ja: 'はい、イー・テスで予約しています。', jaR: 'はい、いー・てすでよやくしています (hai, Ī Tesu de yoyaku shite imasu)', kr: '네, 이태수 이름으로 예약했어요.' },
          say: [['Yes, under the name Lee.', 'はい、イー・テスです。', '네, 이태수입니다.'], ['Yes, for two nights.', 'はい、二泊です。', '네, 2박이요.']] },
        { ai: { en: 'Could you tell me your check-in time?', ja: 'チェックインのご予定は何時ですか？', jaR: 'ちぇっくいんのごよていはなんじですか (chekkuin no goyotei wa nanji desu ka)', kr: '체크인은 몇 시쯤 하실 예정인가요?' },
          you: { en: 'Around three, but can I check in a little early?', ja: '3時ごろですが、少し早めにチェックインできますか？', jaR: 'さんじごろですが、すこしはやめにちぇっくいんできますか (sanji goro desu ga, sukoshi hayame ni chekkuin dekimasu ka)', kr: '3시쯤인데, 조금 일찍 체크인할 수 있을까요?' },
          say: [['Around three, please.', '3時ごろです。', '3시쯤이요.'], ['Can I check in early?', '早めにチェックインできますか？', '일찍 체크인할 수 있나요?']] },
        { ai: { en: 'Your room is ready now. Breakfast is from 7 to 10.', ja: 'お部屋の準備ができました。朝食は7時から10時までです。', jaR: 'おへやのじゅんびができました。ちょうしょくはしちじからじゅうじまでです (oheya no junbi ga dekimashita. chōshoku wa shichiji kara jūji made desu)', kr: '방이 지금 준비됐어요. 조식은 7시부터 10시까지입니다.' },
          you: { en: 'Great, thank you. Could you keep my bags until then?', ja: 'ありがとうございます。それまで荷物を預かってもらえますか？', jaR: 'ありがとうございます。それまでもつをあずかってもらえますか (arigatō gozaimasu. sore made nimotsu o azukatte moraemasu ka)', kr: '좋아요, 감사합니다. 그때까지 짐을 맡아 주실 수 있나요?' },
          say: [['Great, thank you.', 'ありがとうございます。', '좋아요, 감사합니다.'], ['What time is breakfast?', '朝食は何時からですか？', '조식은 몇 시부터예요?']] }
      ]
    },
    {
      id: 'restaurant', name: '식당 주문', sub: '추천 · 주문 · 계산', scene: 'restaurant', icon: 'utensils',
      tip: '메뉴를 못 읽어도 괜찮아요. "おすすめは何ですか？(추천이 뭐예요?)" 한마디면 대화가 열려요.',
      patterns: [
        { en: 'A table for two, please.', ja: '二人です。', jaR: 'ふたりです (futari desu)', kr: '두 명이에요.' },
        { en: 'Could I see the menu?', ja: 'メニューをお願いします。', jaR: 'めにゅーをおねがいします (menyū o onegai shimasu)', kr: '메뉴판 주세요.' },
        { en: 'What do you recommend?', ja: 'おすすめは何ですか？', jaR: 'おすすめはなんですか (osusume wa nan desu ka)', kr: '추천 메뉴가 뭐예요?' },
        { en: "I'll have this one.", ja: 'これをお願いします。', jaR: 'これをおねがいします (kore o onegai shimasu)', kr: '이거로 주세요.' },
        { en: 'Not spicy, please.', ja: '辛くしないでください。', jaR: 'からくしないでください (karaku shinaide kudasai)', kr: '맵지 않게 해주세요.' },
        { en: 'Check, please.', ja: 'お会計お願いします。', jaR: 'おかいけいおねがいします (okaikei onegai shimasu)', kr: '계산해 주세요.' }
      ],
      script: [
        { ai: { en: 'Good evening! How many people?', ja: 'いらっしゃいませ。何名様ですか？', jaR: 'いらっしゃいませ。なんめいさまですか (irasshaimase. nanmei-sama desu ka)', kr: '어서 오세요! 몇 분이세요?' },
          you: { en: 'Two, please.', ja: '二人です。', jaR: 'ふたりです (futari desu)', kr: '두 명이요.' },
          say: [['Two, please.', '二人です。', '두 명이요.'], ['A table for four, please.', '四人です。', '네 명이요.']] },
        { ai: { en: 'Here is the menu. Any drinks to start?', ja: 'メニューです。お飲み物はいかがですか？', jaR: 'めにゅーです。おのみものはいかがですか (menyū desu. onomimono wa ikaga desu ka)', kr: '메뉴입니다. 음료 먼저 드릴까요?' },
          you: { en: 'What do you recommend?', ja: 'おすすめは何ですか？', jaR: 'おすすめはなんですか (osusume wa nan desu ka)', kr: '추천 메뉴가 뭐예요?' },
          say: [['What do you recommend?', 'おすすめは何ですか？', '추천이 뭐예요?'], ['Water for now, please.', 'とりあえずお水でお願いします。', '우선 물로 주세요.']] },
        { ai: { en: 'This grilled fish is very popular. It comes with rice.', ja: 'この焼き魚が人気です。ご飯付きです。', jaR: 'このやきざかながにんきです。ごはんつきです (kono yakizakana ga ninki desu. gohan-tsuki desu)', kr: '이 생선구이가 인기예요. 밥이 함께 나옵니다.' },
          you: { en: "I'll have that, please. Not spicy.", ja: 'それをお願いします。辛くしないでください。', jaR: 'それをおねがいします。からくしないでください (sore o onegai shimasu. karaku shinaide kudasai)', kr: '그걸로 주세요. 맵지 않게요.' },
          say: [["I'll have that.", 'それをお願いします。', '그걸로 주세요.'], ['Same for me, please.', '私も同じものをお願いします。', '저도 같은 걸로 주세요.']] },
        { ai: { en: 'How was everything?', ja: 'お料理はいかがでしたか？', jaR: 'おりょうりはいかがでしたか (oryōri wa ikaga deshita ka)', kr: '음식은 어떠셨나요?' },
          you: { en: 'Delicious. Check, please.', ja: 'とても美味しかったです。お会計お願いします。', jaR: 'とてもおいしかったです。おかいけいおねがいします (totemo oishikatta desu. okaikei onegai shimasu)', kr: '아주 맛있었어요. 계산서 주세요.' },
          say: [['Delicious, thank you.', '美味しかったです。', '맛있었어요.'], ['Check, please.', 'お会計お願いします。', '계산해 주세요.']] }
      ]
    },
    {
      id: 'convenience', name: '편의점', sub: '찾기 · 결제 · 데우기', scene: 'convenience', icon: 'store',
      tip: '물건을 들고 계산대에서 "これください(이거 주세요)"만 해도 충분히 통해요.',
      patterns: [
        { en: 'Where can I find water?', ja: 'お水はどこにありますか？', jaR: 'おみずはどこにありますか (omizu wa doko ni arimasu ka)', kr: '물은 어디에 있어요?' },
        { en: 'How much is this?', ja: 'これはいくらですか？', jaR: 'これはいくらですか (kore wa ikura desu ka)', kr: '이거 얼마예요?' },
        { en: 'Can I pay by card?', ja: 'カードで払えますか？', jaR: 'かーどではらえますか (kādo de haraemasu ka)', kr: '카드로 계산할 수 있나요?' },
        { en: 'Could I get a bag?', ja: '袋をもらえますか？', jaR: 'ふくろをもらえますか (fukuro o moraemasu ka)', kr: '봉투 하나 받을 수 있어요?' },
        { en: 'Could you heat this up?', ja: 'これ、温めてください。', jaR: 'これ、あたたかくしてください (kore, atatamete kudasai)', kr: '이거 데워 주세요.' },
        { en: "That's all, thanks.", ja: '以上です。', jaR: 'いじょうです (ijō desu)', kr: '그게 다예요.' }
      ],
      script: [
        { ai: { en: 'Welcome! Are you looking for something?', ja: 'いらっしゃいませ。何かお探しですか？', jaR: 'いらっしゃいませ。なにかおさがしですか (irasshaimase. nanika osagashi desu ka)', kr: '어서 오세요! 뭐 찾으시는 게 있나요?' },
          you: { en: 'Where can I find water?', ja: 'お水はどこにありますか？', jaR: 'おみずはどこにありますか (omizu wa doko ni arimasu ka)', kr: '물이 어디 있어요?' },
          say: [['Where can I find water?', 'お水はどこにありますか？', '물 어디 있어요?'], ["I'm just looking, thanks.", '見ているだけです。', '그냥 구경하는 거예요.']] },
        { ai: { en: 'Over there, by the fridge. Is this all?', ja: 'あちらの冷蔵庫の横です。以上ですか？', jaR: 'あちらのれいぞうこのよこです。いじょうですか (achira no reizōko no yoko desu. ijō desu ka)', kr: '저쪽 냉장고 옆이에요. 이게 다인가요?' },
          you: { en: 'This too, please. Can you heat it up?', ja: 'これもお願いします。温めてもらえますか？', jaR: 'これもおねがいします。あたためてもらえますか (kore mo onegai shimasu. atatamete moraemasu ka)', kr: '이것도 주세요. 데워 주실 수 있나요?' },
          say: [['This too, please.', 'これもお願いします。', '이것도 주세요.'], ['Can you heat this up?', 'これ、温めてください。', '이거 데워 주세요.']] },
        { ai: { en: 'Sure. That will be 480 yen. Card or cash?', ja: 'かしこまりました。480円です。カードですか、現金ですか？', jaR: 'かしこまりました。よんひゃくはちじゅうえんです。かーどですか、げんきんですか (kashikomarimashita. yonhyaku hachijū en desu. kādo desu ka, genkin desu ka)', kr: '네. 480엔입니다. 카드세요, 현금이세요?' },
          you: { en: 'Card, please. Can I get a bag?', ja: 'カードでお願いします。袋をもらえますか？', jaR: 'かーどでおねがいします。ふくろをもらえますか (kādo de onegai shimasu. fukuro o moraemasu ka)', kr: '카드로 할게요. 봉투 하나 주실 수 있어요?' },
          say: [['Card, please.', 'カードでお願いします。', '카드로 할게요.'], ['Cash, please.', '現金でお願いします。', '현금으로 할게요.']] }
      ]
    },
    {
      id: 'shopping', name: '쇼핑', sub: '사이즈 · 시착 · 결제', scene: 'shopping', icon: 'bag',
      tip: '사이즈를 물을 때는 "もっと大きいサイズ(motto ōkii saizu)"처럼 비교급을 붙이면 바로 통해요.',
      patterns: [
        { en: 'Do you have this in a bigger size?', ja: 'これ、もっと大きいサイズはありますか？', jaR: 'これ、もっとおおきいさいずはありますか (kore, motto ōkii saizu wa arimasu ka)', kr: '이거 더 큰 사이즈 있어요?' },
        { en: 'Can I try this on?', ja: '試着してもいいですか？', jaR: 'しちゃくしてもいいですか (shichaku shite mo ii desu ka)', kr: '입어봐도 될까요?' },
        { en: 'Do you have this in another color?', ja: '別の色はありますか？', jaR: 'べつのいろはありますか (betsu no iro wa arimasu ka)', kr: '다른 색상 있어요?' },
        { en: "It's a little expensive.", ja: '少し高いですね。', jaR: 'すこしたかいですね (sukoshi takai desu ne)', kr: '조금 비싸네요.' },
        { en: "I'll take this one.", ja: 'これにします。', jaR: 'これにします (kore ni shimasu)', kr: '이걸로 할게요.' },
        { en: 'Can I get a refund?', ja: '返品できますか？', jaR: 'へんぴんできますか (henpin dekimasu ka)', kr: '환불할 수 있나요?' }
      ],
      script: [
        { ai: { en: 'Hello! Can I help you find something?', ja: 'いらっしゃいませ。何かお探しですか？', jaR: 'いらっしゃいませ。なにかおさがしですか (irasshaimase. nanika osagashi desu ka)', kr: '안녕하세요! 찾으시는 게 있나요?' },
          you: { en: "I'm looking for a jacket.", ja: 'ジャケットを探しています。', jaR: 'じゃけっとをさがしています (jaketto o sagashite imasu)', kr: '재킷을 찾고 있어요.' },
          say: [["I'm looking for a jacket.", 'ジャケットを探しています。', '재킷을 찾고 있어요.'], ['Just looking, thanks.', '見ているだけです。', '그냥 보는 거예요.']] },
        { ai: { en: 'This one is popular. What size are you?', ja: 'こちらが人気です。サイズはおいくつですか？', jaR: 'こちらがにんきです。さいずはおいくつですか (kochira ga ninki desu. saizu wa oikutsu desu ka)', kr: '이게 인기예요. 사이즈는 어떻게 되세요?' },
          you: { en: 'Do you have this in a bigger size?', ja: 'もっと大きいサイズはありますか？', jaR: 'もっとおおきいさいずはありますか (motto ōkii saizu wa arimasu ka)', kr: '더 큰 사이즈 있어요?' },
          say: [['Do you have a bigger size?', '大きいサイズはありますか？', '큰 사이즈 있어요?'], ['Can I try this on?', '試着してもいいですか？', '입어봐도 돼요?']] },
        { ai: { en: 'Here you go. The fitting room is over there.', ja: 'どうぞ。試着室はあちらです。', jaR: 'どうぞ。しちゃくしつはあちらです (dōzo. shichakushitsu wa achira desu)', kr: '여기요. 탈의실은 저쪽이에요.' },
          you: { en: 'It fits well. I’ll take this one.', ja: 'ちょうどいいです。これにします。', jaR: 'ちょうどいいです。これにします (chōdo ii desu. kore ni shimasu)', kr: '잘 맞아요. 이걸로 할게요.' },
          say: [["It's a little big.", '少し大きいです。', '조금 커요.'], ["I'll take this one.", 'これにします。', '이걸로 할게요.']] }
      ]
    },
    {
      id: 'directions', name: '길찾기 · 렌터카', sub: '역 · 주차 · 운전', scene: 'directions', icon: 'map',
      tip: '목적지를 말한 뒤 "どう行けばいいですか(어떻게 가면 되나요?)"를 붙이면 길 안내를 받아요.',
      patterns: [
        { en: 'How do I get to Fukuoka Station?', ja: '福岡駅へはどう行けばいいですか？', jaR: 'ふくおかえきへはどういけばいいですか (Fukuoka eki e wa dō ikeba ii desu ka)', kr: '후쿠오카역에는 어떻게 가요?' },
        { en: 'Is it far from here?', ja: 'ここから遠いですか？', jaR: 'ここからとおいですか (koko kara tōi desu ka)', kr: '여기서 멀어요?' },
        { en: 'Go straight and turn right.', ja: 'まっすぐ行って右です。', jaR: 'まっすぐいってみぎです (massugu itte migi desu)', kr: '직진해서 오른쪽이에요.' },
        { en: 'Where can I park?', ja: '駐車場はどこですか？', jaR: 'ちゅうしゃじょうはどこですか (chūshajō wa doko desu ka)', kr: '주차장은 어디예요?' },
        { en: "I'd like to rent a car for two days.", ja: 'レンタカーを二日間借りたいです。', jaR: 'れんたかーをふつかかんかりたいです (rentakā o futsukakan karitai desu)', kr: '이틀 동안 렌터카를 빌리고 싶어요.' },
        { en: 'Please take me to this address.', ja: 'この住所までお願いします。', jaR: 'このじゅうしょまでおねがいします (kono jūsho made onegai shimasu)', kr: '이 주소까지 가 주세요.' }
      ],
      script: [
        { ai: { en: 'Hi! Do you need a map?', ja: 'こんにちは。地図は必要ですか？', jaR: 'こんにちは。ちずはひつようですか (konnichiwa. chizu wa hitsuyō desu ka)', kr: '안녕하세요! 지도 필요하세요?' },
          you: { en: 'How do I get to Fukuoka Station?', ja: '福岡駅へはどう行けばいいですか？', jaR: 'ふくおかえきへはどういけばいいですか (Fukuoka eki e wa dō ikeba ii desu ka)', kr: '후쿠오카역에는 어떻게 가요?' },
          say: [['How do I get to the station?', '駅へはどう行けばいいですか？', '역에는 어떻게 가요?'], ['Is it far from here?', 'ここから遠いですか？', '여기서 멀어요?']] },
        { ai: { en: 'Go straight for two blocks, then turn right at the light.', ja: '二つ目の角までまっすぐ行って、信号を右です。', jaR: 'ふたつめのかどまでまっすぐいって、しんごうをみぎです (futatsume no kado made massugu itte, shingō o migi desu)', kr: '두 블록 직진하고 신호등에서 오른쪽이에요.' },
          you: { en: 'About how long does it take?', ja: 'どのくらいかかりますか？', jaR: 'どのくらいかかりますか (dono kurai kakarimasu ka)', kr: '얼마나 걸려요?' },
          say: [['About how long does it take?', 'どのくらいかかりますか？', '얼마나 걸려요?'], ['Thank you for your help.', 'ありがとうございます。', '도와주셔서 감사합니다.']] },
        { ai: { en: 'About ten minutes on foot.', ja: '歩いて十分くらいです。', jaR: 'あるいてじゅっぷんくらいです (aruite juppun kurai desu)', kr: '걸어서 10분 정도예요.' },
          you: { en: 'Great. Could you write it down for me?', ja: 'よかったです。書いてもらえますか？', jaR: 'よかったです。かいてもらえますか (yokatta desu. kaite moraemasu ka)', kr: '좋네요. 적어 주실 수 있나요?' },
          say: [['Thank you!', 'ありがとうございます！', '감사합니다!'], ['Where can I park?', '駐車場はどこですか？', '주차장은 어디예요?']] }
      ]
    },
    {
      id: 'business', name: '회의 · 비즈니스', sub: '소개 · 요청 · 팔로업', scene: 'business', icon: 'briefcase',
      tip: '비즈니스 일본어는 "お願いします / いただけますか"를 붙이면 정중하고 자연스러워요.',
      patterns: [
        { en: 'Thank you for making time today.', ja: '本日はお時間をいただきありがとうございます。', jaR: 'ほんじつはおじかんをいただきありがとうございます (honjitsu wa ojikan o itadaki arigatō gozaimasu)', kr: '오늘 시간 내주셔서 감사합니다.' },
        { en: 'Let me introduce myself briefly.', ja: '簡単に自己紹介させていただきます。', jaR: 'かんたんにじこしょうかいさせていただきます (kantan ni jikoshōkai sasete itadakimasu)', kr: '간단히 소개드리겠습니다.' },
        { en: 'Could you share the data before the meeting?', ja: '会議の前に資料を共有していただけますか？', jaR: 'かいぎのまえにしりょうをきょうゆうしていただけますか (kaigi no mae ni shiryō o kyōyū shite itadakemasu ka)', kr: '회의 전에 자료를 공유해 주실 수 있나요?' },
        { en: 'I see your point.', ja: 'おっしゃることはよく分かります。', jaR: 'おっしゃることはよくわかります (ossharu koto wa yoku wakarimasu)', kr: '말씀 이해합니다.' },
        { en: 'Can we discuss this separately?', ja: 'この件は別途相談させてください。', jaR: 'このけんはべっとそうだんさせてください (kono ken wa betto sōdan sasete kudasai)', kr: '이 건은 따로 논의하시죠.' },
        { en: "I'll send you a follow-up email.", ja: '後でメールで送ります。', jaR: 'あとでめーるでおくります (ato de mēru de okurimasu)', kr: '나중에 메일로 보내드릴게요.' }
      ],
      script: [
        { ai: { en: 'Thanks for joining today. Shall we start?', ja: '本日はお集まりいただきありがとうございます。始めましょうか。', jaR: 'ほんじつはおあつまりいただきありがとうございます。はじめましょうか (honjitsu wa oatsumari itadaki arigatō gozaimasu. hajimemashō ka)', kr: '오늘 와 주셔서 감사합니다. 시작할까요?' },
          you: { en: 'Thank you for making time. Let me introduce myself briefly.', ja: 'お時間をいただきありがとうございます。簡単に自己紹介させていただきます。', jaR: 'おじかんをいただきありがとうございます。かんたんにじこしょうかいさせていただきます (ojikan o itadaki arigatō gozaimasu. kantan ni jikoshōkai sasete itadakimasu)', kr: '시간 내주셔서 감사합니다. 간단히 소개드릴게요.' },
          say: [['Thank you for your time.', 'お時間ありがとうございます。', '시간 내주셔서 감사합니다.'], ['Shall we begin?', '始めましょうか？', '시작할까요?']] },
        { ai: { en: 'Could you walk us through the new battery data?', ja: '新しい電池のデータについて説明していただけますか？', jaR: 'あたらしいでんちのでーたについてせつめいしていただけますか (atarashii denchi no dēta ni tsuite setsumei shite itadakemasu ka)', kr: '새 배터리 데이터를 설명해 주시겠어요?' },
          you: { en: 'Of course. I shared the file before the meeting.', ja: 'もちろんです。会議の前に資料を共有しました。', jaR: 'もちろんです。かいぎのまえにしりょうをきょうゆうしました (mochiron desu. kaigi no mae ni shiryō o kyōyū shimashita)', kr: '물론이죠. 회의 전에 자료를 공유했어요.' },
          say: [['Of course.', 'もちろんです。', '물론이죠.'], ['Let me show you the data.', 'データをお見せします。', '데이터를 보여드릴게요.']] },
        { ai: { en: 'I think the timeline is a bit tight. What do you think?', ja: 'スケジュールが少し厳しいと思いますが、いかがですか？', jaR: 'すけじゅーるがすこしきびしいとおもいますが、いかがですか (sukejūru ga sukoshi kibishii to omoimasu ga, ikaga desu ka)', kr: '일정이 조금 빡빡한 것 같은데, 어떻게 생각하세요?' },
          you: { en: 'I see your point. Can we discuss this separately?', ja: 'おっしゃることは分かります。この件は別途相談させてください。', jaR: 'おっしゃることはわかります。このけんはべっとそうだんさせてください (ossharu koto wa wakarimasu. kono ken wa betto sōdan sasete kudasai)', kr: '말씀 이해합니다. 이 건은 따로 논의하시죠.' },
          say: [['I see your point.', 'おっしゃることは分かります。', '말씀 이해합니다.'], ["Let's discuss it separately.", '別途相談させてください。', '따로 논의하시죠.']] }
      ]
    },
    {
      id: 'smalltalk', name: '일상 수다', sub: '날씨 · 가족 · 취미', scene: 'smalltalk', icon: 'chat',
      tip: '질문을 받으면 한 문장 답하고 "あなたは？(당신은요?)"로 되물으면 대화가 이어져요.',
      patterns: [
        { en: 'The weather is really nice today.', ja: '今日は本当にいい天気ですね。', jaR: 'きょうはほんとうにいいきょうきですね (kyō wa hontō ni ii tenki desu ne)', kr: '오늘 날씨 정말 좋네요.' },
        { en: 'Do you have any hobbies?', ja: '趣味は何ですか？', jaR: 'しゅみはなんですか (shumi wa nan desu ka)', kr: '취미가 뭐예요?' },
        { en: 'I have two kids.', ja: '子どもが二人います。', jaR: 'こどもがふたりいます (kodomo ga futari imasu)', kr: '아이가 둘 있어요.' },
        { en: "I'm into the stock market these days.", ja: '最近は株にハマっています。', jaR: 'さいきんはかぶにはまっています (saikin wa kabu ni hamatte imasu)', kr: '요즘 주식에 빠져 있어요.' },
        { en: 'Have you been to Korea?', ja: '韓国に行ったことはありますか？', jaR: 'かんこくにいったことはありますか (kankoku ni itta koto wa arimasu ka)', kr: '한국에 가본 적 있어요?' },
        { en: "Let's grab coffee sometime.", ja: 'また今度コーヒーでも飲みましょう。', jaR: 'またこんどこーひーでのみましょう (mata kondo kōhī demo nomimashō)', kr: '다음에 커피 한잔해요.' }
      ],
      script: [
        { ai: { en: 'What a lovely day! Do you like this weather?', ja: 'いい天気ですね！こういう天気は好きですか？', jaR: 'いいてんきですね！こういうてんきはすきですか (ii tenki desu ne! kō iu tenki wa suki desu ka)', kr: '날씨 좋네요! 이런 날씨 좋아하세요?' },
          you: { en: 'Yes, I love it. It makes me want to go out.', ja: 'はい、大好きです。出かけたくなります。', jaR: 'はい、だいすきです。でかけたくなります (hai, daisuki desu. dekaketaku narimasu)', kr: '네, 정말 좋아요. 나가고 싶어져요.' },
          say: [['Yes, I love it.', 'はい、大好きです。', '네, 정말 좋아요.'], ['I prefer cooler days.', 'もっと涼しい日が好きです。', '더 시원한 날이 좋아요.']] },
        { ai: { en: 'Do you have any plans for the weekend?', ja: '週末は何か予定がありますか？', jaR: 'しゅうまつはなにかよていがありますか (shūmatsu wa nanika yotei ga arimasu ka)', kr: '주말에 무슨 계획 있어요?' },
          you: { en: 'I’m spending time with my kids. I have two.', ja: '子どもと過ごします。二人いるんです。', jaR: 'こどもとすごします。ふたりいるんです (kodomo to sugoshimasu. futari iru n desu)', kr: '아이들과 시간을 보내요. 둘이 있거든요.' },
          say: [['I’ll be with my family.', '家族と過ごします。', '가족과 보낼 거예요.'], ['Nothing special yet.', 'まだ特に決めていません。', '아직 특별한 계획은 없어요.']] },
        { ai: { en: 'That sounds nice. What do you do when you have free time?', ja: 'いいですね。暇なときは何をしていますか？', jaR: 'いいですね。ひまなときはなにをしていますか (ii desu ne. hima na toki wa nani o shite imasu ka)', kr: '좋네요. 시간 날 때는 뭐 하세요?' },
          you: { en: "I'm into the stock market these days.", ja: '最近は株にハマっています。', jaR: 'さいきんはかぶにはまっています (saikin wa kabu ni hamatte imasu)', kr: '요즘은 주식에 빠져 있어요.' },
          say: [["I'm into the stock market.", '最近は株にハマっています。', '요즘 주식에 빠져 있어요.'], ['I usually watch movies.', 'よく映画を見ます。', '보통 영화를 봐요.']] }
      ]
    },
    {
      id: 'stock', name: '주식 · 뉴스 수다', sub: '시장 · 섹터 · 종가', scene: 'stock', icon: 'chart',
      tip: '숫자보다 "강한 섹터 / 외국인 수급 / 종가" 같은 키워드로 말하면 대화가 쉬워져요.',
      patterns: [
        { en: 'The market is volatile today.', ja: '今日は相場が荒れていますね。', jaR: 'きょうはそうばがあれていますね (kyō wa sōba ga arete imasu ne)', kr: '오늘 시장이 출렁이네요.' },
        { en: 'Which sector is strong today?', ja: '今日はどのセクターが強いですか？', jaR: 'きょうはどのせくたーがつよいですか (kyō wa dono sekutā ga tsuyoi desu ka)', kr: '오늘 어느 섹터가 강해요?' },
        { en: "I'm watching battery stocks.", ja: '電池関連の株を見ています。', jaR: 'でんちかんれんのかぶをみています (denchi kanren no kabu o mite imasu)', kr: '배터리 관련주를 보고 있어요.' },
        { en: 'Foreign investors are buying.', ja: '外国人が買っています。', jaR: 'がいこくじんがかっています (gaikokujin ga katte imasu)', kr: '외국인이 사고 있어요.' },
        { en: "I'm thinking of taking some profit.", ja: 'そろそろ利確しようと思っています。', jaR: 'そろそろりかくしようとおもっています (sorosoro rikaku shiyō to omotte imasu)', kr: '슬슬 익절하려고요.' },
        { en: "Let's see how it closes.", ja: '終値を見てみましょう。', jaR: 'おわりねをみてみましょう (owarine o mite mimashō)', kr: '종가를 보죠.' }
      ],
      script: [
        { ai: { en: 'The market looks wild today. Are you watching it?', ja: '今日は相場が荒れていますね。見ていますか？', jaR: 'きょうはそうばがあれていますね。みていますか (kyō wa sōba ga arete imasu ne. mite imasu ka)', kr: '오늘 시장이 출렁이네요. 보고 계세요?' },
          you: { en: 'Yes, it’s really volatile. Which sector is strong?', ja: 'はい、すごく荒れています。どのセクターが強いですか？', jaR: 'はい、すごくあれています。どのせくたーがつよいですか (hai, sugoku arete imasu. dono sekutā ga tsuyoi desu ka)', kr: '네, 정말 출렁여요. 어느 섹터가 강해요?' },
          say: [['Yes, very volatile.', 'はい、すごく荒れています。', '네, 정말 출렁여요.'], ['Which sector is strong?', 'どのセクターが強いですか？', '어느 섹터가 강해요?']] },
        { ai: { en: 'Battery and semiconductor names are strong on foreign buying.', ja: '電池と半導体が外国人買いで強いです。', jaR: 'でんちとはんどうたいががいこくじんがいでつよいです (denchi to handōtai ga gaikokujin-gai de tsuyoi desu)', kr: '배터리와 반도체가 외국인 매수로 강해요.' },
          you: { en: "I'm watching battery stocks too.", ja: '私も電池関連の株を見ています。', jaR: 'わたしもでんちかんれんのかぶをみています (watashi mo denchi kanren no kabu o mite imasu)', kr: '저도 배터리 관련주를 보고 있어요.' },
          say: [["I'm watching battery stocks.", '電池関連の株を見ています。', '배터리 관련주 보고 있어요.'], ['Foreign buying looks strong.', '外国人買いが強いですね。', '외국인 매수가 강하네요.']] },
        { ai: { en: 'Nice. Are you holding until the close?', ja: 'いいですね。終値まで持っていますか？', jaR: 'いいですね。おわりねまでもっていますか (ii desu ne. owarine made motte imasu ka)', kr: '좋네요. 종가까지 들고 계실 거예요?' },
          you: { en: "I'm thinking of taking some profit before the close.", ja: '終値の前に少し利確しようと思っています。', jaR: 'おわりねのまえにすこしりかくしようとおもっています (owarine no mae ni sukoshi rikaku shiyō to omotte imasu)', kr: '종가 전에 조금 익절하려고요.' },
          say: [['Maybe after the close.', '終値を見てからですね。', '종가 보고 결정할게요.'], ["I'll take some profit.", '少し利確します。', '조금 익절할게요.']] }
      ]
    },
    {
      id: 'free', name: '자유 회화', sub: '주제 제한 없이 프리토킹', scene: 'free', icon: 'spark',
      tip: '완벽한 문장이 아니어도 괜찮아요. 한 단어라도 말하면 AI가 이어서 대화를 열어 줍니다.',
      patterns: [
        { en: "How's your day going?", ja: '今日はどんな一日でしたか？', jaR: 'きょうはどんなふつかでしたか (kyō wa donna ichinichi deshita ka)', kr: '오늘 하루 어땠어요?' },
        { en: 'That sounds interesting.', ja: 'それは面白そうですね。', jaR: 'それはおもしろそうですね (sore wa omoshirosō desu ne)', kr: '흥미롭네요.' },
        { en: 'Can you tell me more?', ja: 'もう少し詳しく聞かせてください。', jaR: 'もうすこしくわしくきかせてください (mō sukoshi kuwashiku kikasete kudasai)', kr: '더 자세히 말해줄래요?' },
        { en: 'I feel the same way.', ja: '私も同じ感じです。', jaR: 'わたしもおなじかんじです (watashi mo onaji kanji desu)', kr: '저도 같은 생각이에요.' },
        { en: "Let's talk about something else.", ja: '別の話をしましょう。', jaR: 'べつのはなしをしましょう (betsu no hanashi o shimashō)', kr: '다른 얘기 해요.' },
        { en: 'Sorry, could you say that again?', ja: 'すみません、もう一度言ってもらえますか？', jaR: 'すみません、もういちどいってもらえますか (sumimasen, mō ichido itte moraemasu ka)', kr: '죄송한데 다시 한 번 말해줄래요?' }
      ],
      script: [
        { ai: { en: 'Hey! Good to see you. How was your day?', ja: 'こんにちは！今日はどんな一日でしたか？', jaR: 'こんにちは！きょうはどんなふつかでしたか (konnichiwa! kyō wa donna ichinichi deshita ka)', kr: '안녕하세요! 오늘 하루 어땠어요?' },
          you: { en: 'It was busy, but pretty good.', ja: '忙しかったですが、まあまあよかったです。', jaR: 'いそがしかったですが、まあまあよかったです (isogashikatta desu ga, māmā yokatta desu)', kr: '바빴는데 괜찮았어요.' },
          say: [['Busy, but good.', '忙しかったですが、よかったです。', '바빴지만 좋았어요.'], ['Not bad. How about you?', '悪くないです。あなたは？', '나쁘지 않았어요. 당신은요?']] },
        { ai: { en: 'Same here. Anything fun happen?', ja: '私も同じです。何か楽しいことはありましたか？', jaR: 'わたしもおなじです。なにかたのしいことはありましたか (watashi mo onaji desu. nanika tanoshii koto wa arimashita ka)', kr: '저도 그래요. 재미있는 일 있었어요?' },
          you: { en: 'I started learning Japanese again.', ja: 'また日本語の勉強を始めました。', jaR: 'またにほんごのべんきょうをはじめました (mata nihongo no benkyō o hajimemashita)', kr: '일본어 공부를 다시 시작했어요.' },
          say: [['I started learning Japanese.', '日本語の勉強を始めました。', '일본어 공부를 시작했어요.'], ['Nothing special, really.', '特に何もないです。', '특별한 건 없어요.']] },
        { ai: { en: 'That’s great! What made you start?', ja: 'いいですね！どうして始めたんですか？', jaR: 'いいですね！どうしてはじめたんですか (ii desu ne! dōshite hajimeta n desu ka)', kr: '좋네요! 왜 시작하셨어요?' },
          you: { en: 'We are planning a family trip to Japan.', ja: '家族で日本旅行を計画しているんです。', jaR: 'かぞくでにほんりょこうをけいかくしているんです (kazoku de nihon ryokō o keikaku shite iru n desu)', kr: '가족끼리 일본 여행을 계획하고 있어요.' },
          say: [['For a family trip to Japan.', '家族で日本旅行に行くためです。', '가족 일본 여행 때문이에요.'], ['I just wanted a new hobby.', '新しい趣味が欲しかったんです。', '새 취미를 갖고 싶었어요.']] }
      ]
    }
  ];

  var KIDS = [
    {
      id: 'hello', name: '인사', emoji: '👋', items: [
        { id: 'hello', en: 'Hello!', ja: 'こんにちは', jaR: 'こんにちは (konnichiwa)', kr: '안녕!' },
        { id: 'bye', en: 'Goodbye!', ja: 'さようなら', jaR: 'さようなら (sayōnara)', kr: '잘 가!' },
        { id: 'thanks', en: 'Thank you!', ja: 'ありがとう', jaR: 'ありがとう (arigatō)', kr: '고마워!' },
        { id: 'morning', en: 'Good morning!', ja: 'おはよう', jaR: 'おはよう (ohayō)', kr: '좋은 아침!' }
      ]
    },
    {
      id: 'animals', name: '동물', emoji: '🐰', items: [
        { id: 'cat', en: 'It’s a cat!', ja: 'ねこだよ', jaR: 'ねこだよ (neko da yo)', kr: '고양이야!' },
        { id: 'dog', en: 'It’s a dog!', ja: 'いぬだよ', jaR: 'いぬだよ (inu da yo)', kr: '강아지야!' },
        { id: 'rabbit', en: 'It’s a rabbit!', ja: 'うさぎだよ', jaR: 'うさぎだよ (usagi da yo)', kr: '토끼야!' },
        { id: 'bird', en: 'It’s a bird!', ja: 'とりだよ', jaR: 'とりだよ (tori da yo)', kr: '새야!' }
      ]
    },
    {
      id: 'fruits', name: '과일', emoji: '🍎', items: [
        { id: 'apple', en: 'It’s an apple!', ja: 'りんごだよ', jaR: 'りんごだよ (ringo da yo)', kr: '사과야!' },
        { id: 'banana', en: 'It’s a banana!', ja: 'バナナだよ', jaR: 'ばななだよ (banana da yo)', kr: '바나나야!' },
        { id: 'strawberry', en: 'It’s a strawberry!', ja: 'いちごだよ', jaR: 'いちごだよ (ichigo da yo)', kr: '딸기야!' },
        { id: 'grapes', en: 'It’s grapes!', ja: 'ぶどうだよ', jaR: 'ぶどうだよ (budō da yo)', kr: '포도야!' }
      ]
    },
    {
      id: 'colors', name: '색깔', emoji: '🎨', items: [
        { id: 'red', en: 'It’s red!', ja: 'あかだよ', jaR: 'あかだよ (aka da yo)', kr: '빨간색이야!' },
        { id: 'blue', en: 'It’s blue!', ja: 'あおだよ', jaR: 'あおだよ (ao da yo)', kr: '파란색이야!' },
        { id: 'yellow', en: 'It’s yellow!', ja: 'きいろだよ', jaR: 'きいろだよ (kiiro da yo)', kr: '노란색이야!' },
        { id: 'green', en: 'It’s green!', ja: 'みどりだよ', jaR: 'みどりだよ (midori da yo)', kr: '초록색이야!' }
      ]
    },
    {
      id: 'food', name: '음식', emoji: '🍚', items: [
        { id: 'rice', en: 'It’s rice!', ja: 'ごはんだよ', jaR: 'ごはんだよ (gohan da yo)', kr: '밥이야!' },
        { id: 'bread', en: 'It’s bread!', ja: 'パンだよ', jaR: 'ぱんだよ (pan da yo)', kr: '빵이야!' },
        { id: 'milk', en: 'It’s milk!', ja: 'ぎゅうにゅうだよ', jaR: 'ぎゅうにゅうだよ (gyūnyū da yo)', kr: '우유야!' },
        { id: 'icecream', en: 'It’s ice cream!', ja: 'アイスだよ', jaR: 'あいすだよ (aisu da yo)', kr: '아이스크림이야!' }
      ]
    },
    {
      id: 'feelings', name: '기분', emoji: '😊', items: [
        { id: 'happy', en: 'I’m happy!', ja: 'うれしい！', jaR: 'うれしい (ureshii)', kr: '기뻐!' },
        { id: 'sad', en: 'I’m sad.', ja: 'かなしい', jaR: 'かなしい (kanashii)', kr: '슬퍼.' },
        { id: 'sleepy', en: 'I’m sleepy.', ja: 'ねむい', jaR: 'ねむい (nemui)', kr: '졸려.' },
        { id: 'excited', en: 'I’m excited!', ja: 'わくわく！', jaR: 'わくわく (wakuwaku)', kr: '신나!' }
      ]
    }
  ];

  /* ================= 내장 회화 엔진 (키 없이 · 서버 AI 실패 시 폴백)
     - turns   : 자유 회화 — 사용자 말의 키워드(k)를 보고 맞춤 반응 + 다음 질문
     - generic : 무엇을 물어야 할지 모를 때의 이어가기 (같은 문장은 두 번 나오지 않음)
     - scene   : 주제 롤플레이 스크립트가 끝난 뒤의 점원·상대역 이어가기
     - h: [[학습 언어 문장, 한국어 뜻], …] 버튼 추천  */
  var DEMO = {
    en: {
      turns: [
        { k: ['spring', 'cherry', 'blossom', 'warm', '봄', '벚꽃', '계절', '따뜻'],
          t: 'Spring is the best time to go — the cherry blossoms are beautiful. Have you seen them before?',
          kr: '봄이 가기 가장 좋은 때예요. 벚꽃이 정말 아름답죠. 벚꽃을 본 적 있어요?',
          h: [['No, this will be my first time.', '아니요, 이번이 처음이에요.'], ['Yes, I saw them in Seoul.', '네, 서울에서 봤어요.']] },
        { k: ['japan', '일본', 'trip', '여행', 'travel', 'tokyo', '도쿄', 'osaka', '오사카', 'kyoto', '후쿠오카'],
          t: 'A family trip to Japan sounds exciting! Are you flying into Tokyo or Osaka?',
          kr: '가족 일본 여행이라니 신나겠네요! 도쿄로 가세요, 오사카로 가세요?',
          h: [['We are flying into Osaka.', '오사카로 들어가요.'], ['We have not booked the flights yet.', '비행기는 아직 예약 안 했어요.']] },
        { k: ['kid', 'child', 'children', 'daughter', 'son', '아이', '아이들', '딸', '아들', '가족', 'family'],
          t: 'Traveling with kids is busy but fun. How old are your children?',
          kr: '아이들과 여행하면 바쁘지만 즐겁죠. 아이들은 몇 살이에요?',
          h: [['My daughter is eight and my son is six.', '딸이 여덟 살, 아들이 여섯 살이에요.'], ['We have two children.', '아이가 둘이에요.']] },
        { k: ['food', 'eat', 'lunch', 'dinner', 'ramen', 'sushi', '음식', '먹', '점심', '저녁', '라멘', '초밥'],
          t: 'Osaka is famous for food. What do you want to eat first when you get there?',
          kr: '오사카는 음식으로 유명하죠. 도착하면 뭐부터 먹고 싶어요?',
          h: [['I want to try takoyaki.', '타코야키를 먹어보고 싶어요.'], ['Maybe some ramen.', '아마 라멘이요.']] },
        { k: ['coffee', '커피', 'morning', '아침'],
          t: 'I need coffee every morning too. Do you make it at home or buy it?',
          kr: '저도 아침마다 커피가 필요해요. 집에서 내려 마셔요, 사 마셔요?',
          h: [['I make it at home.', '집에서 내려 마셔요.'], ['I buy it on the way to work.', '출근길에 사 마셔요.']] },
        { k: ['work', 'job', 'office', 'company', '일', '회사', '직장', '업무'],
          t: 'Work has been busy for you, it sounds. What do you usually do at work?',
          kr: '일이 좀 바쁘신가 봐요. 회사에서 주로 무슨 일을 하세요?',
          h: [['I work on batteries.', '저는 배터리 일을 해요.'], ['I am usually in meetings.', '보통 회의를 해요.']] },
        { k: ['stock', 'market', 'invest', '주식', '시장', '투자', 'chart', '차트'],
          t: 'The market has been up and down a lot. Do you check it every day?',
          kr: '요즘 시장이 많이 출렁이네요. 매일 확인하세요?',
          h: [['Yes, mostly before work.', '네, 주로 출근 전에 봐요.'], ['I only check the close.', '종가만 확인해요.']] },
        { k: ['weekend', 'holiday', '주말', '쉬는', '휴일'],
          t: 'What are you planning for the weekend?',
          kr: '주말에 뭐 하실 계획이에요?',
          h: [['I will spend time with my family.', '가족과 시간을 보낼 거예요.'], ['Nothing special yet.', '아직 특별한 계획은 없어요.']] },
        { k: ['movie', 'music', 'book', 'hobby', '영화', '음악', '책', '취미'],
          t: 'What do you usually do to relax at home?',
          kr: '집에서 쉴 때 보통 뭐 하세요?',
          h: [['I watch movies with my kids.', '아이들과 영화를 봐요.'], ['I read a book before bed.', '자기 전에 책을 읽어요.']] },
        { k: ['weather', 'cold', 'hot', 'rain', 'snow', 'summer', 'winter', 'autumn', '날씨', '춥', '덥', '비', '여름', '겨울'],
          t: 'The weather has been strange this week. Do you like cold weather?',
          kr: '이번 주 날씨가 이상하네요. 추운 날씨 좋아하세요?',
          h: [['I like winter better than summer.', '여름보다 겨울이 더 좋아요.'], ['I do not like the cold.', '추위는 싫어요.']] },
        { k: ['study', 'english', 'japanese', 'learn', 'practice', '공부', '영어', '일본어', '연습'],
          t: 'You are doing well. How long have you been studying English?',
          kr: '잘하고 계세요. 영어 공부는 얼마나 하셨어요?',
          h: [['For about one year.', '일 년 정도 했어요.'], ['I started again recently.', '최근에 다시 시작했어요.']] },
        { k: ['tired', 'sleep', 'health', 'exercise', '피곤', '잠', '건강', '운동'],
          t: 'Long days can be tiring. Do you get enough sleep?',
          kr: '긴 하루를 보내면 피곤하죠. 잠은 충분히 자요?',
          h: [['About six hours.', '여섯 시간 정도요.'], ['I try to sleep early.', '일찍 자려고 해요.']] },
        { k: ['shopping', 'buy', 'bought', 'gift', '쇼핑', '사다', '샀', '선물'],
          t: 'That sounds like a good buy. Was it expensive?',
          kr: '좋은 걸 사셨네요. 비쌌어요?',
          h: [['It was on sale.', '세일 중이었어요.'], ['It was a bit expensive.', '조금 비쌌어요.']] },
        { k: ['phone', 'app', 'game', '폰', '휴대폰', '앱', '게임'],
          t: 'We spend a lot of time on our phones. Which app do you use the most?',
          kr: '요즘 폰을 많이 보죠. 어떤 앱을 제일 많이 써요?',
          h: [['Mostly a stock app.', '주로 주식 앱이요.'], ['A messenger app.', '메신저 앱이요.']] },
        { k: ['bus', 'subway', 'train', 'drive', 'car', '버스', '지하철', '기차', '운전', '차'],
          t: 'How long does it take you to get to work?',
          kr: '출근하는 데 얼마나 걸려요?',
          h: [['About forty minutes.', '사십 분 정도 걸려요.'], ['I drive every day.', '매일 운전해요.']] },
        { k: ['cook', 'restaurant', 'home', '요리', '식당', '집'],
          t: 'Do you usually cook at home, or eat out?',
          kr: '보통 집에서 요리해요, 아니면 밖에서 먹어요?',
          h: [['I usually eat out.', '보통 밖에서 먹어요.'], ['I cook on weekends.', '주말에는 요리해요.']] },
        { k: ['happy', 'good', 'great', '기분', '좋', '행복'],
          t: 'That is good to hear. What made your day good?',
          kr: '듣기 좋네요. 뭐가 좋은 하루로 만들었어요?',
          h: [['I finished my work early.', '일을 일찍 끝냈어요.'], ['I had a nice lunch.', '맛있는 점심을 먹었어요.']] },
        { k: ['tomorrow', 'next week', '내일', '다음 주', '다음주', 'later'],
          t: 'That sounds like a good plan. What time will you start tomorrow?',
          kr: '좋은 계획이네요. 내일은 몇 시에 시작해요?',
          h: [['Around nine in the morning.', '아침 아홉 시쯤이요.'], ['Right after breakfast.', '아침 먹고 바로요.']] },
        { k: ['sorry', 'again', 'slow', '미안', '다시', '천천히'],
          t: 'No problem at all. I will say it a little slower.',
          kr: '전혀 괜찮아요. 조금 천천히 말할게요.',
          h: [['Thank you, that helps.', '고마워요, 도움이 돼요.'], ['Please say it once more.', '한 번만 더 말해 주세요.']] },
        { k: ['thank', 'thanks', '고마', '감사'],
          t: 'You are very welcome. I am happy to practice with you.',
          kr: '천만에요. 함께 연습할 수 있어서 기뻐요.',
          h: [['I am happy too.', '저도 기뻐요.'], ['Let us keep going.', '계속 해 봐요.']] }
      ],
      generic: [
        { t: 'That is interesting. Could you tell me more about that?', kr: '흥미롭네요. 그 얘기 좀 더 해 줄래요?',
          h: [['Sure. Let me explain.', '네, 설명해 드릴게요.'], ['It is a long story.', '긴 이야기예요.']] },
        { t: 'I see. How did you feel about it?', kr: '그렇군요. 그 일에 대해 어떻게 느꼈어요?',
          h: [['I felt really good.', '정말 기분이 좋았어요.'], ['Honestly, I was tired.', '솔직히 좀 지쳤어요.']] },
        { t: 'Nice. What happened next?', kr: '좋네요. 그다음엔 어떻게 됐어요?',
          h: [['We went home after that.', '그다음에 집에 갔어요.'], ['Nothing much after that.', '그 뒤로는 별일 없었어요.']] },
        { t: 'Sounds good. Why did you choose that?', kr: '좋아 보여요. 왜 그걸 고르셨어요?',
          h: [['Because it was simple.', '간단해서요.'], ['It was the cheapest one.', '가장 싼 거였어요.']] },
        { t: 'I understand. Is that something you do often?', kr: '이해했어요. 자주 하는 일이에요?',
          h: [['Almost every week.', '거의 매주요.'], ['Only sometimes.', '가끔이요.']] },
        { t: 'Okay! What else is new with you these days?', kr: '좋아요! 요즘 또 새로운 일 있어요?',
          h: [['I started a new hobby.', '새 취미를 시작했어요.'], ['Not much, just work.', '별거 없어요, 그냥 일이요.']] }
      ],
      scene: [
        { t: 'Sure, I can help with that. Is there anything else you need?', kr: '네, 도와드릴게요. 더 필요한 건 없으세요?',
          h: [['That is all, thank you.', '그게 다예요, 감사합니다.'], ['One more thing, please.', '하나만 더요.']] },
        { t: 'One moment, please. Let me check that for you.', kr: '잠시만요. 확인해 드릴게요.',
          h: [['Take your time.', '천천히 하세요.'], ['Thank you for checking.', '확인해 주셔서 감사해요.']] },
        { t: 'All set. Could I have your name, please?', kr: '다 됐습니다. 성함을 알려주시겠어요?',
          h: [['It is Lee.', '이태수입니다.'], ['Sure, here is my card.', '네, 여기 제 명함이요.']] },
        { t: 'Thank you for waiting. Here you are.', kr: '기다려 주셔서 감사합니다. 여기 있습니다.',
          h: [['Thank you very much.', '정말 감사합니다.'], ['Could I get a bag, please?', '봉투 하나 주시겠어요?']] },
        { t: 'I am sorry, could you say that again a little slower?', kr: '죄송한데, 조금 천천히 다시 말해 주시겠어요?',
          h: [['Sure, no problem.', '네, 괜찮아요.'], ['Sorry, my English is not perfect.', '죄송해요, 영어가 완벽하지 않아서요.']] },
        { t: 'That is no problem at all. Anything else?', kr: '전혀 문제없습니다. 또 필요한 건요?',
          h: [['No, that is all.', '아니요, 그게 다예요.'], ['Yes, one more thing.', '네, 하나 더 있어요.']] },
        { t: 'Great. Just to confirm — is that everything?', kr: '좋습니다. 확인차 여쭤요 — 그게 전부인가요?',
          h: [['Yes, that is everything.', '네, 그게 전부예요.'], ['Actually, one more.', '사실 하나 더 있어요.']] },
        { t: 'Of course. How would you like to pay?', kr: '물론입니다. 어떻게 결제하시겠어요?',
          h: [['By card, please.', '카드로 할게요.'], ['In cash, please.', '현금으로 할게요.']] }
      ]
    },
    ja: {
      turns: [
        { k: ['spring', 'cherry', 'blossom', 'warm', '봄', '벚꽃', '계절', '따뜻'],
          t: '春が一番いい季節ですね。桜がとてもきれいです。桜を見たことはありますか？',
          kr: '봄이 가장 좋은 계절이에요. 벚꽃이 정말 예뻐요. 벚꽃을 본 적 있어요?',
          r: 'はるがいちばんいいきせつですね。さくらがとてもきれいです。さくらをみたことはありますか (haru ga ichiban ii kisetsu desu ne. sakura ga totemo kirei desu. sakura o mita koto wa arimasu ka)',
          h: [['いいえ、初めてです。', '아니요, 처음이에요.'], ['はい、韓国で見ました。', '네, 한국에서 봤어요.']] },
        { k: ['japan', '일본', 'trip', '여행', 'travel', 'tokyo', '도쿄', 'osaka', '오사카', 'kyoto', '후쿠오카'],
          t: '家族で日本旅行ですか、いいですね！東京と大阪、どちらに行きますか？',
          kr: '가족 일본 여행이라니 좋네요! 도쿄와 오사카, 어디로 가세요?',
          r: 'かぞくでにほんりょこうですか、いいですね！とうきょうとおおさか、どちらにいきますか (kazoku de nihon ryokō desu ka, ii desu ne! Tōkyō to Ōsaka, dochira ni ikimasu ka)',
          h: [['大阪に行きます。', '오사카에 가요.'], ['まだ決めていません。', '아직 정하지 않았어요.']] },
        { k: ['kid', 'child', 'children', '아이', '아이들', '딸', '아들', '가족', 'family'],
          t: 'お子さんと一緒だと、にぎやかで楽しいですね。お子さんはおいくつですか？',
          kr: '아이들과 함께면 활기차고 즐겁죠. 아이들은 몇 살이에요?',
          r: 'おこさんといっしょだと、にぎやかでたのしいですね。おこさんはおいくつですか (okosan to issho da to, nigiyaka de tanoshii desu ne. okosan wa oikutsu desu ka)',
          h: [['八歳と六歳です。', '여덟 살, 여섯 살이에요.'], ['子どもは二人います。', '아이가 둘이에요.']] },
        { k: ['food', 'eat', 'lunch', 'dinner', 'ramen', 'sushi', '음식', '먹', '점심', '저녁', '라멘', '초밥'],
          t: '大阪は食べ物がおいしいですよ。着いたら、まず何を食べたいですか？',
          kr: '오사카는 음식이 맛있어요. 도착하면 먼저 뭐를 먹고 싶어요?',
          r: 'おおさかはたべものがおいしいですよ。ついたら、まずなにをたべたいですか (Ōsaka wa tabemono ga oishii desu yo. tsuitara, mazu nani o tabetai desu ka)',
          h: [['たこ焼きを食べたいです。', '타코야키를 먹고 싶어요.'], ['ラーメンを食べたいです。', '라멘을 먹고 싶어요.']] },
        { k: ['coffee', '커피', 'morning', '아침'],
          t: '私も朝はコーヒーがないとだめなんです。家で飲みますか、それとも買いますか？',
          kr: '저도 아침엔 커피가 없으면 안 돼요. 집에서 마셔요, 아니면 사 마셔요?',
          r: 'わたしもあさはこーひーがないとだめなんです。いえでのみますか、それともかいますか (watashi mo asa wa kōhī ga nai to dame nan desu. ie de nomimasu ka, soretomo kaimasu ka)',
          h: [['家で飲みます。', '집에서 마셔요.'], ['出勤の途中で買います。', '출근길에 사요.']] },
        { k: ['work', 'job', 'office', 'company', '일', '회사', '직장', '업무'],
          t: 'お仕事、忙しそうですね。普段はどんなお仕事をされていますか？',
          kr: '일이 바쁘신가 봐요. 평소에 무슨 일을 하세요?',
          r: 'おしごと、いそがしそうですね。ふだんはどんなおしごとをされていますか (oshigoto, isogashisō desu ne. fudan wa donna oshigoto o sarete imasu ka)',
          h: [['電池の研究をしています。', '배터리 연구를 해요.'], ['会議が多いです。', '회의가 많아요.']] },
        { k: ['stock', 'market', 'invest', '주식', '시장', '투자', 'chart', '차트'],
          t: '最近は相場がよく動きますね。毎日チェックしていますか？',
          kr: '요즘 시장이 자주 움직이네요. 매일 확인해요?',
          r: 'さいきんはそうばがよくうごきますね。まいにちちぇっくしていますか (saikin wa sōba ga yoku ugokimasu ne. mainichi chekku shite imasu ka)',
          h: [['はい、出勤前に見ます。', '네, 출근 전에 봐요.'], ['終値だけ見ます。', '종가만 봐요.']] },
        { k: ['weekend', 'holiday', '주말', '쉬는', '휴일'],
          t: '週末は何をする予定ですか？',
          kr: '주말에 뭐 할 계획이에요?',
          r: 'しゅうまつはなにをするよていですか (shūmatsu wa nani o suru yotei desu ka)',
          h: [['家族と過ごします。', '가족과 지내요.'], ['まだ決めていません。', '아직 안 정했어요.']] },
        { k: ['movie', 'music', 'book', 'hobby', '영화', '음악', '책', '취미'],
          t: '家でゆっくりするときは、何をしますか？',
          kr: '집에서 쉴 때는 뭐 해요?',
          r: 'いえでゆっくりするときは、なにをしますか (ie de yukkuri suru toki wa, nani o shimasu ka)',
          h: [['子どもと映画を見ます。', '아이들과 영화를 봐요.'], ['寝る前に本を読みます。', '자기 전에 책을 읽어요.']] },
        { k: ['weather', 'cold', 'hot', 'rain', 'snow', 'summer', 'winter', 'autumn', '날씨', '춥', '덥', '비', '여름', '겨울'],
          t: '今週は天気が変ですね。寒いのは好きですか？',
          kr: '이번 주는 날씨가 이상하네요. 추운 건 좋아해요?',
          r: 'こんしゅうはてんきがへんですね。さむいのはすきですか (konshū wa tenki ga hen desu ne. samui no wa suki desu ka)',
          h: [['夏より冬が好きです。', '여름보다 겨울이 좋아요.'], ['寒いのは苦手です。', '추운 건 싫어요.']] },
        { k: ['study', 'english', 'japanese', 'learn', 'practice', '공부', '영어', '일본어', '연습'],
          t: 'お上手ですよ。日本語はどのくらい勉強していますか？',
          kr: '잘하시네요. 일본어는 얼마나 공부하셨어요?',
          r: 'おじょうずですね。にほんごはどのくらいべんきょうしていますか (ojōzu desu ne. nihongo wa dono kurai benkyō shite imasu ka)',
          h: [['一年くらいです。', '일 년 정도예요.'], ['最近また始めました。', '최근에 다시 시작했어요.']] },
        { k: ['tired', 'sleep', 'health', 'exercise', '피곤', '잠', '건강', '운동'],
          t: '長い一日だと疲れますよね。よく眠れていますか？',
          kr: '긴 하루면 피곤하죠. 잠은 잘 자요?',
          r: 'ながいいちにちだとつかれますよね。よくねむれていますか (nagai ichinichi da to tsukaremasu yo ne. yoku nemurete imasu ka)',
          h: [['六時間くらいです。', '여섯 시간 정도요.'], ['早く寝るようにしています。', '일찍 자려고 해요.']] },
        { k: ['shopping', 'buy', 'bought', 'gift', '쇼핑', '사다', '샀', '선물'],
          t: 'いい買い物でしたね。高かったですか？',
          kr: '좋은 걸 사셨네요. 비쌌어요?',
          r: 'いいかいものでしたね。たかかったですか (ii kaimono deshita ne. takakatta desu ka)',
          h: [['セールでした。', '세일이었어요.'], ['少し高かったです。', '조금 비쌌어요.']] },
        { k: ['phone', 'app', 'game', '폰', '휴대폰', '앱', '게임'],
          t: 'スマホをよく見てしまいますよね。一番よく使うアプリは何ですか？',
          kr: '폰을 자주 보게 되죠. 가장 많이 쓰는 앱은 뭐예요?',
          r: 'すまほをよくみてしまいますよね。いちばんよくつかうあぷりはなんですか (sumaho o yoku mite shimaimasu yo ne. ichiban yoku tsukau apuri wa nan desu ka)',
          h: [['株のアプリです。', '주식 앱이요.'], ['メッセージのアプリです。', '메시지 앱이요.']] },
        { k: ['bus', 'subway', 'train', 'drive', 'car', '버스', '지하철', '기차', '운전', '차'],
          t: '会社までどのくらいかかりますか？',
          kr: '회사까지 얼마나 걸려요?',
          r: 'かいしゃまでどのくらいかかりますか (kaisha made dono kurai kakarimasu ka)',
          h: [['四十分くらいです。', '사십 분 정도요.'], ['毎日車で行きます。', '매일 차로 가요.']] },
        { k: ['cook', 'restaurant', 'home', '요리', '식당', '집'],
          t: '普段は自分で料理しますか、それとも外で食べますか？',
          kr: '보통 직접 요리해요, 아니면 밖에서 먹어요?',
          r: 'ふだんはじぶんでりょうりしますか、それともそとでたべますか (fudan wa jibun de ryōri shimasu ka, soretomo soto de tabemasu ka)',
          h: [['外で食べることが多いです。', '밖에서 먹는 일이 많아요.'], ['週末は料理します。', '주말엔 요리해요.']] },
        { k: ['happy', 'good', 'great', '기분', '좋', '행복'],
          t: 'それはよかったですね。何がいい一日でしたか？',
          kr: '잘됐네요. 뭐가 좋은 하루였어요?',
          r: 'それはよかったですね。なにがいいいちにちでしたか (sore wa yokatta desu ne. nani ga ii ichinichi deshita ka)',
          h: [['仕事が早く終わりました。', '일이 일찍 끝났어요.'], ['おいしい昼ごはんを食べました。', '맛있는 점심을 먹었어요.']] },
        { k: ['tomorrow', 'next week', '내일', '다음 주', '다음주', 'later'],
          t: 'いい予定ですね。明日は何時に始めますか？',
          kr: '좋은 계획이네요. 내일은 몇 시에 시작해요?',
          r: 'いいよていですね。あしたはなんじにはじめますか (ii yotei desu ne. ashita wa nanji ni hajimemasu ka)',
          h: [['午前九時ごろです。', '오전 아홉 시쯤이요.'], ['朝ごはんの後です。', '아침 식사 후예요.']] },
        { k: ['sorry', 'again', 'slow', '미안', '다시', '천천히'],
          t: '大丈夫ですよ。もう少しゆっくり言いますね。',
          kr: '괜찮아요. 조금 천천히 말할게요.',
          r: 'だいじょうぶですよ。もうすこしゆっくりいいますね (daijōbu desu yo. mō sukoshi yukkuri iimasu ne)',
          h: [['ありがとうございます。', '고마워요.'], ['もう一度お願いします。', '한 번 더 부탁해요.']] },
        { k: ['thank', 'thanks', '고마', '감사'],
          t: 'どういたしまして。一緒に練習できてうれしいです。',
          kr: '천만에요. 함께 연습할 수 있어서 기뻐요.',
          r: 'どういたしまして。いっしょにれんしゅうできてうれしいです (dō itashimashite. issho ni renshū dekite ureshii desu)',
          h: [['私もうれしいです。', '저도 기뻐요.'], ['続けましょう。', '계속해요.']] }
      ],
      generic: [
        { t: 'それは面白いですね。もう少し詳しく教えてください。', kr: '흥미롭네요. 조금 더 자세히 알려주세요.',
          r: 'それはおもしろいですね。もうすこしくわしくおしえてください (sore wa omoshiroi desu ne. mō sukoshi kuwashiku oshiete kudasai)',
          h: [['いいですよ。', '좋아요.'], ['少し長い話です。', '조금 긴 이야기예요.']] },
        { t: 'なるほど。そのときどう感じましたか？', kr: '그렇군요. 그때 어떻게 느꼈어요?',
          r: 'なるほど。そのときどうかんじましたか (naruhodo. sono toki dō kanjimashita ka)',
          h: [['とてもうれしかったです。', '정말 기뻤어요.'], ['少し疲れました。', '조금 지쳤어요.']] },
        { t: 'いいですね。それからどうなりましたか？', kr: '좋네요. 그다음엔 어떻게 됐어요?',
          r: 'いいですね。それからどうなりましたか (ii desu ne. sore kara dō narimashita ka)',
          h: [['その後、家に帰りました。', '그 후 집에 갔어요.'], ['特に何もありませんでした。', '별일 없었어요.']] },
        { t: 'いいですね。どうしてそれを選んだんですか？', kr: '좋네요. 왜 그걸 골랐어요?',
          r: 'いいですね。どうしてそれをえらんだんですか (ii desu ne. dōshite sore o eranda n desu ka)',
          h: [['簡単だったからです。', '간단해서요.'], ['一番安かったからです。', '가장 쌌어요.']] },
        { t: 'そうなんですね。よくそうするんですか？', kr: '그렇군요. 자주 그러세요?',
          r: 'そうなんですね。よくそうするんですか (sō nan desu ne. yoku sō suru n desu ka)',
          h: [['ほぼ毎週です。', '거의 매주요.'], ['ときどきです。', '가끔이요.']] },
        { t: 'では、続けましょう。ほかに何か新しいことはありますか？', kr: '그럼 계속해요. 요즘 또 새로운 일 있어요?',
          r: 'では、つづけましょう。ほかになにかあたらしいことはありますか (de wa, tsuzukemashō. hoka ni nanika atarashii koto wa arimasu ka)',
          h: [['新しい趣味を始めました。', '새 취미를 시작했어요.'], ['特にないです。', '특별한 건 없어요.']] }
      ],
      scene: [
        { t: 'かしこまりました。ほかにご入用のものはありますか？', kr: '알겠습니다. 더 필요한 건 없으세요?',
          r: 'かしこまりました。ほかにごにゅうようのものはありますか (kashikomarimashita. hoka ni gonyūyō no mono wa arimasu ka)',
          h: [['いいえ、大丈夫です。', '아니요, 괜찮아요.'], ['もう一つお願いします。', '하나 더 부탁해요.']] },
        { t: '少々お待ちください。確認いたします。', kr: '잠시만 기다려 주세요. 확인하겠습니다.',
          r: 'しょうしょうおまちください。かくにんいたします (shōshō omachi kudasai. kakunin itashimasu)',
          h: [['ありがとうございます。', '감사합니다.'], ['ゆっくりで大丈夫です。', '천천히 하셔도 돼요.']] },
        { t: 'はい、承知しました。お名前をお願いできますか？', kr: '네, 알겠습니다. 성함을 알려주시겠어요?',
          r: 'はい、しょうちしました。おなまえをおねがいできますか (hai, shōchi shimashita. onamae o onegai dekimasu ka)',
          h: [['イー・テスです。', '이태수입니다.'], ['こちらが予約確認書です。', '여기 예약 확인서예요.']] },
        { t: 'お待たせしました。こちらです。', kr: '기다리게 해서 죄송합니다. 여기 있습니다.',
          r: 'おまたせしました。こちらです (omatase shimashita. kochira desu)',
          h: [['ありがとうございます。', '감사합니다.'], ['袋をもらえますか？', '봉투 하나 받을 수 있을까요?']] },
        { t: 'すみません、もう少しゆっくり言っていただけますか？', kr: '죄송한데, 조금 천천히 말씀해 주시겠어요?',
          r: 'すみません、もうすこしゆっくりいっていただけますか (sumimasen, mō sukoshi yukkuri itte itadakemasu ka)',
          h: [['はい、大丈夫です。', '네, 괜찮아요.'], ['日本語がまだ上手ではありません。', '일본어가 아직 서툴러요.']] },
        { t: 'もちろんです。ほかに何かありますか？', kr: '물론입니다. 더 있으세요?',
          r: 'もちろんです。ほかになにかありますか (mochiron desu. hoka ni nanika arimasu ka)',
          h: [['いいえ、以上です。', '아니요, 그게 다예요.'], ['はい、もう一つあります。', '네, 하나 더 있어요.']] },
        { t: 'ありがとうございます。では、以上でよろしいですか？', kr: '감사합니다. 그럼 이걸로 다 되셨나요?',
          r: 'ありがとうございます。では、いじょうでよろしいですか (arigatō gozaimasu. de wa, ijō de yoroshii desu ka)',
          h: [['はい、以上です。', '네, 그게 다예요.'], ['もう一つだけあります。', '하나만 더 있어요.']] },
        { t: 'かしこまりました。お支払いはどうなさいますか？', kr: '알겠습니다. 결제는 어떻게 하시겠어요?',
          r: 'かしこまりました。おしはらいはどうなさいますか (kashikomarimashita. oshiharai wa dō nasaimasu ka)',
          h: [['カードでお願いします。', '카드로 할게요.'], ['現金でお願いします。', '현금으로 할게요.']] }
      ]
    }
  };

  /* ================= 확장 콘텐츠(content-ext.js) 병합
     - 새 주제·주제별 이어가기 풀(more)·스크립트 추가분·키즈 코스·내장 엔진 풀
     - 원본 데이터는 그대로 두고 뒤에 덧붙이기만 한다 (오프라인 동작 유지) */
  if (window.FT_EXT) {
    (function (EXT) {
      function find(id) {
        for (var i = 0; i < TOPICS.length; i++) if (TOPICS[i].id === id) return TOPICS[i];
        return null;
      }
      (EXT.topics || []).forEach(function (t) { if (t && t.id && !find(t.id)) TOPICS.push(t); });
      if (EXT.scriptAdd) Object.keys(EXT.scriptAdd).forEach(function (id) {
        var tp = find(id);
        if (tp && tp.script && EXT.scriptAdd[id]) tp.script = tp.script.concat(EXT.scriptAdd[id]);
      });
      if (EXT.more) Object.keys(EXT.more).forEach(function (id) {
        var tp = find(id);
        if (tp && EXT.more[id] && EXT.more[id].length) tp.more = EXT.more[id];
      });
      (EXT.kids || []).forEach(function (c) {
        if (!c || !c.id) return;
        var hit = null;
        for (var i = 0; i < KIDS.length; i++) if (KIDS[i].id === c.id) hit = KIDS[i];
        if (hit) hit.items = hit.items.concat(c.items || []);
        else KIDS.push(c);
      });
      if (EXT.demo) ['en', 'ja'].forEach(function (lg) {
        var src = EXT.demo[lg] || {};
        ['turns', 'generic', 'scene'].forEach(function (k) {
          if (src[k] && src[k].length) DEMO[lg][k] = (DEMO[lg][k] || []).concat(src[k]);
        });
      });
    })(window.FT_EXT);
  }

  window.FT_DATA = { topics: TOPICS, kids: KIDS, demo: DEMO };
})();
