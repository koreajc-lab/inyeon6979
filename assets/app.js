(function () {
  'use strict';
  var T = {
    kr: {
      epTitle: '1화. 이성의 밤, 본성의 새벽',
      cast: '등장인물: 서진(52세, 서울, 돌싱 5년 차) · 미유키(48세, 도쿄, 이혼 후 독신). 모든 등장인물은 성인입니다.',
      endTitle: '1화를 다 보셨나요? 이제 내 가치관을 선택해 보세요',
      endBtn: '오늘의 가치관 질문 & 하루 5명 추천 보기',
      pollQ: '나이 들수록 이성으로 욕망을 눌러야 할까요, 아니면 솔직하게 표현할 상대를 찾아야 할까요?',
      optA: 'A. 이성으로 다스리며 품격 있는 고독을 지킨다',
      optB: 'B. 자연스러운 본성을 인정하고 대화할 인연을 찾는다',
      pollNote: '투표 결과는 이 기기에서 누른 표만 집계됩니다. 회원 전체 결과는 정식 오픈 후 공개됩니다.',
      votes: function (n) { return n + '표'; },
      cmtH: '한·일·미 멤버들의 한 줄 생각',
      ph: '내 생각을 한 줄로 남겨 보세요', btn: '등록', cfNote: '남긴 글은 이 기기 화면에만 표시됩니다.',
      me: '나 (이 기기)', ex: '예시', voted: '투표가 이 기기에 기록되었습니다', posted: '이 기기 화면에 표시했습니다',
      req: '대화 신청하기'
    },
    jp: {
      epTitle: '第1話 理性の夜、本能の夜明け',
      cast: '登場人物：ソジン（52歳・ソウル・離婚5年目）・ミユキ（48歳・東京・離婚後独身）。登場人物は全員成人です。',
      endTitle: '第1話はいかがでしたか？あなたの価値観を選んでみましょう',
      endBtn: '今日の価値観トーク＆1日5人のおすすめを見る',
      pollQ: '年を重ねるほど理性で欲望を抑えるべきでしょうか、それとも素直に向き合える相手を探すべきでしょうか？',
      optA: 'A. 理性で律し、品格ある孤独を守る',
      optB: 'B. 自然な本能を認め、語り合える縁を探す',
      pollNote: '投票結果はこの端末で押した票のみ集計されます。会員全体の結果は正式オープン後に公開します。',
      votes: function (n) { return n + '票'; },
      cmtH: '日韓米メンバーの本音トーク',
      ph: 'あなたの想いを一言どうぞ', btn: '投稿', cfNote: '投稿はこの端末の画面にのみ表示されます。',
      me: 'わたし（この端末）', ex: '例', voted: 'この端末に投票を記録しました', posted: 'この端末の画面に表示しました',
      req: 'トークを申し込む'
    },
    us: {
      epTitle: 'Ep 1. Reason at Dusk, Desire at Dawn',
      cast: 'Cast: Seojin (52, Seoul, divorced 5 years) · Miyuki (48, Tokyo, divorced). All characters are adults.',
      endTitle: 'Finished Episode 1? Now choose where you stand',
      endBtn: "See tonight's question & your 5 daily matches",
      pollQ: 'As we grow older, should we tame desire with reason, or find someone brave enough to share it with?',
      optA: 'A. Master it with reason and keep a dignified solitude',
      optB: 'B. Honor human nature and seek an honest connection',
      pollNote: 'Only votes cast on this device are counted here. Community-wide results will be shared after launch.',
      votes: function (n) { return n + (n === 1 ? ' vote' : ' votes'); },
      cmtH: 'Thoughts from Seoul, Tokyo & New York',
      ph: 'Share your view in one line', btn: 'Post', cfNote: 'Your post is shown on this device only.',
      me: 'Me (this device)', ex: 'Sample', voted: 'Vote saved on this device', posted: 'Shown on this device',
      req: 'Request a chat'
    }
  };

  var PANELS = [
    { id: 1, img: 'cut01.jpg', type: 'dialogue',
      scene: { kr: 'CUT 01 · 서울 밤 11:20', jp: 'CUT 01 · ソウル 夜11:20', us: 'CUT 01 · Seoul 11:20 PM' },
      who: { kr: '서진 (52세)', jp: 'ソジン (52歳)', us: 'Seojin (52)' },
      text: { kr: '딸아이에겐 늘 괜찮은 아빠로 남아야지. 근데… 내 몸과 마음은 아직 은퇴할 생각이 없나 봐.',
              jp: '娘の前では、いつも平気な父親でいなきゃな。……でも、俺の体も心も、まだ引退する気はないらしい。',
              us: "To my daughter, I'm always the steady, reliable dad. Funny though… my body and heart never got the memo to retire." } },
    { id: 2, img: 'cut02.jpg', type: 'narration',
      scene: { kr: 'CUT 02 · 딸의 안부 문자', jp: 'CUT 02 · 娘からのメッセージ', us: 'CUT 02 · Late Night Text' },
      who: { kr: '내레이션', jp: 'ナレーション', us: 'Narration' },
      text: { kr: '"아버지, 오늘도 별일 없으시죠?" 딸의 짧은 안부 뒤에 찾아오는 정적. 서진은 "당연하지"라 답하고 한숨을 삼킨다.',
              jp: '「お父さん、今日も変わりない？」娘の短いメッセージの後に訪れる静寂。ソジンは「もちろん」と返し、ため息を飲み込む。',
              us: '"Dad, everything good today?" After his quick "Always," silence swallows the room.' } },
    { id: 3, img: 'cut03.jpg', type: 'narration',
      scene: { kr: 'CUT 03 · 서울의 밤 창가', jp: 'CUT 03 · ソウルの夜景', us: 'CUT 03 · Seoul Skyline' },
      who: { kr: '스토아 독백', jp: 'ストアの独白', us: 'Stoic Reflection' },
      text: { kr: '지나간 인연도, 흘러간 세월도 내가 통제할 수 없는 것들. 하지만 내 안의 살아있는 감각까지 죄악시할 필요는 없다.',
              jp: '過ぎ去った縁も、流れた歳月も、自分ではどうにもできないこと。けれど、自分の中にまだ息づく感覚まで、罪悪感で押し殺す必要はない。',
              us: 'Past marriages, passing years, none of it is in my control. What is in my control? Refusing to feel ashamed of still longing for warmth.' } },
    { id: 4, img: 'cut04.jpg', type: 'narration',
      scene: { kr: 'CUT 04 · 도쿄의 밤 (미유키)', jp: 'CUT 04 · 東京の夜 (ミユキ)', us: 'CUT 04 · Tokyo Midnight (Miyuki)' },
      who: { kr: '장면 전환', jp: 'シーン転換', us: 'Meanwhile in Tokyo' },
      text: { kr: '같은 시각 도쿄. 홀로 집으로 돌아온 미유키의 손끝에도 오래된 침묵과 외로움이 묻어 있다.',
              jp: '同じ時刻、東京。一人帰宅したミユキの指先にも、長い沈黙と孤独が滲んでいた。',
              us: 'Same hour in Tokyo. Coming home alone, Miyuki feels the quiet weight of long, silent evenings.' } },
    { id: 5, img: 'cut05.jpg', type: 'narration',
      scene: { kr: 'CUT 05 · 태블릿 속 문장', jp: 'CUT 05 · タブレットの言葉', us: 'CUT 05 · The Quote on Screen' },
      who: { kr: '에세이 발췌', jp: 'エッセイ抜粋', us: 'Essay Excerpt' },
      text: { kr: '"지나간 결혼과 타인의 시선은 내가 통제할 수 없다. 내가 통제할 수 있는 것은 오늘 밤, 누구에게 마음을 열 것인가 뿐이다."',
              jp: '「過ぎた結婚も他人の視線も、自分ではどうにもできない。自分で決められるのは、今夜、誰に心を開くかだけだ。」',
              us: '"Past marriages and other people\'s eyes are beyond my control. What I control is who I open my heart to tonight."' } },
    { id: 6, img: 'cut06.jpg', type: 'dialogue',
      scene: { kr: 'CUT 06 · 국경을 넘은 첫 댓글', jp: 'CUT 06 · 国境を越えた初コメント', us: 'CUT 06 · Across the Border' },
      who: { kr: '서진', jp: 'ソジン', us: 'Seojin' },
      text: { kr: '이성으로 밤을 버티기엔, 사람의 피는 아직 너무 따뜻하군요.',
              jp: '理性だけで夜をやり過ごすには、人間の血はまだ温かすぎるようですね。',
              us: 'Reason is a cold blanket when your blood still runs this warm at midnight.' } },
    { id: 7, img: 'cut07.jpg', type: 'dialogue',
      scene: { kr: 'CUT 07 · 도쿄에서 온 답장', jp: 'CUT 07 · 東京からの返信', us: 'CUT 07 · Reply from Tokyo' },
      who: { kr: '미유키 (48세)', jp: 'ミユキ (48歳)', us: 'Miyuki (48)' },
      text: { kr: '그럼 오늘 밤만큼은, 철학 말고 체온 이야기를 해볼까요? 서울의 밤은 지금 몇 도인가요?',
              jp: 'それなら今夜だけは、哲学ではなく体温の話をしませんか？ソウルの夜は、今何度ですか？',
              us: "Then just for tonight, let's skip the philosophy and talk about warmth. What's the temperature in Seoul right now?" } },
    { id: 8, img: 'cut08.jpg', type: 'narration',
      scene: { kr: 'CUT 08 · 멈춘 시계, 깨어난 감각', jp: 'CUT 08 · 目覚めた感覚', us: 'CUT 08 · Awakening' },
      who: { kr: '1화 엔딩 · 다음 화에 계속', jp: '第1話エンディング・次回へ続く', us: 'Episode 1 Finale · To be continued' },
      text: { kr: '어둠 속에서 서진의 심장이 오랜만에 빠르게 뛴다. 그의 손가락이 답장을 치기 시작한다.',
              jp: '暗闇の中、ソジンの心臓が久しぶりに速く鼓動する。彼の指が返信を打ち始める。',
              us: "In the dark, Seojin's pulse quickens for the first time in years as his fingers begin to type." } }
  ];

  var COMMENTS = [
    { au: { kr: '서울 · 50대', jp: 'ソウル・50代', us: 'Seoul · 50s' },
      t: { kr: '내 얘기 같아서 몰입되네요. 자식들 걱정 안 시키려 웃지만 밤엔 참 외롭죠.', jp: '自分の話のようで没入します。子供に心配かけないよう笑いますが、夜は寂しいですね。', us: 'Hit close to home. We smile for our kids by day, but midnight gets lonely.' } },
    { au: { kr: '도쿄 · 40대', jp: '東京・40代', us: 'Tokyo · 40s' },
      t: { kr: '나이 들었다고 설렘까지 끝난 건 아니니까요.', jp: '歳を取ったからって、ときめきまで終わりじゃないですよね。', us: 'Getting older does not mean the flutter is over.' } },
    { au: { kr: '뉴욕 · 50대', jp: 'ニューヨーク・50代', us: 'New York · 50s' },
      t: { kr: '솔직한 어른들의 대화, 2화도 기대됩니다.', jp: '正直な大人たちの対話、第2話も楽しみです。', us: 'Finally, an honest conversation for grown-ups. Waiting for Ep 2.' } }
  ];

  var MATCHES = [
    { nm: { kr: '서진', jp: 'ソジン', us: 'Seojin' }, city: { kr: '서울 · 52세 · 돌싱', jp: 'ソウル・52歳・離婚', us: 'Seoul · 52 · Divorced' }, tag: { kr: '건축 디자인 · 스토아 독서', jp: '建築デザイン・ストア哲学の読書', us: 'Architecture · Stoic reading' } },
    { nm: { kr: '미유키', jp: 'ミユキ', us: 'Miyuki' }, city: { kr: '도쿄 · 48세 · 이혼', jp: '東京・48歳・離婚', us: 'Tokyo · 48 · Divorced' }, tag: { kr: '와인 · 심야 에세이', jp: 'ワイン・深夜のエッセイ', us: 'Wine · Late-night essays' } },
    { nm: { kr: '엘레나', jp: 'エレナ', us: 'Elena' }, city: { kr: '뉴욕 · 56세 · 사별', jp: 'ニューヨーク・56歳・死別', us: 'New York · 56 · Widowed' }, tag: { kr: '갤러리 큐레이터 · 재즈', jp: 'ギャラリーキュレーター・ジャズ', us: 'Gallery curator · Jazz' } }
  ];

  var lang = 'kr';
  var store = { get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
                set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} } };
  var myVote = store.get('inyeon_vote_ep1');
  var myComments = [];
  try { myComments = JSON.parse(store.get('inyeon_comments_ep1') || '[]'); } catch (e) { myComments = []; }

  function $(id) { return document.getElementById(id); }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function toast(m) { var t = $('toast'); t.textContent = m; t.classList.add('show'); setTimeout(function () { t.classList.remove('show'); }, 1800); }

  function renderPanels() {
    var html = PANELS.map(function (p) {
      return '<article class="panel">' +
        '<div class="art"><img loading="' + (p.id <= 2 ? 'eager' : 'lazy') + '" src="assets/panels/' + p.img + '" width="720" height="1280" alt="' + esc(p.scene[lang]) + '">' +
        '<span class="tag">' + esc(p.scene[lang]) + '</span></div>' +
        '<div class="cap ' + p.type + '"><div class="who">' + esc(p.who[lang]) + '</div><div class="ep-txt">' + esc(p.text[lang]) + '</div></div>' +
        '</article>';
    }).join('');
    $('panels').innerHTML = html;
  }

  function renderPoll() {
    var a = myVote === 'A' ? 1 : 0, b = myVote === 'B' ? 1 : 0;
    var poll = $('poll');
    poll.classList.toggle('voted', !!myVote);
    document.querySelectorAll('.opt').forEach(function (o) { o.classList.toggle('sel', o.dataset.opt === myVote); o.setAttribute('aria-pressed', o.dataset.opt === myVote ? 'true' : 'false'); });
    if (myVote) {
      $('pct-a').textContent = (a * 100) + '% · ' + T[lang].votes(a);
      $('pct-b').textContent = (b * 100) + '% · ' + T[lang].votes(b);
      $('bar-a').style.width = (a * 100) + '%';
      $('bar-b').style.width = (b * 100) + '%';
    } else {
      $('pct-a').textContent = ''; $('pct-b').textContent = '';
    }
  }

  function renderComments() {
    var L = T[lang];
    var mine = myComments.map(function (c) { return '<div class="cmt"><div class="au">' + esc(L.me) + '</div><div class="poll-txt">' + esc(c) + '</div></div>'; }).join('');
    var ex = COMMENTS.map(function (c) { return '<div class="cmt"><div class="au">' + esc(c.au[lang]) + '<span class="ex">' + esc(L.ex) + '</span></div><div class="poll-txt">' + esc(c.t[lang]) + '</div></div>'; }).join('');
    $('comments').innerHTML = mine + ex;
  }

  function renderMatches() {
    var L = T[lang];
    $('matches').innerHTML = MATCHES.map(function (m, i) {
      return '<div class="card match"><div class="nm">' + esc(m.nm[lang]) + ' <span class="ex">' + esc(L.ex) + '</span></div>' +
        '<div class="muted">' + esc(m.city[lang]) + '</div><div class="dim">' + esc(m.tag[lang]) + '</div>' +
        '<button type="button" class="btn btn-sub req" data-i="' + i + '" style="margin-top:14px;width:100%">' + esc(L.req) + '</button></div>';
    }).join('');
    document.querySelectorAll('.req').forEach(function (b) {
      b.addEventListener('click', function () {
        openModal('본인인증 후 대화가 열립니다', '<p>1:1 대화와 하루 5명 추천은 본인인증을 마친 만 19세 이상 회원에게 정식 오픈 시 제공됩니다. 위 인물은 웹툰 속 예시이며 실제 회원이 아닙니다.</p><p>미리 문의하시려면 <a href="tel:16618472"><strong>1661-8472</strong></a> 또는 <a href="tel:01033143651"><strong>010-3314-3651</strong></a>로 연락 주세요.</p>');
      });
    });
  }

  function renderText() {
    var L = T[lang];
    document.body.className = 'lang-' + lang;
    $('ep-title').textContent = L.epTitle;
    $('ep-cast').textContent = L.cast;
    $('ep-end-title').textContent = L.endTitle;
    $('ep-end-btn').textContent = L.endBtn;
    $('poll-q').textContent = L.pollQ;
    $('opt-a').textContent = L.optA;
    $('opt-b').textContent = L.optB;
    $('poll-note').textContent = L.pollNote;
    $('cmt-h').textContent = L.cmtH;
    $('cf-in').placeholder = L.ph;
    $('cf-btn').textContent = L.btn;
    $('cf-note').textContent = L.cfNote;
    document.querySelectorAll('.langs button').forEach(function (b) { var on = b.dataset.lang === lang; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on ? 'true' : 'false'); });
  }

  function renderAll() { renderText(); renderPanels(); renderPoll(); renderComments(); renderMatches(); }

  function openModal(t, h) { $('modal-t').textContent = t; $('modal-b').innerHTML = h; $('modal').classList.add('open'); }
  $('modal-x').addEventListener('click', function () { $('modal').classList.remove('open'); });
  $('modal').addEventListener('click', function (e) { if (e.target.id === 'modal') $('modal').classList.remove('open'); });

  document.querySelectorAll('.langs button').forEach(function (b) {
    b.addEventListener('click', function () { lang = b.dataset.lang; store.set('inyeon_lang', lang); renderAll(); });
  });
  document.querySelectorAll('.opt').forEach(function (o) {
    o.addEventListener('click', function () { myVote = o.dataset.opt; store.set('inyeon_vote_ep1', myVote); renderPoll(); toast(T[lang].voted); });
  });
  $('cf').addEventListener('submit', function (e) {
    e.preventDefault();
    var v = $('cf-in').value.trim(); if (!v) return;
    myComments.unshift(v.slice(0, 140)); myComments = myComments.slice(0, 5);
    store.set('inyeon_comments_ep1', JSON.stringify(myComments));
    $('cf-in').value = ''; renderComments(); toast(T[lang].posted);
  });

  var qs = (location.search.match(/[?&]lang=(kr|jp|us)/) || [])[1];
  var saved = store.get('inyeon_lang');
  if (qs) lang = qs; else if (saved && T[saved]) lang = saved;
  renderAll();
})();
