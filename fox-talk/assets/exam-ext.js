/* Fox Talk · 모의시험 확장 — OPIc 63문항 · SJPT 48문항
   기존 exam-opic.js / exam-sjpt.js 뒤에 로드되어 문제 은행을 덧붙인다.
   OPIc: M(초급, 뜻, 중급, 뜻, 고급, 뜻) / SJPT: J(일본어, 뜻, 읽기 ×3단계)
*/
(function () {
  'use strict';
  function M(bt, bk, mt, mk, at, ak) {
    return { basic: { t: bt, kr: bk }, mid: { t: mt, kr: mk }, adv: { t: at, kr: ak } };
  }
  function J(bt, bk, br, mt, mk, mr, at, ak, ar) {
    return { basic: { t: bt, kr: bk, r: br }, mid: { t: mt, kr: mk, r: mr }, adv: { t: at, kr: ak, r: ar } };
  }

  /* ================= OPIc · 배경설문 주제 추가 ================= */
  var OPIC_TOPICS = [
    {
      id: 'food', name: '요리 · 음식', icon: 'utensils',
      combos: [
        {
          id: 'fd-1', kind: '콤보 · 묘사', limit: 90,
          q: { en: 'Describe your favorite restaurant. What kind of food do they serve, and what does the place look like?', kr: '가장 좋아하는 식당을 묘사해 주세요. 어떤 음식을 주고, 가게는 어떻게 생겼나요?' },
          models: M(
            'I like a small Korean restaurant near my house. They serve rice and soup. It is clean and warm.',
            '집 근처 작은 한식당을 좋아해요. 밥과 국을 줘요. 깨끗하고 따뜻해요.',
            'My favorite restaurant is a small Korean place near my home. It serves simple home-style food like soup and grilled fish. The room is small but warm, and the owner always says hello.',
            '가장 좋아하는 식당은 집 근처 작은 한식당이에요. 국과 생선구이 같은 소박한 집밥을 내요. 가게는 작지만 따뜻하고, 사장님이 항상 인사해 주세요.',
            'My favorite restaurant is a tiny Korean place just two minutes from my apartment. The menu is short — soup, grilled fish, and a few side dishes — but everything tastes homemade. The owner remembers my family, and the tables are close together, so it feels friendly rather than crowded.',
            '가장 좋아하는 식당은 아파트에서 2분 거리에 있는 아주 작은 한식당이에요. 메뉴는 국, 생선구이, 반찬 몇 가지로 짧지만 모든 게 집밥 맛이에요. 사장님이 우리 가족을 기억하시고, 테이블이 가까워서 붐빈다기보다 정겨운 느낌이에요.'
          ),
          points: ['음식점 묘사는 “위치 → 메뉴 → 분위기” 순서로 말하면 3문장이 자연스럽게 나와요.', 'taste, warm, clean 같은 형용사를 꼭 하나씩 넣어 보세요.']
        },
        {
          id: 'fd-2', kind: '콤보 · 루틴', limit: 90,
          q: { en: 'Tell me what you usually eat for breakfast, and how you prepare it.', kr: '아침에 보통 무엇을 먹고, 어떻게 준비하는지 말해 주세요.' },
          models: M(
            'I usually eat bread and coffee. I make coffee at home. It takes five minutes.',
            '보통 빵과 커피를 먹어요. 집에서 커피를 만들어요. 오 분 걸려요.',
            'I usually have toast, an egg, and coffee. I boil the egg and make coffee at home. It takes about ten minutes, so I can do it before work.',
            '보통 토스트, 달걀, 커피를 먹어요. 달걀을 삶고 집에서 커피를 내려요. 10분 정도 걸려서 출근 전에 할 수 있어요.',
            'My breakfast is simple and fast. I toast some bread, boil an egg, and make coffee at home. While the egg is cooking, I check messages and wake my kids. It takes ten minutes, and eating together makes the morning calm rather than rushed.',
            '제 아침은 간단하고 빨라요. 빵을 굽고, 달걀을 삶고, 집에서 커피를 내립니다. 달걀이 익는 동안 메시지를 확인하고 아이들을 깨워요. 10분이면 끝나고, 같이 먹으면 아침이 서두르기보다 차분해집니다.'
          ),
          points: ['루틴은 시간 표현(about ten minutes, before work)과 함께 말하세요.', '동작을 순서대로(fry, boil, while ~) 이어 붙이면 길게 말할 수 있어요.']
        },
        {
          id: 'fd-3', kind: '콤보 · 과거 경험', limit: 90,
          q: { en: 'Tell me about a time you cooked for other people. What did you make, and how did it go?', kr: '다른 사람을 위해 요리했던 경험을 말해 주세요. 무엇을 만들었고, 어떻게 됐나요?' },
          models: M(
            'Last year, I cooked dinner for my family. I made kimchi fried rice. It was good.',
            '작년에 가족을 위해 저녁을 요리했어요. 김치볶음밥을 만들었어요. 맛있었어요.',
            'Last year, I cooked dinner for my wife and her parents. I made grilled fish and soup. I was nervous, but they said it was good.',
            '작년에 아내와 장인·장모님께 저녁을 대접했어요. 생선구이와 국을 만들었어요. 긴장했지만 맛있다고 해 주셨어요.',
            'Two winters ago, I cooked dinner for my wife’s parents for the first time. I made grilled fish, soup, and a few side dishes. I burned one dish, but my father-in-law laughed and said it was fine. That night taught me that the effort matters more than the result.',
            '2년 전 겨울, 장인·장모님께 처음으로 저녁을 대접했어요. 생선구이와 국, 반찬 몇 가지를 만들었는데 하나를 태웠어요. 장인어른이 웃으시며 괜찮다고 하셨어요. 그날 “결과보다 정성이 중요하다”는 걸 배웠어요.'
          ),
          points: ['과거 경험은 시제를 계속 과거로 유지하세요(burn → burned).', '마지막에 배운 점을 한 문장 덧붙이면 고급처럼 들려요.']
        }
      ]
    },
    {
      id: 'shopping2', name: '쇼핑', icon: 'bag',
      combos: [
        {
          id: 'sh-1', kind: '콤보 · 묘사', limit: 90,
          q: { en: 'Describe the place where you usually shop for clothes or shoes. What is it like?', kr: '옷이나 신발을 보통 사는 곳을 묘사해 주세요. 어떤 곳인가요?' },
          models: M(
            'I usually shop at a big store near my house. It is clean and not expensive. I buy clothes there.',
            '보통 집 근처 큰 매장에서 쇼핑해요. 깨끗하고 비싸지 않아요. 거기서 옷을 사요.',
            'I usually buy clothes at a large store about fifteen minutes away. It has many sizes and the prices are fair. I go there on weekends with my family.',
            '보통 15분 거리의 큰 매장에서 옷을 사요. 사이즈가 다양하고 가격이 적당해요. 주말에 가족과 함께 가요.',
            'My go-to place is a large clothing store fifteen minutes from home. It has three floors: clothes for adults, kids’ items, and shoes. The fitting rooms are clean, and returns are easy, which matters to me because I never like my first choice.',
            '제 단골은 집에서 15분 거리의 큰 의류 매장이에요. 3층으로 되어 있고, 성인 옷, 아이 옷, 신발이 나뉘어 있어요. 탈의실이 깨끗하고 반품이 쉬워서 좋아요. 저는 첫 선택이 마음에 들 때가 거의 없거든요.'
          ),
          points: ['장소 묘사는 “위치 → 규모/층 → 특징” 순서로.', 'returns are easy 같은 실제 생활 정보가 들어가면 훨씬 자연스러워요.']
        },
        {
          id: 'sh-2', kind: '콤보 · 루틴', limit: 90,
          q: { en: 'How do you usually decide what to buy when you shop online?', kr: '온라인 쇼핑에서 무엇을 살지 보통 어떻게 정하나요?' },
          models: M(
            'I look at the price and the reviews. Then I buy it.',
            '가격과 후기를 봐요. 그리고 사요.',
            'First, I compare the price at two or three stores. Then I read the reviews, especially the bad ones. After that, I decide.',
            '먼저 두세 곳에서 가격을 비교해요. 그다음 후기를 읽는데 특히 나쁜 후기를 봐요. 그 후에 결정해요.',
            'I start by putting a few items in the cart, then I wait a day. If I still want it the next morning, I compare reviews and delivery dates. I read the negative reviews first, because they usually tell me about size or quality problems.',
            '일단 몇 개를 장바구니에 담고 하루를 기다려요. 다음 날 아침에도 갖고 싶으면 후기와 배송일을 비교합니다. 나쁜 후기를 먼저 읽는데, 사이즈나 품질 문제를 알려 주기 때문이에요.'
          ),
          points: ['“먼저 → 그다음 → 마지막” 신호어로 순서를 잡으세요.', '이유(because ~)를 붙이면 중급 이상으로 들려요.']
        },
        {
          id: 'sh-3', kind: '콤보 · 과거 경험', limit: 90,
          q: { en: 'Tell me about a purchase you regret. What did you buy, and why do you regret it?', kr: '후회하는 구매에 대해 말해 주세요. 무엇을 샀고 왜 후회하나요?' },
          models: M(
            'I bought a jacket last year. It was too small. I never wore it.',
            '작년에 재킷을 샀어요. 너무 작았어요. 한 번도 안 입었어요.',
            'Last year, I bought a jacket online without trying it. The size was wrong and the color was brighter than the photo. I returned it, but I lost the shipping fee.',
            '작년에 입어보지 않고 온라인으로 재킷을 샀어요. 사이즈가 안 맞고 색이 사진보다 밝았어요. 반품했지만 배송비를 잃었어요.',
            'A few years ago, I bought an expensive coffee machine because I saw a video review. I used it for two weeks and then went back to simple coffee. The machine was fine, but it took too much time to clean. Now I check how much work a product needs before I buy it.',
            '몇 년 전 영상 후기를 보고 비싼 커피 머신을 샀어요. 2주 쓰고 다시 간단한 커피로 돌아갔죠. 기계는 좋았지만 청소가 너무 번거로웠어요. 이제는 사기 전에 “관리가 얼마나 번거로운지”를 먼저 따져요.'
          ),
          points: ['후회의 이유를 구체적으로(사이즈, 색, 관리) 말하면 좋아요.', '마지막에 “그래서 지금은 ~한다”로 현재와 연결하세요.']
        }
      ]
    },
    {
      id: 'music2', name: '음악', icon: 'spark',
      combos: [
        {
          id: 'mu-1', kind: '콤보 · 묘사', limit: 90,
          q: { en: 'Describe the music you like. What kind is it, and when do you listen to it?', kr: '좋아하는 음악을 묘사해 주세요. 어떤 종류이고 언제 듣나요?' },
          models: M(
            'I like quiet pop music. I listen to it in the car. It makes me happy.',
            '조용한 팝 음악을 좋아해요. 차에서 들어요. 기분이 좋아져요.',
            'I like soft pop and old songs. I listen to them on the way to work and before bed. They help me relax.',
            '잔잔한 팝과 옛날 노래를 좋아해요. 출근길과 자기 전에 들어요. 마음이 편해져요.',
            'My taste is simple: soft pop and old songs from the nineties. I listen on the subway in the morning, but never at work, because I lose focus. At night I play quiet piano music while my kids fall asleep.',
            '제 취향은 단순해요. 잔잔한 팝과 90년대 옛날 노래요. 아침 지하철에서 듣고, 일할 때는 집중이 흐트러져서 안 들어요. 밤에는 아이들이 잠들 때 조용한 피아노 곡을 틀어 줍니다.'
          ),
          points: ['음악 묘사는 장르 + 언제 + 왜로 나누면 좋아요.', 'never at work처럼 예외를 하나 넣으면 구체적으로 들려요.']
        },
        {
          id: 'mu-2', kind: '콤보 · 루틴', limit: 90,
          q: { en: 'Tell me how you usually find new music.', kr: '새 음악을 보통 어떻게 찾는지 말해 주세요.' },
          models: M(
            'I find new music on YouTube. I also ask my friends.',
            '유튜브에서 새 음악을 찾아요. 친구에게도 물어봐요.',
            'I usually find music through playlists on my phone. Sometimes my wife recommends songs. I save the ones I like in one list.',
            '보통 폰의 플레이리스트로 음악을 찾아요. 가끔 아내가 추천해 줘요. 마음에 드는 곡은 한 리스트에 저장해요.',
            'Most of my new music comes from short videos and playlists. If a song stays in my head for two days, I save it. I also share one song a week with a friend, and he sends me one back. That small habit has introduced me to more music than any app.',
            '새 음악은 대부분 짧은 영상과 플레이리스트에서 만나요. 이틀 동안 머릿속에 남는 곡이면 저장합니다. 친구와 일주일에 한 곡씩 주고받는 습관도 있는데, 어떤 앱보다 다양한 음악을 알게 해 줬어요.'
          ),
          points: ['방법을 두세 개 나열하면 길게 말할 수 있어요.', '구체적인 습관(one song a week)이 들어가면 실감 나요.']
        },
        {
          id: 'mu-3', kind: '콤보 · 과거 경험', limit: 90,
          q: { en: 'Tell me about a song or concert that you remember well.', kr: '기억에 남는 노래나 공연에 대해 말해 주세요.' },
          models: M(
            'I remember a concert last year. It was fun. The music was loud.',
            '작년 콘서트가 기억나요. 재미있었어요. 음악이 컸어요.',
            'Two years ago, I went to a small concert with my wife. The singer played acoustic guitar. We stood close to the stage and it was wonderful.',
            '2년 전 아내와 작은 공연에 갔어요. 가수가 어쿠스틱 기타를 쳤어요. 무대 가까이 서서 정말 좋았어요.',
            'Before my daughter was born, my wife and I went to a small outdoor concert. It was raining a little, and nobody left. The band played one slow song at the end, and everyone sang together. I still hear that song and remember that evening.',
            '딸이 태어나기 전, 아내와 작은 야외 공연에 갔어요. 비가 조금 왔는데 아무도 떠나지 않았죠. 마지막에 밴드가 느린 곡을 연주하자 모두 함께 노래했어요. 지금도 그 노래를 들으면 그 저녁이 떠올라요.'
          ),
          points: ['장면(비, 관객, 마지막 곡)을 하나 넣으면 이야기가 살아나요.', '마지막에 “지금도 ~하면 떠오른다”로 닫으면 좋아요.']
        }
      ]
    },
    {
      id: 'weather2', name: '계절 · 날씨', icon: 'map',
      combos: [
        {
          id: 'we-1', kind: '콤보 · 묘사', limit: 90,
          q: { en: 'Describe the weather in your city in autumn. What do people do then?', kr: '사는 도시의 가을 날씨를 묘사해 주세요. 그때 사람들은 무엇을 하나요?' },
          models: M(
            'Autumn is cool and dry. The sky is blue. People go hiking.',
            '가을은 시원하고 건조해요. 하늘이 파래요. 사람들은 등산을 가요.',
            'In my city, autumn is cool and clear. The sky is blue and the air is fresh. Many people go hiking or walk by the river on weekends.',
            '우리 동네 가을은 시원하고 맑아요. 하늘이 파랗고 공기가 상쾌해요. 주말에 등산하거나 강변을 걷는 사람이 많아요.',
            'Autumn here is short but beautiful. Days are sunny and cool, though mornings are cold. The trees around the park turn red and yellow. Families take photos there, and small cafes get busy on weekend afternoons.',
            '여기 가을은 짧지만 아름다워요. 낮은 맑고 시원하지만 아침은 쌀쌀합니다. 공원 나무들이 빨갛고 노랗게 물들어요. 가족들이 사진을 찍고, 주말 오후엔 작은 카페들이 붐빕니다.'
          ),
          points: ['날씨는 온도·하늘·공기 세 가지로 나눠 묘사하세요.', '사람들의 행동을 덧붙이면 “묘사 + 경험”이 됩니다.']
        },
        {
          id: 'we-2', kind: '콤보 · 루틴', limit: 90,
          q: { en: 'What do you usually do on a rainy day?', kr: '비 오는 날에는 보통 무엇을 하나요?' },
          models: M(
            'On a rainy day, I stay home. I watch TV with my family.',
            '비 오는 날엔 집에 있어요. 가족과 TV를 봐요.',
            'When it rains, I usually stay home and read or watch a movie with my kids. We also cook something warm like soup.',
            '비가 오면 보통 집에서 책을 읽거나 아이들과 영화를 봐요. 국처럼 따뜻한 것도 끓여요.',
            'On rainy days, my plan gets simple. I take the bus instead of walking, and I leave earlier. At home we make soup and watch a movie. Honestly, I like it — the rain gives me a good reason to slow down.',
            '비 오는 날은 계획이 단순해져요. 걷는 대신 버스를 타고 조금 일찍 나섭니다. 집에서는 국을 끓이고 영화를 봐요. 솔직히 좋아해요. 비가 “느려질 이유”를 만들어 주거든요.'
          ),
          points: ['평소와 달라지는 점(bus instead of walking)을 넣으면 구체적이에요.', '감정 한 문장(Honestly, I like it)으로 마무리해 보세요.']
        },
        {
          id: 'we-3', kind: '콤보 · 과거 경험', limit: 90,
          q: { en: 'Tell me about a time the weather changed your plans.', kr: '날씨 때문에 계획이 바뀐 경험을 말해 주세요.' },
          models: M(
            'Last summer, it rained a lot. We could not go to the beach. We stayed home.',
            '지난여름 비가 많이 왔어요. 바다에 못 갔어요. 집에 있었어요.',
            'Last summer, we planned a beach trip. A typhoon came, so we went to a museum instead. It was actually interesting.',
            '지난여름 바다 여행을 계획했어요. 태풍이 와서 대신 박물관에 갔어요. 오히려 재미있었어요.',
            'Two summers ago, we booked a beach house for the weekend. A typhoon arrived on Friday, so we changed the plan and stayed in the city. We visited a small museum and ate at a market instead. The kids still talk about it.',
            '2년 전 여름, 주말에 바닷가 숙소를 예약했어요. 금요일에 태풍이 와서 계획을 바꿔 도시에 머물렀죠. 대신 작은 박물관에 가고 시장에서 먹었어요. 아이들은 아직도 그 이야기를 해요.'
          ),
          points: ['바뀐 계획과 대신 한 일을 짝지어 말하면 좋아요.', '결과가 오히려 좋았다는 반전을 넣으면 점수가 올라가요.']
        }
      ]
    }
  ];

  /* ================= OPIc · 롤플레이 추가 (rp-8 ~ rp-16) ================= */
  var OPIC_ROLLPLAY = [
    {
      id: 'rp-8', kind: '롤플레이', limit: 90,
      q: { en: 'You have a dinner reservation for four people tonight, but two friends cannot come. Call the restaurant, explain the change, and ask if the reservation can be kept.', kr: '오늘 저녁 네 명 예약이 있는데 두 명이 못 오게 되었습니다. 식당에 전화해 변경을 설명하고 예약을 유지할 수 있는지 물어보세요.' },
      models: M(
        'Hello, I have a reservation tonight for four. Two people cannot come. Can we keep the table?',
        '안녕하세요, 오늘 저녁 네 명 예약이 있는데 두 명이 못 와요. 자리를 유지할 수 있나요?',
        'Hello, this is Taesu Lee. I have a table for four at seven tonight. Two friends cannot come, so we will be only two people. Is that okay?',
        '안녕하세요, 이태수입니다. 오늘 7시에 네 명 예약이 있어요. 두 명이 못 와서 두 명만 갑니다. 괜찮을까요?',
        'Hello, I’m calling about my reservation at seven tonight under the name Lee. It was for four people, but two friends just canceled. We’d still like to come as two. Would it be possible to keep the table, or should we change to a smaller one?',
        '안녕하세요, 오늘 7시 이 이름으로 한 예약 건으로 전화드렸어요. 네 명이었는데 두 명이 취소해서 두 명만 가려고 합니다. 자리를 유지할 수 있을까요, 아니면 작은 테이블로 바꿔야 할까요?'
      ),
      points: ['인사 → 예약 정보(시간·이름) → 변경 내용 → 질문 순서로 말하세요.', '인원이 줄어드는 경우엔 “Is that okay?”로 한 번 더 확인하세요.']
    },
    {
      id: 'rp-9', kind: '롤플레이', limit: 90,
      q: { en: 'You bought a sweater last week, but the size is wrong. Go to the store, explain the problem, and ask about an exchange.', kr: '지난주에 스웨터를 샀는데 사이즈가 맞지 않습니다. 매장에 가서 문제를 설명하고 교환 방법을 물어보세요.' },
      models: M(
        'Hello, I bought this sweater last week. It is too small. Can I exchange it?',
        '안녕하세요, 지난주에 이 스웨터를 샀어요. 너무 작아요. 교환할 수 있나요?',
        'Hello, I bought this sweater here last week. The size is too small for me. I have the receipt. Could I exchange it for a larger one?',
        '안녕하세요, 지난주에 여기서 이 스웨터를 샀어요. 저한테 너무 작아요. 영수증도 있어요. 더 큰 사이즈로 교환할 수 있을까요?',
        'Hello, I bought this sweater here last Saturday. I tried it at home and it’s too small around the shoulders. I still have the receipt and the tag. Could I exchange it for a larger size, or if that one is sold out, would a refund be possible?',
        '안녕하세요, 지난 토요일에 여기서 이 스웨터를 샀어요. 집에서 입어 보니 어깨가 너무 작아요. 영수증과 택도 있습니다. 더 큰 사이즈로 교환할 수 있을까요? 만약 그 사이즈가 없으면 환불도 가능한가요?'
      ),
      points: ['구매 시점·영수증 유무를 먼저 말하면 처리가 빨라져요.', '교환 + 대안(환불)을 함께 물으면 실제 회화처럼 들려요.']
    },
    {
      id: 'rp-10', kind: '롤플레이', limit: 90,
      q: { en: 'You are lost near a station. Ask a stranger for directions to your hotel, and make sure you understand the answer.', kr: '역 근처에서 길을 잃었습니다. 낯선 사람에게 호텔까지 가는 길을 묻고, 답을 정확히 이해했는지 확인하세요.' },
      models: M(
        'Excuse me, where is this hotel? I am lost.',
        '실례합니다, 이 호텔이 어디예요? 길을 잃었어요.',
        'Excuse me, could you help me? I am looking for Harbor Hotel. Is it far from here?',
        '실례합니다, 도와주실 수 있나요? 하버 호텔을 찾고 있어요. 여기서 먼가요?',
        'Excuse me, sorry to bother you. I’m trying to find Harbor Hotel, but I can’t read the map well. Should I go straight and turn left at the big sign? Just to make sure, is it about ten minutes on foot?',
        '실례합니다, 번거롭게 해 죄송해요. 하버 호텔을 찾고 있는데 지도가 잘 안 읽혀요. 큰 간판까지 직진해서 왼쪽으로 도는 게 맞나요? 확인차 여쭤요, 걸어서 10분 정도인가요?'
      ),
      points: ['먼저 “Excuse me”로 말을 걸고, 목적지를 한 번에 정확히 말하세요.', '상대 설명을 되풀이(Just to make sure ~)하면 고급 표현이에요.']
    },
    {
      id: 'rp-11', kind: '롤플레이', limit: 90,
      q: { en: 'You have a cold and a sore throat. Talk to a pharmacist, describe your symptoms, and ask for medicine.', kr: '감기와 목 통증이 있습니다. 약사에게 증상을 설명하고 약을 요청하세요.' },
      models: M(
        'I have a cold. My throat hurts. I need medicine.',
        '감기에 걸렸어요. 목이 아파요. 약이 필요해요.',
        'Hello, I have a sore throat and a runny nose since yesterday. Do you have something for a cold?',
        '안녕하세요, 어제부터 목이 아프고 콧물이 나요. 감기약 있나요?',
        'Hello, I’ve had a sore throat and a slight fever since yesterday. I’m not allergic to anything, but I get sleepy easily. Is there a medicine that won’t make me too drowsy? I have to work this afternoon.',
        '안녕하세요, 어제부터 목이 아프고 미열이 있어요. 알레르기는 없지만 쉽게 졸려요. 너무 졸리지 않은 약이 있을까요? 오후에 일해야 해서요.'
      ),
      points: ['증상 + 기간 + 알레르기 세 가지를 꼭 넣으세요.', '“won’t make me drowsy”처럼 조건을 말하면 실전적이에요.']
    },
    {
      id: 'rp-12', kind: '롤플레이', limit: 90,
      q: { en: 'You need to move a meeting because of a family event. Call your colleague, explain, and suggest two times.', kr: '가족 일정 때문에 회의를 옮겨야 합니다. 동료에게 전화해 설명하고 두 가지 시간을 제안하세요.' },
      models: M(
        'Hello, I have a family thing. Can we move the meeting? Nine or two is okay for me.',
        '안녕하세요, 가족 일이 생겨서 회의를 옮길 수 있을까요? 9시나 2시 괜찮아요.',
        'Hi, it’s Taesu. Something came up with my family this afternoon. Could we move our meeting to tomorrow morning at nine, or Thursday afternoon at two?',
        '안녕, 태수야. 오늘 오후에 가족 일이 생겼어. 회의를 내일 오전 9시나 목요일 오후 2시로 옮길 수 있을까?',
        'Hi, it’s Taesu. I’m sorry for the short notice, but I have to pick up my daughter from school today. Could we move our meeting? Tomorrow at nine or Thursday at two both work for me, so please pick whichever is easier. I’ll send the agenda tonight.',
        '안녕, 태수야. 갑자기 알려서 미안한데 오늘 딸을 학교에서 데려와야 해. 회의를 옮길 수 있을까? 내일 9시나 목요일 2시 둘 다 가능하니까 편한 쪽으로 정해 줘. 안건은 오늘 밤에 보낼게.'
      ),
      points: ['사과 한마디 + 이유 + 구체적인 대안 두 개가 롤플레이의 정석이에요.', '대안을 제시할 때 “both work for me”로 선택권을 넘기면 좋아요.']
    },
    {
      id: 'rp-13', kind: '롤플레이', limit: 90,
      q: { en: 'Your bank card is not working at the ATM. Call the bank, explain the problem, and ask what you should do.', kr: 'ATM에서 은행 카드가 작동하지 않습니다. 은행에 전화해 문제를 설명하고 어떻게 해야 하는지 물어보세요.' },
      models: M(
        'Hello, my card is not working. What should I do?',
        '안녕하세요, 제 카드가 안 돼요. 어떻게 해야 하나요?',
        'Hello, my bank card is not working at the ATM. I tried two machines, but it says the card cannot be used. Could you check my account?',
        '안녕하세요, ATM에서 카드가 안 돼요. 두 대나 해 봤는데 사용할 수 없다고 나와요. 제 계좌를 확인해 주실 수 있나요?',
        'Hello, I’m having trouble with my card. It works when I pay in stores, but the ATM says it can’t be used. I tried two machines at the station this morning. Is there a block on my account, or do I need a new card?',
        '안녕하세요, 카드에 문제가 있어서요. 매장 결제는 되는데 ATM에서는 사용할 수 없다고 나옵니다. 오늘 아침 역에서 두 대나 시도했어요. 계좌가 정지된 건가요, 아니면 새 카드를 받아야 하나요?'
      ),
      points: ['무엇이 되고 무엇이 안 되는지 구분해 말하면 해결이 빨라져요.', '예/아니오 질문 두 개를 던지면 대화가 바로 이어져요.']
    },
    {
      id: 'rp-14', kind: '롤플레이', limit: 90,
      q: { en: 'Your luggage did not arrive at the airport. Report it at the baggage desk and ask how it will be delivered.', kr: '공항에서 짐이 도착하지 않았습니다. 수하물 데스크에 신고하고 어떻게 배달되는지 물어보세요.' },
      models: M(
        'My bag did not come. Here is my ticket. Can you help me?',
        '제 가방이 안 나왔어요. 여기 티켓이요. 도와주실 수 있나요?',
        'Hello, my suitcase did not arrive. I waited at the belt for thirty minutes. Here is my baggage tag. Could you check where it is?',
        '안녕하세요, 제 캐리어가 안 나왔어요. 벨트에서 30분 기다렸어요. 여기 수하물표입니다. 어디 있는지 확인해 주실 수 있나요?',
        'Hello, my checked bag didn’t arrive. It’s a black suitcase with a red ribbon. I waited until the belt stopped. Could you trace it and tell me when it will be delivered to my hotel? I’ll be here for three days.',
        '안녕하세요, 부친 짐이 안 나왔어요. 빨간 리본이 달린 검은 캐리어예요. 벨트가 멈출 때까지 기다렸습니다. 조회해서 호텔로 언제 배달되는지 알려 주실 수 있나요? 3일 머물 예정이에요.'
      ),
      points: ['가방 특징(색·표식)과 기다린 시간을 말하면 신고가 정확해져요.', '배달 시점을 묻는 질문을 꼭 붙이세요.']
    },
    {
      id: 'rp-15', kind: '롤플레이', limit: 90,
      q: { en: 'The washing machine in your apartment is broken. Call the building manager and ask for a repair.', kr: '아파트 세탁기가 고장 났습니다. 건물 관리인에게 전화해 수리를 요청하세요.' },
      models: M(
        'Hello, my washing machine is broken. Can you fix it?',
        '안녕하세요, 세탁기가 고장 났어요. 고쳐 주실 수 있나요?',
        'Hello, this is apartment 302. The washing machine is not working. Water does not go out. When can someone come?',
        '안녕하세요, 302호입니다. 세탁기가 작동하지 않아요. 물이 빠지지 않습니다. 언제 오실 수 있나요?',
        'Hello, this is apartment 302. Our washing machine stopped in the middle of a cycle and the water won’t drain. Could you send someone today or tomorrow morning? I can be home after six.',
        '안녕하세요, 302호인데요. 세탁기가 세탁 중에 멈췄고 물이 빠지지 않아요. 오늘이나 내일 오전에 사람을 보내 주실 수 있나요? 저는 6시 이후에 집에 있어요.'
      ),
      points: ['호수 → 증상 → 가능한 시간 순서로 짧게.', '“I can be home after six”처럼 내 조건을 알려 주세요.']
    },
    {
      id: 'rp-16', kind: '롤플레이', limit: 90,
      q: { en: 'You need a file from a coworker for a report due tomorrow. Call them, explain the deadline, and ask when you can get it.', kr: '내일 마감인 보고서에 필요한 파일이 동료에게 있습니다. 전화해 마감을 설명하고 언제 받을 수 있는지 물어보세요.' },
      models: M(
        'Hello, I need the file for tomorrow. When can I get it?',
        '안녕하세요, 내일 필요한 파일인데 언제 받을 수 있나요?',
        'Hi, it’s Taesu. I’m finishing the report tonight. Could you send me the sales file? I need it before six if possible.',
        '안녕하세요, 태수입니다. 오늘 밤 보고서를 마무리해요. 매출 파일을 보내 주실 수 있나요? 가능하면 6시 전에 필요해요.',
        'Hi, it’s Taesu. I’m working on the report that’s due tomorrow morning, and I still need the sales file from your team. Could you send it by six tonight? If that’s difficult, please tell me the earliest time — I can adjust the order of my work.',
        '안녕하세요, 태수입니다. 내일 오전 마감 보고서를 쓰고 있는데 아직 팀 매출 파일이 필요해요. 오늘 6시까지 보내 주실 수 있나요? 어려우면 가장 빠른 시간을 알려 주세요. 제 작업 순서는 조정할 수 있어요.'
      ),
      points: ['마감과 필요한 것, 원하는 시간을 한 번에 말하세요.', '“If that’s difficult, ~”로 상대 사정을 배려하면 고급 표현이에요.']
    }
  ];

  /* ================= OPIc · 돌발 질문 추가 (8) ================= */
  var OPIC_SURPRISE = [
    {
      id: 'sp-health', kind: '돌발 · 건강', limit: 90,
      q: { en: 'People say sleep is the most important part of health. What do you do to stay healthy?', kr: '사람들은 수면이 건강에서 가장 중요하다고 합니다. 건강을 위해 무엇을 하시나요?' },
      models: M(
        'I try to sleep eight hours. I also walk every day. It is good for me.',
        '여덟 시간 자려고 해요. 매일 걷기도 해요. 저한테 좋아요.',
        'I try to sleep seven or eight hours and walk for thirty minutes after dinner. I also drink less coffee after lunch, because it keeps me awake.',
        '일곱~여덟 시간 자려고 하고 저녁 먹고 30분 걷습니다. 점심 이후엔 커피를 줄여요. 잠을 방해하거든요.',
        'For me, health starts with sleep. I go to bed around eleven and keep my phone out of the bedroom. I also walk to the station instead of driving when the weather is good. These two habits are small, but I feel the difference on busy weeks.',
        '저에게 건강은 수면에서 시작해요. 11시쯤 자고 침실엔 폰을 두지 않습니다. 날씨가 좋으면 차 대신 역까지 걸어요. 두 습관은 작지만 바쁜 주엔 차이를 느낍니다.'
      ),
      points: ['구체적인 습관 두 개 + 이유 하나면 충분해요.', '숫자(7~8시간, 11시)를 넣으면 신뢰감이 생겨요.']
    },
    {
      id: 'sp-sns', kind: '돌발 · SNS', limit: 90,
      q: { en: 'How often do you use social media, and what do you usually look at?', kr: 'SNS를 얼마나 자주 쓰고, 주로 무엇을 보시나요?' },
      models: M(
        'I use it every day. I look at photos and short videos.',
        '매일 써요. 사진과 짧은 영상을 봐요.',
        'I use social media about an hour a day, mostly in the evening. I look at short videos and news. I try not to post much.',
        '하루 한 시간 정도, 주로 저녁에 써요. 짧은 영상과 뉴스를 봐요. 글은 거의 안 올려요.',
        'I check social media twice a day, in the morning and after dinner. I mostly follow news and a few friends. I stopped following accounts that made me feel rushed, and my screen time went down a lot.',
        '아침과 저녁, 하루 두 번 확인해요. 주로 뉴스와 몇몇 친구를 봅니다. 조급하게 만드는 계정은 팔로우를 끊었고, 그 뒤 화면 사용 시간이 많이 줄었어요.'
      ),
      points: ['빈도 + 시간대 + 보는 내용 순서로 말하면 정리돼요.', '달라진 점(줄였다)을 넣으면 고급 답변이 돼요.']
    },
    {
      id: 'sp-commute', kind: '돌발 · 통근', limit: 90,
      q: { en: 'Describe your commute to work. How do you get there, and what do you do on the way?', kr: '출근길을 묘사해 주세요. 어떻게 가고, 가는 동안 무엇을 하나요?' },
      models: M(
        'I go to work by bus. It takes forty minutes. I listen to music.',
        '버스로 출근해요. 40분 걸려요. 음악을 들어요.',
        'I take the subway for about forty minutes. I usually listen to English and read the news. The train is crowded, so I leave home early.',
        '지하철로 40분 정도 가요. 보통 영어를 듣고 뉴스를 읽어요. 지하철이 붐벼서 집에서 일찍 나와요.',
        'My commute is forty minutes on the subway with one transfer. I use the time for listening practice and a quick look at the market. I leave at seven to avoid the crowd, and I get a seat about half the time.',
        '지하철로 40분, 한 번 갈아타요. 그 시간에 듣기 연습을 하고 시장을 잠깐 봅니다. 붐비는 걸 피하려고 7시에 나가고, 절반 정도는 앉아 가요.'
      ),
      points: ['교통수단 + 시간 + 환승 여부 + 그 시간에 하는 일로 나누세요.', 'leave early, avoid the crowd 같은 이유가 들어가면 좋아요.']
    },
    {
      id: 'sp-saving', kind: '돌발 · 저축', limit: 90,
      q: { en: 'Do you have a plan for saving money? Tell me how you manage it.', kr: '저축 계획이 있나요? 어떻게 관리하는지 말해 주세요.' },
      models: M(
        'I save some money every month. I do not buy expensive things.',
        '매달 조금씩 저축해요. 비싼 건 안 사요.',
        'Every month, I move some money to a separate account right after payday. I also check my spending once a week and try to eat out less.',
        '매달 월급날 바로 따로 계좌로 돈을 옮겨요. 일주일에 한 번 지출을 확인하고 외식을 줄이려고 해요.',
        'My plan is simple: save first, spend later. On payday I transfer a fixed amount to a savings account before anything else. I keep a small budget for eating out, and if I spend more than that, I cook for the rest of the week. It isn’t fancy, but it works.',
        '제 방식은 “먼저 저축, 나중에 소비”예요. 월급날 다른 것보다 먼저 정해진 금액을 저축 계좌로 옮깁니다. 외식 예산을 작게 잡아 두고, 넘으면 남은 주엔 요리를 해요. 화려하진 않지만 효과가 있어요.'
      ),
      points: ['구체적인 방법(자동이체, 예산)과 결과를 함께 말하세요.', '작은 규칙 + 그 규칙을 지키는 방식이 좋은 답변이에요.']
    },
    {
      id: 'sp-language', kind: '돌발 · 언어', limit: 90,
      q: { en: 'How do you study a foreign language? What has worked best for you?', kr: '외국어를 어떻게 공부하나요? 가장 효과 있었던 방법은 무엇인가요?' },
      models: M(
        'I study English every day. I listen and speak. Speaking is hard but fun.',
        '매일 영어를 공부해요. 듣고 말해요. 말하기는 어렵지만 재미있어요.',
        'I practice for twenty minutes every morning. I listen to short dialogues and repeat them. Speaking out loud helped me the most.',
        '매일 아침 20분 연습해요. 짧은 대화를 듣고 따라 말합니다. 소리 내어 말하는 게 가장 도움이 됐어요.',
        'What works for me is short practice every day, not long study once a week. I listen to a short dialogue on the subway and repeat it at night. I also keep a list of sentences I actually use at work, and review those instead of grammar rules.',
        '저에게 효과 있는 건 “매일 짧게”예요. 일주일에 한 번 길게 하는 것보다 낫습니다. 지하철에서 짧은 대화를 듣고 밤에 따라 말해요. 실제로 회사에서 쓰는 문장을 따로 모아 문법보다 그 문장을 복습합니다.'
      ),
      points: ['방법 + 가장 효과 있었던 하나 + 이유 순서로.', '“what works for me”로 시작하면 자연스럽게 의견이 돼요.']
    },
    {
      id: 'sp-moving', kind: '돌발 · 이사', limit: 90,
      q: { en: 'Have you ever moved to a new home? Describe the experience.', kr: '새 집으로 이사한 적 있나요? 그 경험을 묘사해 주세요.' },
      models: M(
        'Yes, I moved three years ago. It was busy. I like the new house.',
        '네, 3년 전에 이사했어요. 바빴어요. 새 집이 좋아요.',
        'Yes, we moved three years ago when my daughter started school. Packing took a week. The new place is closer to the park, so we walk more.',
        '네, 딸이 학교에 들어갈 때 3년 전에 이사했어요. 짐 싸는 데 일주일 걸렸어요. 새 집은 공원과 가까워서 더 많이 걸어요.',
        'We moved three years ago, right before my daughter started elementary school. We packed for a week and moved on a rainy Saturday. It was exhausting, but the new neighborhood has a park and a market, so our daily life is much easier now.',
        '3년 전, 딸이 초등학교에 들어가기 직전에 이사했어요. 일주일 동안 짐을 싸서 비 오는 토요일에 옮겼습니다. 힘들었지만 새 동네에 공원과 시장이 있어서 지금 생활이 훨씬 편해요.'
      ),
      points: ['언제 · 왜 · 어떻게(짐 싸기, 이동) · 결과로 나누면 길게 말할 수 있어요.', '힘들었지만 좋아진 점을 짝지어 말하세요.']
    },
    {
      id: 'sp-pet', kind: '돌발 · 반려동물', limit: 90,
      q: { en: 'Do you think pets are good for children? Give your opinion with an example.', kr: '반려동물이 아이들에게 좋다고 생각하나요? 의견과 예를 말해 주세요.' },
      models: M(
        'I think yes. Pets are fun for children. My kids like animals.',
        '좋다고 생각해요. 반려동물은 아이들에게 재미있어요. 우리 아이들은 동물을 좋아해요.',
        'I think pets are good for children, but parents must help. A pet teaches kids to care for something every day. My children feed the neighbor’s cat and they love it.',
        '좋다고 생각해요, 다만 부모가 도와야 해요. 반려동물은 매일 무언가를 돌보는 걸 가르쳐 줘요. 우리 아이들은 이웃 고양이에게 밥을 주는데 아주 좋아해요.',
        'I think pets can be very good for children, if the parents are ready. A pet teaches responsibility and patience, and it gives quiet company. In our case, my kids take care of a small fish tank, and they already learned that someone depends on them every morning.',
        '부모가 준비돼 있다면 반려동물은 아이들에게 아주 좋다고 생각해요. 책임감과 인내를 가르치고 조용한 친구가 되어 줍니다. 저희는 작은 어항을 아이들이 관리하는데, 매일 아침 누군가가 자기에게 달려 있다는 걸 벌써 배웠어요.'
      ),
      points: ['의견 → 이유 → 예시 순서로 3문장이면 충분해요.', '“if the parents are ready” 같은 조건을 붙이면 균형 잡힌 답변이 돼요.']
    },
    {
      id: 'sp-food-delivery', kind: '돌발 · 배달', limit: 90,
      q: { en: 'Many people order food delivery these days. How often do you order, and why?', kr: '요즘 많은 사람이 배달 음식을 시킵니다. 얼마나 자주 시키고 왜 그런가요?' },
      models: M(
        'I order once a week. It is easy. I am tired after work.',
        '일주일에 한 번 시켜요. 쉬워요. 일 끝나면 피곤해요.',
        'I order delivery about twice a week, usually on busy days. It is faster than cooking, but it costs more, so we try to cook on weekends.',
        '일주일에 두 번 정도, 주로 바쁜 날 시켜요. 요리보다 빠르지만 비싸서 주말엔 요리하려고 해요.',
        'We order delivery once or twice a week, mostly when both of us work late. It saves time, but I noticed the cost adds up. So now we keep a simple dinner in the fridge for those days, and we order only when we really have no time.',
        '저희는 일주일에 한두 번, 둘 다 늦게 끝나는 날 주로 시켜요. 시간이 절약되지만 비용이 쌓이는 걸 느꼈어요. 그래서 요즘은 그런 날을 위해 간단한 저녁을 냉장고에 두고, 정말 시간이 없을 때만 시킵니다.'
      ),
      points: ['빈도 + 이유 + 장단점을 함께 말하면 좋아요.', '달라진 습관(요즘은 ~한다)을 넣으면 자연스러워요.']
    }
  ];

  var OP = window.FT_EXAM_OPIC;
  if (OP) {
    OP.topics = (OP.topics || []).concat(OPIC_TOPICS);
    OP.rollplay = (OP.rollplay || []).concat(OPIC_ROLLPLAY);
    OP.surprise = (OP.surprise || []).concat(OPIC_SURPRISE);
  }
  window.FT_EXAM_EXT = window.FT_EXAM_EXT || {};
  window.FT_EXAM_EXT.opic = { topics: OPIC_TOPICS, rollplay: OPIC_ROLLPLAY, surprise: OPIC_SURPRISE, J: J, M: M };
})();

/* ================= SJPT 확장 (24 → 48문항) ================= */
(function () {
  'use strict';
  function J(bt, bk, br, mt, mk, mr, at, ak, ar) {
    return { basic: { t: bt, kr: bk, r: br }, mid: { t: mt, kr: mk, r: mr }, adv: { t: at, kr: ak, r: ar } };
  }

  var DAILY = [
    {
      id: 'sj-d9', kind: '일상 응답', limit: 40,
      q: { ja: '趣味は何ですか？', jaR: 'しゅみはなんですか (shumi wa nan desu ka)', kr: '취미가 무엇인가요?' },
      models: J(
        '映画を見ることです。', '영화 보는 거예요.', 'えいがをみることです (eiga o miru koto desu)',
        '週末に家族と映画を見ることと、川沿いを歩くことです。', '주말에 가족과 영화 보는 것과 강변을 걷는 것이에요.', 'しゅうまつにかぞくとえいがをみることと、かわぞいをあるくことです (shūmatsu ni kazoku to eiga o miru koto to, kawazoi o aruku koto desu)',
        '趣味は大きく二つあります。一つは週末に家族と映画を見ること、もう一つは朝に川沿いを三十分ほど歩くことです。歩きながらその日の予定を考えるのが好きです。', '취미는 크게 두 가지예요. 하나는 주말에 가족과 영화 보기, 다른 하나는 아침에 강변을 30분쯤 걷기입니다. 걸으면서 그날 계획을 세우는 걸 좋아해요.', 'しゅみはおおきくふたつあります。ひとつはしゅうまつにかぞくとえいがをみること、もうひとつはあさにかわぞいをさんじゅっぷんほどあるくことです。あるきながらそのひのよていをかんがえるのがすきです (shumi wa ōkiku futatsu arimasu. hitotsu wa shūmatsu ni kazoku to eiga o miru koto, mō hitotsu wa asa ni kawazoi o sanjuppun hodo aruku koto desu. arukinagara sono hi no yotei o kangaeru no ga suki desu)'
      ),
      points: ['취미는 “무엇인지” + “언제 하는지”를 붙이면 두 문장이 돼요.', '二つあります로 시작하면 고급 답변으로 자연스럽게 이어져요.']
    },
    {
      id: 'sj-d10', kind: '일상 응답', limit: 40,
      q: { ja: '好きな食べ物は何ですか？', jaR: 'すきなたべものはなんですか (suki na tabemono wa nan desu ka)', kr: '좋아하는 음식이 무엇인가요?' },
      models: J(
        '肉が好きです。', '고기를 좋아해요.', 'にくがすきです (niku ga suki desu)',
        '韓国の焼き肉が好きです。家族とよく食べに行きます。', '한국식 고기구이를 좋아해요. 가족과 자주 먹으러 가요.', 'かんこくのやきにくがすきです。かぞくとよくたべにいきます (Kankoku no yakiniku ga suki desu. kazoku to yoku tabe ni ikimasu)',
        '一番好きなのは韓国の焼き肉です。家族と週に一度は食べに行きます。自分で焼いて、みんなで分けて食べるところが好きなんです。', '가장 좋아하는 건 한국식 고기구이예요. 가족과 일주일에 한 번은 먹으러 가요. 직접 굽고 다 같이 나눠 먹는 점이 좋아요.', 'いちばんすきなのはかんこくのやきにくです。かぞくとしゅうにいちどはたべにいきます。じぶんでやいて、みんなでわけてたべるところがすきなんです (ichiban suki na no wa Kankoku no yakiniku desu. kazoku to shū ni ichido wa tabe ni ikimasu. jibun de yaite, minna de wakete taberu tokoro ga suki nan desu)'
      ),
      points: ['음식 이름 + 언제 먹는지 + 왜 좋아하는지로 확장하세요.', '「〜ところが好きです」는 “~한 점이 좋다”는 자연스러운 표현이에요.']
    },
    {
      id: 'sj-d11', kind: '일상 응답', limit: 40,
      q: { ja: '毎日何時に起きますか？', jaR: 'まいにちなんじにおきますか (mainichi nanji ni okimasu ka)', kr: '매일 몇 시에 일어나나요?' },
      models: J(
        '六時半に起きます。', '여섯 시 반에 일어나요.', 'ろくじはんにおきます (rokuji han ni okimasu)',
        '平日は六時半、休みの日は八時ごろ起きます。', '평일은 6시 반, 쉬는 날은 8시쯤 일어나요.', 'へいじつはろくじはん、やすみのひははちじごろおきます (heijitsu wa rokuji han, yasumi no hi wa hachiji goro okimasu)',
        '平日は六時半に起きて、子どもの朝ごはんを作ります。休みの日は八時ごろまで寝ていますが、最近は朝の散歩のために七時に起きるようにしています。', '평일엔 6시 반에 일어나 아이 아침을 챙겨요. 쉬는 날은 8시까지 자지만, 요즘은 아침 산책을 위해 7시에 일어나려고 해요.', 'へいじつはろくじはんにおきて、こどものあさごはんをつくります。やすみのひははちじごろまでねていますが、さいきんはあさのさんぽのためにしちじにおきるようにしています (heijitsu wa rokuji han ni okite, kodomo no asagohan o tsukurimasu. yasumi no hi wa hachiji goro made nete imasu ga, saikin wa asa no sanpo no tame ni shichiji ni okiru yō ni shite imasu)'
      ),
      points: ['평일/휴일을 나눠 말하면 바로 길어져요.', '「〜ようにしています」는 “~하려고 노력 중”이라는 표현이에요.']
    },
    {
      id: 'sj-d12', kind: '일상 응답', limit: 40,
      q: { ja: '会社までどのくらいかかりますか？', jaR: 'かいしゃまでどのくらいかかりますか (kaisha made dono kurai kakarimasu ka)', kr: '회사까지 얼마나 걸리나요?' },
      models: J(
        '四十分くらいです。', '40분 정도예요.', 'よんじゅっぷんくらいです (yonjuppun kurai desu)',
        '地下鉄で四十分くらいです。一回乗り換えます。', '지하철로 40분 정도예요. 한 번 갈아타요.', 'ちかてつでよんじゅっぷんくらいです。いっかいのりかえます (chikatetsu de yonjuppun kurai desu. ikkai norikaemasu)',
        '家から会社まで地下鉄で四十分ほどです。一回乗り換えがあって、朝はとても混むので、少し早めに家を出るようにしています。', '집에서 회사까지 지하철로 40분쯤이에요. 한 번 갈아타고 아침엔 아주 붐벼서 조금 일찍 집을 나서요.', 'いえからかいしゃまでちかてつでよんじゅっぷんほどです。いっかいのりかえがあって、あさはとてもこむので、すこしはやめにいえをでるようにしています (ie kara kaisha made chikatetsu de yonjuppun hodo desu. ikkai norikae ga atte, asa wa totemo komu node, sukoshi hayame ni ie o deru yō ni shite imasu)'
      ),
      points: ['교통수단 + 시간 + 환승 여부가 기본 세트예요.', '「混むので」처럼 이유를 붙이면 자연스러워요.']
    },
    {
      id: 'sj-d13', kind: '일상 응답', limit: 40,
      q: { ja: '週末は何をしましたか？', jaR: 'しゅうまつはなにをしましたか (shūmatsu wa nani o shimashita ka)', kr: '주말에 무엇을 했나요?' },
      models: J(
        '家族と公園に行きました。', '가족과 공원에 갔어요.', 'かぞくとこうえんにいきました (kazoku to kōen ni ikimashita)',
        '土曜日は買い物に行って、日曜日は家でゆっくりしました。', '토요일엔 장보러 갔고 일요일엔 집에서 쉬었어요.', 'どようびはかいものにいって、にちようびはいいえでゆっくりしました (doyōbi wa kaimono ni itte, nichiyōbi wa ie de yukkuri shimashita)',
        '土曜日は家族と公園に行って、子どもたちと遊びました。日曜日は雨だったので、家で映画を見て、次の週の準備をしました。', '토요일엔 가족과 공원에 가서 아이들과 놀았어요. 일요일엔 비가 와서 집에서 영화 보고 다음 주를 준비했어요.', 'どようびはかぞくとこうえんにいって、こどもたちとあそびました。にちようびはあめだったので、いいえでえいがをみて、つぎのしゅうのじゅんびをしました (doyōbi wa kazoku to kōen ni itte, kodomo-tachi to asobimashita. nichiyōbi wa ame datta node, ie de eiga o mite, tsugi no shū no junbi o shimashita)'
      ),
      points: ['과거형으로 끝까지 말하기(いきました, しました)가 핵심이에요.', '토요일 → 일요일 순서로 나누면 두 문장이 나와요.']
    },
    {
      id: 'sj-d14', kind: '일상 응답', limit: 40,
      q: { ja: 'よく使うアプリは何ですか？', jaR: 'よくつかうあぷりはなんですか (yoku tsukau apuri wa nan desu ka)', kr: '자주 쓰는 앱이 무엇인가요?' },
      models: J(
        'メッセージのアプリです。', '메시지 앱이에요.', 'めっせーじのあぷりです (messēji no apuri desu)',
        'メッセージと天気のアプリをよく使います。あと、語学のアプリも使っています。', '메시지와 날씨 앱을 자주 써요. 언어 학습 앱도 써요.', 'めっせーじとてんきのあぷりをよくつかいます。あと、ごがくのあぷりもつかっています (messēji to tenki no apuri o yoku tsukaimasu. ato, gogaku no apuri mo tsukatte imasu)',
        '一番よく使うのは家族とのメッセージアプリです。次に天気と電車のアプリを毎朝見ます。最近は語学のアプリで一日二十分だけ練習しています。', '가장 자주 쓰는 건 가족과의 메시지 앱이에요. 다음으로 날씨와 전철 앱을 매일 아침 봐요. 요즘은 언어 앱으로 하루 20분만 연습해요.', 'いちばんよくつかうのはかぞくとめっせーじあぷりです。つぎにてんきとでんしゃのあぷりをまいあさみます。さいきんはごがくのあぷりでいちにちにじゅっぷんだけれんしゅうしています (ichiban yoku tsukau no wa kazoku to no messēji apuri desu. tsugi ni tenki to densha no apuri o maiasa mimasu. saikin wa gogaku no apuri de ichinichi nijuppun dake renshū shite imasu)'
      ),
      points: ['1순위 → 2순위 → 최근 순서로 말하면 정리돼요.', '「一日二十分だけ」처럼 숫자를 넣으면 구체적이에요.']
    },
    {
      id: 'sj-d15', kind: '일상 응답', limit: 40,
      q: { ja: '今の季節は好きですか？', jaR: 'いまのきせつはすきですか (ima no kisetsu wa suki desu ka)', kr: '지금 계절이 좋은가요?' },
      models: J(
        'はい、好きです。涼しいからです。', '네, 좋아요. 시원하니까요.', 'はい、すきです。すずしいからです (hai, suki desu. suzushii kara desu)',
        'はい、秋が一番好きです。暑くも寒くもなくて、散歩が気持ちいいからです。', '네, 가을을 가장 좋아해요. 덥지도 춥지도 않고 산책하기 좋으니까요.', 'はい、あきがいちばんすきです。あつくもさむくもなくて、さんぽがきもちいいからです (hai, aki ga ichiban suki desu. atsuku mo samuku mo nakute, sanpo ga kimochi ii kara desu)',
        '秋が一番好きです。空気が乾いていて、木の色がきれいで、歩くのが気持ちいい季節だからです。ただ、今年は秋が短かったので、もう少し長ければいいのになと思っています。', '가을을 가장 좋아해요. 공기가 건조하고 나무 색이 예뻐서 걷기 좋은 계절이거든요. 다만 올해는 가을이 짧아서 조금 더 길면 좋겠다고 생각해요.', 'あきがいちばんすきです。くうきがかわいていて、きのいろがきれいで、あるくのがきもちいいきせつだからです。ただ、ことしはあきがみじかかったので、もうすこしながければいいのになとおもっています (aki ga ichiban suki desu. kūki ga kawaite ite, ki no iro ga kirei de, aruku no ga kimochi ii kisetsu da kara desu. tada, kotoshi wa aki ga mijikakatta node, mō sukoshi nagakereba ii no ni na to omotte imasu)'
      ),
      points: ['계절 이름 + 이유 + 감정을 함께 말해 보세요.', '「〜ばいいのにな」는 아쉬움을 부드럽게 표현해요.']
    },
    {
      id: 'sj-d16', kind: '일상 응답', limit: 40,
      q: { ja: '家族は何人ですか？', jaR: 'かぞくはなんにんですか (kazoku wa nannin desu ka)', kr: '가족은 몇 명인가요?' },
      models: J(
        '四人です。', '네 명이에요.', 'よにんです (yonin desu)',
        '妻と子ども二人の四人です。いまは皆でソウルに住んでいます。', '아내와 아이 둘, 네 명이에요. 지금은 다 같이 서울에 살아요.', 'つまとこどもふたりのよにんです。いまはみんなでそうるにすんでいます (tsuma to kodomo futari no yonin desu. ima wa minna de Souru ni sunde imasu)',
        '妻と娘と息子、それから私で四人です。娘は小学生で、息子はまだ小さいです。休みの日はみんなで公園へ行くことが多いです。', '아내와 딸, 아들, 저 이렇게 네 명이에요. 딸은 초등학생이고 아들은 아직 어려요. 쉬는 날엔 다 같이 공원에 가는 일이 많아요.', 'つまとむすめとむすこと、それからわたしでよにんです。むすめはしょうがくせいで、むすこはまだちいさいです。やすみのひはみんなでこうえんへいくことがおおいです (tsuma to musume to musuko to, sore kara watashi de yonin desu. musume wa shōgakusei de, musuko wa mada chiisai desu. yasumi no hi wa minna de kōen e iku koto ga ōi desu)'
      ),
      points: ['숫자 + 구성 + 한 가지 생활 정보를 붙이면 완성돼요.', '「〜ことが多いです」는 습관 표현으로 자주 써요.']
    }
  ];

  var PICTURE = [
    {
      id: 'sj-p6', kind: '그림 묘사', scene: 'park', limit: 60,
      q: { ja: 'この絵を見て、状況を説明してください。', jaR: 'このえをみて、じょうきょうをせつめいしてください (kono e o mite, jōkyō o setsumei shite kudasai)', kr: '이 그림을 보고 상황을 설명해 주세요.' },
      hint: '공원 · 가족 네 명 · 나무와 벤치 · 노란 해',
      models: J(
        '公園です。家族が四人います。木とベンチがあります。', '공원이에요. 가족이 네 명 있어요. 나무와 벤치가 있어요.', 'こうえんです。かぞくがよにんいます。きとべんちがあります (kōen desu. kazoku ga yonin imasu. ki to benchi ga arimasu)',
        'ここは公園です。家族四人が散歩しています。右側に大きな木とベンチがあって、空はよく晴れています。', '여기는 공원이에요. 네 명 가족이 산책하고 있어요. 오른쪽에 큰 나무와 벤치가 있고 하늘은 맑아요.', 'ここはこうえんです。かぞくよにんがさんぽしています。みぎがわにおおきなきとべんちがあって、そらはよくはれています (koko wa kōen desu. kazoku yonin ga sanpo shite imasu. migigawa ni ōkina ki to benchi ga atte, sora wa yoku harete imasu)',
        '公園の風景です。家族四人が並んで歩いていて、手前には小さな子どもが二人います。奥に大きな木が三本あって、ベンチとボールも見えます。天気がいいので、ピクニックに来たのだと思います。', '공원 풍경이에요. 네 명의 가족이 나란히 걷고 있고, 앞쪽에 어린아이 둘이 있어요. 뒤에 큰 나무 세 그루와 벤치, 공도 보여요. 날씨가 좋아서 소풍을 온 것 같아요.', 'こうえんのふうけいです。かぞくよにんがならんであるいていて、てまえにはちいさなこどもがふたりいます。おくにおおきなきがさんぼんあって、べんちとぼーるもみえます。てんきがいいので、ぴくにっくにきたのだとおもいます (kōen no fūkei desu. kazoku yonin ga naran de aruite ite, temae ni wa chiisana kodomo ga futari imasu. oku ni ōkina ki ga sanbon atte, benchi to bōru mo miemasu. tenki ga ii node, pikunikku ni kita no da to omoimasu)'
      ),
      points: ['장소 → 사람 → 사물 → 추측 네 단계로 말하세요.', '「〜のだと思います」로 끝내면 자연스러운 추측이 돼요.']
    },
    {
      id: 'sj-p7', kind: '그림 묘사', scene: 'clinic', limit: 60,
      q: { ja: 'この絵を見て、状況を説明してください。', jaR: 'このえをみて、じょうきょうをせつめいしてください (kono e o mite, jōkyō o setsumei shite kudasai)', kr: '이 그림을 보고 상황을 설명해 주세요.' },
      hint: '약국 카운터 · 직원 한 명 · 약 상자 · 십자 표시',
      models: J(
        '薬局です。店の人が一人います。薬がたくさんあります。', '약국이에요. 점원이 한 명 있어요. 약이 많이 있어요.', 'やっきょくです。みせのひとがひとりいます。くすりがたくさんあります (yakkyoku desu. mise no hito ga hitori imasu. kusuri ga takusan arimasu)',
        'ここは薬局です。カウンターに店の人が一人立っています。後ろの棚に薬がたくさん並んでいて、壁に十字のマークがあります。', '여기는 약국이에요. 카운터에 점원이 한 명 서 있어요. 뒤 선반에 약이 많이 놓여 있고 벽에 십자 표시가 있어요.', 'ここはやっきょくです。かうんたーにみせのひとがひとりたっています。うしろのたなにくすりがたくさんならんでいて、かべにじゅうじのまーくがあります (koko wa yakkyoku desu. kauntā ni mise no hito ga hitori tatte imasu. ushiro no tana ni kusuri ga takusan narande ite, kabe ni jūji no māku ga arimasu)',
        '薬局の中の様子です。店の人がカウンターの後ろに立っていて、棚には箱に入った薬がびっしり並んでいます。壁の十字のマークから薬局だと分かります。お客さんが症状を説明しているところだと思います。', '약국 안 모습이에요. 점원이 카운터 뒤에 서 있고 선반에는 상자에 담긴 약이 빼곡히 놓여 있어요. 벽의 십자 표시로 약국임을 알 수 있어요. 손님이 증상을 설명하는 중인 것 같아요.', 'やっきょくのなかのようすです。みせのひとがかうんたーのうしろにたっていて、たなにははこにはいったくすりがびっしりならんでいます。かべのじゅうじのまーくからやっきょくだとわかります。おきゃくさんがしょうじょうをせつめいしているところだとおもいます (yakkyoku no naka no yōsu desu. mise no hito ga kauntā no ushiro ni tatte ite, tana ni wa hako ni haitta kusuri ga bisshiri narande imasu. kabe no jūji no māku kara yakkyoku da to wakarimasu. okyakusan ga shōjō o setsumei shite iru tokoro da to omoimasu)'
      ),
      points: ['눈에 보이는 표시(十字)를 근거로 장소를 말하면 좋아요.', '사람의 위치(カウンターの後ろ)를 넣으면 묘사가 정확해져요.']
    },
    {
      id: 'sj-p8', kind: '그림 묘사', scene: 'taxi', limit: 60,
      q: { ja: 'この絵を見て、状況を説明してください。', jaR: 'このえをみて、じょうきょうをせつめいしてください (kono e o mite, jōkyō o setsumei shite kudasai)', kr: '이 그림을 보고 상황을 설명해 주세요.' },
      hint: '거리 · 노란 차 · 운전하는 사람 · 표지판',
      models: J(
        '道です。黄色い車があります。人が乗っています。', '길이에요. 노란 차가 있어요. 사람이 타고 있어요.', 'みちです。きいろいくるまがあります。ひとがのっています (michi desu. kiiroi kuruma ga arimasu. hito ga notte imasu)',
        'ここは街の道です。黄色い車が走っていて、中に運転する人がいます。後ろに建物と看板が見えます。', '여기는 거리예요. 노란 차가 달리고 있고 안에 운전하는 사람이 있어요. 뒤에 건물과 간판이 보여요.', 'ここはまちのみちです。きいろいくるまがはしっていて、なかにはしるひとがいます。うしろにたてものとかんばんがみえます (koko wa machi no michi desu. kiiroi kuruma ga hashitte ite, naka ni hashiru hito ga imasu. ushiro ni tatemono to kanban ga miemasu)',
        '街の道を黄色い車が走っているところです。車には運転手が一人乗っていて、後ろの席にも人がいるようです。奥には建物と大きな看板が見えます。タクシーに乗ったお客さんが行き先を伝えている場面だと思います。', '거리에서 노란 차가 달리는 모습이에요. 차에는 운전자가 한 명 타고 있고 뒷좌석에도 사람이 있는 것 같아요. 뒤쪽에 건물과 큰 간판이 보여요. 택시에 탄 손님이 목적지를 말하는 장면인 것 같아요.', 'まちのみちをきいろいくるまがはしっているところです。くるまにはうんてんしゅがひとりのっていて、うしろのせきにもひとがいるようです。おくにはたてものとおおきなかんばんがみえます。たくしーにのったおきゃくさんがゆきさきをつたえているばめんだとおもいます (machi no michi o kiiroi kuruma ga hashitte iru tokoro desu. kuruma ni wa untenshu ga hitori notte ite, ushiro no seki ni mo hito ga iru yō desu. oku ni wa tatemono to ōkina kanban ga miemasu. takushī ni notta okyakusan ga yukisaki o tsutaete iru bamen da to omoimasu)'
      ),
      points: ['차의 색과 사람 수는 그림 묘사의 기본 정보예요.', '마지막에 “무슨 장면인지” 추측을 꼭 붙이세요.']
    },
    {
      id: 'sj-p9', kind: '그림 묘사', scene: 'lost', limit: 60,
      q: { ja: 'この絵を見て、状況を説明してください。', jaR: 'このえをみて、じょうきょうをせつめいしてください (kono e o mite, jōkyō o setsumei shite kudasai)', kr: '이 그림을 보고 상황을 설명해 주세요.' },
      hint: '역 안내소 · INFORMATION 표시 · 두 사람 · 가방',
      models: J(
        '駅です。案内所があります。二人が話しています。', '역이에요. 안내소가 있어요. 두 사람이 이야기해요.', 'えきです。あんないじょがあります。ふたりがはなしています (eki desu. annaijo ga arimasu. futari ga hanashite imasu)',
        'ここは駅の案内所です。INFORMATIONと書いた看板があって、二人の人が話しています。近くにかばんがあります。', '여기는 역 안내소예요. INFORMATION이라고 쓰인 간판이 있고 두 사람이 이야기하고 있어요. 근처에 가방이 있어요.', 'ここはえきのあんないじょです。いんふぉめーしょんとかいたかんばんがあって、ふたりのひとがはなしています。ちかくにばんがあります (koko wa eki no annaijo desu. infomēshon to kaita kanban ga atte, futari no hito ga hanashite imasu. chikaku ni kaban ga arimasu)',
        '駅の中の案内所のようです。壁に大きくINFORMATIONと書いてあり、係の人とお客さんがカウンターで話しています。足元には黒いかばんが見えます。なくした物を相談している場面だと思います。', '역 안내소인 것 같아요. 벽에 크게 INFORMATION이라고 쓰여 있고, 직원과 손님이 카운터에서 이야기하고 있어요. 발치에 검은 가방이 보여요. 잃어버린 물건을 상담하는 장면인 것 같아요.', 'えきのなかのあんないじょのようです。かべにおおきくいんふぉめーしょんとかいてあり、かかりのひととおきゃくさんがかうんたーではなしています。あしもとにはくろいばんがみえます。なくしたものをそうだんしているばめんだとおもいます (eki no naka no annaijo no yō desu. kabe ni ōkiku infomēshon to kaite ari, kakari no hito to okyakusan ga kauntā de hanashite imasu. ashimoto ni wa kuroi kaban ga miemasu. nakushita mono o sōdan shite iru bamen da to omoimasu)'
      ),
      points: ['간판 글자(INFORMATION)는 장소를 알려 주는 좋은 근거예요.', '「〜ようです」로 추측하면 묘사가 부드러워져요.']
    },
    {
      id: 'sj-p10', kind: '그림 묘사', scene: 'hotel', limit: 60,
      q: { ja: 'この絵を見て、状況を説明してください。', jaR: 'このえをみて、じょうきょうをせつめいしてください (kono e o mite, jōkyō o setsumei shite kudasai)', kr: '이 그림을 보고 상황을 설명해 주세요.' },
      hint: '호텔 로비 · 카운터 직원 · 열쇠 꾸러미 · 커다란 창',
      models: J(
        'ホテルです。受付の人がいます。大きい窓があります。', '호텔이에요. 접수 직원이 있어요. 큰 창문이 있어요.', 'ほてるです。うけつけのひとがいます。おおきいまどがあります (hoteru desu. uketsuke no hito ga imasu. ōkii mado ga arimasu)',
        'ホテルのロビーです。カウンターの後ろに受付の人が立っています。壁には鍵が並んでいて、横に大きな窓があります。', '호텔 로비예요. 카운터 뒤에 직원이 서 있어요. 벽에 열쇠가 걸려 있고 옆에 큰 창문이 있어요.', 'ほてるのろびーです。かうんたーのうしろにうけつけのひとがたっています。かべにはかぎがならんでいて、よこにおおきなまどがあります (hoteru no robī desu. kauntā no ushiro ni uketsuke no hito ga tatte imasu. kabe ni wa kagi ga narande ite, yoko ni ōkina mado ga arimasu)',
        'ホテルのロビーの様子です。カウンターの後ろに受付の人がいて、壁には部屋の鍵が並んでいます。右側には大きな窓があって、外の街が見えます。お客さんがチェックインしているところだと思います。', '호텔 로비 모습이에요. 카운터 뒤에 직원이 있고 벽에는 객실 열쇠가 걸려 있어요. 오른쪽엔 큰 창문이 있어 바깥 거리가 보여요. 손님이 체크인하는 중인 것 같아요.', 'ほてるのろびーのようすです。かうんたーのうしろにうけつけのひとがいて、かべにはへやのかぎがならんでいます。みぎがわにはおおきなまどがあって、そとのまちがみえます。おきゃくさんがちぇっくいんしているところだとおもいます (hoteru no robī no yōsu desu. kauntā no ushiro ni uketsuke no hito ga ite, kabe ni wa heya no kagi ga narande imasu. migigawa ni wa ōkina mado ga atte, soto no machi ga miemasu. okyakusan ga chekkuin shite iru tokoro da to omoimasu)'
      ),
      points: ['장소의 특징(鍵が並ぶ)을 하나 잡으면 설명이 쉬워져요.', '「〜ところだと思います」로 장면을 추측해 마무리하세요.']
    }
  ];

  var SITUATION = [
    {
      id: 'sj-s6', kind: '상황 대처', limit: 40,
      q: { ja: '道で人に道を聞くとき、何と言いますか？', jaR: 'みちでひとにみちをきくとき、なんといいますか (michi de hito ni michi o kiku toki, nan to iimasu ka)', kr: '길에서 사람에게 길을 물을 때 뭐라고 말하나요?' },
      models: J(
        'すみません、駅はどこですか？', '실례합니다, 역이 어디예요?', 'すみません、えきはどこですか (sumimasen, eki wa doko desu ka)',
        'すみません、このホテルまでどう行けばいいですか？', '실례합니다, 이 호텔까지 어떻게 가면 되나요?', 'すみません、このほてるまでどういけばいいですか (sumimasen, kono hoteru made dō ikeba ii desu ka)',
        'すみません、急に聞いて申し訳ないのですが、このホテルまで歩いて行けますか？地図がよく分からなくて。もし近ければ、目印を教えてもらえると助かります。', '실례합니다, 갑자기 여쭤서 죄송한데 이 호텔까지 걸어갈 수 있나요? 지도가 잘 안 읽혀서요. 가깝다면 눈에 띄는 표지를 알려 주시면 좋겠어요.', 'すみません、きゅうにきいてもうしわけないのですが、このほてるまであるいていけますか。ちずがよくわからなくて。もしちかければ、めじるしをおしえてもらえるとたすかります (sumimasen, kyū ni kiite mōshiwake nai no desu ga, kono hoteru made aruite ikemasu ka. chizu ga yoku wakaranakute. moshi chikakereba, mejirushi o oshiete moraeru to tasukarimasu)'
      ),
      points: ['「すみません」로 시작하고 목적지를 먼저 말하세요.', '모르는 상황을 솔직히 말하면(地図がよく分からなくて) 상대가 도와주기 쉬워요.']
    },
    {
      id: 'sj-s7', kind: '상황 대처', limit: 40,
      q: { ja: '予約なしでレストランに行ったとき、何と言いますか？', jaR: 'よやくなしでれすとらんにいったとき、なんといいますか (yoyaku nashi de resutoran ni itta toki, nan to iimasu ka)', kr: '예약 없이 식당에 갔을 때 뭐라고 말하나요?' },
      models: J(
        '予約はないですが、大丈夫ですか？', '예약은 없는데 괜찮나요?', 'よやくはないですが、だいじょうぶですか (yoyaku wa nai desu ga, daijōbu desu ka)',
        '予約していないのですが、二人で入れますか？', '예약은 안 했는데 두 명 들어갈 수 있나요?', 'よやくしていないのですが、ふたりではいれますか (yoyaku shite inai no desu ga, futari de hairemasu ka)',
        '予約はしていないのですが、四人で席は空いていますか？もし待つ必要があれば、どのくらいかかりそうか教えてもらえますか。', '예약은 안 했는데 네 명 자리 있나요? 기다려야 한다면 얼마나 걸릴지 알려 주시겠어요?', 'よやくはしていないのですが、よにんでせきはあいていますか。もしまたつひつようがあれば、どのくらいかかりそうかおしえてもらえますか (yoyaku wa shite inai no desu ga, yonin de seki wa aite imasu ka. moshi matsu hitsuyō ga areba, dono kurai kakarī sō ka oshiete moraemasu ka)'
      ),
      points: ['예약이 없다는 사실 + 인원 + 가능 여부 질문 순서로.', '기다리는 시간을 묻는 질문을 붙이면 실전적이에요.']
    },
    {
      id: 'sj-s8', kind: '상황 대처', limit: 40,
      q: { ja: '駅で物をなくしたとき、駅員に何と言いますか？', jaR: 'えきでものをなくしたとき、えきいんになんといいますか (eki de mono o nakushita toki, ekiin ni nan to iimasu ka)', kr: '역에서 물건을 잃어버렸을 때 역무원에게 뭐라고 말하나요?' },
      models: J(
        'かばんをなくしました。どうすればいいですか？', '가방을 잃어버렸어요. 어떻게 해야 하나요?', 'かばんをなくしました。どうすればいいですか (kaban o nakushimashita. dō sureba ii desu ka)',
        '電車にかばんを忘れたようです。遺失物のところはどこですか？', '전철에 가방을 두고 내린 것 같아요. 분실물 보관소가 어디예요?', 'でんしゃにかばんをわすれたようです。いしつぶつのところはどこですか (densha ni kaban o wasureta yō desu. ishitsubutsu no tokoro wa doko desu ka)',
        '今朝、電車の中にかばんを忘れてしまいました。黒いリュックで、中にパスポートが入っています。遺失物の手続きをしたいのですが、どこに行けばいいですか。', '오늘 아침 전철 안에 가방을 두고 내렸어요. 검은 백팩이고 안에 여권이 들어 있어요. 분실물 신고를 하고 싶은데 어디로 가면 되나요?', 'けさ、でんしゃのなかにかばんをわすれてしまいました。くろいりゅっくで、なかにぱすぽーとがはいっています。いしつぶつのてつづきをしたいのですが、どこにいけばいいですか (kesa, densha no naka ni kaban o wasurete shimaimashita. kuroi ryukku de, naka ni pasupōto ga haitte imasu. ishitsubutsu no tetsuzuki o shitai no desu ga, doko ni ikeba ii desu ka)'
      ),
      points: ['물건 이름 + 색·특징 + 안에 든 것까지 말하면 처리가 빨라져요.', '「〜てしまいました」는 아쉬움을 담은 자연스러운 표현이에요.']
    },
    {
      id: 'sj-s9', kind: '상황 대처', limit: 40,
      q: { ja: '上司に休みをお願いするとき、何と言いますか？', jaR: 'じょうしにやすみをおねがいするとき、なんといいますか (jōshi ni yasumi o onegai suru toki, nan to iimasu ka)', kr: '상사에게 휴가를 부탁할 때 뭐라고 말하나요?' },
      models: J(
        '来週休みをもらえますか。', '다음 주에 쉬어도 될까요?', 'らいしゅうやすみをもらえますか (raishū yasumi o moraemasu ka)',
        '来週の金曜日に休みをいただきたいのですが、よろしいでしょうか。', '다음 주 금요일에 휴가를 받고 싶은데 괜찮을까요?', 'らいしゅうのきんようびにやすみをいただきたいのですが、よろしいでしょうか (raishū no kinyōbi ni yasumi o itadakitai no desu ga, yoroshii deshō ka)',
        '来週の金曜日と月曜日に休みをいただきたいのですが、よろしいでしょうか。その前に必要なお客様への連絡は済ませておきますので、引き継ぎの資料も今日中に用意します。', '다음 주 금요일과 월요일에 휴가를 받고 싶은데 괜찮을까요? 그 전에 필요한 고객 연락은 마쳐 두고, 인수인계 자료도 오늘 중으로 준비하겠습니다.', 'らいしゅうのきんようびとげつようびにやすみをいただきたいのですが、よろしいでしょうか。そのまえにひつようなおきゃくさまへのれんらくはすませておきますので、ひきつぎのしりょうもきょうじゅうによいします (raishū no kinyōbi to getsuyōbi ni yasumi o itadakitai no desu ga, yoroshii deshō ka. sono mae ni hitsuyō na okyakusama e no renraku wa sumasete okimasu node, hikitsugi no shiryō mo kyōjū ni yōi shimasu)'
      ),
      points: ['「〜いただきたいのですが、よろしいでしょうか」가 정중한 부탁의 정석이에요.', '대비책(연락·인수인계)을 함께 말하면 승인받기 쉬워요.']
    },
    {
      id: 'sj-s10', kind: '상황 대처', limit: 40,
      q: { ja: '隣の部屋の音がうるさいとき、どう言いますか？', jaR: 'となりのへやのおとがうるさいとき、どういいますか (tonari no heya no oto ga urusai toki, dō iimasu ka)', kr: '옆집 소리가 시끄러울 때 어떻게 말하나요?' },
      models: J(
        'すみません、少しうるさいです。', '죄송한데 조금 시끄러워요.', 'すみません、すこしうるさいです (sumimasen, sukoshi urusai desu)',
        'すみません、夜十時を過ぎると音が少し気になります。もう少し小さくしてもらえますか。', '죄송한데 밤 10시가 넘으면 소리가 조금 신경 쓰여요. 조금만 줄여 주실 수 있나요?', 'すみません、よるじゅうじをすぎるとおとがすこしきになります。もうすこしちいさくしてもらえますか (sumimasen, yoru jūji o sugiru to oto ga sukoshi ki ni narimasu. mō sukoshi chiisaku shite moraemasu ka)',
        '遅い時間にすみません。最近、夜十時を過ぎても音が続いていて、子どもが眠れない日があります。もし可能なら、夜はもう少し小さくしていただけると助かります。', '늦은 시간에 죄송합니다. 요즘 밤 10시가 넘어도 소리가 이어져서 아이가 잠을 못 자는 날이 있어요. 가능하시다면 밤에는 조금만 줄여 주시면 좋겠습니다.', 'おそいじかんにすみません。さいきん、よるじゅうじをすぎてもおとがつづいていて、こどもがねむれないひがあります。もしかのうなら、よるはもうすこしちいさくしていただけるとたすかります (osoi jikan ni sumimasen. saikin, yoru jūji o sugite mo oto ga tsuzuite ite, kodomo ga nemurenai hi ga arimasu. moshi kanō nara, yoru wa mō sukoshi chiisaku shite itadakeru to tasukarimasu)'
      ),
      points: ['사과로 시작하고, 구체적인 시간(夜十時)을 말하세요.', '비난 대신 상황과 부탁(smaller at night)으로 말하면 갈등이 줄어요.']
    },
    {
      id: 'sj-s11', kind: '상황 대처', limit: 40,
      q: { ja: '約束をキャンセルしなければならないとき、何と言いますか？', jaR: 'やくそくをきゃんせるしなければならないとき、なんといいますか (yakusoku o kyanseru shinakereba naranai toki, nan to iimasu ka)', kr: '약속을 취소해야 할 때 뭐라고 말하나요?' },
      models: J(
        'ごめんなさい、今日は行けません。', '미안, 오늘은 못 가.', 'ごめんなさい、きょうはいけません (gomen nasai, kyō wa ikemasen)',
        '急にすみません。今日の約束、行けなくなってしまいました。また別の日にしてもらえますか。', '갑자기 미안해. 오늘 약속 못 가게 됐어. 다른 날로 하면 안 될까?', 'きゅうにすみません。きょうのやくそく、いけなくなってしまいました。またべつのひにしてもらえますか (kyū ni sumimasen. kyō no yakusoku, ikenaku natte shimaimashita. mata betsu no hi ni shite moraemasu ka)',
        '本当にごめんなさい。子どもの具合が悪くなって、今日の約束に行けなくなりました。急で申し訳ないのですが、来週の同じ時間に変えてもらえませんか。', '정말 미안해. 아이가 아파서 오늘 약속에 못 가게 됐어. 갑자기 미안한데 다음 주 같은 시간으로 바꿀 수 있을까?', 'ほんとうにごめんなさい。こどものぐあいがわるくなって、きょうのやくそくにいけなくなりました。きゅうでもうしわけないのですが、らいしゅうのおなじじかんにかえてもらえませんか (hontō ni gomen nasai. kodomo no guai ga waruku natte, kyō no yakusoku ni ikenaku narimashita. kyū de mōshiwake nai no desu ga, raishū no onaji jikan ni kaete moraemasen ka)'
      ),
      points: ['사과 → 이유 → 대안 날짜 제안 세트를 기억하세요.', '「急で申し訳ないのですが」는 갑작스러운 부탁에 꼭 붙이는 말이에요.']
    }
  ];

  var OPINION = [
    {
      id: 'sj-o7', kind: '의견 말하기', limit: 60,
      q: { ja: '在宅勤務と出社、どちらがいいと思いますか？', jaR: 'ざいたくきんむとしゅっしゃ、どちらがいいとおもいますか (zaitaku kinmu to shussha, dochira ga ii to omoimasu ka)', kr: '재택근무와 출근, 어느 쪽이 좋다고 생각하나요?' },
      models: J(
        '在宅勤務がいいです。時間が節約できます。', '재택근무가 좋아요. 시간이 절약돼요.', 'ざいたくきんむがいいです。じかんがせつやくできます (zaitaku kinmu ga ii desu. jikan ga setsuyaku dekimasu)',
        '私は在宅勤務のほうがいいと思います。通勤時間がないので、家族と過ごす時間が増えるからです。', '저는 재택근무가 더 좋다고 생각해요. 통근 시간이 없어서 가족과 보내는 시간이 늘기 때문이에요.', 'わたしはざいたくきんむのほうがいいとおもいます。つうきんじかんがないので、かぞくとすごすじかんがふえるからです (watashi wa zaitaku kinmu no hō ga ii to omoimasu. tsūkin jikan ga nai node, kazoku to sugosu jikan ga fueru kara desu)',
        '仕事の内容によりますが、私は在宅勤務のほうがいいと思います。通勤がなくなる分、家族と過ごす時間が増えますし、集中できる日もあります。ただ、相談は対面のほうが早いので、週に一度は出社する形が一番いいと思います。', '업무 내용에 따라 다르지만 저는 재택근무 쪽이 좋다고 생각해요. 통근이 없어지는 만큼 가족과 보내는 시간이 늘고 집중이 잘되는 날도 있어요. 다만 상담은 대면이 더 빠르니까 일주일에 한 번은 출근하는 형태가 가장 좋다고 봐요.', 'しごとのないようによりますが、わたしはざいたくきんむのほうがいいとおもいます。つうきんがなくなるぶん、かぞくとすごすじかんがふえますし、しゅうちゅうできるひもあります。ただ、そうだんはたいめんのほうがはやいので、しゅうにいちどはしゅっしゃするかたちがいちばんいいとおもいます (shigoto no naiyō ni yorimasu ga, watashi wa zaitaku kinmu no hō ga ii to omoimasu. tsūkin ga nakunaru bun, kazoku to sugosu jikan ga fuemasu shi, shūchū dekiru hi mo arimasu. tada, sōdan wa taimen no hō ga hayai node, shū ni ichido wa shussha suru katachi ga ichiban ii to omoimasu)'
      ),
      points: ['의견 → 이유 → 반대 경우까지 말하면 고급 답변이에요.', '「〜によりますが」로 시작하면 균형 잡힌 인상을 줘요.']
    },
    {
      id: 'sj-o8', kind: '의견 말하기', limit: 60,
      q: { ja: '子どもにスマートフォンを持たせることについて、どう思いますか？', jaR: 'こどもにすまーとふぉんをもたせることについて、どうおもいますか (kodomo ni sumātofon o motaseru koto ni tsuite, dō omoimasu ka)', kr: '아이에게 스마트폰을 갖게 하는 것에 대해 어떻게 생각하나요?' },
      models: J(
        '少し心配です。でも連絡に必要です。', '조금 걱정돼요. 그런데 연락에 필요해요.', 'すこししんぱいです。でもれんらくにひつようです (sukoshi shinpai desu. demo renraku ni hitsuyō desu)',
        '必要だと思いますが、ルールを作るべきです。時間を決めないと、勉強に影響するからです。', '필요하다고 생각하지만 규칙을 만들어야 해요. 시간을 정하지 않으면 공부에 영향이 가니까요.', 'ひつようだとおもいますが、るーるをつくるべきです。じかんをきめないと、べんきょうにえいきょうするからです (hitsuyō da to omoimasu ga, rūru o tsukuru beki desu. jikan o kimenai to, benkyō ni eikyō suru kara desu)',
        '小学生のうちは、必要だが制限つきがいいと思います。連絡のために必要ですが、使い方のルールがないと睡眠や勉強に影響します。うちでは、使える時間を決めて、夜は親が預かるようにしています。', '초등학생 때는 필요하지만 제한을 두는 게 좋다고 생각해요. 연락 때문에 필요하지만 사용 규칙이 없으면 수면이나 공부에 영향이 가요. 저희 집은 쓰는 시간을 정하고 밤엔 부모가 맡아 둡니다.', 'しょうがくせいのうちは、ひつようだがせいげんつきがいいとおもいます。れんらくのためにひつようですが、つかいかたのるーるがないとすいみんやべんきょうにえいきょうします。うちでは、つかえるじかんをきめて、よるはおやがあずかるようにしています (shōgakusei no uchi wa, hitsuyō da ga seigen tsuki ga ii to omoimasu. renraku no tame ni hitsuyō desu ga, tsukaikata no rūru ga nai to suimin ya benkyō ni eikyō shimasu. uchi de wa, tsukaeru jikan o kimete, yoru wa oya ga azukaru yō ni shite imasu)'
      ),
      points: ['찬성/반대를 정하고 “조건”을 붙이면 설득력이 생겨요.', '가정의 실제 규칙을 예로 들면 훨씬 자연스러워요.']
    },
    {
      id: 'sj-o9', kind: '의견 말하기', limit: 60,
      q: { ja: 'コンビニの料理と自分で作る料理、どちらがいいと思いますか？', jaR: 'こんびにのりょうりとじぶんでつくるりょうり、どちらがいいとおもいますか (konbini no ryōri to jibun de tsukuru ryōri, dochira ga ii to omoimasu ka)', kr: '편의점 음식과 직접 만든 음식, 어느 쪽이 좋다고 생각하나요?' },
      models: J(
        '自分で作るほうがいいです。安いです。', '직접 만드는 게 좋아요. 싸요.', 'じぶんでつくるほうがいいです。やすいです (jibun de tsukuru hō ga ii desu. yasui desu)',
        '普段は自分で作るほうがいいと思います。安くて、量も調整できるからです。忙しい日はコンビニも便利です。', '평소엔 직접 만드는 게 좋다고 생각해요. 싸고 양도 조절할 수 있으니까요. 바쁜 날엔 편의점도 편리해요.', 'ふだんはじぶんでつくるほうがいいとおもいます。やすくて、りょうもちょうせいできるからです。いそがしいひはこんびにもべんりです (fudan wa jibun de tsukuru hō ga ii to omoimasu. yasukute, ryō mo chōsei dekiru kara desu. isogashii hi wa konbini mo benri desu)',
        '基本的には自分で作るほうがいいと思います。塩分や量を自分で決められて、結果的に安いからです。ただ、仕事が遅い日はコンビニに助けられます。大切なのは、どちらかを選ぶことより、毎日食べるものを自分で意識することだと思います。', '기본적으로는 직접 만드는 게 좋다고 생각해요. 염분과 양을 스스로 정할 수 있고 결과적으로 싸니까요. 다만 일이 늦는 날엔 편의점이 큰 도움이 돼요. 중요한 건 어느 쪽을 고르느냐보다 매일 먹는 것을 스스로 의식하는 것 같아요.', 'きほんてきにはじぶんでつくるほうがいいとおもいます。えんぶんとりょうをじぶんできめられて、けっかてきにやすいからです。ただ、しごとがおそいひはこんびににたすけられます。たいせつなのは、どちらかをえらぶことより、まいにちたべるものをじぶんでいしきすることだとおもいます (kihonteki ni wa jibun de tsukuru hō ga ii to omoimasu. enbun to ryō o jibun de kimerarete, kekkateki ni yasui kara desu. tada, shigoto ga osoi hi wa konbini ni tasukeraremasu. taisetsu na no wa, dochira ka o erabu koto yori, mainichi taberu mono o jibun de ishiki suru koto da to omoimasu)'
      ),
      points: ['한쪽을 고르되 “다만 ~한 날은”으로 예외를 인정하면 좋아요.', '마지막에 더 본질적인 의견을 붙이면 고급 답변이 돼요.']
    },
    {
      id: 'sj-o10', kind: '의견 말하기', limit: 60,
      q: { ja: '旅行は計画を立てて行くほうがいいですか、それとも自由に動くほうがいいですか？', jaR: 'りょこうはけいかくをたてていくほうがいいですか、それともじゆうにうごくほうがいいですか (ryokō wa keikaku o tatete iku hō ga ii desu ka, soretomo jiyū ni ugoku hō ga ii desu ka)', kr: '여행은 계획을 세워 가는 편이 좋은가요, 아니면 자유롭게 움직이는 편이 좋은가요?' },
      models: J(
        '計画を立てたほうがいいです。安心です。', '계획을 세우는 게 좋아요. 안심돼요.', 'けいかくをたてたほうがいいです。あんしんです (keikaku o tateta hō ga ii desu. anshin desu)',
        '家族と行くときは計画を立てたほうがいいと思います。子どもがいると、急に決めるのは大変だからです。', '가족과 갈 때는 계획을 세우는 게 좋다고 생각해요. 아이가 있으면 갑자기 정하기 어렵기 때문이에요.', 'かぞといくときはけいかくをたてたほうがいいとおもいます。こどもがいると、きゅうにきめるのはたいへんだからです (kazoku to iku toki wa keikaku o tateta hō ga ii to omoimasu. kodomo ga iru to, kyū ni kimeru no wa taihen da kara desu)',
        '相手によりますが、家族旅行なら大まかな計画を立てたほうがいいと思います。子どもの食事と休憩を決めておくと、その場で慌てません。ただ、午後は自由時間にして、現地で見つけた店に入るようにしています。', '상황에 따라 다르지만 가족 여행이라면 큰 계획을 세우는 게 좋다고 생각해요. 아이 식사와 휴식 시간을 정해 두면 그 자리에서 당황하지 않으니까요. 다만 오후는 자유 시간으로 두고 현지에서 발견한 가게에 들어가요.', 'あいてによりますが、かぞくりょこうならおおまかなけいかくをたてたほうがいいとおもいます。こどものしょくじときゅうけいをきめておくと、そのばであわてません。ただ、ごごはじゆうじかんにして、げんちでみつけたみせにはいるようにしています (aite ni yorimasu ga, kazokuryokō nara ōmaka na keikaku o tateta hō ga ii to omoimasu. kodomo no shokuji to kyūkei o kimete oku to, sono ba de awatemasen. tada, gogo wa jiyū jikan ni shite, genchi de mitsuketa mise ni hairu yō ni shite imasu)'
      ),
      points: ['“누구와 가는지”에 따라 답이 달라진다고 말하면 세련돼 보여요.', '구체적인 방식(오전 계획·오후 자유)을 제시하면 좋아요.']
    },
    {
      id: 'sj-o11', kind: '의견 말하기', limit: 60,
      q: { ja: '日本語の勉強で一番大切なことは何だと思いますか？', jaR: 'にほんごのべんきょうでいちばんだいせつなことはなんだとおもいますか (nihongo no benkyō de ichiban taisetsu na koto wa nan da to omoimasu ka)', kr: '일본어 공부에서 가장 중요한 것은 무엇이라고 생각하나요?' },
      models: J(
        '毎日話すことです。', '매일 말하는 거예요.', 'まいにちはなすことです (mainichi hanasu koto desu)',
        '毎日少しでも声に出すことだと思います。読むだけでは話せるようにならないからです。', '매일 조금이라도 소리 내는 것이라고 생각해요. 읽기만 해서는 말할 수 있게 되지 않으니까요.', 'まいにちすこしでもこえにだすことだとおもいます。よむだけでははなせるようにならないからです (mainichi sukoshi demo koe ni dasu koto da to omoimasu. yomu dake de wa hanaseru yō ni naranai kara desu)',
        '一番大切なのは、間違えてもいいから毎日声に出すことだと思います。私も以前は文法ばかり勉強していましたが、話す練習を始めてから聞き取れるようになりました。短い時間でも続けることが大事だと思います。', '가장 중요한 건 틀려도 좋으니 매일 소리 내는 것이라고 생각해요. 저도 예전엔 문법만 공부했는데, 말하기 연습을 시작하고 나서부터 들리기 시작했어요. 짧은 시간이라도 계속하는 게 중요해요.', 'いちばんだいせつなのは、まちがえてもいいからまいにちこえにだすことだとおもいます。わたしもいぜんはぶんぽうばかりべんきょうしていましたが、はなすれんしゅうをはじめてからききとれるようになりました。みじかいじかんでもつづけることがだいじだとおもいます (ichiban taisetsu na no wa, machigaete mo ii kara mainichi koe ni dasu koto da to omoimasu. watashi mo izen wa bunpō bakari benkyō shite imashita ga, hanasu renshū o hajimete kara kikitoreru yō ni narimashita. mijikai jikan demo tsuzukeru koto ga daiji da to omoimasu)'
      ),
      points: ['의견 + 자기 경험 + 결론 구조가 가장 설득력 있어요.', '「〜てから」로 변화의 계기를 말하면 자연스러워요.']
    }
  ];

  var SJ = window.FT_EXAM_SJPT;
  if (SJ) {
    SJ.daily = (SJ.daily || []).concat(DAILY);
    SJ.picture = (SJ.picture || []).concat(PICTURE);
    SJ.situation = (SJ.situation || []).concat(SITUATION);
    SJ.opinion = (SJ.opinion || []).concat(OPINION);
  }
  window.FT_EXAM_EXT = window.FT_EXAM_EXT || {};
  window.FT_EXAM_EXT.sjpt = { daily: DAILY, picture: PICTURE, situation: SITUATION, opinion: OPINION };
})();
