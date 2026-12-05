/* Fox Talk · 모의시험 데이터 — SJPT
   J(초급, 초급뜻, 초급읽기, 중급, 중급뜻, 중급읽기, 고급, 고급뜻, 고급읽기)
*/
(function () {
  'use strict';
  function J(bt, bk, br, mt, mk, mr, at, ak, ar) {
    return { basic: { t: bt, kr: bk, r: br }, mid: { t: mt, kr: mk, r: mr }, adv: { t: at, kr: ak, r: ar } };
  }

  var DAILY = [
    {
      id: 'sj-d1', kind: '일상 응답', limit: 40,
      q: { ja: '今朝は何を食べましたか？', jaR: 'けさはなにをたべましたか (kesa wa nani o tabemashita ka)', kr: '오늘 아침에 무엇을 먹었나요?' },
      models: J(
        'パンとコーヒーを食べました。', '빵과 커피를 먹었어요.', 'ぱんとこーひーをたべました (pan to kōhī o tabemashita)',
        '今朝は時間がなかったので、トーストとコーヒーだけ食べました。', '오늘 아침은 시간이 없어서 토스트와 커피만 먹었어요.', 'けさはじかんがなかったので、とーすととこーひーだけたべました (kesa wa jikan ga nakatta node, tōsuto to kōhī dake tabemashita)',
        '今朝は少し早起きして、トーストに卵をのせて食べました。コーヒーも一杯飲んで、気分よく家を出ました。', '오늘 아침은 조금 일찍 일어나 토스트에 달걀을 올려 먹었어요. 커피도 한 잔 마시고 기분 좋게 집을 나섰습니다.', 'けさはすこしはやおきして、とーすとにたまごをのせてたべました。こーひーもいっぱいのんで、きぶんよくいえをでました (kesa wa sukoshi hayaoki shite, tōsuto ni tamago o nosete tabemashita. kōhī mo ippai nonde, kibun yoku ie o demashita)'
      ),
      points: ['질문의 시제(먹었어요)에 맞춰 과거형으로 대답하세요.', '한 가지만 말해도 괜찮아요. “시간이 없어서” 같은 이유를 붙이면 좋아요.']
    },
    {
      id: 'sj-d2', kind: '일상 응답', limit: 40,
      q: { ja: '週末は何をしますか？', jaR: 'しゅうまつはなにをしますか (shūmatsu wa nani o shimasu ka)', kr: '주말에는 무엇을 하나요?' },
      models: J(
        '家族と出かけます。公園に行きます。', '가족과 외출해요. 공원에 가요.', 'かぞくとでかけます。こうえんにいきます (kazoku to dekakemasu. kōen ni ikimasu)',
        '週末はたいてい家族と過ごします。午前は家の掃除をして、午後は公園へ行きます。', '주말에는 대개 가족과 보내요. 오전에는 집 청소를 하고 오후에는 공원에 가요.', 'しゅうまつはたいていかぞくとすごします。ごぜんはいいえのそうじをして、ごごはこうえんへいきます (shūmatsu wa taitei kazoku to sugoshimasu. gozen wa ie no sōji o shite, gogo wa kōen e ikimasu)',
        '週末は家族とゆっくり過ごすことが多いです。土曜の午前は掃除をして、午後は子どもたちと公園へ行きます。日曜は家で映画を見ながら、次の週の準備をします。', '주말에는 가족과 느긋하게 보내는 편이에요. 토요일 오전엔 청소하고 오후엔 아이들과 공원에 가요. 일요일엔 집에서 영화를 보며 다음 주를 준비합니다.', 'しゅうまつはかぞくとゆっくりすごすことがおおいです。どようのごぜんはそうじをして、ごごはこどもたちとこうえんへいきます。にちようはいいえでえいがをみながら、つぎのしゅうのじゅんびをします (shūmatsu wa kazoku to yukkuri sugosu koto ga ōi desu. doyō no gozen wa sōji o shite, gogo wa kodomo-tachi to kōen e ikimasu. nichiyō wa ie de eiga o minagara, tsugi no shū no junbi o shimasu)'
      ),
      points: ['주말 답변은 “오전 → 오후 → 저녁”으로 나누면 길게 말할 수 있어요.', '家族(かぞく)·掃除(そうじ)처럼 자주 쓰는 단어를 정확히 발음해 보세요.']
    },
    {
      id: 'sj-d3', kind: '일상 응답', limit: 40,
      q: { ja: '昨日は何時に寝ましたか？', jaR: 'きのうはなんじにねましたか (kinō wa nanji ni nemashita ka)', kr: '어제는 몇 시에 잤나요?' },
      models: J(
        '十一時に寝ました。', '11시에 잤어요.', 'じゅういちじにねました (jūichi-ji ni nemashita)',
        '昨日は仕事が遅かったので、十二時ごろ寝ました。', '어제는 일이 늦어서 12시쯤 잤어요.', 'きのうはしごとがおそかったので、じゅうにじごろねました (kinō wa shigoto ga osokatta node, jūniji goro nemashita)',
        '昨日は少し残業して、家に着いたのが十時半でした。それからお風呂に入って、十二時前に寝ました。', '어제는 조금 야근해서 집에 10시 반에 도착했어요. 그다음 목욕하고 12시 전에 잤습니다.', 'きのうはすこしざんぎょうして、いえについたのがじゅうじはんでした。それからおふろにはいって、じゅうにじまえにねました (kinō wa sukoshi zangyō shite, ie ni tsuita no ga jūji-han deshita. sore kara ofuro ni haitte, jūniji mae ni nemashita)'
      ),
      points: ['숫자(時) 발음이 시험의 핵심이에요. 十一時=じゅういちじ, 十二時=じゅうにじ.', '“~だから”를 붙이면 한 문장이 두 문장이 됩니다.']
    },
    {
      id: 'sj-d4', kind: '일상 응답', limit: 40,
      q: { ja: '好きな季節はいつですか？', jaR: 'すきなきせつはいつですか (suki na kisetsu wa itsu desu ka)', kr: '좋아하는 계절은 언제인가요?' },
      models: J(
        '秋が好きです。涼しいからです。', '가을을 좋아해요. 시원하니까요.', 'あきがすきです。すずしいからです (aki ga suki desu. suzushii kara desu)',
        '私は秋が一番好きです。暑くも寒くもなくて、散歩が気持ちいいからです。', '저는 가을을 가장 좋아해요. 덥지도 춥지도 않고 산책하기 좋으니까요.', 'わたしはあきがいちばんすきです。あつくもさむくもなくて、さんぽがきもちいいからです (watashi wa aki ga ichiban suki desu. atsuku mo samuku mo nakute, sanpo ga kimochi ii kara desu)',
        '一番好きな季節は秋です。空が高くて風が涼しく、公園を歩くのが気持ちいいからです。韓国の秋は短いので、週末はできるだけ外に出るようにしています。', '가장 좋아하는 계절은 가을이에요. 하늘이 높고 바람이 시원해서 공원을 걷기 좋거든요. 한국의 가을은 짧아서 주말엔 되도록 밖에 나가려고 합니다.', 'いちばんすきなきせつはあきです。そらがたかくてかぜがすずしく、こうえんをあるくのがきもちいいからです。かんこくのあきはみじかいので、しゅうまつはできるだけそとにでるようにしています (ichiban suki na kisetsu wa aki desu. sora ga takakute kaze ga suzushiku, kōen o aruku no ga kimochi ii kara desu. Kankoku no aki wa mijikai node, shūmatsu wa dekiru dake soto ni deru yō ni shite imasu)'
      ),
      points: ['“왜 좋아하는지”를 からです로 끝내면 자연스러워요.', '계절 + 그 계절에 하는 행동을 함께 말해 보세요.']
    },
    {
      id: 'sj-d5', kind: '일상 응답', limit: 40,
      q: { ja: '趣味は何ですか？', jaR: 'しゅみはなんですか (shumi wa nan desu ka)', kr: '취미가 무엇인가요?' },
      models: J(
        '映画を見ることです。', '영화 보는 거예요.', 'えいがをみることです (eiga o miru koto desu)',
        '趣味は映画を見ることと、家族と旅行することです。週末はよく家で映画を見ます。', '취미는 영화 보기와 가족 여행이에요. 주말에는 자주 집에서 영화를 봅니다.', 'しゅみはえいがをみることと、かぞくとりょこうすることです。しゅうまつはよくいいえでえいがをみます (shumi wa eiga o miru koto to, kazoku to ryokō suru koto desu. shūmatsu wa yoku ie de eiga o mimasu)',
        '趣味は映画を見ることと、家族で小旅行をすることです。最近は語学の勉強も始めました。週末は家で映画を見ながら、次の旅行の計画を立てるのが楽しみです。', '취미는 영화 보기와 가족과 짧은 여행을 다니는 거예요. 최근엔 어학 공부도 시작했어요. 주말엔 집에서 영화를 보며 다음 여행을 계획하는 게 즐거움입니다.', 'しゅみはえいがをみることと、かぞくでしょうりょこうをすることです。さいきんはごがくのべんきょうもはじめました。しゅうまつはいいえでえいがをみながら、つぎのりょこうのけいかくをたてるのがたのしみです (shumi wa eiga o miru koto to, kazoku de shōryokō o suru koto desu. saikin wa gogaku no benkyō mo hajimemashita. shūmatsu wa ie de eiga o minagara, tsugi no ryokō no keikaku o tateru no ga tanoshimi desu)'
      ),
      points: ['趣味は「~ことです」로 명사화하면 자연스러워요.', '두 가지 취미를 말하고 하나를 조금 더 설명해 보세요.']
    },
    {
      id: 'sj-d6', kind: '일상 응답', limit: 40,
      q: { ja: '今日の天気はどうですか？', jaR: 'きょうのてんきはどうですか (kyō no tenki wa dō desu ka)', kr: '오늘 날씨는 어떤가요?' },
      models: J(
        '今日は寒いです。でも天気がいいです。', '오늘은 추워요. 그래도 날씨가 좋아요.', 'きょうはさむいです。でもてんきがいいです (kyō wa samui desu. demo tenki ga ii desu)',
        '今日は朝から晴れていますが、風が冷たいです。コートを着て出かけました。', '오늘은 아침부터 맑지만 바람이 차가워요. 코트를 입고 나갔어요.', 'きょうはあさからはれていますが、かぜがつめたいです。こーとをきてでかけました (kyō wa asa kara harete imasu ga, kaze ga tsumetai desu. kōto o kite dekakemashita)',
        '今日はよく晴れていて空が青いですが、気温が低くて風が強いです。こういう日は温かいコーヒーを飲みたくなりますね。', '오늘은 맑고 하늘이 파랗지만 기온이 낮고 바람이 강해요. 이런 날은 따뜻한 커피가 마시고 싶어지네요.', 'きょうはよくはれていてそらがあおいですが、きおんがひくくてかぜがつよいです。こういうひはあたたかいこーひーがのみたくなりますね (kyō wa yoku harete ite sora ga aoi desu ga, kion ga hikukute kaze ga tsuyoi desu. kō iu hi wa atatakai kōhī ga nomitaku narimasu ne)'
      ),
      points: ['날씨는 晴れ(맑음)·曇り(흐림)·雨(비)·寒い/暑い로 말해요.', '“~ですが”로 반대 내용을 이어 붙이면 자연스러워요.']
    },
    {
      id: 'sj-d7', kind: '일상 응답', limit: 40,
      q: { ja: '昨日の夜は何をしましたか？', jaR: 'きのうのよるはなにをしましたか (kinō no yoru wa nani o shimashita ka)', kr: '어젯밤에는 무엇을 했나요?' },
      models: J(
        '家でテレビを見ました。', '집에서 TV를 봤어요.', 'いえでてれびをみました (ie de terebi o mimashita)',
        '昨日の夜は家族と晩ごはんを食べて、それからテレビを見ました。', '어젯밤에는 가족과 저녁을 먹고 TV를 봤어요.', 'きのうのよるはかぞくとばんごはんをたべて、それからてれびをみました (kinō no yoru wa kazoku to bangohan o tabete, sorekara terebi o mimashita)',
        '昨日の夜は、家族と一緒に晩ごはんを食べてから、テレビを少しだけ見ました。そのあと、明日の準備をして早めに寝ました。', '어젯밤에는 가족과 저녁을 먹은 뒤 TV를 잠깐 봤어요. 그다음 내일 준비를 하고 일찍 잤습니다.', 'きのうのよるは、かぞくといっしょにばんごはんをたべてから、てれびをすこしだけみました。そのあと、あしたのじゅんびをしてはやめにねました (kinō no yoru wa, kazoku to issho ni bangohan o tabete kara, terebi o sukoshi dake mimashita. sono ato, ashita no junbi o shite hayame ni nemashita)'
      ),
      points: ['과거형(しました)으로 대답하고, “그다음에”로 순서를 이어 가세요.', '毎日(まいにち)·晩ごはん(ばんごはん)처럼 자주 쓰는 단어를 정확히 발음해 보세요.']
    },
    {
      id: 'sj-d8', kind: '일상 응답', limit: 40,
      q: { ja: '日本の食べ物で、好きなものは何ですか？', jaR: 'にほんのたべもので、すきなものはなんですか (nihon no tabemono de, suki na mono wa nan desu ka)', kr: '일본 음식 중에 좋아하는 것은 무엇인가요?' },
      models: J(
        'すしが好きです。', '초밥을 좋아해요.', 'すしがすきです (sushi ga suki desu)',
        'すしも好きですが、たこ焼きが一番好きです。', '초밥도 좋아하지만 타코야키를 가장 좋아해요.', 'すしもすきですが、たこやきがいちばんすきです (sushi mo suki desu ga, takoyaki ga ichiban suki desu)',
        '日本食はどれも好きですが、特にたこ焼きが好きです。外はカリッとしていて、中はとろっとしているところがいいと思います。', '일본 음식은 다 좋아하는데 특히 타코야키를 좋아해요. 겉은 바삭하고 속은 부드러운 점이 좋아요.', 'にほんしょくはどれもすきですが、とくにたこやきがすきです。そとはかりっとしていて、なかはとろっとしているところがいいとおもいます (nihonshoku wa dore mo suki desu ga, toku ni takoyaki ga suki desu. soto wa karitto shite ite, naka wa torotto shite iru tokoro ga ii to omoimasu)'
      ),
      points: ['好きな 음식 → 이유(맛·식감) → 언제 먹는지 순서로 말해 보세요.', '“一番好きです”처럼 가장 좋아하는 것을 하나 정하면 답변이 분명해져요.']
    }
  ];

  var PICTURE = [
    {
      id: 'sj-p1', kind: '그림 묘사', scene: 'directions', limit: 60,
      q: { ja: 'この絵を見て、状況を説明してください。', jaR: 'このえをみて、じょうきょうをせつめいしてください (kono e o mite, jōkyō o setsumei shite kudasai)', kr: '이 그림을 보고 상황을 설명해 주세요.' },
      hint: '장소(역 앞) · 사람 두 명 · 지도와 표지판 · 자동차',
      models: J(
        '駅の前です。男の人が地図を見ています。車もあります。', '역 앞이에요. 남자가 지도를 보고 있어요. 차도 있어요.', 'えきのまえです。おとこのひとがちずをみています。くるまもあります (eki no mae desu. otoko no hito ga chizu o mite imasu. kuruma mo arimasu)',
        'ここは駅の前の道です。二人の人が地図を見ながら話しています。近くに車が止まっていて、看板もあります。', '여기는 역 앞 길이에요. 두 사람이 지도를 보며 이야기하고 있어요. 근처에 차가 서 있고 간판도 있어요.', 'ここはえきのまえのみちです。ふたりのひとがちずをみながらはなしています。ちかくにくるまがとまっていて、かんばんもあります (koko wa eki no mae no michi desu. futari no hito ga chizu o minagara hanashite imasu. chikaku ni kuruma ga tomatte ite, kanban mo arimasu)',
        '駅の前の交差点のようです。旅行者が地図を広げて、地元の人に道を聞いています。近くには案内の看板と、止まっている車が見えます。二人はこれから目的地へ向かうところだと思います。', '역 앞 교차로인 것 같아요. 여행자가 지도를 펼치고 현지인에게 길을 묻고 있어요. 근처에 안내 표지판과 세워진 차가 보입니다. 두 사람은 이제 목적지로 향하려는 참인 것 같아요.', 'えきのまえのこうさてんのようです。りょこうしゃがちずをひろげて、じもとのひとにみちをきいています。ちかくにはあんないのかんばんと、とまっているくるまがみえます。ふたりはこれからもくてきちへむかうところだとおもいます (eki no mae no kōsaten no yō desu. ryokōsha ga chizu o hirogete, jimoto no hito ni michi o kiite imasu. chikaku ni wa annai no kanban to, tomatte iru kuruma ga miemasu. futari wa kore kara mokutekichi e mukau tokoro da to omoimasu)'
      ),
      points: ['그림은 “장소 → 사람 → 사물 → 추측” 순서로 말하면 4문장이 나와요.', '사람 수(二人), 사물 위치(近くに)를 꼭 넣으세요.']
    },
    {
      id: 'sj-p2', kind: '그림 묘사', scene: 'business', limit: 60,
      q: { ja: 'この絵を見て、状況を説明してください。', jaR: 'このえをみて、じょうきょうをせつめいしてください (kono e o mite, jōkyō o setsumei shite kudasai)', kr: '이 그림을 보고 상황을 설명해 주세요.' },
      hint: '회의실 · 네 명 · 화면의 그래프 · 노트북',
      models: J(
        '会議室です。四人の人がいます。画面にグラフがあります。', '회의실이에요. 네 명이 있어요. 화면에 그래프가 있어요.', 'かいぎしつです。よにんのひとがいます。がめんにぐらふがあります (kaigishitsu desu. yonin no hito ga imasu. gamen ni gurafu ga arimasu)',
        'ここは会議室です。四人の人がテーブルを囲んでいます。画面にはグラフが出ていて、ノートパソコンも開いています。', '여기는 회의실이에요. 네 사람이 테이블을 둘러싸고 있어요. 화면에는 그래프가 나오고 노트북도 열려 있어요.', 'ここはかいぎしつです。よにんのひとがてーぶるをかこんでいます。がめんにはぐらふがでていて、のーとぱそこんもひらいています (koko wa kaigishitsu desu. yonin no hito ga tēburu o kakonde imasu. gamen ni wa gurafu ga dete ite, nōtopasokon mo hiraite imasu)',
        '会議室で打ち合わせをしているところです。四人がテーブルを囲んでいて、一人が画面のグラフを指して説明しています。テーブルの上にはノートパソコンとコーヒーカップが置いてあります。', '회의실에서 미팅을 하는 중이에요. 네 명이 테이블을 둘러싸고 한 사람이 화면의 그래프를 가리키며 설명하고 있어요. 테이블 위에는 노트북과 커피잔이 놓여 있습니다.', 'かいぎしつでうちあわせをしているところです。よにんがてーぶるをかこんでいて、ひとりががめんのぐらふをさしてせつめいしています。てーぶるのうえにはのーとぱそこんとこーひーかっぷがおいてあります (kaigishitsu de uchiawase o shite iru tokoro desu. yonin ga tēburu o kakonde ite, hitori ga gamen no gurafu o sashite setsumei shite imasu. tēburu no ue ni wa nōtopasokon to kōhī kappu ga oite arimasu)'
      ),
      points: ['“~しているところです”로 진행 중인 장면을 표현해 보세요.', '사람의 동작(指して説明しています)을 넣으면 그림이 살아납니다.']
    },
    {
      id: 'sj-p3', kind: '그림 묘사', scene: 'restaurant', limit: 60,
      q: { ja: 'この絵を見て、状況を説明してください。', jaR: 'このえをみて、じょうきょうをせつめいしてください (kono e o mite, jōkyō o setsumei shite kudasai)', kr: '이 그림을 보고 상황을 설명해 주세요.' },
      hint: '식당 · 테이블과 음식 · 종업원 · 창문',
      models: J(
        'レストランです。テーブルに料理があります。店員もいます。', '레스토랑이에요. 테이블에 음식이 있어요. 점원도 있어요.', 'れすとらんです。てーぶるにりょうりがあります。てんいんもいます (resutoran desu. tēburu ni ryōri ga arimasu. ten’in mo imasu)',
        'ここはレストランの中です。テーブルの上に料理が並んでいて、店員が料理を持ってきています。窓から光が入っています。', '여기는 레스토랑 안이에요. 테이블 위에 음식이 놓여 있고 점원이 음식을 가져오고 있어요. 창문으로 빛이 들어옵니다.', 'ここはれすとらんのなかです。てーぶるのうえにりょうりがならんでいて、てんいんがりょうりをもってきています。まどからひかりがはいっています (koko wa resutoran no naka desu. tēburu no ue ni ryōri ga narande ite, ten’in ga ryōri o motte kite imasu. mado kara hikari ga haitte imasu)',
        'レストランで食事をしている場面です。窓際のテーブルに料理と飲み物が並んでいて、店員が笑顔で料理を運んでいます。店内は明るくて、落ち着いた雰囲気に見えます。', '레스토랑에서 식사하는 장면이에요. 창가 테이블에 음식과 음료가 놓여 있고 점원이 웃는 얼굴로 음식을 나르고 있어요. 매장은 밝고 차분한 분위기로 보입니다.', 'れすとらんでしょくじをしているばめんです。まどぎわのてーぶるにりょうりとのみものがならんでいて、てんいんがえがおでりょうりをはこんでいます。てんないはあかるくて、おちついたふんいきにみえます (resutoran de shokuji o shite iru bamen desu. madogiwa no tēburu ni ryōri to nomimono ga narande ite, ten’in ga egao de ryōri o hakonde imasu. ten’nai wa akarukute, ochitsuita fun’iki ni miemasu)'
      ),
      points: ['“장면”을 말할 때 場面(ばめん)이라는 단어를 쓰면 좋아요.', '분위기(明るい・落ち着いた)를 한 문장 덧붙이면 고급 답변이 됩니다.']
    },
    {
      id: 'sj-p4', kind: '그림 묘사', scene: 'hotel', limit: 60,
      q: { ja: 'この絵を見て、状況を説明してください。', jaR: 'このえをみて、じょうきょうをせつめいしてください (kono e o mite, jōkyō o setsumei shite kudasai)', kr: '이 그림을 보고 상황을 설명해 주세요.' },
      hint: '호텔 로비 · 카운터 · 직원과 손님 · 짐',
      models: J(
        'ホテルのロビーです。受付の人がいます。お客さんもいます。', '호텔 로비예요. 접수 직원이 있어요. 손님도 있어요.', 'ほてるのろびーです。うけつけのひとがいます。おきゃくさんもいます (hoteru no robī desu. uketsuke no hito ga imasu. okyaku-san mo imasu)',
        'ここはホテルのロビーです。お客さんがカウンターでチェックインをしています。となりにスーツケースが置いてあります。', '여기는 호텔 로비예요. 손님이 카운터에서 체크인을 하고 있어요. 옆에 여행 가방이 놓여 있습니다.', 'ここはほてるのろびーです。おきゃくさんがかうんたーでちぇっくいんをしています。となりにすーつけーすがおいてあります (koko wa hoteru no robī desu. okyaku-san ga kauntā de chekkuin o shite imasu. tonari ni sūtsukēsu ga oite arimasu)',
        'ホテルのロビーで、お客さんがフロントでチェックインをしているところです。スタッフが笑顔で対応していて、お客さんの横には大きなスーツケースがあります。奥にはソファと観葉植物が見えます。', '호텔 로비에서 손님이 프런트에서 체크인을 하는 중이에요. 직원이 웃으며 응대하고 있고 손님 옆에는 큰 여행 가방이 있어요. 안쪽에는 소파와 관엽식물이 보입니다.', 'ほてるのろびーで、おきゃくさんがふろんとでちぇっくいんをしているところです。すたっふがえがおでおうたいしていて、おきゃくさんのよこにはおおきなすーつけーすがあります。おくにはそふぁとかんようしょくぶつがみえます (hoteru no robī de, okyaku-san ga furonto de chekkuin o shite iru tokoro desu. sutaffu ga egao de ōtai shite ite, okyaku-san no yoko ni wa ōkina sūtsukēsu ga arimasu. oku ni wa sofa to kan’yō shokubutsu ga miemasu)'
      ),
      points: ['사람 + 장소 + 사물 위치(横に・奥に)를 넣으면 묘사가 풍부해져요.', '“~しているところです”는 그림 묘사에 가장 유용한 표현이에요.']
    },
    {
      id: 'sj-p5', kind: '그림 묘사', scene: 'shopping', limit: 60,
      q: { ja: 'この絵を見て、状況を説明してください。', jaR: 'このえをみて、じょうきょうをせつめいしてください (kono e o mite, jōkyō o setsumei shite kudasai)', kr: '이 그림을 보고 상황을 설명해 주세요.' },
      hint: '장소(옷 가게) · 옷걸이와 옷 · 계산대 · 쇼핑백',
      models: J(
        'お店です。服がたくさんあります。人が服を見ています。', '가게예요. 옷이 많이 있어요. 사람이 옷을 보고 있어요.', 'おみせです。ふくがたくさんあります。ひとがふくをみています (omise desu. fuku ga takusan arimasu. hito ga fuku o mite imasu)',
        'ここは服のお店です。ハンガーに服が並んでいて、お客さんが色を選んでいます。レジの近くに袋もあります。', '여기는 옷 가게예요. 옷걸이에 옷이 걸려 있고 손님이 색을 고르고 있어요. 계산대 근처에 봉투도 있어요.', 'ここはふくのおみせです。はんがーにふくがならんでいて、おきゃくさんがいろをえらんでいます。れじのちかくにふくろもあります (koko wa fuku no omise desu. hangā ni fuku ga narande ite, okyaku-san ga iro o erande imasu. reji no chikaku ni fukuro mo arimasu)',
        '服屋さんの店内の絵です。壁のハンガーにシャツが何枚も掛けてあって、お客さんが一枚手に取って色を比べています。右側のレジの前には紙袋が置いてあり、店員が会計の準備をしているようです。', '옷가게 매장 그림이에요. 벽 옷걸이에 셔츠가 여러 장 걸려 있고 손님이 한 장을 들어 색을 비교하고 있어요. 오른쪽 계산대 앞엔 종이봉투가 놓여 있고 점원이 계산 준비를 하는 것 같아요.', 'ふくやさんのてんないのえです。かべのはんがーにしゃつがなんまいもかけてあって、おきゃくさんがいちまいとって、いろをくらべています。みぎがわのれじのまえにはかみぶくろがおいてあり、てんいんがかいけいのじゅんびをしているようです (fukuya-san no tennai no e desu. kabe no hangā ni shatsu ga nanmai mo kakete atte, okyaku-san ga ichimai totte, iro o kurabete imasu. migigawa no reji no mae ni wa kamibukuro ga oite ari, tenin ga kaikei no junbi o shite iru yō desu)'
      ),
      points: ['장소 → 사람 → 물건 → 오른쪽·왼쪽 순서로 나눠 말하면 묘사가 풍부해져요.', '“掛けてある(걸려 있다)”처럼 상태를 나타내는 표현도 시험에서 자주 나와요.']
    }
  ];

  var SITUATION = [
    {
      id: 'sj-s1', kind: '상황 대처', limit: 40,
      q: { ja: '友だちと約束の時間に遅れそうです。何と言いますか？', jaR: 'ともだちとやくそくのじかんにおくれそうです。なんといいますか (tomodachi to yakusoku no jikan ni okure sō desu. nan to iimasu ka)', kr: '친구와 약속 시간에 늦을 것 같습니다. 뭐라고 말하나요?' },
      models: J(
        'ごめんなさい。少し遅れます。', '미안, 조금 늦을 것 같아.', 'ごめんなさい。すこしおくれます (gomen nasai. sukoshi okuremasu)',
        'ごめん、道が込んでいて、十分ぐらい遅れそうです。', '미안, 길이 막혀서 10분쯤 늦을 것 같아.', 'ごめん、みちがこんでいて、じゅっぷんぐらいおくれそうです (gomen, michi ga konde ite, juppun gurai okure sō desu)',
        'ごめん、今電車が遅れていて、十分から十五分ぐらい遅れそう。先に店に入っててくれても大丈夫だよ。', '미안, 지금 전철이 늦어져서 10~15분쯤 늦을 것 같아. 먼저 가게에 들어가 있어도 괜찮아.', 'ごめん、いまでんしゃがおくれていて、じゅっぷんからじゅうごふんぐらいおくれそう。さきにみせにはいっててくれてもだいじょうぶだよ (gomen, ima densha ga okurete ite, juppun kara jūgo-fun gurai okure sō. saki ni mise ni haitte te kurete mo daijōbu da yo)'
      ),
      points: ['사과 → 이유 → 늦는 시간 → 상대를 배려하는 말 순서로.', '친구에게는 ごめん(반말체), 윗사람에게는 すみませんが 좋아요.']
    },
    {
      id: 'sj-s2', kind: '상황 대처', limit: 40,
      q: { ja: '会議に遅れそうなとき、どう連絡しますか？', jaR: 'かいぎにおくれそうなとき、どうれんらくしますか (kaigi ni okure sō na toki, dō renraku shimasu ka)', kr: '회의에 늦을 것 같을 때 어떻게 연락하나요?' },
      models: J(
        'メールを送ります。「遅れます」と書きます。', '메일을 보내요. “늦습니다”라고 씁니다.', 'めーるをおくります。「おくれます」とかきます (mēru o okurimasu. “okuremasu” to kakimasu)',
        '会議の前にメッセージを送って、何分ぐらい遅れるか伝えます。', '회의 전에 메시지를 보내서 몇 분 늦는지 알려요.', 'かいぎのまえにめっせーじをおくって、なんぷんぐらいおくれるかつたえます (kaigi no mae ni messēji o okutte, nanpun gurai okureru ka tsutaemasu)',
        '会議に間に合わないと分かった時点で、チームにメッセージを送ります。何分遅れるかと、先に始めてもらって大丈夫だと伝えます。', '회의에 못 맞추겠다고 알게 되는 즉시 팀에 메시지를 보내요. 몇 분 늦는지와 먼저 시작해도 된다고 전합니다.', 'かいぎにまにあわないとわかったじてんで、ちーむにめっせーじをおくります。なんぷんおくれるかと、さきにはじめてもらってだいじょうぶだつたえます (kaigi ni maniawanai to wakatta jiten de, chīmu ni messēji o okurimasu. nanpun okureru ka to, saki ni hajimete moratte daijōbu da to tsutaemasu)'
      ),
      points: ['“~と分かった時点で”는 비즈니스에서 유용한 표현이에요.', '늦는 시간 + 대안(먼저 시작해도 됨)을 함께 전하세요.']
    },
    {
      id: 'sj-s3', kind: '상황 대처', limit: 40,
      q: { ja: '店で注文した料理が来ません。どう言いますか？', jaR: 'みせでちゅうもんしたりょうりがきません。どういいますか (mise de chūmon shita ryōri ga kimasen. dō iimasu ka)', kr: '가게에서 주문한 음식이 오지 않습니다. 뭐라고 말하나요?' },
      models: J(
        'すみません。私の料理はまだですか？', '저기요, 제 음식 아직인가요?', 'すみません。わたしのりょうりはまだですか (sumimasen. watashi no ryōri wa mada desu ka)',
        'すみません、注文した料理がまだ来ていないのですが、確認してもらえますか？', '죄송한데 주문한 음식이 아직 안 나왔는데 확인해 주실 수 있나요?', 'すみません、ちゅうもんしたりょうりがまだきていないのですが、かくにんしてもらえますか (sumimasen, chūmon shita ryōri ga mada kite inai no desu ga, kakunin shite moraemasu ka)',
        'すみません、さっき注文した料理がまだ来ていなくて。忙しいとは思うのですが、少し確認していただけますか？', '죄송한데 아까 주문한 음식이 아직 안 나왔어요. 바쁘신 건 알지만 잠깐 확인해 주실 수 있을까요?', 'すみません、さっきちゅうもんしたりょうりがまだきていなくて。いそがしいとおもうのですが、すこしかくにんしていただけますか (sumimasen, sakki chūmon shita ryōri ga mada kite inakute. isogashii to omou no desu ga, sukoshi kakunin shite itadakemasu ka)'
      ),
      points: ['“まだ来ていません”는 まだ来ていません이 자연스러워요.', '상대가 바쁘다는 점을 인정하면 훨씬 부드럽게 들립니다.']
    },
    {
      id: 'sj-s4', kind: '상황 대처', limit: 40,
      q: { ja: 'ホテルにチェックインの時間より早く着きました。何と言いますか？', jaR: 'ほてるにちぇっくいんのじかんよりはやくつきました。なんといいますか (hoteru ni chekkuin no jikan yori hayaku tsukimashita. nan to iimasu ka)', kr: '호텔에 체크인 시간보다 일찍 도착했습니다. 뭐라고 말하나요?' },
      models: J(
        '少し早いですが、チェックインできますか？', '조금 이른데 체크인할 수 있나요?', 'すこしはやいですが、ちぇっくいんできますか (sukoshi hayai desu ga, chekkuin dekimasu ka)',
        '予約している者ですが、少し早めに着きました。今チェックインできますか？', '예약한 사람인데 조금 일찍 도착했어요. 지금 체크인 가능할까요?', 'よやくしているものですが、すこしはやめにつきました。いまちぇっくいんできますか (yoyaku shite iru mono desu ga, sukoshi hayame ni tsukimashita. ima chekkuin dekimasu ka)',
        'イー・テスで予約しているのですが、予定より早く着いてしまいました。部屋の準備ができていれば、先にチェックインできますか？', '이태수로 예약했는데 예정보다 일찍 도착했어요. 방 준비가 됐다면 먼저 체크인할 수 있을까요?', 'いー・てすでよやくしているのですが、よていよりはやくついてしまいました。へやのじゅんびができていれば、さきにちぇっくいんできますか (Ī Tesu de yoyaku shite iru no desu ga, yotei yori hayaku tsuite shimaimashita. heya no junbi ga dekite ireba, saki ni chekkuin dekimasu ka)'
      ),
      points: ['먼저 예약자임을 밝히면 상황 설명이 쉬워져요.', '“できていれば(준비돼 있다면)” 같은 조건 표현을 써 보세요.']
    },
    {
      id: 'sj-s5', kind: '상황 대처', limit: 40,
      q: { ja: '電車の中で、席を譲りたいとき、何と言いますか？', jaR: 'でんしゃのなかで、せきをゆずりたいとき、なんといいますか (densha no naka de, seki o yuzuritai toki, nan to iimasu ka)', kr: '전철 안에서 자리를 양보하고 싶을 때 뭐라고 말하나요?' },
      models: J(
        'どうぞ、座ってください。', '여기 앉으세요.', 'どうぞ、すわってください (dōzo, suwatte kudasai)',
        'すみません、どうぞお座りください。私はすぐ降りますから。', '저기요, 앉으세요. 저는 곧 내려요.', 'すみません、どうぞおすわりください。わたしはすぐおりますから (sumimasen, dōzo osuwari kudasai. watashi wa sugu orimasu kara)',
        'すみません、よろしければどうぞお座りください。私は次の駅で降りますので、大丈夫です。', '저기요, 괜찮으시면 앉으세요. 저는 다음 역에서 내려서 괜찮아요.', 'すみません、よろしければどうぞおすわりください。わたしはつぎのえきでおりますので、だいじょうぶです (sumimasen, yoroshikereba dōzo osuwari kudasai. watashi wa tsugi no eki de orimasu node, daijōbu desu)'
      ),
      points: ['양보할 때는 “どうぞ” + “お座りください”가 가장 정중해요.', '“私はすぐ降りますから”처럼 상대가 부담 없게 만드는 한마디를 붙이세요.']
    }
  ];

  var OPINION = [
    {
      id: 'sj-o1', kind: '의견 말하기', limit: 60,
      q: { ja: '旅行は一人で行くのと友だちと行くのと、どちらがいいと思いますか？', jaR: 'りょこうはひとりでいくのとともだちといくのと、どちらがいいとおもいますか (ryokō wa hitori de iku no to tomodachi to iku no to, dochira ga ii to omoimasu ka)', kr: '여행은 혼자 가는 것과 친구와 가는 것 중 어느 쪽이 좋다고 생각하나요?' },
      models: J(
        '友だちと行くほうがいいです。楽しいからです。', '친구와 가는 게 좋아요. 즐거우니까요.', 'ともだちといくほうがいいです。たのしいからです (tomodachi to iku hō ga ii desu. tanoshii kara desu)',
        '私は友だちと行くほうが好きです。写真を撮ったり、食事を楽しんだりできるからです。', '저는 친구와 가는 편이 좋아요. 사진을 찍고 식사를 즐길 수 있으니까요.', 'わたしはともだちといくほうがすきです。しゃしんをとったり、しょくじをたのしんだりできるからです (watashi wa tomodachi to iku hō ga suki desu. shashin o tottari, shokuji o tanoshindari dekiru kara desu)',
        '場合はよりますが、私は友だちと行くほうが好きです。いい景色を見た瞬間に感想を言い合えるし、食事もいろいろ頼めます。ただ、一人旅も自分のペースで動けるので、たまにはいいと思います。', '경우에 따라 다르지만 저는 친구와 가는 쪽을 좋아해요. 좋은 풍경을 본 순간 바로 감상을 나눌 수 있고 음식도 여러 가지 시킬 수 있거든요. 다만 혼자 여행도 내 페이스로 움직일 수 있어서 가끔은 좋다고 생각합니다.', 'ばあいによりますが、わたしはともだちといくほうがすきです。いいけしきをみたしゅんかんにかんそうをいいあえるし、しょくじもいろいろたのめます。ただ、ひとりたびもじぶんのぺーすでうごけるので、たまにはいいとおもいます (baai ni yorimasu ga, watashi wa tomodachi to iku hō ga suki desu. ii keshiki o mita shunkan ni kansō o ii aeru shi, shokuji mo iroiro tanomemasu. tada, hitoritabi mo jibun no pēsu de ugokeru node, tama ni wa ii to omoimasu)'
      ),
      points: ['의견 → 이유 2개 → 반대 의견 인정 구조가 가장 안정적이에요.', '“場合はよりますが”로 시작하면 성숙한 답변으로 들립니다.']
    },
    {
      id: 'sj-o2', kind: '의견 말하기', limit: 60,
      q: { ja: '仕事で大切なことは何だと思いますか？', jaR: 'しごとでたいせつなことはなんだとおもいますか (shigoto de taisetsu na koto wa nan da to omoimasu ka)', kr: '일에서 중요한 것은 무엇이라고 생각하나요?' },
      models: J(
        '約束を守ることです。あいさつも大切です。', '약속을 지키는 거예요. 인사도 중요해요.', 'やくそくをまもることです。あいさつもたいせつです (yakusoku o mamoru koto desu. aisatsu mo taisetsu desu)',
        '私は信頼が一番大切だと思います。期限を守って、分からないことは早く相談することが大事です。', '저는 신뢰가 가장 중요하다고 생각해요. 기한을 지키고 모르는 것은 빨리 상담하는 게 중요합니다.', 'わたしはしんらいがいちばんたいせつだとおもいます。きげんをまもって、わからないことははやくそうだんすることがだいじです (watashi wa shinrai ga ichiban taisetsu da to omoimasu. kigen o mamotte, wakaranai koto wa hayaku sōdan suru koto ga daiji desu)',
        '仕事で一番大切なのは信頼だと思います。締め切りを守ることもそうですが、問題が起きたときに早く共有することが一番大事です。一人で抱え込むより、チームで解決したほうがいい結果になります。', '일에서 가장 중요한 건 신뢰라고 생각해요. 마감을 지키는 것도 그렇지만 문제가 생겼을 때 빨리 공유하는 게 가장 중요합니다. 혼자 떠안기보다 팀으로 해결하는 편이 더 좋은 결과를 냅니다.', 'しごとでいちばんたいせつなのはしんらいだとおもいます。しめきりをまもることもそうですが、もんだいがおきたときにはやくきょうゆうすることがいちばんだいじです。ひとりでかかえこむより、ちーむでかいけつしたほうがいいけっかになります (shigoto de ichiban taisetsu na no wa shinrai da to omoimasu. shimekiri o mamoru koto mo sō desu ga, mondai ga okita toki ni hayaku kyōyū suru koto ga ichiban daiji desu. hitori de kakaekomu yori, chīmu de kaiketsu shita hō ga ii kekka ni narimasu)'
      ),
      points: ['“一番大切なのは~だと思います”로 핵심을 먼저 말하세요.', '구체적인 예(締め切り, 相談)를 하나 붙이면 설득력이 생겨요.']
    },
    {
      id: 'sj-o3', kind: '의견 말하기', limit: 60,
      q: { ja: 'スマートフォンは生活を良くしたと思いますか？', jaR: 'すまーとふぉんはせいかつをよくしたとおもいますか (sumātofon wa seikatsu o yoku shita to omoimasu ka)', kr: '스마트폰이 생활을 좋게 만들었다고 생각하나요?' },
      models: J(
        'はい、便利になりました。でも使いすぎます。', '네, 편리해졌어요. 그런데 너무 많이 써요.', 'はい、べんりになりました。でもつかいすぎます (hai, benri ni narimashita. demo tsukaisugimasu)',
        'はい、とても便利になったと思います。地図や連絡がすぐできますが、使いすぎないように気をつけています。', '네, 아주 편리해졌다고 생각해요. 지도나 연락을 바로 할 수 있지만 너무 많이 쓰지 않도록 조심하고 있어요.', 'はい、とてもべんりになったとおもいます。ちずやれんらくがすぐできますが、つかいすぎないようにきをつけています (hai, totemo benri ni natta to omoimasu. chizu ya renraku ga sugu dekimasu ga, tsukaisuginai yō ni ki o tsukete imasu)',
        'はい、生活は確かに便利になりました。地図も連絡も支払いも一台で済みます。ただ、家族との時間にまで画面を見てしまうので、最近は食事のときはスマホを置くようにしています。', '네, 생활은 확실히 편리해졌어요. 지도도 연락도 결제도 한 대로 끝납니다. 다만 가족과의 시간에도 화면을 보게 되어서 요즘은 식사할 때 스마트폰을 내려놓으려고 합니다.', 'はい、せいかつはたしかにべんりになりました。ちずもれんらくもしはらいもいちだいですみます。ただ、かぞくとのじかんにまでがめんをみてしまうので、さいきんはしょくじのときはすまーとふぉんをおくようにしています (hai, seikatsu wa tashika ni benri ni narimashita. chizu mo renraku mo shiharai mo ichidai de sumimasu. tada, kazoku to no jikan ni made gamen o mite shimau node, saikin wa shokuji no toki wa sumātofon o oku yō ni shite imasu)'
      ),
      points: ['찬성 → 구체적 이점 → 우려/보완이라는 3단 구조를 추천해요.', '“~ないようにしています”는 습관·노력을 말할 때 유용해요.']
    },
    {
      id: 'sj-o4', kind: '의견 말하기', limit: 60,
      q: { ja: '外国語を勉強する一番いい方法は何だと思いますか？', jaR: 'がいこくごをべんきょうするいちばんいいほうほうはなんだとおもいますか (gaikokugo o benkyō suru ichiban ii hōhō wa nan da to omoimasu ka)', kr: '외국어를 공부하는 가장 좋은 방법은 무엇이라고 생각하나요?' },
      models: J(
        '毎日少しずつ話すことです。', '매일 조금씩 말하는 거예요.', 'まいにちすこしずつはなすことです (mainichi sukoshizutsu hanasu koto desu)',
        '毎日少しずつ話すことが一番いいと思います。完璧じゃなくても、声に出して練習することが大事です。', '매일 조금씩 말하는 게 가장 좋다고 생각해요. 완벽하지 않아도 소리 내어 연습하는 게 중요합니다.', 'まいにちすこしずつはなすことがいちばんいいとおもいます。かんぺきじゃなくても、こえにだしてれんしゅうすることがだいじです (mainichi sukoshizutsu hanasu koto ga ichiban ii to omoimasu. kanpeki ja nakute mo, koe ni dashite renshū suru koto ga daiji desu)',
        '一番いい方法は、毎日少しずつ声に出して話すことだと思います。教科書だけでは言葉が身につかないので、好きな映画や旅行の場面を使って練習するといいです。間違えても気にせず、続けることが一番大切です。', '가장 좋은 방법은 매일 조금씩 소리 내어 말하는 거라고 생각해요. 교과서만으로는 말이 익지 않으니 좋아하는 영화나 여행 상황으로 연습하면 좋습니다. 틀려도 신경 쓰지 않고 계속하는 게 가장 중요해요.', 'いちばんいいほうほうは、まいにちすこしずつこえにだしてはなすことだとおもいます。きょうかしょだけではことばがみにつかないので、すきなえいがやりょこうのばめんをつかってれんしゅうするといいです。まちがえてもきにせず、つづけることがいちばんだいせつです (ichiban ii hōhō wa, mainichi sukoshizutsu koe ni dashite hanasu koto da to omoimasu. kyōkasho dake de wa kotoba ga mi ni tsukanai node, suki na eiga ya ryokō no bamen o tsukatte renshū suru to ii desu. machigaete mo ki ni sezu, tsuzukeru koto ga ichiban taisetsu desu)'
      ),
      points: ['의견 + 이유 + 구체적인 방법 + 마지막 한마디로 마무리하세요.', '“~ことが一番大切です”는 의견 문장을 깔끔하게 끝내 줍니다.']
    },
    {
      id: 'sj-o5', kind: '의견 말하기', limit: 60,
      q: { ja: '子どもにスマホを持たせることについて、どう思いますか？', jaR: 'こどもにすまほをもたせることについて、どうおもいますか (kodomo ni sumaho o motaseru koto ni tsuite, dō omoimasu ka)', kr: '아이에게 스마트폰을 들려주는 것에 대해 어떻게 생각하나요?' },
      models: J(
        '便利だと思います。でも、使いすぎはよくないです。', '편리하다고 생각해요. 하지만 너무 많이 쓰는 건 좋지 않아요.', 'べんりだとおもいます。でも、つかいすぎはよくないです (benri da to omoimasu. demo, tsukaisugi wa yokunai desu)',
        '必要だと思いますが、家族でルールを決めることが大切です。', '필요하다고 생각하지만 가족이 규칙을 정하는 게 중요해요.', 'ひつようだとおもいますが、かぞくでるーるをきめることがたいせつです (hitsuyō da to omoimasu ga, kazoku de rūru o kimeru koto ga taisetsu desu)',
        '安全のために持たせるのは必要だと思います。ただ、時間や場所のルールを家族で決めてから渡すべきです。私の家では、夜九時以降は使わないと決めています。', '안전을 위해 들려주는 건 필요하다고 생각해요. 다만 시간과 장소 규칙을 가족이 정한 뒤에 줘야 해요. 우리 집은 밤 9시 이후엔 쓰지 않기로 했어요.', 'あんぜんのためにもたせるのはひつようだとおもいます。ただ、じかんやばしょのるーるをかぞくできめてからわたすべきです。わたしのいえでは、よるくじいこうはつかわないときめています (anzen no tame ni motaseru no wa hitsuyō da to omoimasu. tada, jikan ya basho no rūru o kazoku de kimete kara watasu beki desu. watashi no ie de wa, yoru kuji ikō wa tsukawanai to kimete imasu)'
      ),
      points: ['찬성·반대 한쪽만 말하기보다 “다만 ~”으로 균형을 잡으면 고급 답변이 돼요.', '自分の家では…처럼 구체적인 예를 하나 붙이세요.']
    },
    {
      id: 'sj-o6', kind: '의견 말하기', limit: 60,
      q: { ja: '在宅勤務について、どう思いますか？', jaR: 'ざいたくきんむについて、どうおもいますか (zaitaku kinmu ni tsuite, dō omoimasu ka)', kr: '재택근무에 대해 어떻게 생각하나요?' },
      models: J(
        'いいと思います。家で働くと、時間を節約できます。', '좋다고 생각해요. 집에서 일하면 시간을 아낄 수 있어요.', 'いいとおもいます。いえではたらくと、じかんをせつやくできます (ii to omoimasu. ie de hataraku to, jikan o setsuyaku dekimasu)',
        '通勤がなくなるので便利ですが、集中しにくいこともあります。', '통근이 없어져 편리하지만 집중하기 어려울 때도 있어요.', 'つうきんがなくなるのでべんりですが、しゅうちゅうしにくいこともあります (tsūkin ga nakunaru node benri desu ga, shūchū shinikui koto mo arimasu)',
        '通勤時間が減って家族と過ごす時間が増えるので、良い面が多いと思います。ただ、仕事と休みの切り替えが難しいので、決まった場所と時間を決めて働くようにしています。', '통근 시간이 줄고 가족과 보내는 시간이 늘어서 좋은 점이 많다고 생각해요. 다만 일과 휴식의 전환이 어려워서 정해진 장소와 시간을 정해 일하려고 해요.', 'つうきんじかんがへってかぞくとすごすじかんがふえるので、よいめんがおおいとおもいます。ただ、しごととやすみのきりかえがむずかしいので、きまったばしょとじかんをきめてはたらくようにしています (tsūkin jikan ga hette kazoku to sugosu jikan ga fueru node, yoi men ga ōi to omoimasu. tada, shigoto to yasumi no kirikae ga muzukashii node, kimatta basho to jikan o kimete hataraku yō ni shite imasu)'
      ),
      points: ['장점 → 단점 → 내가 하는 방법 순서로 말하면 60초를 채울 수 있어요.', '“良い面が多い”처럼 평가하는 말을 넣으면 의견이 분명해져요.']
    }
  ];

  window.FT_EXAM_SJPT = { daily: DAILY, picture: PICTURE, situation: SITUATION, opinion: OPINION };
})();
