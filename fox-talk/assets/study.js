/* Fox Talk · 공부 탭 확장 콘텐츠 — 만능 패턴 + 상황별 표현 뭉치
   - 한 문장에 영어·일본어·읽기·한국어를 함께 담아 언어 토글이 바로 따라간다
   - 1초 퀴즈는 이 문장들과 주제 패턴을 합친 풀에서 자동으로 문제를 만든다
*/
(function () {
  'use strict';

  /* ================= 만능 패턴 (5묶음 × 8 = 40) ================= */
  var UNIVERSAL = [
    {
      id: 'ask', name: '요청 · 부탁', emoji: '🙏',
      desc: '무엇이든 정중하게 부탁하는 뼈대. “Could you ~?” 하나면 대부분 해결돼요.',
      items: [
        { en: 'Could you help me with this?', ja: 'これを手伝ってもらえますか？', jaR: 'これをてつだってもらえますか (kore o tetsudatte moraemasu ka)', kr: '이거 좀 도와주시겠어요?' },
        { en: 'Can I ask you a quick favor?', ja: 'ちょっとお願いがあるんですが。', jaR: 'ちょっとおねがいがあるんですが (chotto onegai ga aru n desu ga)', kr: '잠깐 부탁 하나만 드려도 될까요?' },
        { en: 'Would it be okay if I opened the window?', ja: '窓を開けてもいいですか？', jaR: 'まどをあけてもいいですか (mado o akete mo ii desu ka)', kr: '창문 좀 열어도 될까요?' },
        { en: 'Could I have a little more time?', ja: 'もう少し時間をもらえますか？', jaR: 'もうすこしじかんをもらえますか (mō sukoshi jikan o moraemasu ka)', kr: '시간을 조금만 더 주실 수 있나요?' },
        { en: 'Is it possible to change the time?', ja: '時間を変えることはできますか？', jaR: 'じかんをかえることはできますか (jikan o kaeru koto wa dekimasu ka)', kr: '시간을 바꿀 수 있을까요?' },
        { en: 'Could you let me know when it is ready?', ja: 'できたら教えてもらえますか？', jaR: 'できたらおしえてもらえますか (dekitara oshiete moraemasu ka)', kr: '준비되면 알려 주시겠어요?' },
        { en: 'Would you mind waiting a moment?', ja: '少し待っていただけますか？', jaR: 'すこしまっていただけますか (sukoshi matte itadakemasu ka)', kr: '잠시만 기다려 주시겠어요?' },
        { en: 'Can I leave this here for a while?', ja: 'これをしばらくここに置いてもいいですか？', jaR: 'これをしばらくここにおいてもいいですか (kore o shibaraku koko ni oite mo ii desu ka)', kr: '이거 잠시 여기 두어도 될까요?' }
      ]
    },
    {
      id: 'think', name: '의견 · 동의', emoji: '💭',
      desc: '내 생각을 말하고, 상대 의견에 맞장구치거나 정중히 다른 의견을 내는 표현.',
      items: [
        { en: 'I think that is a good idea.', ja: 'いい考えだと思います。', jaR: 'いいかんがえだとおもいます (ii kangae da to omoimasu)', kr: '좋은 생각인 것 같아요.' },
        { en: 'In my opinion, it is better to wait.', ja: '私の意見では、待ったほうがいいと思います。', jaR: 'わたしのいけんでは、まったほうがいいとおもいます (watashi no iken de wa, matta hō ga ii to omoimasu)', kr: '제 생각에는 기다리는 편이 나아요.' },
        { en: 'I am not sure about that.', ja: 'それはよく分かりません。', jaR: 'それはよくわかりません (sore wa yoku wakarimasen)', kr: '그건 잘 모르겠어요.' },
        { en: 'That makes sense to me.', ja: 'なるほど、筋が通っていますね。', jaR: 'なるほど、すじがとおっていますね (naruhodo, suji ga tōtte imasu ne)', kr: '말이 되네요.' },
        { en: 'I agree with you, but I have one question.', ja: '賛成ですが、一つ質問があります。', jaR: 'さんせいですが、ひとつしつもんがあります (sansei desu ga, hitotsu shitsumon ga arimasu)', kr: '동의하는데 질문이 하나 있어요.' },
        { en: 'It depends on the situation.', ja: '状況によりますね。', jaR: 'じょうきょうによりますね (jōkyō ni yorimasu ne)', kr: '상황에 따라 다르죠.' },
        { en: 'To be honest, I prefer the first one.', ja: '正直、最初のほうが好きです。', jaR: 'しょうじき、さいしょのほうがすきです (shōjiki, saisho no hō ga suki desu)', kr: '솔직히 첫 번째가 더 좋아요.' },
        { en: 'I see your point, however it may take longer.', ja: 'おっしゃることは分かりますが、時間がかかるかもしれません。', jaR: 'おっしゃることはわかりますが、じかんがかかるかもしれません (ossharu koto wa wakarimasu ga, jikan ga kakaru kamoshiremasen)', kr: '무슨 말씀인지 알겠는데, 시간이 더 걸릴 수 있어요.' }
      ]
    },
    {
      id: 'again', name: '되묻기 · 시간 벌기', emoji: '🔁',
      desc: '못 들었을 때, 잠깐 생각할 시간이 필요할 때 쓰는 표현. 대화가 끊기지 않아요.',
      items: [
        { en: 'Sorry, could you say that again?', ja: 'すみません、もう一度言ってもらえますか？', jaR: 'すみません、もういちどいってもらえますか (sumimasen, mō ichido itte moraemasu ka)', kr: '죄송한데, 다시 한 번 말씀해 주시겠어요?' },
        { en: 'Could you speak a little more slowly?', ja: 'もう少しゆっくり話してもらえますか？', jaR: 'もうすこしゆっくりはなしてもらえますか (mō sukoshi yukkuri hanashite moraemasu ka)', kr: '조금 더 천천히 말해 주시겠어요?' },
        { en: 'What do you mean by that?', ja: 'それはどういう意味ですか？', jaR: 'それはどういういみですか (sore wa dō iu imi desu ka)', kr: '그게 무슨 뜻이에요?' },
        { en: 'Let me think for a second.', ja: 'ちょっと考えさせてください。', jaR: 'ちょっとかんがえさせてください (chotto kangaesasete kudasai)', kr: '잠깐 생각해 볼게요.' },
        { en: 'How do you say this in English?', ja: 'これは日本語で何と言いますか？', jaR: 'これはにほんごでなんといいますか (kore wa nihongo de nan to iimasu ka)', kr: '이거 일본어로 뭐라고 해요?' },
        { en: 'Could you spell that for me?', ja: 'つづりを教えてもらえますか？', jaR: 'つづりをおしえてもらえますか (tsuzuri o oshiete moraemasu ka)', kr: '철자를 알려 주시겠어요?' },
        { en: 'Is it okay if I take a note?', ja: 'メモを取ってもいいですか？', jaR: 'めもをとってもいいですか (memo o totte mo ii desu ka)', kr: '메모해도 될까요?' },
        { en: 'Just to make sure, you mean tomorrow, right?', ja: '確認ですが、明日ということですね？', jaR: 'かくにんですが、あしたということですね (kakunin desu ga, ashita to iu koto desu ne)', kr: '확인차 여쭤요, 내일이라는 말씀이시죠?' }
      ]
    },
    {
      id: 'feel', name: '감정 · 반응', emoji: '💛',
      desc: '듣고 나서 바로 반응해 주면 대화가 훨씬 부드러워져요. 짧아도 괜찮아요.',
      items: [
        { en: 'I am really happy to hear that.', ja: 'そう聞けて本当にうれしいです。', jaR: 'そうきけてほんとうにうれしいです (sō kikete hontō ni ureshii desu)', kr: '그렇게 들으니 정말 기뻐요.' },
        { en: 'That sounds fun!', ja: '楽しそうですね！', jaR: 'たのしそうですね (tanoshisō desu ne)', kr: '재미있겠네요!' },
        { en: 'I am a little worried about it.', ja: '少し心配しています。', jaR: 'すこししんぱいしています (sukoshi shinpai shite imasu)', kr: '조금 걱정돼요.' },
        { en: 'I am so tired today.', ja: '今日はとても疲れました。', jaR: 'きょうはとてもつかれました (kyō wa totemo tsukaremashita)', kr: '오늘 정말 피곤해요.' },
        { en: 'That is too bad.', ja: 'それは残念でしたね。', jaR: 'それはざんねんでしたね (sore wa zannen deshita ne)', kr: '그건 아쉽네요.' },
        { en: 'I am excited about the trip.', ja: '旅行がとても楽しみです。', jaR: 'りょこうがとてもたのしみです (ryokō ga totemo tanoshimi desu)', kr: '여행이 정말 기대돼요.' },
        { en: 'It makes me a little nervous.', ja: '少し緊張します。', jaR: 'すこしきんちょうします (sukoshi kinchō shimasu)', kr: '조금 긴장되네요.' },
        { en: 'I feel much better now.', ja: '今はだいぶ楽になりました。', jaR: 'いまはだいぶらくになりました (ima wa daibu raku ni narimashita)', kr: '이제 많이 나아졌어요.' }
      ]
    },
    {
      id: 'close', name: '거절 · 마무리', emoji: '🤝',
      desc: '정중하게 거절하고, 기분 좋게 대화를 끝내는 표현. “No”보다 부드럽게.',
      items: [
        { en: 'I would love to, but I cannot that day.', ja: 'ぜひ行きたいのですが、その日は無理なんです。', jaR: 'ぜひいきたいのですが、そのひはむりなんです (zehi ikitai n desu ga, sono hi wa muri nandesu)', kr: '꼭 가고 싶은데 그날은 안 돼요.' },
        { en: 'Maybe next time.', ja: 'また今度お願いします。', jaR: 'またこんどおねがいします (mata kondo onegai shimasu)', kr: '다음에 꼭 할게요.' },
        { en: 'Thanks for asking.', ja: '声をかけてくれてありがとう。', jaR: 'こえをかけてくれてありがとう (koe o kakete kurete arigatō)', kr: '물어봐 줘서 고마워요.' },
        { en: 'That is very kind of you.', ja: 'ご親切にありがとうございます。', jaR: 'ごしんせつにありがとうございます (goshinsetsu ni arigatō gozaimasu)', kr: '정말 친절하시네요.' },
        { en: 'I am sorry, but I have to go now.', ja: 'すみません、そろそろ行かないといけません。', jaR: 'すみません、そろそろいかないといけません (sumimasen, sorosoro ikanai to ikemasen)', kr: '죄송한데 이제 가 봐야 해요.' },
        { en: 'Let us keep in touch.', ja: 'また連絡を取りましょう。', jaR: 'またれんらくをとりましょう (mata renraku o torimashō)', kr: '계속 연락해요.' },
        { en: 'It was nice talking to you.', ja: 'お話しできてよかったです。', jaR: 'おはなしできてよかったです (ohanashi dekite yokatta desu)', kr: '이야기 나눠서 좋았어요.' },
        { en: 'Have a great day!', ja: 'よい一日を！', jaR: 'よいいちにちを (yoi ichinichi o)', kr: '좋은 하루 보내세요!' }
      ]
    }
  ];

  /* ================= 상황별 표현 뭉치 (6묶음 × 10 = 60) ================= */
  var BUNDLES = [
    {
      id: 'b-travel', name: '여행 필수', emoji: '✈️',
      desc: '공항·호텔·이동에서 한 번은 꼭 쓰는 문장만 모았어요.',
      items: [
        { en: 'Where can I check in for this flight?', ja: 'この便のチェックインはどこですか？', jaR: 'このびんのちぇっくいんはどこですか (kono bin no chekkuin wa doko desu ka)', kr: '이 항공편 체크인은 어디서 해요?' },
        { en: 'I have a reservation under the name Lee.', ja: 'イーで予約しています。', jaR: 'いーでよやくしています (Ī de yoyaku shite imasu)', kr: '이 이름으로 예약했어요.' },
        { en: 'Could I get a late check-out?', ja: 'レイトチェックアウトはできますか？', jaR: 'れいとちぇっくあうとはできますか (reito chekkuauto wa dekimasu ka)', kr: '늦게 체크아웃할 수 있나요?' },
        { en: 'How do I get to the station from here?', ja: 'ここから駅へはどう行きますか？', jaR: 'ここからえきへはどういきますか (koko kara eki e wa dō ikimasu ka)', kr: '여기서 역까지 어떻게 가요?' },
        { en: 'Does this bus go to the city center?', ja: 'このバスは中心街に行きますか？', jaR: 'このばすはちゅうしんがいにいきますか (kono basu wa chūshingai ni ikimasu ka)', kr: '이 버스 시내로 가나요?' },
        { en: 'One ticket to Osaka, please.', ja: '大阪まで一枚お願いします。', jaR: 'おおさかまでいちまいおねがいします (Ōsaka made ichimai onegai shimasu)', kr: '오사카까지 한 장 주세요.' },
        { en: 'Is breakfast included?', ja: '朝食は付いていますか？', jaR: 'ちょうしょくはついていますか (chōshoku wa tsuite imasu ka)', kr: '조식 포함인가요?' },
        { en: 'Could you keep my luggage until this evening?', ja: '夕方まで荷物を預かってもらえますか？', jaR: 'ゆうがたまでもつをあずかってもらえますか (yūgata made nimotsu o azukatte moraemasu ka)', kr: '저녁까지 짐을 맡아 주실 수 있나요?' },
        { en: 'Where is the nearest restroom?', ja: '一番近いトイレはどこですか？', jaR: 'いちばんちかいといれはどこですか (ichiban chikai toire wa doko desu ka)', kr: '가장 가까운 화장실이 어디예요?' },
        { en: 'I would like to change my return date.', ja: '帰りの日を変更したいです。', jaR: 'かえりひをへんこうしたいです (kaeri no hi o henkō shitai desu)', kr: '돌아오는 날짜를 바꾸고 싶어요.' }
      ]
    },
    {
      id: 'b-business', name: '비즈니스', emoji: '💼',
      desc: '회의·이메일·전화에서 바로 쓰는 정중한 문장. 짧고 분명하게.',
      items: [
        { en: 'Thank you for making time today.', ja: '本日はお時間をいただきありがとうございます。', jaR: 'ほんじつはおじかんをいただきありがとうございます (honjitsu wa ojikan o itadaki arigatō gozaimasu)', kr: '오늘 시간 내 주셔서 감사합니다.' },
        { en: 'Let me share the agenda first.', ja: 'まず議題を共有します。', jaR: 'まずぎだいをきょうゆうします (mazu gidai o kyōyū shimasu)', kr: '먼저 안건을 공유드릴게요.' },
        { en: 'Could we come back to that point later?', ja: 'その点は後で戻ってもいいですか？', jaR: 'そのてんはあとでもどってもいいですか (sono ten wa ato de modotte mo ii desu ka)', kr: '그 부분은 나중에 다시 다뤄도 될까요?' },
        { en: 'I will send you the file by tomorrow.', ja: '明日までにファイルをお送りします。', jaR: 'あしたまでにふぁいるをおおくりします (ashita made ni fairu o ookuri shimasu)', kr: '내일까지 파일 보내 드릴게요.' },
        { en: 'Could you clarify what you mean by that?', ja: 'そこをもう少し詳しく説明していただけますか？', jaR: 'そこをもうすこしくわしくせつめいしていただけますか (soko o mō sukoshi kuwashiku setsumei shite itadakemasu ka)', kr: '그 부분을 조금 더 자세히 설명해 주시겠어요?' },
        { en: 'We are running a little behind schedule.', ja: '少し予定より遅れています。', jaR: 'すこしよていよりおくれています (sukoshi yotei yori okurete imasu)', kr: '일정보다 조금 늦어지고 있어요.' },
        { en: 'Can we move the meeting to Thursday?', ja: '会議を木曜に移せますか？', jaR: 'かいぎをもくようにうつせますか (kaigi o mokuyō ni utsusemasu ka)', kr: '회의를 목요일로 옮길 수 있을까요?' },
        { en: 'I am calling about the delivery schedule.', ja: '納期の件でお電話しました。', jaR: 'のうきのけんでおでんわしました (nōki no ken de odenwa shimashita)', kr: '납기 건으로 전화드렸어요.' },
        { en: 'Please let me know if you have any questions.', ja: 'ご不明な点があればお知らせください。', jaR: 'ごふめいなてんがあればおしらせください (gofumei na ten ga areba oshirase kudasai)', kr: '궁금한 점 있으면 알려 주세요.' },
        { en: 'I look forward to working with you.', ja: '一緒にお仕事できるのを楽しみにしています。', jaR: 'いっしょにおしごとできるのをたのしみにしています (issho ni oshigoto dekiru no o tanoshimi ni shite imasu)', kr: '함께 일하게 되어 기대됩니다.' }
      ]
    },
    {
      id: 'b-daily', name: '일상·집안', emoji: '🏠',
      desc: '집에서, 마트에서, 이웃과. 매일 쓰는 짧은 문장들.',
      items: [
        { en: 'I need to buy some groceries.', ja: '食料品を少し買わないといけません。', jaR: 'しょくりょうひんをすこしかわないといけません (shokuryōhin o sukoshi kawanai to ikemasen)', kr: '장 좀 봐야 해요.' },
        { en: 'Could you take out the trash today?', ja: '今日ごみを出してもらえますか？', jaR: 'きょうごみをだしてもらえますか (kyō gomi o dashite moraemasu ka)', kr: '오늘 쓰레기 좀 내다 버려 줄래요?' },
        { en: 'The washing machine is not working.', ja: '洗濯機が動きません。', jaR: 'せんたくきがうごきません (sentakuki ga ugokimasen)', kr: '세탁기가 작동하지 않아요.' },
        { en: 'Do we have any eggs left?', ja: '卵はまだ残っていますか？', jaR: 'たまごはまだのこっていますか (tamago wa mada nokotte imasu ka)', kr: '달걀 아직 남아 있어요?' },
        { en: 'Let us order something for dinner.', ja: '夕飯は何か注文しましょうか。', jaR: 'ゆうはんはなにかちゅうもんしましょうか (yūhan wa nanika chūmon shimashō ka)', kr: '저녁은 배달로 시킬까요?' },
        { en: 'Could you turn the volume down a little?', ja: '音量を少し下げてもらえますか？', jaR: 'おんりょうをすこしさげてもらえますか (onryō o sukoshi sagete moraemasu ka)', kr: '볼륨 좀 줄여 주시겠어요?' },
        { en: 'I will do the dishes tonight.', ja: '今夜は私が皿洗いをします。', jaR: 'こんやはわたしがさらあらいをします (konya wa watashi ga saraarai o shimasu)', kr: '오늘 밤엔 제가 설거지할게요.' },
        { en: 'Where did you put the charger?', ja: '充電器はどこに置きましたか？', jaR: 'じゅうでんきはどこにおきましたか (jūdenki wa doko ni okimashita ka)', kr: '충전기 어디에 뒀어요?' },
        { en: 'This needs to be fixed soon.', ja: 'これは早めに直さないといけません。', jaR: 'これははやめになおさないといけません (kore wa hayame ni naosanai to ikemasen)', kr: '이건 빨리 고쳐야 해요.' },
        { en: 'Do you want to go for a walk together?', ja: '一緒に散歩しませんか？', jaR: 'いっしょにさんぽしませんか (issho ni sanpo shimasen ka)', kr: '같이 산책할래요?' }
      ]
    },
    {
      id: 'b-emotion', name: '감정·위로', emoji: '🌷',
      desc: '칭찬하고, 위로하고, 고마움을 전하는 말. 관계가 부드러워져요.',
      items: [
        { en: 'You did a great job.', ja: 'よく頑張りましたね。', jaR: 'よくがんばりましたね (yoku ganbarimashita ne)', kr: '정말 잘했어요.' },
        { en: 'I am proud of you.', ja: 'あなたを誇りに思います。', jaR: 'あなたをほこりにおもいます (anata o hokori ni omoimasu)', kr: '네가 자랑스러워.' },
        { en: 'That must have been hard.', ja: '大変でしたね。', jaR: 'たいへんでしたね (taihen deshita ne)', kr: '힘들었겠어요.' },
        { en: 'It is okay, take your time.', ja: '大丈夫ですよ、ゆっくりでいいです。', jaR: 'だいじょうぶですよ、ゆっくりでいいです (daijōbu desu yo, yukkuri de ii desu)', kr: '괜찮아요, 천천히 하세요.' },
        { en: 'I am always on your side.', ja: '私はいつもあなたの味方です。', jaR: 'わたしはいつもあなたのみかたです (watashi wa itsumo anata no mikata desu)', kr: '난 항상 네 편이야.' },
        { en: 'Thank you for always helping me.', ja: 'いつも助けてくれてありがとう。', jaR: 'いつもたすけてくれてありがとう (itsumo tasukete kurete arigatō)', kr: '항상 도와줘서 고마워.' },
        { en: 'I am sorry about yesterday.', ja: '昨日はごめんなさい。', jaR: 'きのうはごめんなさい (kinō wa gomen nasai)', kr: '어제는 미안했어.' },
        { en: 'You look tired. Get some rest.', ja: '疲れているみたいですね。少し休んでください。', jaR: 'つかれているみたいですね。すこしやすんでください (tsukarete iru mitai desu ne. sukoshi yasunde kudasai)', kr: '피곤해 보여요. 좀 쉬세요.' },
        { en: 'That made my day.', ja: 'それでいい一日になりました。', jaR: 'それでいいいちにちになりました (sore de ii ichinichi ni narimashita)', kr: '덕분에 기분 좋은 하루였어요.' },
        { en: 'Let us celebrate together.', ja: '一緒にお祝いしましょう。', jaR: 'いっしょにおいわいしましょう (issho ni oiwai shimashō)', kr: '같이 축하해요.' }
      ]
    },
    {
      id: 'b-emergency', name: '응급·분실', emoji: '🆘',
      desc: '급할 때 짧고 정확하게. 큰 소리로 또박또박 말하는 게 핵심이에요.',
      items: [
        { en: 'I lost my passport.', ja: 'パスポートをなくしました。', jaR: 'ぱすぽーとをなくしました (pasupōto o nakushimashita)', kr: '여권을 잃어버렸어요.' },
        { en: 'I left my bag on the train.', ja: '電車にかばんを置いてきてしまいました。', jaR: 'でんしゃにかばんをおいてきてしまいました (densha ni kaban o oite kite shimaimashita)', kr: '기차에 가방을 두고 내렸어요.' },
        { en: 'Could you call a doctor, please?', ja: '医者を呼んでもらえますか？', jaR: 'いしゃをよんでもらえますか (isha o yonde moraemasu ka)', kr: '의사를 불러 주시겠어요?' },
        { en: 'I do not feel well.', ja: '気分がよくありません。', jaR: 'きぶんがよくありません (kibun ga yoku arimasen)', kr: '몸이 좋지 않아요.' },
        { en: 'Where is the police station?', ja: '警察署はどこですか？', jaR: 'けいさつしょはどこですか (keisatsusho wa doko desu ka)', kr: '경찰서가 어디예요?' },
        { en: 'Someone took my wallet.', ja: '財布を取られました。', jaR: 'さいふをとられました (saifu o toraremashita)', kr: '지갑을 도난당했어요.' },
        { en: 'Please help me.', ja: '助けてください。', jaR: 'たすけてください (tasukete kudasai)', kr: '도와주세요.' },
        { en: 'I need to contact my family.', ja: '家族に連絡したいです。', jaR: 'かぞくにれんらくしたいです (kazoku ni renraku shitai desu)', kr: '가족에게 연락하고 싶어요.' },
        { en: 'Is there a hospital near here?', ja: 'この近くに病院はありますか？', jaR: 'このちかくにびょういんはありますか (kono chikaku ni byōin wa arimasu ka)', kr: '이 근처에 병원이 있나요?' },
        { en: 'My phone battery is dead.', ja: '携帯の充電が切れました。', jaR: 'けいたいのじゅうでんがきれました (keitai no jūden ga kiremashita)', kr: '휴대폰 배터리가 다 됐어요.' }
      ]
    },
    {
      id: 'b-smalltalk', name: '스몰토크', emoji: '☀️',
      desc: '날씨·취미·주말. 어색한 침묵을 깨는 가벼운 한마디.',
      items: [
        { en: 'It is really nice weather today.', ja: '今日はとてもいい天気ですね。', jaR: 'きょうはとてもいいてんきですね (kyō wa totemo ii tenki desu ne)', kr: '오늘 날씨 정말 좋네요.' },
        { en: 'It has been raining a lot lately.', ja: '最近よく雨が降りますね。', jaR: 'さいきんよくあめがふりますね (saikin yoku ame ga furimasu ne)', kr: '요즘 비가 많이 오네요.' },
        { en: 'What do you usually do on weekends?', ja: '週末は普段何をしていますか？', jaR: 'しゅうまつはふだんなにをしていますか (shūmatsu wa fudan nani o shite imasu ka)', kr: '주말엔 보통 뭐 하세요?' },
        { en: 'Do you have any hobbies?', ja: '趣味はありますか？', jaR: 'しゅみはありますか (shumi wa arimasu ka)', kr: '취미가 있으세요?' },
        { en: 'I started learning English recently.', ja: '最近英語の勉強を始めました。', jaR: 'さいきんえいごのべんきょうをはじめました (saikin eigo no benkyō o hajimemashita)', kr: '최근에 영어 공부를 시작했어요.' },
        { en: 'Have you seen any good movies lately?', ja: '最近いい映画を見ましたか？', jaR: 'さいきんいいえいがをみましたか (saikin ii eiga o mimashita ka)', kr: '요즘 좋은 영화 봤어요?' },
        { en: 'I usually spend time with my family.', ja: '普段は家族と過ごしています。', jaR: 'ふだんはかぞくとすごしています (fudan wa kazoku to sugoshite imasu)', kr: '보통 가족과 시간을 보내요.' },
        { en: 'That sounds like a good plan.', ja: 'いい計画ですね。', jaR: 'いいけいかくですね (ii keikaku desu ne)', kr: '좋은 계획이네요.' },
        { en: 'How was your day?', ja: '今日はどうでしたか？', jaR: 'きょうはどうでしたか (kyō wa dō deshita ka)', kr: '오늘 하루 어땠어요?' },
        { en: 'Let us have coffee sometime.', ja: '今度一緒にコーヒーでも飲みましょう。', jaR: 'こんどいっしょにこーひーでものみましょう (kondo issho ni kōhī demo nomimashō)', kr: '언제 커피 한잔해요.' }
      ]
    }
  ];

  window.FT_STUDY = { universal: UNIVERSAL, bundles: BUNDLES };
})();
