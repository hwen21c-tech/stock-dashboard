/* Fox Talk · 모의시험 데이터 — OPIc
   M(초급, 초급뜻, 중급, 중급뜻, 고급, 고급뜻)
*/
(function () {
  'use strict';
  function M(bt, bk, mt, mk, at, ak) {
    return { basic: { t: bt, kr: bk }, mid: { t: mt, kr: mk }, adv: { t: at, kr: ak } };
  }

  var INTRO = {
    id: 'op-intro', kind: '자기소개', limit: 60,
    q: { en: 'Tell me a little about yourself. What do you do, and what do you like to do in your free time?', kr: '자기소개를 해 주세요. 어떤 일을 하고, 여가 시간에는 무엇을 좋아하나요?' },
    models: M(
      'Hello, my name is Taesu. I work at a company. I like movies and traveling with my family.',
      '안녕하세요, 저는 태수입니다. 회사에서 일해요. 영화와 가족 여행을 좋아합니다.',
      'Hello, my name is Taesu Lee. I work as an engineer at a battery company. In my free time, I like watching movies, walking, and traveling with my family.',
      '안녕하세요, 이태수입니다. 배터리 회사에서 엔지니어로 일해요. 여가에는 영화, 산책, 가족 여행을 좋아합니다.',
      'Hello, I’m Taesu, an engineer working on battery cells. I’ve been at my company for over ten years. Outside work, I enjoy movies, long walks, and planning small trips with my wife and two kids. These days I’m also studying English and Japanese for an upcoming family trip.',
      '안녕하세요, 배터리 셀을 개발하는 엔지니어 태수입니다. 입사한 지 10년이 넘었어요. 일 밖에서는 영화, 긴 산책, 아내와 두 아이와의 짧은 여행 계획을 즐깁니다. 요즘은 가족 여행을 위해 영어와 일본어도 공부하고 있어요.'
    ),
    points: ['자기소개는 30초 안에: 이름 → 하는 일 → 좋아하는 것 순서로.', '마지막에 “요즘 ~을 공부하고 있어요”를 붙이면 자연스럽게 대화가 이어져요.']
  };

  var TOPICS = [
    {
      id: 'travel', name: '여행', icon: 'plane',
      combos: [
        {
          id: 'tr-1', kind: '콤보 · 묘사', limit: 90,
          q: { en: 'Describe the place you usually go to for vacation. What does it look like, and what do you do there?', kr: '휴가 때 주로 가는 곳을 묘사해 주세요. 어떤 곳이고, 그곳에서 무엇을 하나요?' },
          models: M(
            'I usually go to a beach near Busan. It is quiet and beautiful. I swim and eat seafood there.',
            '보통 부산 근처 바닷가에 가요. 조용하고 예뻐요. 그곳에서 수영하고 해산물을 먹어요.',
            'I usually go to a small beach near Busan with my family. It has a quiet beach and small seafood restaurants. We swim in the morning and walk by the sea at night.',
            '가족과 부산 근처 작은 바닷가에 자주 가요. 조용한 해변과 작은 해산물 식당이 있어요. 아침에는 수영하고 밤에는 바닷가를 걸어요.',
            'My favorite vacation spot is a small coastal town near Busan. It isn’t crowded, and the sea view is beautiful. We usually rent a place near the beach, eat fresh seafood, and take long walks at sunset. It’s the perfect place to recharge with my family.',
            '제가 가장 좋아하는 휴가지예요. 붐비지 않고 바다 전망이 아름다운 작은 해안 마을이에요. 해변 근처 숙소를 잡고 신선한 해산물을 먹으며 해질 무렵 오래 산책합니다. 가족과 재충전하기에 완벽한 곳이에요.'
          ),
          points: ['장소 → 눈에 보이는 것 → 그곳에서 하는 행동 순서로 말하면 묘사가 풍부해져요.', '감정 표현(quiet, beautiful, relaxing)을 한 문장에 꼭 넣어 보세요.']
        },
        {
          id: 'tr-2', kind: '콤보 · 루틴', limit: 90,
          q: { en: 'Tell me what you usually do on the first day of a trip.', kr: '여행 첫날에 보통 무엇을 하는지 말해 주세요.' },
          models: M(
            'On the first day, I check in at the hotel and take a walk. Then I eat dinner.',
            '첫날에는 호텔에 체크인하고 산책해요. 그다음 저녁을 먹어요.',
            'On the first day, I usually arrive around noon, check in, and unpack. Then I walk around the neighborhood and find a local restaurant for dinner.',
            '첫날에는 보통 점심쯤 도착해서 체크인하고 짐을 풀어요. 그다음 동네를 걸으며 저녁 먹을 현지 식당을 찾아요.',
            'On the first day, I like to arrive early, check in, and drop my bags. Then I take a slow walk around the area to get a feel for it. I usually find a small local restaurant for dinner and plan the next day over coffee.',
            '첫날은 일찍 도착해서 체크인하고 짐을 내려놓는 걸 좋아해요. 그다음 동네 분위기를 익히며 천천히 걸어요. 작은 현지 식당에서 저녁을 먹고 커피를 마시며 다음 날 계획을 세웁니다.'
          ),
          points: ['루틴은 “보통·항상·대개(usually)” 같은 빈도 표현과 함께 말하세요.', '시간 순서 표현(First, Then, After that)을 쓰면 자연스러워요.']
        },
        {
          id: 'tr-3', kind: '콤보 · 과거 경험', limit: 90,
          q: { en: 'Tell me about a memorable trip you took. Where did you go and what happened?', kr: '기억에 남는 여행에 대해 말해 주세요. 어디에 갔고 무슨 일이 있었나요?' },
          models: M(
            'Last year, I went to Japan with my family. We saw a big temple and ate ramen. It was fun.',
            '작년에 가족과 일본에 갔어요. 큰 절을 보고 라멘을 먹었어요. 재미있었어요.',
            'Two years ago, I went to Fukuoka with my family. We visited a temple, ate street food, and took a lot of pictures. The trip was short but really memorable.',
            '2년 전에 가족과 후쿠오카에 갔어요. 절에 가고 길거리 음식을 먹고 사진을 많이 찍었어요. 짧았지만 정말 기억에 남는 여행이었어요.',
            'A few years ago, my family took a trip to Fukuoka. It was our first trip together after my second child was born. We walked around the city, tried local food, and took silly photos. It was simple, but the time together made it unforgettable.',
            '몇 년 전 가족과 후쿠오카로 여행을 갔어요. 둘째가 태어난 뒤 처음 함께한 여행이었죠. 시내를 걷고 현지 음식을 먹고 엉뚱한 사진도 찍었어요. 단순했지만 함께한 시간 덕분에 잊을 수 없는 여행이 됐어요.'
          ),
          points: ['과거 경험은 시제를 끝까지 과거로 유지하세요(go → went, eat → ate).', '마지막에 “그래서 지금도 ~해요”로 현재와 연결하면 점수가 올라가요.']
        }
      ]
    },
    {
      id: 'cafe', name: '카페', icon: 'chat',
      combos: [
        {
          id: 'cf-1', kind: '콤보 · 묘사', limit: 90,
          q: { en: 'Describe your favorite cafe. What does it look like inside, and why do you like it?', kr: '좋아하는 카페를 묘사해 주세요. 내부가 어떤 모습이고 왜 좋아하나요?' },
          models: M(
            'My favorite cafe is small and quiet. It has wooden tables and soft music. I like it.',
            '제가 좋아하는 카페는 작고 조용해요. 나무 테이블과 잔잔한 음악이 있어요. 마음에 들어요.',
            'My favorite cafe is a small place near my home. It has wooden tables, warm lights, and soft jazz music. There are many plants by the window, so it feels cozy.',
            '좋아하는 카페는 집 근처의 작은 가게예요. 나무 테이블, 따뜻한 조명, 잔잔한 재즈가 있어요. 창가에 식물이 많아서 아늑한 느낌이에요.',
            'My favorite cafe is a tiny place a few minutes from my home. The owner roasts beans every morning, so the whole street smells like coffee. Inside, it’s warm and quiet, with wooden tables, old books, and jazz playing softly. I can stay there for hours.',
            '집에서 몇 분 거리의 아주 작은 카페예요. 사장님이 매일 아침 원두를 볶아서 골목 전체에 커피 향이 나요. 내부는 따뜻하고 조용하며 나무 테이블, 오래된 책, 잔잔한 재즈가 있어요. 몇 시간이고 머물 수 있어요.'
          ),
          points: ['눈에 보이는 것(테이블·조명·음악)을 2~3개 나열하면 묘사가 구체적으로 들려요.', '마지막에 “그래서 나는 그곳에서 ~한다”로 마무리하면 완성도가 올라가요.']
        },
        {
          id: 'cf-2', kind: '콤보 · 루틴', limit: 90,
          q: { en: 'Tell me about your usual cafe routine. When do you go, and what do you do there?', kr: '평소 카페에서 보내는 시간을 말해 주세요. 언제 가고 무엇을 하나요?' },
          models: M(
            'I go to a cafe on weekends. I order an Americano and sit by the window.',
            '주말에 카페에 가요. 아메리카노를 주문하고 창가에 앉아요.',
            'I usually go to a cafe on Saturday mornings. I order an iced Americano, sit by the window, and read the news on my phone for about an hour.',
            '보통 토요일 아침에 카페에 가요. 아이스 아메리카노를 시켜 창가에 앉아 한 시간 정도 뉴스를 읽어요.',
            'On weekend mornings, I usually go to a cafe near my apartment. I order an iced Americano and sit by the window. I spend about an hour reading the news and thinking about the week. It’s a small ritual that helps me slow down.',
            '주말 아침에는 집 근처 카페에 가요. 아이스 아메리카노를 시켜 창가에 앉아 한 시간쯤 뉴스를 읽고 한 주를 돌아봅니다. 긴장을 풀게 해 주는 작은 의식이에요.'
          ),
          points: ['언제(When) → 무엇을(What) → 왜(Why) 순서로 말하면 루틴 답변이 완성돼요.', '습관을 나타내는 현재형(usually, every Saturday)을 사용하세요.']
        },
        {
          id: 'cf-3', kind: '콤보 · 과거 경험', limit: 90,
          q: { en: 'Talk about a memorable time you spent at a cafe.', kr: '카페에서 보낸 기억에 남는 시간에 대해 말해 주세요.' },
          models: M(
            'I met my friend at a cafe last month. We talked for three hours. It was fun.',
            '지난달 친구를 카페에서 만났어요. 세 시간 동안 이야기했어요. 재미있었어요.',
            'Last month, I met an old friend at a cafe. We hadn’t seen each other for years, so we talked for three hours. The coffee got cold, but we didn’t care.',
            '지난달 오랜 친구를 카페에서 만났어요. 몇 년 만이라 세 시간 동안 이야기했죠. 커피는 식었지만 신경 쓰지 않았어요.',
            'Last winter, I met an old friend at a small cafe. We hadn’t seen each other for almost ten years. We ordered coffee, and three hours passed before we knew it. Our cups went cold, but the conversation never stopped. It was one of those rare afternoons that stays with you.',
            '지난겨울 작은 카페에서 오랜 친구를 만났어요. 거의 10년 만이었죠. 커피를 시키고 어느새 세 시간이 지났어요. 컵은 식었지만 대화는 멈추지 않았어요. 오래 기억에 남는 드문 오후였습니다.'
          ),
          points: ['“몇 년 만이었다” 같은 배경 설명을 넣으면 이야기가 살아나요.', '대화의 분위기나 감정을 마지막 문장에 담아 보세요.']
        }
      ]
    },
    {
      id: 'home', name: '집', icon: 'bed',
      combos: [
        {
          id: 'hm-1', kind: '콤보 · 묘사', limit: 90,
          q: { en: 'Describe your home. What rooms does it have, and what do you like about it?', kr: '우리 집을 묘사해 주세요. 어떤 방이 있고, 무엇이 마음에 드나요?' },
          models: M(
            'My home is an apartment. It has a living room, two bedrooms, and a small kitchen. I like the living room.',
            '우리 집은 아파트예요. 거실, 침실 두 개, 작은 주방이 있어요. 거실을 좋아해요.',
            'I live in an apartment in Dongtan. It has three bedrooms, a living room, and a small kitchen. My favorite place is the living room, because it’s bright and my family gathers there.',
            '동탄의 아파트에 살아요. 침실 세 개, 거실, 작은 주방이 있어요. 가장 좋아하는 곳은 밝고 가족이 모이는 거실이에요.',
            'I live in an apartment in Dongtan with my wife and two children. It’s not very big, but it’s warm and practical. The living room has a big window, so it’s bright in the afternoon. We eat, talk, and watch movies there, so it’s really the heart of our home.',
            '아내와 두 아이와 동탄 아파트에 살아요. 크지는 않지만 따뜻하고 실용적이에요. 거실에 큰 창이 있어 오후에는 밝아요. 거기서 식사하고 이야기하고 영화를 봐서 정말 우리 집의 중심이에요.'
          ),
          points: ['집의 구조를 말할 때 There is/are와 has를 섞어 쓰면 단조롭지 않아요.', '“왜 좋아하는지”를 이유와 함께 말해야 답변이 완성돼요.']
        },
        {
          id: 'hm-2', kind: '콤보 · 루틴', limit: 90,
          q: { en: 'What do you usually do at home on weekends?', kr: '주말에 집에서 보통 무엇을 하나요?' },
          models: M(
            'On weekends, I stay home and rest. I clean the house and play with my kids.',
            '주말에는 집에서 쉬어요. 집을 청소하고 아이들과 놀아요.',
            'On weekends, I usually sleep in a little and clean the house. In the afternoon, I play with my kids or watch a movie with my family.',
            '주말에는 조금 늦잠을 자고 집을 청소해요. 오후에는 아이들과 놀거나 가족과 영화를 봐요.',
            'On weekends, I like to start slowly. I sleep in a little, make coffee, and clean the house while music plays. In the afternoon, I take my kids to a park or we watch a movie together. It’s nothing special, but that’s exactly why I love it.',
            '주말은 느긋하게 시작하는 걸 좋아해요. 조금 늦잠을 자고 커피를 내리며 음악을 틀어 놓고 집을 청소해요. 오후에는 아이들을 공원에 데려가거나 함께 영화를 봅니다. 특별할 건 없지만 그래서 더 좋아요.'
          ),
          points: ['주말 루틴은 아침 → 오후 → 저녁 흐름으로 나누면 길게 말할 수 있어요.', '가족과 함께하는 장면을 넣으면 OPIc에서 좋은 인상을 줍니다.']
        },
        {
          id: 'hm-3', kind: '콤보 · 과거 경험', limit: 90,
          q: { en: 'Tell me about a memorable day you spent at home.', kr: '집에서 보낸 기억에 남는 하루를 말해 주세요.' },
          models: M(
            'Last year, we had a snow day at home. We made pancakes and watched movies. It was nice.',
            '작년에 눈이 많이 와서 집에 있었어요. 팬케이크를 만들고 영화를 봤어요. 좋았어요.',
            'Last winter, it snowed a lot, so we stayed home all day. We made pancakes, watched movies, and played board games. It was a simple but happy day.',
            '지난겨울 눈이 많이 와서 하루 종일 집에 있었어요. 팬케이크를 만들고 영화를 보고 보드게임을 했어요. 소박하지만 행복한 하루였어요.',
            'Last winter, heavy snow kept us home all day. My kids were excited, so we made pancakes together and watched their favorite movies. In the evening, we played board games until bedtime. We didn’t go anywhere, but it’s one of my favorite family memories.',
            '지난겨울 폭설로 하루 종일 집에 있었어요. 아이들이 신나서 함께 팬케이크를 만들고 좋아하는 영화를 봤어요. 저녁에는 잘 때까지 보드게임을 했죠. 아무 데도 가지 않았지만 가장 좋아하는 가족 기억 중 하나예요.'
          ),
          points: ['과거 이야기는 “날씨/상황 → 한 일 → 느낌” 3단으로 구성하세요.', '구체적인 사물(팬케이크, 보드게임)을 넣으면 훨씬 생생해요.']
        }
      ]
    },
    {
      id: 'movie', name: '영화', icon: 'spark',
      combos: [
        {
          id: 'mv-1', kind: '콤보 · 묘사', limit: 90,
          q: { en: 'Describe the movie theater you usually go to. What is it like?', kr: '자주 가는 영화관을 묘사해 주세요. 어떤 곳인가요?' },
          models: M(
            'I go to a movie theater near my house. It is big and clean. The seats are comfortable.',
            '집 근처 영화관에 가요. 크고 깨끗해요. 좌석이 편해요.',
            'I usually go to a movie theater in a shopping mall near my home. It has a big screen and comfortable seats. It’s clean and never too crowded on weekdays.',
            '집 근처 쇼핑몰 안 영화관에 가요. 큰 화면과 편한 좌석이 있어요. 깨끗하고 평일에는 붐비지 않아요.',
            'The theater I usually go to is inside a shopping mall near my home. It has a large screen and reclining seats, and the sound is excellent. On weekday evenings it’s quiet, so I can enjoy the movie without distractions.',
            '자주 가는 영화관은 집 근처 쇼핑몰 안에 있어요. 큰 화면과 리클라이너 좌석, 뛰어난 음향을 갖추고 있죠. 평일 저녁에는 조용해서 방해 없이 영화를 즐길 수 있어요.'
          ),
          points: ['화면·좌석·음향·분위기 중 2가지를 골라 구체적으로 말해 보세요.', '“평일에는 조용하다” 같은 비교 표현이 자연스러움을 더해요.']
        },
        {
          id: 'mv-2', kind: '콤보 · 루틴', limit: 90,
          q: { en: 'How do you usually watch movies? At home or at the theater?', kr: '평소 영화를 어떻게 보나요? 집에서 보나요, 극장에서 보나요?' },
          models: M(
            'I watch movies at home on weekends. I use a streaming service with my family.',
            '주말에 집에서 영화를 봐요. 가족과 스트리밍 서비스를 이용해요.',
            'I usually watch movies at home on weekend nights. I use a streaming service, make popcorn, and watch with my wife after the kids go to bed.',
            '보통 주말 밤에 집에서 영화를 봐요. 스트리밍으로 팝콘을 만들고 아이들이 잔 뒤 아내와 함께 봐요.',
            'These days I mostly watch movies at home. On weekend nights, after the kids are asleep, my wife and I make popcorn and pick something on a streaming service. We pause whenever we want, so it’s relaxed. Occasionally, I still go to the theater for a big action movie.',
            '요즘은 주로 집에서 봐요. 주말 밤 아이들이 잔 뒤 아내와 팝콘을 만들고 스트리밍에서 작품을 골라요. 원할 때 멈출 수 있어 편안하죠. 가끔 큰 액션 영화는 극장에 갑니다.'
          ),
          points: ['“집에서 vs 극장에서” 장단점을 하나씩 말하면 비교 답변이 돼요.', '자주 쓰는 표현: after the kids go to bed, whenever we want.']
        },
        {
          id: 'mv-3', kind: '콤보 · 과거 경험', limit: 90,
          q: { en: 'Tell me about a movie that impressed you. Why did you like it?', kr: '인상 깊었던 영화에 대해 말해 주세요. 왜 좋았나요?' },
          models: M(
            'I watched a movie about space last year. The pictures were beautiful. I still remember it.',
            '작년에 우주 영화를 봤어요. 화면이 아름다웠어요. 아직도 기억나요.',
            'Last year, I watched a movie about space at the theater. The story was simple, but the pictures were amazing. I still think about the ending.',
            '작년 극장에서 우주 영화를 봤어요. 이야기는 단순했지만 영상이 놀라웠어요. 아직도 결말을 생각해요.',
            'A while ago, I saw a space movie on a big screen. I expected action, but the quiet scenes were the most powerful. The music and the silence together made me tear up. I walked home slowly afterward, still thinking about it.',
            '얼마 전 큰 화면으로 우주 영화를 봤어요. 액션을 기대했는데 조용한 장면들이 가장 강렬했어요. 음악과 침묵이 어우러져 눈물이 났죠. 집에 걸어가면서도 계속 그 장면을 생각했어요.'
          ),
          points: ['영화 제목을 몰라도 “about space / a family story”처럼 주제로 설명하면 됩니다.', '느낌을 말할 때 impressed, moved, tear up 같은 감정 동사를 써 보세요.']
        }
      ]
    },
    {
      id: 'work', name: '회사', icon: 'briefcase',
      combos: [
        {
          id: 'wk-1', kind: '콤보 · 묘사', limit: 90,
          q: { en: 'Describe your workplace. What is the atmosphere like?', kr: '직장을 묘사해 주세요. 분위기는 어떤가요?' },
          models: M(
            'I work at an office. It is on the fifth floor. There are many desks and a meeting room.',
            '사무실에서 일해요. 5층에 있어요. 책상이 많고 회의실이 있어요.',
            'I work at a company office in Suwon. It’s a quiet place with many desks, a few meeting rooms, and a small lab. The atmosphere is serious but friendly.',
            '수원의 회사 사무실에서 일해요. 조용한 곳이고 책상이 많고 회의실 몇 개와 작은 실험실이 있어요. 분위기는 진지하지만 친절해요.',
            'I work at a company office in Suwon. The building is old but comfortable. My team sits together near the window, and we have a small lab next door. It’s usually quiet, but before a deadline it gets busy and lively.',
            '수원의 회사 사무실에서 일해요. 건물은 오래됐지만 편안해요. 우리 팀은 창가 쪽에 함께 앉아 있고 옆에 작은 실험실이 있어요. 평소엔 조용하지만 마감 전에는 분주하고 활기차요.'
          ),
          points: ['장소 → 사람들 → 분위기 순서로 말하면 안정적인 묘사가 돼요.', '“quiet but busy before deadlines”처럼 대조를 넣으면 고급 표현이 됩니다.']
        },
        {
          id: 'wk-2', kind: '콤보 · 루틴', limit: 90,
          q: { en: 'Tell me about a typical day at work.', kr: '평소 직장에서의 하루를 말해 주세요.' },
          models: M(
            'I start work at nine. I check emails and go to meetings. I go home at six.',
            '9시에 일을 시작해요. 이메일을 확인하고 회의에 가요. 6시에 집에 가요.',
            'I usually get to work around eight thirty. I check emails, join a short team meeting, and work on experiments. I go home around six.',
            '보통 8시 30분쯤 출근해요. 이메일을 확인하고 짧은 팀 회의에 참석하고 실험을 해요. 6시쯤 퇴근해요.',
            'My day usually starts at eight thirty with emails and a short team meeting. In the morning, I focus on experiments because that’s when I have the most energy. After lunch, I review data and answer messages. I try to leave by six so I can have dinner with my family.',
            '하루는 보통 8시 30분 이메일과 짧은 팀 회의로 시작해요. 오전에는 집중력이 좋아서 실험에 집중하죠. 점심 후에는 데이터를 검토하고 메시지에 답해요. 가족과 저녁을 먹기 위해 6시까지 퇴근하려고 해요.'
          ),
          points: ['하루를 아침·점심 후·저녁으로 나눠 말하면 길이와 구조가 좋아져요.', '“~ because that’s when I have the most energy” 같은 이유 표현을 넣어 보세요.']
        },
        {
          id: 'wk-3', kind: '콤보 · 과거 경험', limit: 90,
          q: { en: 'Tell me about a memorable day at work.', kr: '직장에서 기억에 남는 날을 말해 주세요.' },
          models: M(
            'Last year, my team finished a big project. We celebrated together. I was very happy.',
            '작년에 우리 팀이 큰 프로젝트를 끝냈어요. 함께 축하했어요. 아주 기뻤어요.',
            'Last year, my team finished an important project after months of work. We had dinner together and celebrated. I felt proud of everyone.',
            '작년에 우리 팀이 몇 달간의 작업 끝에 중요한 프로젝트를 마쳤어요. 함께 저녁을 먹고 축하했어요. 모두가 자랑스러웠어요.',
            'Last year, my team finally finished a project we had worked on for months. The test results were better than we expected, and everyone cheered. We had dinner together that night and talked about the hard parts. I felt proud, not just of the result, but of how we worked together.',
            '작년 우리 팀이 몇 달간 매달린 프로젝트를 끝냈어요. 시험 결과가 기대보다 좋아 모두 환호했죠. 그날 저녁 함께 식사하며 힘들었던 부분을 이야기했어요. 결과뿐 아니라 함께 일한 방식이 자랑스러웠습니다.'
          ),
          points: ['결과 + 그때의 감정 + 함께한 사람을 모두 넣으면 좋은 답변이 돼요.', '“not just A, but B” 구문은 고급 표현으로加分 포인트예요.']
        }
      ]
    },
    {
      id: 'exercise', name: '운동', icon: 'chart',
      combos: [
        {
          id: 'ex-1', kind: '콤보 · 묘사', limit: 90,
          q: { en: 'Describe a place where you exercise. What equipment or facilities does it have?', kr: '운동하는 장소를 묘사해 주세요. 어떤 시설이나 기구가 있나요?' },
          models: M(
            'I exercise at a gym near my home. It has many machines. It is clean.',
            '집 근처 헬스장에서 운동해요. 기구가 많아요. 깨끗해요.',
            'I go to a gym near my home. It’s not very big, but it has weights, running machines, and a stretching area. It’s usually quiet in the evening.',
            '집 근처 헬스장에 가요. 크지 않지만 웨이트 기구, 러닝머신, 스트레칭 공간이 있어요. 저녁에는 대개 조용해요.',
            'I go to a small gym near my home. It has free weights, a few running machines, and a quiet stretching corner. It’s not fancy, but the staff are friendly and it’s rarely crowded. That makes it easy to keep going.',
            '집 근처 작은 헬스장에 가요. 프리웨이트, 러닝머신 몇 대, 조용한 스트레칭 공간이 있어요. 화려하진 않지만 직원이 친절하고 사람이 적어서 꾸준히 다니기 좋아요.'
          ),
          points: ['장소의 크기·시설·분위기를 각각 한 문장으로 말해 보세요.', '“그래서 다니기 좋다”는 연결 문장이 답변을 완성합니다.']
        },
        {
          id: 'ex-2', kind: '콤보 · 루틴', limit: 90,
          q: { en: 'Tell me about your exercise routine.', kr: '운동 루틴에 대해 말해 주세요.' },
          models: M(
            'I exercise three times a week. I run and lift weights. I feel good after.',
            '일주일에 세 번 운동해요. 달리기와 근력 운동을 해요. 끝나면 기분이 좋아요.',
            'I try to exercise three times a week. I usually run for twenty minutes and then lift some weights. It helps me sleep better.',
            '일주일에 세 번 운동하려고 해요. 보통 20분 달리고 근력 운동을 조금 해요. 잠을 더 잘 자게 해 줘요.',
            'I try to work out three times a week, usually in the evening. I start with twenty minutes of running, then do some weights and stretching. On busy days, I just walk around the neighborhood. It’s not intense, but it keeps me healthy and calm.',
            '보통 저녁에 주 3회 운동하려고 해요. 20분 달리기로 시작해 근력 운동과 스트레칭을 해요. 바쁜 날은 동네를 걷기만 합니다. 강도는 세지 않지만 건강과 마음을 잡아 줘요.'
          ),
          points: ['빈도 → 종목 → 시간 → 효과 순서로 말하면 깔끔해요.', '“On busy days, I just …”로 현실적인 모습을 보여 주면 좋아요.']
        },
        {
          id: 'ex-3', kind: '콤보 · 과거 경험', limit: 90,
          q: { en: 'Tell me about a time you exercised and felt great afterward.', kr: '운동 후 기분이 좋았던 경험을 말해 주세요.' },
          models: M(
            'Last month, I ran five kilometers. I was tired but happy.',
            '지난달에 5km를 뛰었어요. 피곤했지만 행복했어요.',
            'Last month, I ran five kilometers without stopping. I was really tired, but I felt great afterward. I slept very well that night.',
            '지난달에 쉬지 않고 5km를 뛰었어요. 정말 피곤했지만 끝나고 기분이 좋았어요. 그날 밤 푹 잤어요.',
            'Last month, I ran five kilometers without stopping for the first time. The last kilometer was hard, and I almost quit. But when I finished, I felt light and proud. I slept better than I had in weeks.',
            '지난달 처음으로 쉬지 않고 5km를 완주했어요. 마지막 1km는 힘들어서 거의 포기할 뻔했죠. 하지만 완주하고 나니 몸이 가볍고 뿌듯했어요. 몇 주 만에 가장 잘 잤습니다.'
          ),
          points: ['중간의 어려움(almost quit)을 넣으면 이야기가 훨씬 설득력 있어요.', '마지막에 몸·기분·수면 같은 구체적 변화를 말해 보세요.']
        }
      ]
    }
  ];

  var ROLLPLAY = [
    {
      id: 'rp-1', kind: '롤플레이', limit: 90,
      q: { en: 'You are staying at a hotel. The air conditioner in your room is not working. Call the front desk, explain the problem, and ask for a solution.', kr: '호텔에 묵고 있는데 방 에어컨이 고장 났습니다. 프런트에 전화해 문제를 설명하고 해결책을 요청하세요.' },
      models: M(
        'Hello, this is room 502. The air conditioner is not working. Can you help me?',
        '안녕하세요, 502호인데요. 에어컨이 작동하지 않아요. 도와주실 수 있나요?',
        'Hello, this is room 502. The air conditioner isn’t working, and the room is getting hot. Could you send someone to fix it, or move me to another room?',
        '안녕하세요, 502호입니다. 에어컨이 안 되고 방이 더워지고 있어요. 수리할 사람을 보내주시거나 다른 방으로 옮겨 주실 수 있나요?',
        'Hi, this is room 502. I’m sorry to bother you, but the air conditioner isn’t working. I tried adjusting it, but only warm air comes out. Could you send someone up, or if that’s not possible, move me to another room? I’d really appreciate it.',
        '안녕하세요, 502호입니다. 번거롭게 해 죄송한데 에어컨이 작동하지 않아요. 조절해 봤지만 따뜻한 바람만 나옵니다. 직원을 보내주시거나 어렵다면 다른 방으로 옮겨 주시면 정말 감사하겠습니다.'
      ),
      points: ['롤플레이는 인사 → 문제 → 요청 순서로 3문장이면 충분해요.', '“Could you ~?”로 정중하게 요청하고, 대안(solution)을 꼭 말하세요.']
    },
    {
      id: 'rp-2', kind: '롤플레이', limit: 90,
      q: { en: 'You need to change your flight because of a work meeting. Call the airline, explain the situation, and ask about options and fees.', kr: '업무 회의 때문에 항공편을 바꿔야 합니다. 항공사에 전화해 상황을 설명하고 가능한 옵션과 수수료를 물어보세요.' },
      models: M(
        'Hello, I have a flight tomorrow. I need to change it. Is that possible?',
        '안녕하세요, 내일 비행기가 있는데 변경해야 해요. 가능한가요?',
        'Hello, I have a flight to Tokyo tomorrow at nine. Something came up at work, so I need to change it to the evening. Can you help me?',
        '안녕하세요, 내일 9시 도쿄행 비행기가 있어요. 회사에 일이 생겨서 저녁 비행기로 바꿔야 합니다. 도와주실 수 있나요?',
        'Hello, I have a flight to Tokyo tomorrow morning, but a meeting came up. Is there any way to move it to the evening? I’m flexible about the time, and I don’t mind a later arrival. Could you also tell me if there’s a change fee?',
        '안녕하세요, 내일 아침 도쿄행 비행기가 있는데 회의가 생겼어요. 저녁 편으로 옮길 수 있을까요? 시간은 유연하게 조정 가능하고 도착이 늦어도 괜찮습니다. 변경 수수료도 알려 주시겠어요?'
      ),
      points: ['상황(회의)과 원하는 변경(저녁)을 먼저 말하세요.', '수수료·좌석 가능 여부를 묻는 질문을 하나 더 붙이면 실제 시험처럼 들려요.']
    },
    {
      id: 'rp-3', kind: '롤플레이', limit: 90,
      q: { en: 'You left your bag in a taxi. Call the taxi company, describe the bag, and ask how to get it back.', kr: '택시에 가방을 두고 내렸습니다. 택시 회사에 전화해 가방을 설명하고 찾는 방법을 물어보세요.' },
      models: M(
        'Hello, I left my bag in a taxi. Can you help me find it?',
        '안녕하세요, 택시에 가방을 두고 내렸어요. 찾을 수 있게 도와주실 수 있나요?',
        'Hi, I think I left my bag in one of your taxis this afternoon. I have the receipt. Can you help me find the driver?',
        '안녕하세요, 오늘 오후 택시에 가방을 두고 내린 것 같아요. 영수증이 있어요. 기사님을 찾을 수 있게 도와주시겠어요?',
        'Hello, I took one of your taxis from the station this afternoon, and I think I left my bag on the back seat. It’s a brown bag with a laptop inside. I have the receipt with the car number. Could you help me contact the driver?',
        '안녕하세요, 오늘 오후 역에서 택시를 탔는데 뒷좌석에 가방을 두고 내린 것 같아요. 노트북이 든 갈색 가방입니다. 차량 번호가 적힌 영수증도 있어요. 기사님께 연락할 수 있게 도와주시겠어요?'
      ),
      points: ['가방의 색·내용물·차량 번호 같은 단서를 구체적으로 말하세요.', '마지막에 “어떻게 찾을 수 있는지”를 반드시 물어보세요.']
    },
    {
      id: 'rp-4', kind: '롤플레이', limit: 90,
      q: { en: 'You made a dinner reservation for four people, but two more friends are coming. Call the restaurant, explain the change, and ask if they can seat six.', kr: '네 명으로 저녁 예약을 했는데 친구 둘이 더 옵니다. 식당에 전화해 상황을 설명하고 여섯 명이 앉을 수 있는지 물어보세요.' },
      models: M(
        'Hello, I have a reservation for four at seven. Two more people are coming. Can we have a table for six?',
        '안녕하세요, 7시에 네 명 예약이 있는데 두 명이 더 와요. 여섯 명 자리로 가능할까요?',
        'Hello, this is Lee. I have a reservation for four at seven tonight. Two friends are joining us, so we will be six. Is it possible to change the table?',
        '안녕하세요, 이태수입니다. 오늘 7시에 네 명 예약이 있어요. 친구 둘이 더 와서 여섯 명이 됩니다. 자리를 바꿀 수 있을까요?',
        'Hello, this is Lee. I booked a table for four at seven tonight, but two more friends just joined us, so we will be a party of six. I’m sorry for the short notice. Would it be possible to set up a table for six, or should we come a little later?',
        '안녕하세요, 이태수입니다. 오늘 7시에 네 명으로 예약했는데 친구 둘이 갑자기 합류해서 여섯 명이 됐어요. 늦게 말씀드려 죄송합니다. 여섯 명 자리를 마련해 주실 수 있을까요, 아니면 조금 늦게 가는 게 좋을까요?'
      ),
      points: ['인사 → 예약 정보(이름·시간·인원) → 변경 요청 순서로 말하세요.', '“a party of six”, “change the table” 같은 예약 표현을 써 보세요.'] 
    },
    {
      id: 'rp-5', kind: '롤플레이', limit: 90,
      q: { en: 'You lost your wallet in a shopping mall. Go to the information desk, describe the wallet, and ask what you should do next.', kr: '쇼핑몰에서 지갑을 잃어버렸습니다. 안내 데스크에 가서 지갑을 설명하고 다음에 무엇을 해야 하는지 물어보세요.' },
      models: M(
        'Excuse me, I lost my wallet. It is a small black wallet. What should I do?',
        '실례합니다, 지갑을 잃어버렸어요. 작은 검은색 지갑이에요. 어떻게 해야 하나요?',
        'Excuse me, I think I lost my wallet in this mall. It is a small black wallet with my ID card inside. Did anyone bring one to the desk?',
        '실례합니다, 이 쇼핑몰에서 지갑을 잃어버린 것 같아요. 신분증이 든 작은 검은색 지갑입니다. 혹시 이 데스크에 맡겨진 게 있나요?',
        'Excuse me, I think I lost my wallet somewhere in this mall, probably on the second floor. It is a small black wallet with a driver’s license and two cards inside. Could you check if anyone turned one in, and could you tell me where I can report it or cancel my cards?',
        '실례합니다, 이 쇼핑몰 어딘가에서 지갑을 잃어버린 것 같아요. 아마 2층이요. 운전면허증과 카드 두 장이 든 작은 검은색 지갑입니다. 혹시 맡겨진 지갑이 있는지 확인해 주시고, 신고는 어디서 하고 카드는 어떻게 정지하는지 알려 주시겠어요?'
      ),
      points: ['지갑의 색·크기·내용물을 구체적으로 설명하세요.', '마지막에 “다음에 무엇을 해야 하는지”를 물으면 답변이 완성됩니다.'] 
    },
    {
      id: 'rp-6', kind: '롤플레이', limit: 90,
      q: { en: 'You have a sore throat and a fever. Call a clinic, explain your symptoms, and ask for an appointment today.', kr: '목이 아프고 열이 납니다. 병원에 전화해 증상을 설명하고 오늘 진료 예약을 요청하세요.' },
      models: M(
        'Hello, I have a sore throat and a fever. Can I see a doctor today?',
        '안녕하세요, 목이 아프고 열이 나요. 오늘 진료받을 수 있을까요?',
        'Hello, I have had a sore throat and a fever since yesterday. Can I make an appointment for today? I can come in the afternoon.',
        '안녕하세요, 어제부터 목이 아프고 열이 나요. 오늘 예약할 수 있을까요? 오후에는 갈 수 있어요.',
        'Hello, I have had a sore throat and a fever since yesterday, and it is hard to swallow. I would like to see a doctor today if possible. I can come any time after two. Could you also tell me what I should bring for my first visit?',
        '안녕하세요, 어제부터 목이 아프고 열이 나는데 삼키기가 힘들어요. 가능하면 오늘 진료를 받고 싶습니다. 두 시 이후면 언제든 갈 수 있어요. 첫 방문에 무엇을 가져가야 하는지도 알려 주시겠어요?'
      ),
      points: ['증상 → 언제부터 → 원하는 시간 순서로 짧게 말하세요.', '병원에서는 “make an appointment”, “see a doctor”가 자연스러운 표현이에요.'] 
    },
    {
      id: 'rp-7', kind: '롤플레이', limit: 90,
      q: { en: 'You want to borrow books from the city library. Ask the librarian how to get a card, and how long you can keep a book.', kr: '시립도서관에서 책을 빌리고 싶습니다. 사서에게 카드를 만드는 방법과 책을 빌릴 수 있는 기간을 물어보세요.' },
      models: M(
        'Hello, I want to borrow books. How can I get a library card?',
        '안녕하세요, 책을 빌리고 싶어요. 도서관 카드는 어떻게 만드나요?',
        'Hello, this is my first time here. How can I get a library card? And how long can I keep a book?',
        '안녕하세요, 처음 왔어요. 도서관 카드는 어떻게 만들 수 있나요? 그리고 책은 얼마나 빌릴 수 있어요?',
        'Hello, this is my first visit. I would like to borrow some books, so could you tell me how to get a card? Do I need an ID or a proof of address? And how many books can I borrow at once, and for how long?',
        '안녕하세요, 처음 와 봤어요. 책을 좀 빌리고 싶은데 카드는 어떻게 만드는지 알려 주시겠어요? 신분증이나 주소 증명이 필요한가요? 한 번에 몇 권까지, 얼마 동안 빌릴 수 있나요?'
      ),
      points: ['가입 조건(ID·주소)과 대출 기간·권수를 함께 물어보세요.', '“first visit”, “proof of address” 같은 표현이 자연스러워요.'] 
    }
  ];

  var SURPRISE = [
    {
      id: 'sp-bank', kind: '돌발 · 은행', limit: 90,
      q: { en: 'Tell me about the last time you went to a bank. What did you do there?', kr: '마지막으로 은행에 갔을 때를 말해 주세요. 그곳에서 무엇을 했나요?' },
      models: M(
        'Last week, I went to a bank. I opened a new account. The staff was kind.',
        '지난주에 은행에 갔어요. 새 계좌를 만들었어요. 직원이 친절했어요.',
        'Last week, I went to a bank near my office to open an account. I waited about twenty minutes and filled out some forms. The staff explained everything clearly.',
        '지난주 계좌를 만들려고 사무실 근처 은행에 갔어요. 20분쯤 기다려 서류를 작성했어요. 직원이 모든 걸 명확히 설명해 줬어요.',
        'Last week, I stopped by a bank near my office to open a savings account. The place was busy, so I waited about twenty minutes. A staff member helped me fill out the forms and explained the interest rates. It took longer than I expected, but it was smoother than I thought.',
        '지난주 적금 계좌를 만들려고 사무실 근처 은행에 들렀어요. 사람이 많아 20분쯤 기다렸죠. 직원이 서류 작성을 도와주고 금리를 설명해 줬어요. 예상보다 오래 걸렸지만 생각보다 수월했어요.'
      ),
      points: ['은행 업무는 “무엇을 하러 갔는지 → 절차 → 느낀 점”으로 말하세요.', '기다린 시간이나 서류 같은 디테일이 답변을 길게 만들어 줍니다.']
    },
    {
      id: 'sp-weather', kind: '돌발 · 날씨', limit: 90,
      q: { en: 'Describe the weather in your city these days. How does it affect your daily life?', kr: '요즘 사는 도시의 날씨를 묘사해 주세요. 일상에 어떤 영향을 주나요?' },
      models: M(
        'It is very cold these days. I wear a coat and stay inside. I don’t like it.',
        '요즘 아주 추워요. 코트를 입고 집에 있어요. 별로 좋지 않아요.',
        'It’s been very cold and windy in Dongtan this week. I wear a thick coat and gloves. I try to stay inside, and I drink more hot coffee.',
        '이번 주 동탄은 아주 춥고 바람이 많이 불어요. 두꺼운 코트와 장갑을 써요. 실내에 있으려고 하고 따뜻한 커피를 더 마셔요.',
        'It’s been freezing in Dongtan lately, with strong wind in the morning. I wear a long coat and gloves, and I leave home a little earlier because the roads are slow. The cold makes me want to stay in, so I’ve been drinking more tea and going to bed early.',
        '요즘 동탄은 아침에 바람이 강하고 몹시 추워요. 롱코트와 장갑을 챙기고 길이 막혀서 조금 일찍 집을 나서죠. 추위 때문에 집에 있고 싶어서 차를 더 마시고 일찍 자게 됐어요.'
      ),
      points: ['날씨 → 옷차림/행동 변화 → 감정 순서로 연결하면 좋아요.', '구체적인 도시 이름과 시간대(아침·저녁)를 넣으면 생생해집니다.']
    },
    {
      id: 'sp-tech', kind: '돌발 · 기술', limit: 90,
      q: { en: 'How have smartphones changed your daily life?', kr: '스마트폰이 일상생활을 어떻게 바꾸었나요?' },
      models: M(
        'Smartphones are very useful. I use mine for messages and maps. I use it too much.',
        '스마트폰은 아주 유용해요. 메시지와 지도에 써요. 너무 많이 써요.',
        'Smartphones have changed my life a lot. I use mine for messages, maps, and banking. It’s convenient, but I spend too much time on it.',
        '스마트폰이 제 삶을 많이 바꿨어요. 메시지, 지도, 은행 업무에 써요. 편리하지만 너무 많은 시간을 씁니다.',
        'Smartphones have changed almost everything for me. I use mine for work messages, maps, banking, and even learning languages. It saves a lot of time, but it also keeps me busy. These days, I try to put it down during meals and spend more time with my family.',
        '스마트폰은 거의 모든 걸 바꿨어요. 업무 메시지, 지도, 은행, 심지어 언어 공부에도 씁니다. 시간을 아껴 주지만 나를 계속 바쁘게도 하죠. 요즘은 식사 때 내려놓고 가족과 더 많은 시간을 보내려 해요.'
      ),
      points: ['긍정적인 변화와 부정적인 변화를 하나씩 말하면 균형 잡힌 답변이 돼요.', '“These days, I try to …”로 현재의 노력을 덧붙여 보세요.']
    },
    {
      id: 'sp-plan', kind: '돌발 · 약속', limit: 90,
      q: { en: 'Tell me about how you usually make plans with friends. How do you decide the time and place?', kr: '친구들과 약속을 잡는 방법을 말해 주세요. 시간과 장소는 어떻게 정하나요?' },
      models: M(
        'I make plans with friends by message. We choose a day and a place. Sometimes we cancel.',
        '친구들과 메시지로 약속을 잡아요. 날짜와 장소를 정해요. 가끔 취소해요.',
        'I usually make plans with friends through a group chat. We pick a date and a restaurant, and someone makes a reservation. We often change the time a few times.',
        '보통 단체 채팅으로 약속을 잡아요. 날짜와 식당을 고르고 한 사람이 예약해요. 시간은 몇 번 바꾸곤 하죠.',
        'My friends and I usually make plans in a group chat. Someone suggests a date, and we vote on a place. Once we decide, one person books the table. We often adjust the time at the last minute, but we always end up meeting.',
        '친구들과는 보통 단체 채팅으로 약속을 잡아요. 누군가 날짜를 제안하면 장소를 투표로 정하죠. 정해지면 한 명이 예약합니다. 시간은 막판에 자주 조정하지만 결국엔 만나요.'
      ),
      points: ['약속 잡는 과정을 단계별로 말하면 자연스러운 루틴 설명이 돼요.', '마지막에 웃음 포인트(자주 바꾸지만 결국 만난다)를 넣으면 좋아요.']
    },
    {
      id: 'sp-transport', kind: '돌발 · 교통', limit: 90,
      q: { en: 'Tell me about how you usually get around your city. What kind of transportation do you use, and why?', kr: '보통 도시에서 어떻게 이동하는지 말해 주세요. 어떤 교통수단을 쓰고, 왜 그런가요?' },
      models: M(
        'I usually drive my car. It is fast and easy. I drive to work every day.',
        '저는 보통 차를 운전해요. 빠르고 편해요. 매일 차로 출근해요.',
        'I usually drive my car to work, because my office is far from the subway station. It takes about forty minutes. On weekends I sometimes take the bus with my family.',
        '사무실이 지하철역에서 멀어서 보통 차로 출근해요. 40분쯤 걸려요. 주말에는 가끔 가족과 버스를 타요.',
        'I usually drive to work because my office is far from the subway station, and it takes about forty minutes. Driving is convenient, but parking is expensive, so on weekends I take the bus or the subway with my family. When I go downtown, I prefer the subway because traffic is heavy.',
        '사무실이 지하철역에서 멀고 40분쯤 걸려서 보통 차로 출근해요. 운전이 편하지만 주차비가 비싸서 주말에는 가족과 버스나 지하철을 이용해요. 시내에 갈 때는 교통이 막혀서 지하철을 더 선호해요.'
      ),
      points: ['교통수단 → 걸리는 시간 → 이유(편리·비용) 순서로 말하면 길어져요.', '“take the bus/subway”, “drive to work” 같은 동사를 정확히 쓰세요.'] 
    },
    {
      id: 'sp-hometown', kind: '돌발 · 고향', limit: 90,
      q: { en: 'Describe the town or city where you grew up. What was special about it?', kr: '자라난 동네나 도시를 묘사해 주세요. 어떤 점이 특별했나요?' },
      models: M(
        'I grew up in a small town. It was quiet. There were many mountains and a river.',
        '작은 동네에서 자랐어요. 조용했어요. 산과 강이 많았어요.',
        'I grew up in a small town near the mountains. It was quiet and safe, and everybody knew each other. There was a river where I played with my friends in summer.',
        '산 근처 작은 동네에서 자랐어요. 조용하고 안전했고, 모두 서로를 알았어요. 여름에는 친구들과 놀던 강이 있었어요.',
        'I grew up in a small town near the mountains, about two hours from Seoul. It was quiet and safe, and people knew their neighbors well. In summer I used to play by the river with my friends, and in winter we went hiking. Now it is bigger than before, but it still feels like home.',
        '서울에서 두 시간쯤 떨어진 산 근처 작은 동네에서 자랐어요. 조용하고 안전했고 이웃끼리 잘 알았죠. 여름엔 친구들과 강가에서 놀고, 겨울엔 등산을 갔어요. 지금은 예전보다 커졌지만 여전히 고향처럼 느껴져요.'
      ),
      points: ['위치 → 분위기 → 어릴 적 기억 순서로 말하면 자연스러워요.', '“used to + 동사”로 어릴 적 습관을 말해 보세요.'] 
    },
    {
      id: 'sp-shopping', kind: '돌발 · 쇼핑', limit: 90,
      q: { en: 'Do you prefer shopping online or in stores? Tell me about the last thing you bought.', kr: '온라인 쇼핑과 매장 쇼핑 중 어느 쪽을 선호하나요? 마지막으로 산 물건에 대해 말해 주세요.' },
      models: M(
        'I like shopping online. It is easy. Last week I bought shoes.',
        '온라인 쇼핑을 좋아해요. 편해요. 지난주에 신발을 샀어요.',
        'I usually shop online because it saves time. Last week I bought running shoes on my phone. The price was good and delivery was fast.',
        '보통 온라인으로 쇼핑해요, 시간이 절약돼서요. 지난주에 폰으로 운동화를 샀어요. 가격도 괜찮고 배송도 빨랐어요.',
        'I prefer shopping online for everyday things, because I can compare prices and it saves time. But for clothes I go to a store, since I need to try them on. Last week I bought running shoes online. They arrived in two days, and the size was right.',
        '생활용품은 가격 비교가 되고 시간이 절약돼서 온라인을 선호해요. 하지만 옷은 입어 봐야 해서 매장에 가요. 지난주에는 운동화를 온라인으로 샀는데 이틀 만에 왔고 사이즈도 맞았어요.'
      ),
      points: ['선호 + 이유를 먼저 말하고, 최근 경험으로 이어가세요.', '온라인·매장의 장단점을 하나씩 비교하면 고급 답변이 됩니다.'] 
    },
    {
      id: 'sp-cooking', kind: '돌발 · 요리', limit: 90,
      q: { en: 'Tell me about a dish you can cook well. How do you make it?', kr: '잘 만드는 요리 한 가지를 말해 주세요. 어떻게 만드나요?' },
      models: M(
        'I can cook kimchi fried rice. It is easy. I put rice, kimchi and an egg in a pan.',
        '김치볶음밥을 잘해요. 쉬워요. 팬에 밥, 김치, 달걀을 넣어요.',
        'I can cook kimchi fried rice. First I fry kimchi for a minute, then I add rice and mix it. At the end I put a fried egg on top.',
        '김치볶음밥을 잘해요. 먼저 김치를 1분 볶고 밥을 넣어 섞어요. 마지막에 달걀프라이를 올려요.',
        'One dish I can cook well is kimchi fried rice. First I fry chopped kimchi with a little oil, then I add cold rice and mix it well. I season it with soy sauce instead of salt. At the end I put a fried egg on top. My kids like it, so I make it once a week.',
        '제가 잘하는 요리는 김치볶음밥이에요. 먼저 잘게 썬 김치를 기름에 볶고, 찬밥을 넣어 잘 섞어요. 소금 대신 간장으로 간을 해요. 마지막에 달걀프라이를 올리죠. 아이들이 좋아해서 일주일에 한 번은 만들어요.'
      ),
      points: ['요리 이름 → 순서(first, then, at the end) → 마무리 순서로 말하세요.', '계량·시간 표현을 하나 넣으면 훨씬 구체적으로 들려요.'] 
    }
  ];

  window.FT_EXAM_OPIC = { intro: INTRO, topics: TOPICS, rollplay: ROLLPLAY, surprise: SURPRISE };
})();
