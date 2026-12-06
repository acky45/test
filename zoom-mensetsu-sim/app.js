/* Zoom面接シミュレーション  app.js  (ビルド不要・外部ライブラリなし) */
(function () {
  "use strict";

  var Q = window.QUESTIONS, CATS = window.CATEGORIES, MANNERS = window.MANNERS, PHRASES = window.TROUBLE_PHRASES;

  /* ---------- helpers ---------- */
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  /* {漢字|かんじ} → <ruby> */
  function rb(s) { return esc(s).replace(/\{([^|}]+)\|([^}]+)\}/g, "<ruby>$1<rt>$2</rt></ruby>"); }
  function plain(s) { return s.replace(/\{([^|}]+)\|[^}]+\}/g, "$1"); }
  function en(s) { return '<span class="en">' + esc(s) + "</span>"; }
  function qById(id) { for (var i = 0; i < Q.length; i++) if (Q[i].id === id) return Q[i]; }
  function catById(id) { for (var i = 0; i < CATS.length; i++) if (CATS[i].id === id) return CATS[i]; }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function pad(n) { return n < 10 ? "0" + n : "" + n; }
  function fmt(sec) { sec = Math.max(0, Math.ceil(sec)); return Math.floor(sec / 60) + ":" + pad(sec % 60); }

  var store = {
    get: function (k, d) { try { var v = localStorage.getItem("zms." + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem("zms." + k, JSON.stringify(v)); } catch (e) {} }
  };

  /* ---------- settings (furigana / English) ---------- */
  var settings = store.get("settings", { furi: true, en: true });
  function applySettings() {
    document.body.classList.toggle("no-furi", !settings.furi);
    document.body.classList.toggle("no-en", !settings.en);
    $("#t-furi").checked = !!settings.furi;
    $("#t-en").checked = !!settings.en;
  }
  $("#t-furi").addEventListener("change", function () { settings.furi = this.checked; store.set("settings", settings); applySettings(); });
  $("#t-en").addEventListener("change", function () { settings.en = this.checked; store.set("settings", settings); applySettings(); });

  /* ---------- speech ---------- */
  var voices = [];
  var hasTTS = "speechSynthesis" in window && "SpeechSynthesisUtterance" in window;
  function loadVoices() { if (hasTTS) voices = window.speechSynthesis.getVoices() || []; }
  if (hasTTS) { loadVoices(); if (window.speechSynthesis.addEventListener) window.speechSynthesis.addEventListener("voiceschanged", loadVoices); }
  var speakToken = 0;
  function jaVoice() {
    var best = null;
    for (var i = 0; i < voices.length; i++) {
      var l = (voices[i].lang || "").toLowerCase().replace("_", "-");
      if (l.indexOf("ja") === 0) { if (!best || /kyoko|o-ren|google|female|nanami/i.test(voices[i].name)) best = voices[i]; }
    }
    return best;
  }
  function stopSpeech() { speakToken++; if (hasTTS) { try { window.speechSynthesis.cancel(); } catch (e) {} } }
  /* text: ふりがな記号なしの文。cb は読み終わり（または読めないとき）に1回だけ呼ばれる */
  function speak(text, opt, cb) {
    opt = opt || {};
    var my = ++speakToken, done = false;
    function finish() { if (done) return; done = true; if (opt.onstate) opt.onstate(false); if (cb && my === speakToken) cb(); }
    if (!hasTTS) { if (opt.onstate) opt.onstate(true); setTimeout(finish, 1200 + text.length * 170); return false; }
    try {
      window.speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(text);
      u.lang = "ja-JP"; u.rate = opt.rate || 0.95; u.pitch = 1;
      var v = jaVoice(); if (v) u.voice = v;
      u.onstart = function () { if (opt.onstate && my === speakToken) opt.onstate(true); };
      u.onend = finish; u.onerror = finish;
      if (opt.onstate) opt.onstate(true);
      window.speechSynthesis.speak(u);
      /* 音声がない／終わらない環境のための保険 */
      setTimeout(finish, 2500 + text.length * 420 / (opt.rate || 0.95));
    } catch (e) { setTimeout(finish, 800); }
    return true;
  }

  /* ---------- beep ---------- */
  var actx = null;
  function beep(freq, ms) {
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      var o = actx.createOscillator(), g = actx.createGain();
      o.frequency.value = freq || 880; g.gain.value = 0.08; o.connect(g); g.connect(actx.destination);
      o.start(); setTimeout(function () { o.stop(); }, ms || 250);
    } catch (e) {}
  }

  /* ---------- tabs ---------- */
  var current = null;
  function show(view) {
    if (current === "sim" && view !== "sim" && sim.active) {
      if (!confirm("面接れんしゅうをやめますか？（きろくは消えます）\nStop the practice? (Your results will be lost.)")) return;
      endSession(true);
    }
    if (current === "manner" && view !== "manner") stopCamCheck();
    current = view;
    ["list", "sim", "manner"].forEach(function (v) {
      $("#view-" + v).hidden = v !== view;
      $("#tab-" + v).setAttribute("aria-selected", v === view ? "true" : "false");
    });
    stopSpeech();
    if (view === "list") renderList();
    if (view === "sim" && !sim.active) renderSetup();
    if (view === "manner") renderManner();
    try { history.replaceState(null, "", "#" + view); } catch (e) {}
    window.scrollTo(0, 0);
  }
  $$(".tab").forEach(function (b) { b.addEventListener("click", function () { show(b.getAttribute("data-view")); }); });

  /* =====================================================
     1. 一覧で学ぶ
  ===================================================== */
  var listCat = "all";
  function renderList() {
    var root = $("#view-list");
    var chips = '<button class="chip' + (listCat === "all" ? " on" : "") + '" data-act="cat" data-cat="all">ぜんぶ (' + Q.length + ")</button>";
    CATS.forEach(function (c) {
      var n = Q.filter(function (q) { return q.cat === c.id; }).length;
      chips += '<button class="chip' + (listCat === c.id ? " on" : "") + '" data-act="cat" data-cat="' + c.id + '">' + c.icon + " " + rb(c.name) + " (" + n + ")</button>";
    });
    var html = '<div class="card"><h2>📖 <ruby>面接<rt>めんせつ</rt></ruby>の<ruby>質問<rt>しつもん</rt></ruby>と<ruby>模範回答<rt>もはんかいとう</rt></ruby></h2>' +
      "<p>まず、{質問|しつもん}を{読|よ}んで、{自分|じぶん}で{答|こた}えを{考|かんが}えましょう。そのあと「{模範回答|もはんかいとう}を{見|み}る」を{押|お}します。🔊を{押|お}すと{音声|おんせい}が{聞|き}けます。".replace(/\{([^|}]+)\|([^}]+)\}/g, "<ruby>$1<rt>$2</rt></ruby>") + "</p>" +
      '<p class="en">Read the question, think of your own answer first, then press “Show model answer”. Press 🔊 to listen.</p>' +
      '<div class="chips">' + chips + "</div>" +
      '<div class="list-tools"><button class="btn sec small" data-act="open-all">すべての<ruby>答<rt>こた</rt></ruby>えを<ruby>見<rt>み</rt></ruby>る</button>' +
      '<button class="btn sec small" data-act="close-all">すべて<ruby>閉<rt>と</rt></ruby>じる</button></div>';
    if (!hasTTS) html += '<div class="note">このブラウザでは音声（🔊）が使えません。 Speech is not available in this browser.</div>';
    html += "</div>";
    CATS.forEach(function (c) {
      if (listCat !== "all" && listCat !== c.id) return;
      var qs = Q.filter(function (q) { return q.cat === c.id; });
      if (!qs.length) return;
      html += '<h3 class="cat-head">' + c.icon + " " + rb(c.name) + " " + en(c.en) + "</h3>";
      qs.forEach(function (q) { html += qCard(q); });
    });
    root.innerHTML = html;
  }
  function qCard(q) {
    var n = Q.indexOf(q) + 1;
    var tips = q.tips.map(function (t) { return "<li>" + rb(t.ja) + en(t.en) + "</li>"; }).join("");
    return '<article class="qcard" data-id="' + q.id + '">' +
      '<span class="qno">' + n + "</span>" +
      '<div class="qtext">' + rb(q.q) + "</div>" + '<div class="en">' + esc(q.qEn) + "</div>" +
      '<div class="actions"><button class="btn sec small" data-act="speak-q" data-id="' + q.id + '">🔊 <ruby>質問<rt>しつもん</rt></ruby>を<ruby>聞<rt>き</rt></ruby>く</button>' +
      '<button class="btn small" data-act="toggle-a" data-id="' + q.id + '" aria-expanded="false">👀 <ruby>模範回答<rt>もはんかいとう</rt></ruby>を<ruby>見<rt>み</rt></ruby>る</button></div>' +
      '<div class="answer" id="ans-' + q.id + '" hidden><h4>✅ <ruby>模範回答<rt>もはんかいとう</rt></ruby></h4>' +
      '<div class="atext">' + rb(q.a) + "</div>" + '<div class="en">' + esc(q.aEn) + "</div>" +
      '<div class="actions"><button class="btn sec small" data-act="speak-a" data-id="' + q.id + '">🔊 <ruby>答<rt>こた</rt></ruby>えを<ruby>聞<rt>き</rt></ruby>く</button></div>' +
      '<ul class="tips">' + tips + "</ul></div></article>";
  }
  function toggleAns(id, force) {
    var box = $("#ans-" + id); if (!box) return;
    var open = force === undefined ? box.hidden : force;
    box.hidden = !open;
    var b = $('[data-act="toggle-a"][data-id="' + id + '"]');
    if (b) { b.setAttribute("aria-expanded", open ? "true" : "false"); b.innerHTML = open ? "🙈 <ruby>答<rt>こた</rt></ruby>えをかくす" : "👀 <ruby>模範回答<rt>もはんかいとう</rt></ruby>を<ruby>見<rt>み</rt></ruby>る"; }
  }
  $("#view-list").addEventListener("click", function (e) {
    var t = e.target.closest("[data-act]"); if (!t) return;
    var act = t.getAttribute("data-act"), id = t.getAttribute("data-id");
    if (act === "cat") { listCat = t.getAttribute("data-cat"); renderList(); }
    else if (act === "toggle-a") toggleAns(id);
    else if (act === "speak-q") speak(plain(qById(id).q), { rate: speechRate() });
    else if (act === "speak-a") speak(plain(qById(id).a), { rate: speechRate() });
    else if (act === "open-all") $$(".qcard").forEach(function (c) { toggleAns(c.getAttribute("data-id"), true); });
    else if (act === "close-all") $$(".qcard").forEach(function (c) { toggleAns(c.getAttribute("data-id"), false); });
  });
  function speechRate() { var o = store.get("sim", {}); return o.rate || 0.9; }

  /* =====================================================
     2. 面接シミュレーション
  ===================================================== */
  var sim = { active: false };
  var S = null;   // session
  var media = { stream: null, hasVideo: false, hasAudio: false, note: "" };

  var EVAL_ITEMS = [
    { k: "voice", name: "{声|こえ}の{大|おお}きさ", q: "{大|おお}きな{声|こえ}で、はっきり{話|はな}せましたか。", en: "Did you speak loudly and clearly?",
      adv: "もっと{大|おお}きな{声|こえ}で、ゆっくり{話|はな}しましょう。Zoomでは{声|こえ}が{小|ちい}さく{聞|き}こえます。", advEn: "Speak louder and more slowly. Voices sound quieter on Zoom." },
    { k: "gaze", name: "{目線|めせん}（カメラ）", q: "カメラを{見|み}て{話|はな}せましたか。", en: "Did you look at the camera while speaking?",
      adv: "{話|はな}すときはカメラのレンズを{見|み}ましょう。{画面|がめん}の{相手|あいて}を{見|み}ると、{下|した}を{見|み}ているように{見|み}えます。", advEn: "Look at the camera lens when you speak. Looking at the person on screen makes you look downward." },
    { k: "ketsuron", name: "{結論|けつろん}から{話|はな}す", q: "{最初|さいしょ}に{結論|けつろん}を{言|い}えましたか。（{結論|けつろん}→{理由|りゆう}→{例|れい}）", en: "Did you state your conclusion first? (conclusion → reason → example)",
      adv: "「〜です。{理由|りゆう}は〜からです」と、{最初|さいしょ}に{結論|けつろん}を{言|い}いましょう。", advEn: "Start with the conclusion: “It is X. The reason is Y.”" },
    { k: "keigo", name: "{敬語|けいご}", q: "{丁寧|ていねい}な{言葉|ことば}（です・ます、{御社|おんしゃ}、{申|もう}します）を{使|つか}えましたか。", en: "Did you use polite words (desu/masu, onsha, mōshimasu)?",
      adv: "「{御社|おんしゃ}」「〜と{申|もう}します」「〜ていただけませんか」を{使|つか}ってみましょう。", advEn: "Try using onsha, 〜to mōshimasu, and 〜te itadakemasen ka." }
  ];

  function renderSetup() {
    var o = store.get("sim", { count: 5, order: "random", time: 60, greet: true, speech: true, rate: 0.9, auto: true, cam: true, rec: true, cats: [] });
    if (!o.cats || !o.cats.length) o.cats = CATS.map(function (c) { return c.id; });
    function radio(name, val, label, cur) { return '<label class="opt"><input type="radio" name="' + name + '" value="' + val + '"' + (String(cur) === String(val) ? " checked" : "") + "><span>" + label + "</span></label>"; }
    var secure = window.isSecureContext !== false;
    var html = '<div class="card"><h2>🎥 <ruby>面接<rt>めんせつ</rt></ruby>シミュレーション</h2>' +
      "<p>Zoom{面接|めんせつ}の{練習|れんしゅう}をします。{面接官|めんせつかん}が{質問|しつもん}するので、{声|こえ}に{出|だ}して{答|こた}えてください。".replace(/\{([^|}]+)\|([^}]+)\}/g, "<ruby>$1<rt>$2</rt></ruby>") + "</p>" +
      '<p class="en">The interviewer asks questions out loud. Answer aloud, then compare with the model answer.</p>' +
      (secure ? "" : '<div class="note err-note">⚠ このページは <b>https://</b> ではないので、カメラとマイクが使えないかもしれません。 The camera and microphone may not work because this page is not on HTTPS.</div>') +
      "</div>" +
      '<form id="setup" class="setup-grid" onsubmit="return false">' +
      '<div class="card"><h3>📝 <ruby>質問<rt>しつもん</rt></ruby>の<ruby>設定<rt>せってい</rt></ruby></h3>' +
      '<div class="field"><span class="flabel"><ruby>質問<rt>しつもん</rt></ruby>の<ruby>数<rt>かず</rt></ruby> <span class="en">Number of questions</span></span><div class="opts">' +
      [3, 5, 8, 10, 15].map(function (n) { return radio("count", n, n + "もん", o.count); }).join("") + "</div></div>" +
      '<div class="field"><span class="flabel"><ruby>順番<rt>じゅんばん</rt></ruby> <span class="en">Order</span></span><div class="opts">' +
      radio("order", "random", "🔀 ランダム", o.order) + radio("order", "ordered", "🔢 <ruby>順番<rt>じゅんばん</rt></ruby>どおり", o.order) + "</div></div>" +
      '<div class="field"><label class="check"><input type="checkbox" name="greet"' + (o.greet ? " checked" : "") + "><span><ruby>最初<rt>さいしょ</rt></ruby>と<ruby>最後<rt>さいご</rt></ruby>に、あいさつの<ruby>質問<rt>しつもん</rt></ruby>を<ruby>入<rt>い</rt></ruby>れる<br>" + en("Always start with the audio check and end with the closing greeting") + "</span></label></div>" +
      '<div class="field"><span class="flabel"><ruby>出題範囲<rt>しゅつだいはんい</rt></ruby> <span class="en">Categories</span></span><div class="opts">' +
      CATS.map(function (c) { return '<label class="opt"><input type="checkbox" name="cat" value="' + c.id + '"' + (o.cats.indexOf(c.id) >= 0 ? " checked" : "") + "><span>" + c.icon + " " + rb(c.name) + "</span></label>"; }).join("") + "</div></div></div>" +

      '<div class="card"><h3>⏱ <ruby>答<rt>こた</rt></ruby>えかたの<ruby>設定<rt>せってい</rt></ruby></h3>' +
      '<div class="field"><span class="flabel"><ruby>答<rt>こた</rt></ruby>える<ruby>時間<rt>じかん</rt></ruby> <span class="en">Answer time</span></span><div class="opts">' +
      [30, 60, 90].map(function (n) { return radio("time", n, n + "<ruby>秒<rt>びょう</rt></ruby>", o.time); }).join("") + "</div></div>" +
      '<div class="field"><span class="flabel"><ruby>答<rt>こた</rt></ruby>えのスタート <span class="en">Start of answer time</span></span><div class="opts">' +
      radio("auto", "1", "<ruby>質問<rt>しつもん</rt></ruby>のあと、すぐ", o.auto ? 1 : 0) + radio("auto", "0", "ボタンを<ruby>押<rt>お</rt></ruby>したら", o.auto ? 1 : 0) + "</div></div>" +
      '<div class="field"><label class="check"><input type="checkbox" name="speech"' + (o.speech ? " checked" : "") + "><span>🔊 <ruby>面接官<rt>めんせつかん</rt></ruby>が<ruby>声<rt>こえ</rt></ruby>で<ruby>質問<rt>しつもん</rt></ruby>する<br>" + en("The interviewer reads the question aloud") + "</span></label>" +
      '<div class="opts" style="margin-top:4px">' + radio("rate", "0.75", "ゆっくり", o.rate) + radio("rate", "0.9", "ふつう", o.rate) + radio("rate", "1.05", "はやい", o.rate) + "</div>" +
      (hasTTS ? "" : '<div class="note">このブラウザでは音声が使えません。<span class="en"> Speech is not supported; only text will be shown.</span></div>') + "</div>" +
      '<div class="field"><label class="check"><input type="checkbox" name="cam"' + (o.cam ? " checked" : "") + "><span>📷 カメラを<ruby>使<rt>つか</rt></ruby>う（<ruby>自分<rt>じぶん</rt></ruby>の<ruby>顔<rt>かお</rt></ruby>を<ruby>見<rt>み</rt></ruby>る）<br>" + en("Use the camera (self-view)") + "</span></label></div>" +
      '<div class="field"><label class="check"><input type="checkbox" name="rec"' + (o.rec ? " checked" : "") + "><span>⏺ <ruby>答<rt>こた</rt></ruby>えを<ruby>録画<rt>ろくが</rt></ruby>する（あとで<ruby>見<rt>み</rt></ruby>られます）<br>" + en("Record each answer (stays in your browser; you can play or download it)") + "</span></label></div>" +
      "</div></form>" +
      '<div class="start-row"><button class="btn green big" id="start-btn">▶ <ruby>面接<rt>めんせつ</rt></ruby>をはじめる <span class="en" style="color:#e6ffe9">Start</span></button></div>' +
      '<div class="note">💡 <ruby>面接<rt>めんせつ</rt></ruby>の<ruby>前<rt>まえ</rt></ruby>に「Zoomマナー」も<ruby>見<rt>み</rt></ruby>ましょう。ブラウザが<b>「カメラとマイクを<ruby>使<rt>つか</rt></ruby>いますか？」</b>と<ruby>聞<rt>き</rt></ruby>いたら「<b>きょか</b>（Allow）」を<ruby>押<rt>お</rt></ruby>します。</div>';
    $("#view-sim").innerHTML = html;
    $("#start-btn").addEventListener("click", function () {
      var f = $("#setup");
      function val(n) { var e = f.querySelector('input[name="' + n + '"]:checked'); return e ? e.value : null; }
      var cats = $$('input[name="cat"]:checked', f).map(function (e) { return e.value; });
      if (!cats.length) { alert("出題範囲を1つ以上えらんでください。\nChoose at least one category."); return; }
      var opts = {
        count: parseInt(val("count"), 10), order: val("order"), time: parseInt(val("time"), 10),
        auto: val("auto") === "1", greet: f.greet.checked, speech: f.speech.checked, rate: parseFloat(val("rate")),
        cam: f.cam.checked, rec: f.rec.checked, cats: cats
      };
      store.set("sim", opts);
      startSession(opts);
    });
  }

  function buildQueue(o) {
    var pool = Q.filter(function (q) { return o.cats.indexOf(q.cat) >= 0; });
    var out = [];
    if (o.greet) {
      var open = qById("q01");
      var closers = Q.filter(function (q) { return q.cat === "exit"; });
      var closer = closers[Math.floor(Math.random() * closers.length)];
      var mid = pool.filter(function (q) { return q !== open && q.cat !== "exit"; });
      var n = Math.max(0, o.count - 2);
      mid = o.order === "random" ? shuffle(mid).slice(0, n) : mid.slice(0, n);
      if (o.order === "random") mid.sort(function (a, b) { return Q.indexOf(a) - Q.indexOf(b); }); /* 自己紹介→志望動機…の自然な流れに */
      out = [open].concat(mid, [closer]);
    } else {
      out = o.order === "random" ? shuffle(pool).slice(0, o.count) : pool.slice(0, o.count);
    }
    return out;
  }

  /* ----- media ----- */
  function getMedia(wantVideo, wantAudio) {
    media = { stream: null, hasVideo: false, hasAudio: false, note: "" };
    if (!wantVideo && !wantAudio) return Promise.resolve(media);
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      media.note = "このブラウザ（またはhttpのページ）ではカメラ・マイクが使えません。 Camera/microphone is not available here (HTTPS is required).";
      return Promise.resolve(media);
    }
    function gum(c) { return navigator.mediaDevices.getUserMedia(c); }
    var vc = wantVideo ? { facingMode: "user", width: { ideal: 1280 }, height: { ideal: 720 } } : false;
    return gum({ video: vc, audio: wantAudio })
      .catch(function () { return wantVideo && wantAudio ? gum({ video: vc, audio: false }) : Promise.reject(); })
      .catch(function () { return wantAudio ? gum({ video: false, audio: true }) : Promise.reject(); })
      .then(function (s) {
        media.stream = s; media.hasVideo = s.getVideoTracks().length > 0; media.hasAudio = s.getAudioTracks().length > 0;
        if (wantVideo && !media.hasVideo) media.note = "カメラは使えませんでした。 Camera not available.";
        if (wantAudio && !media.hasAudio) media.note = (media.note ? media.note + " " : "") + "マイクが使えないので、録画はできません。 No microphone, so recording is off.";
        return media;
      })
      .catch(function () {
        media.note = "カメラ・マイクの許可がありません（または機器がありません）。かわりに、声に出して練習してください。 No camera/mic permission or device. Please practice aloud without video.";
        return media;
      });
  }
  function stopMedia() {
    if (media.stream) { media.stream.getTracks().forEach(function (t) { t.stop(); }); }
    media = { stream: null, hasVideo: false, hasAudio: false, note: "" };
  }
  function pickMime(videoToo) {
    if (!window.MediaRecorder) return null;
    var list = videoToo ?
      ["video/webm;codecs=vp9,opus", "video/webm;codecs=vp8,opus", "video/webm", "video/mp4"] :
      ["audio/webm;codecs=opus", "audio/webm", "audio/mp4"];
    for (var i = 0; i < list.length; i++) { try { if (MediaRecorder.isTypeSupported(list[i])) return list[i]; } catch (e) {} }
    return "";
  }

  /* ----- session ----- */
  function startSession(o) {
    var btn = $("#start-btn"); if (btn) { btn.disabled = true; }
    getMedia(o.cam, o.rec).then(function (m) {
      S = { o: o, queue: buildQueue(o), idx: 0, results: [], phase: "", token: 0, timerId: null, recorder: null, chunks: [], t0: 0 };
      sim.active = true;
      var canRec = o.rec && m.hasAudio && !!window.MediaRecorder;
      S.canRec = canRec;
      S.recNote = "";
      if (o.rec && !canRec) S.recNote = !window.MediaRecorder ? "このブラウザでは録画ができません。 Recording is not supported in this browser." : "録画はできません（マイクの許可がありません）。 Recording is off (no microphone permission).";
      renderRoom(m);
      nextQuestion(0);
      setTimeout(function () { var z = $(".zoom"); if (z) window.scrollTo(0, Math.max(0, window.pageYOffset + z.getBoundingClientRect().top - 8)); }, 50);
    });
  }

  function renderRoom(m) {
    var o = S.o;
    var avatar = '<svg viewBox="0 0 200 220" role="img" aria-label="面接官"><defs><linearGradient id="sk" x1="0" x2="1"><stop offset="0" stop-color="#f6d3b3"/><stop offset="1" stop-color="#eebf99"/></linearGradient></defs>' +
      '<path d="M20 220 C20 160 60 140 100 140 C140 140 180 160 180 220 Z" fill="#26384f"/><path d="M82 140 L100 175 L118 140 Z" fill="#fff"/><path d="M96 150 L104 150 L107 200 L100 208 L93 200 Z" fill="#c0392b"/>' +
      '<rect x="88" y="118" width="24" height="26" rx="8" fill="url(#sk)"/><ellipse cx="100" cy="85" rx="38" ry="44" fill="url(#sk)"/>' +
      '<path d="M60 80 C58 40 90 36 100 36 C125 36 144 52 140 80 C132 62 120 56 100 56 C80 56 68 62 60 80Z" fill="#2b2118"/>' +
      '<circle cx="86" cy="88" r="4" fill="#2b2118"/><circle cx="114" cy="88" r="4" fill="#2b2118"/><path d="M88 108 Q100 118 112 108" stroke="#a5523b" stroke-width="3.5" fill="none" stroke-linecap="round"/></svg>';
    var camMsg = "";
    var html = '<div class="zoom"><div class="zoom-top"><span><span class="lock">🔒</span> さくら<ruby>商事<rt>しょうじ</rt></ruby>（<ruby>株<rt>かぶ</rt></ruby>）　<ruby>採用<rt>さいよう</rt></ruby><ruby>面接<rt>めんせつ</rt></ruby>（れんしゅう）</span><span><span class="ttop" id="ttop" hidden></span> <span class="qcount" id="qcount"></span></span></div>' +
      '<div class="stage"><div class="tile tile-int" id="tile-int">' + avatar + '<span class="nametag">たなか <ruby>面接官<rt>めんせつかん</rt></ruby></span><div class="waves"><i></i><i></i><i></i><i></i></div></div>' +
      '<div class="tile tile-me" id="tile-me"><video id="self" autoplay muted playsinline></video>' +
      '<div class="nocam" id="nocam" hidden><div style="font-size:2em">📷</div><div id="nocam-msg"></div></div>' +
      '<span class="nametag">あなた</span><span class="rec-badge" id="rec-badge">REC</span></div></div>' +
      '<div class="caption" id="caption"></div>' +
      '<div class="toolbar"><button class="tbtn" id="cam-toggle" type="button">📷 カメラ</button><button class="tbtn" id="re-ask" type="button">🔁 もう<ruby>一度<rt>いちど</rt></ruby></button><button class="tbtn leave" id="leave" type="button">✖ <ruby>退出<rt>たいしゅつ</rt></ruby></button></div>' +
      '<div class="panel" id="panel"></div></div>';
    $("#view-sim").innerHTML = html;
    var v = $("#self");
    if (m.stream && m.hasVideo) { v.srcObject = m.stream; var p = v.play && v.play(); if (p && p.catch) p.catch(function () {}); }
    else {
      $("#tile-me").classList.add("cam-off"); $("#nocam").hidden = false;
      $("#nocam-msg").innerHTML = o.cam ? "カメラなし<br>" + en("No camera") : "カメラはオフです<br>" + en("Camera is off");
    }
    var notes = [m.note, S.recNote].filter(Boolean);
    if (notes.length) $("#panel").setAttribute("data-note", notes.join(" "));
    $("#cam-toggle").addEventListener("click", function () {
      if (!media.stream || !media.hasVideo) return;
      var t = media.stream.getVideoTracks()[0]; t.enabled = !t.enabled;
      $("#tile-me").classList.toggle("cam-off", !t.enabled);
      $("#nocam").hidden = t.enabled; $("#nocam-msg").innerHTML = "カメラはオフです";
    });
    $("#re-ask").addEventListener("click", function () { if (S.phase === "asking" || S.phase === "answering") { abortAnswer(); askQuestion(); } });
    $("#leave").addEventListener("click", function () {
      if (confirm("面接をやめますか？\nLeave the interview?")) endSession(false);
    });
  }

  function cur() { return S.queue[S.idx]; }
  function setCaption(q, who) {
    $("#caption").innerHTML = '<span class="who">' + esc(who || "たなか面接官") + "</span>" + rb(q.q) + '<span class="en">' + esc(q.qEn) + "</span>";
  }
  function setPanel(html) { $("#panel").innerHTML = html; }
  function noteHtml() { var n = $("#panel") && $("#panel").getAttribute("data-note"); return n ? '<div class="note">' + esc(n) + "</div>" : ""; }

  function nextQuestion(i) {
    S.idx = i; S.results[i] = S.results[i] || { qid: S.queue[i].id, eval: {}, used: 0, rec: null };
    $("#qcount").innerHTML = "<ruby>質問<rt>しつもん</rt></ruby> " + (i + 1) + " / " + S.queue.length;
    askQuestion();
  }

  function setSpeaking(on) { var t = $("#tile-int"); if (t) t.classList.toggle("speaking", !!on); }

  function askQuestion() {
    var q = cur(); S.phase = "asking"; var tk = ++S.token;
    clearInterval(S.timerId); $("#ttop").hidden = true;
    setCaption(q);
    var first = S.idx === 0 ? noteHtml() : "";
    setPanel(first + '<p class="status">🎧 <ruby>面接官<rt>めんせつかん</rt></ruby>が<ruby>質問<rt>しつもん</rt></ruby>しています…<br>' + en("The interviewer is asking…") + "</p>" +
      '<div class="row-c"><button class="btn sec" id="skip-ask" type="button">⏩ すぐ<ruby>答<rt>こた</rt></ruby>える</button></div>');
    $("#skip-ask").addEventListener("click", function () { if (S.phase === "asking") { stopSpeech(); setSpeaking(false); readyToAnswer(tk); } });
    var after = function () { if (S.token === tk && S.phase === "asking") readyToAnswer(tk); };
    if (S.o.speech) speak(plain(q.q), { rate: S.o.rate, onstate: setSpeaking }, after);
    else setTimeout(after, 600);
  }

  function readyToAnswer(tk) {
    if (S.token !== tk) return;
    setSpeaking(false);
    if (S.o.auto) beginAnswer();
    else {
      S.phase = "ready";
      setPanel('<p class="status">🙋 じゅんびができたら、ボタンを<ruby>押<rt>お</rt></ruby>してください。<br>' + en("Press the button when you are ready.") + "</p>" +
        '<div class="row-c"><button class="btn green big" id="go-ans" type="button">🎤 <ruby>答<rt>こた</rt></ruby>えはじめる</button></div>');
      $("#go-ans").addEventListener("click", beginAnswer);
    }
  }

  function beginAnswer() {
    var tk = ++S.token; S.phase = "answering";
    var limit = S.o.time, t0 = Date.now(), warned = false;
    S.t0 = t0;
    setPanel('<div class="timer-box"><div class="status">🎤 <ruby>答<rt>こた</rt></ruby>えてください <span class="en">Please answer</span></div>' +
      '<div class="timer-num" id="tnum">' + fmt(limit) + '</div><div class="bar" id="tbar"><i id="tfill"></i></div>' +
      '<p class="en" style="margin:0 0 6px">結論 → 理由 → 例 (Conclusion → reason → example)</p>' +
      '<div class="row-c"><button class="btn green big" id="done-btn" type="button">✅ <ruby>答<rt>こた</rt></ruby>えました</button></div></div>');
    $("#done-btn").addEventListener("click", function () { finishAnswer(); });
    startRecording();
    S.timerId = setInterval(function () {
      if (S.token !== tk) { clearInterval(S.timerId); return; }
      var left = limit - (Date.now() - t0) / 1000;
      $("#tnum").textContent = fmt(left);
      var tt = $("#ttop"); tt.hidden = false; tt.textContent = "⏱ " + fmt(left); tt.classList.toggle("warn", left <= 10);
      $("#tfill").style.width = Math.max(0, left / limit * 100) + "%";
      var w = left <= 10;
      $("#tnum").classList.toggle("warn", w); $("#tbar").classList.toggle("warn", w);
      if (w && !warned) { warned = true; beep(660, 120); }
      if (left <= 0) { beep(990, 400); finishAnswer(); }
    }, 200);
  }

  function startRecording() {
    S.chunks = []; S.recorder = null; $("#rec-badge").classList.remove("on");
    if (!S.canRec || !media.stream) return;
    try {
      var videoToo = media.hasVideo;
      var mime = pickMime(videoToo);
      var stream = media.stream;
      if (!videoToo) { /* 音声のみ */ }
      var r = mime ? new MediaRecorder(stream, { mimeType: mime }) : new MediaRecorder(stream);
      S.recMime = r.mimeType || mime || (videoToo ? "video/webm" : "audio/webm");
      r.ondataavailable = function (e) { if (e.data && e.data.size) S.chunks.push(e.data); };
      r.start(); S.recorder = r; $("#rec-badge").classList.add("on");
    } catch (e) { S.recorder = null; }
  }
  function stopRecording(cb) {
    var r = S.recorder; S.recorder = null;
    var badge = $("#rec-badge"); if (badge) badge.classList.remove("on");
    if (!r || r.state === "inactive") { cb(null); return; }
    var guard = setTimeout(function () { cb(null); }, 3000);
    r.onstop = function () {
      clearTimeout(guard);
      if (!S.chunks.length) { cb(null); return; }
      var blob = new Blob(S.chunks, { type: S.recMime });
      var ext = /mp4/.test(S.recMime) ? "mp4" : "webm";
      cb({ url: URL.createObjectURL(blob), ext: ext, video: media.hasVideo, size: blob.size });
    };
    try { r.stop(); } catch (e) { clearTimeout(guard); cb(null); }
  }

  function abortAnswer() {
    stopSpeech(); setSpeaking(false); clearInterval(S.timerId); S.token++;
    var r = S.recorder; S.recorder = null;
    if (r && r.state !== "inactive") { r.onstop = null; try { r.stop(); } catch (e) {} }
    var b = $("#rec-badge"); if (b) b.classList.remove("on");
  }

  function finishAnswer() {
    if (S.phase !== "answering") return;
    S.phase = "review"; S.token++;
    clearInterval(S.timerId);
    var res = S.results[S.idx];
    res.used = Math.min(S.o.time, Math.round((Date.now() - S.t0) / 1000));
    setPanel('<p class="status">⏳ しばらくおまちください…</p>');
    stopRecording(function (rec) { res.rec = rec; renderReview(); });
  }

  function renderReview() {
    var q = cur(), res = S.results[S.idx];
    var last = S.idx === S.queue.length - 1;
    var recHtml = "";
    if (res.rec) {
      recHtml = '<div class="rec-box"><h3>⏺ あなたの<ruby>答<rt>こた</rt></ruby>え（<ruby>録画<rt>ろくが</rt></ruby>）</h3><video controls playsinline src="' + res.rec.url + '"></video>' +
        '<div class="row-c" style="justify-content:flex-start"><a class="btn sec small" download="answer-' + (S.idx + 1) + "-" + q.id + "." + res.rec.ext + '" href="' + res.rec.url + '">⬇ ダウンロード</a></div></div>';
    } else if (S.o.rec) {
      recHtml = '<div class="note">この<ruby>答<rt>こた</rt></ruby>えの<ruby>録画<rt>ろくが</rt></ruby>はありません。' + en("No recording for this answer.") + "</div>";
    }
    var tips = q.tips.map(function (t) { return "<li>" + rb(t.ja) + en(t.en) + "</li>"; }).join("");
    var evals = EVAL_ITEMS.map(function (it) {
      var cur = res.eval[it.k] || 0;
      return '<div class="eval-item" data-k="' + it.k + '"><div class="ename"><b>' + rb(it.name) + "</b>：" + rb(it.q) + "<br>" + en(it.en) + "</div>" +
        '<div class="rate" role="group">' +
        [[3, "◎ できた"], [2, "△ もう<ruby>少<rt>すこ</rt></ruby>し"], [1, "× むずかしい"]].map(function (r) {
          return '<button type="button" data-v="' + r[0] + '" class="' + (cur === r[0] ? "sel" : "") + '">' + r[1] + "</button>";
        }).join("") + "</div></div>";
    }).join("");
    setPanel('<div class="two-col"><div>' +
      '<h3>✅ <ruby>模範回答<rt>もはんかいとう</rt></ruby></h3><div class="answer" style="margin-top:0"><div class="atext">' + rb(q.a) + "</div>" + '<div class="en">' + esc(q.aEn) + "</div>" +
      '<div class="actions"><button class="btn sec small" id="speak-model" type="button">🔊 <ruby>聞<rt>き</rt></ruby>く</button></div>' +
      '<ul class="tips">' + tips + "</ul></div></div>" +
      "<div>" + recHtml + '<p class="en" style="margin:4px 0">⏱ ' + res.used + "s / " + S.o.time + "s</p>" +
      '<h3 style="margin-top:12px">📋 <ruby>自己<rt>じこ</rt></ruby><ruby>評価<rt>ひょうか</rt></ruby> <span class="en">Self-evaluation</span></h3><div class="eval">' + evals + "</div></div></div>" +
      '<div class="row-c" style="margin-top:14px"><button class="btn sec" id="retry-q" type="button">🔁 もう<ruby>一度<rt>いちど</rt></ruby>この<ruby>質問<rt>しつもん</rt></ruby></button>' +
      '<button class="btn green big" id="next-q" type="button">' + (last ? "📊 <ruby>結果<rt>けっか</rt></ruby>を<ruby>見<rt>み</rt></ruby>る" : "➡ <ruby>次<rt>つぎ</rt></ruby>の<ruby>質問<rt>しつもん</rt></ruby>へ") + "</button></div>");
    $("#speak-model").addEventListener("click", function () { speak(plain(q.a), { rate: S.o.rate }); });
    $("#panel").onclick = function (e) {
      var b = e.target.closest(".rate button"); if (!b) return;
      var k = b.closest(".eval-item").getAttribute("data-k");
      res.eval[k] = parseInt(b.getAttribute("data-v"), 10);
      $$("button", b.parentNode).forEach(function (x) { x.classList.toggle("sel", x === b); });
    };
    $("#retry-q").addEventListener("click", function () { stopSpeech(); askQuestion(); });
    $("#next-q").addEventListener("click", function () {
      stopSpeech();
      var missing = EVAL_ITEMS.some(function (it) { return !res.eval[it.k]; });
      if (missing && !confirm("自己評価がまだです。このまま進みますか？\nYou haven't finished the self-evaluation. Continue anyway?")) return;
      if (last) renderSummary(); else nextQuestion(S.idx + 1);
    });
    $("#ttop").hidden = true;
  }

  function endSession(silent) {
    if (S) { abortAnswer(); }
    stopSpeech(); stopMedia();
    if (S && S.results) S.results.forEach(function (r) { if (r && r.rec) { try { URL.revokeObjectURL(r.rec.url); } catch (e) {} } });
    sim.active = false; S = null;
    if (!silent) renderSetup();
  }

  function renderSummary() {
    abortAnswer(); stopSpeech();
    /* カメラはここで止める（録画は残る） */
    if (media.stream) { media.stream.getTracks().forEach(function (t) { t.stop(); }); }
    var n = S.queue.length;
    var avgs = EVAL_ITEMS.map(function (it) {
      var sum = 0, c = 0;
      S.results.forEach(function (r) { if (r && r.eval[it.k]) { sum += r.eval[it.k]; c++; } });
      return { it: it, avg: c ? sum / c : 0, c: c };
    });
    var rated = avgs.filter(function (a) { return a.c; });
    var total = rated.length ? rated.reduce(function (s, a) { return s + a.avg; }, 0) / rated.length : 0;
    var stars = total ? Math.round(total / 3 * 5) : 0;
    var msg = !total ? "<ruby>自己評価<rt>じこひょうか</rt></ruby>をすると、ここに<ruby>結果<rt>けっか</rt></ruby>が<ruby>出<rt>で</rt></ruby>ます。" :
      total >= 2.6 ? "すばらしい！ とてもよくできました。 Excellent!" : total >= 2 ? "よくできました。あと<ruby>少<rt>すこ</rt></ruby>しです。 Good job. Almost there." : "だいじょうぶ。もう<ruby>一度<rt>いちど</rt></ruby>、<ruby>練習<rt>れんしゅう</rt></ruby>しましょう。 Keep practicing!";
    var bars = avgs.map(function (a) {
      var pct = a.c ? Math.round(a.avg / 3 * 100) : 0, cls = a.avg >= 2.5 ? "" : a.avg >= 1.8 ? "mid" : "low";
      return '<div class="score-row"><b>' + rb(a.it.name) + '</b><div class="meter"><i class="' + cls + '" style="width:' + pct + '%"></i></div><span>' + (a.c ? a.avg.toFixed(1) : "-") + "</span></div>";
    }).join("");
    var weak = rated.filter(function (a) { return a.avg < 2.5; }).sort(function (x, y) { return x.avg - y.avg; });
    var adv = weak.length ? weak.map(function (a) { return "<li><b>" + rb(a.it.name) + "：</b>" + rb(a.it.adv) + "<br>" + en(a.it.advEn) + "</li>"; }).join("") :
      (rated.length ? "<li>どの<ruby>項目<rt>こうもく</rt></ruby>もよくできています！ <span class='en'>All items look good!</span></li>" : "");
    function mark(v) { return v ? '<span class="mark' + v + '">' + (v === 3 ? "◎" : v === 2 ? "△" : "×") + "</span>" : "-"; }
    var rows = S.queue.map(function (q, i) {
      var r = S.results[i] || { eval: {} };
      var rec = r.rec ? '<details class="rec-d"><summary>' + "<ruby>録画<rt>ろくが</rt></ruby>" + '</summary><video controls playsinline src="' + r.rec.url + '"></video><br><a class="btn sec small" download="answer-' + (i + 1) + "-" + q.id + "." + r.rec.ext + '" href="' + r.rec.url + '">⬇</a></details>' : "";
      return "<tr><td>" + (i + 1) + '</td><td class="ql">' + rb(q.q) + rec + "</td>" +
        EVAL_ITEMS.map(function (it) { return "<td>" + mark(r.eval[it.k]) + "</td>"; }).join("") + "<td>" + (r.used || 0) + "s</td></tr>";
    }).join("");
    var html = '<div class="card"><h2>📊 <ruby>面接<rt>めんせつ</rt></ruby>のけっか <span class="en">Session summary</span></h2>' +
      '<p style="font-size:1.4rem;margin:.2em 0">' + "★".repeat(stars) + '<span style="color:#cbd5e1">' + "★".repeat(5 - stars) + "</span></p><p>" + msg + "</p>" +
      "<p>" + n + "<ruby>問<rt>もん</rt></ruby>れんしゅうしました。 " + en(n + " questions practiced") + "</p>" + bars + "</div>" +
      (adv ? '<div class="card"><h3>💡 つぎの<ruby>目標<rt>もくひょう</rt></ruby> <span class="en">Next goals</span></h3><ul class="advice">' + adv + "</ul></div>" : "") +
      '<div class="card"><h3>📝 <ruby>質問<rt>しつもん</rt></ruby>ごとのきろく</h3><div class="table-wrap"><table class="sum"><thead><tr><th>#</th><th><ruby>質問<rt>しつもん</rt></ruby></th>' +
      EVAL_ITEMS.map(function (it) { return "<th>" + rb(it.name) + "</th>"; }).join("") + "<th><ruby>時間<rt>じかん</rt></ruby></th></tr></thead><tbody>" + rows + "</tbody></table></div>" +
      '<p class="en">◎ = done well / △ = a little more / × = difficult</p></div>' +
      '<div class="row-c no-print"><button class="btn green big" id="again" type="button">🔁 もう<ruby>一度<rt>いちど</rt></ruby>れんしゅう</button><button class="btn sec" id="print" type="button">🖨 いんさつ</button><button class="btn sec" id="to-list" type="button">📖 <ruby>一覧<rt>いちらん</rt></ruby>で<ruby>復習<rt>ふくしゅう</rt></ruby></button></div>';
    $("#view-sim").innerHTML = html;
    window.scrollTo(0, 0);
    $("#again").addEventListener("click", function () { endSession(false); });
    $("#print").addEventListener("click", function () { window.print(); });
    $("#to-list").addEventListener("click", function () { sim.active = false; show("list"); });
  }

  /* =====================================================
     3. Zoomマナー
  ===================================================== */
  var camCheck = { stream: null };
  function stopCamCheck() { if (camCheck.stream) { camCheck.stream.getTracks().forEach(function (t) { t.stop(); }); camCheck.stream = null; } }
  function renderManner() {
    var checked = store.get("manner", {});
    var total = 0, done = 0;
    var html = '<div class="card"><h2>✅ Zoom<ruby>面接<rt>めんせつ</rt></ruby>のマナー <span class="en">Zoom interview manners</span></h2>' +
      "<p>できたら、チェックを<ruby>入<rt>い</rt></ruby>れましょう。（チェックはこのブラウザに<ruby>保存<rt>ほぞん</rt></ruby>されます）</p><p class=\"en\">Tick each item when done. Your checks are saved in this browser.</p>" +
      '<p class="progress-line" id="mprog"></p></div>';
    MANNERS.forEach(function (sec) {
      html += '<div class="card"><h3>' + sec.icon + " " + rb(sec.title) + " " + en(sec.en) + '</h3><ul class="checklist">';
      sec.items.forEach(function (it, i) {
        var key = sec.id + "-" + i; total++; if (checked[key]) done++;
        html += '<li><label><input type="checkbox" data-key="' + key + '"' + (checked[key] ? " checked" : "") + "><div>" + rb(it.ja) + "<br>" + en(it.en) + "</div></label></li>";
      });
      html += "</ul>";
      if (sec.id === "during") {
        html += '<hr><h3>📷 カメラの<ruby>位置<rt>いち</rt></ruby>をチェック <span class="en">Check your camera framing</span></h3>' +
          '<p>カメラをオンにして、<ruby>顔<rt>かお</rt></ruby>を<ruby>点線<rt>てんせん</rt></ruby>の<ruby>中<rt>なか</rt></ruby>に<ruby>入<rt>い</rt></ruby>れます。<ruby>目<rt>め</rt></ruby>は<ruby>黄色<rt>きいろ</rt></ruby>の<ruby>線<rt>せん</rt></ruby>の<ruby>近<rt>ちか</rt></ruby>くに。</p>' +
          '<div class="row-c"><button class="btn sec" id="cam-on" type="button">📷 カメラをオン</button><button class="btn sec" id="cam-off" type="button" hidden>⏹ オフ</button></div>' +
          '<div class="cam-msg" id="cam-msg"></div><div class="cam-check" id="cam-box" hidden><video id="cam-v" autoplay muted playsinline></video>' +
          '<div class="guide"><div class="head"></div><div class="eyeline"></div><span style="left:8px;top:8px">カメラは<ruby>目<rt>め</rt></ruby>の<ruby>高<rt>たか</rt></ruby>さ</span><span style="left:8px;bottom:8px">かたまで<ruby>見<rt>み</rt></ruby>えるように</span></div></div>';
      }
      html += "</div>";
    });
    html += '<div class="card"><h3>📶 <ruby>通信<rt>つうしん</rt></ruby>トラブルのときの<ruby>言<rt>い</rt></ruby>い<ruby>方<rt>かた</rt></ruby> <span class="en">What to say when the connection has problems</span></h3>';
    PHRASES.forEach(function (p, i) {
      html += '<div class="phrase"><div>' + rb(p.ja) + "<br>" + en(p.en) + '</div><button class="btn sec small" data-speak="' + i + '" type="button">🔊</button></div>';
    });
    html += '<div class="note">💡 <ruby>黙<rt>だま</rt></ruby>ってしまうのはNG。<ruby>困<rt>こま</rt></ruby>ったら、すぐに<ruby>言<rt>い</rt></ruby>いましょう。 <span class="en">Do not stay silent. Speak up right away if there is a problem.</span></div></div>';
    $("#view-manner").innerHTML = html;
    updateProg(done, total);
  }
  function updateProg(done, total) {
    var el = $("#mprog"); if (el) el.innerHTML = "✔ " + done + " / " + total + " <span class='en'>done</span>";
  }
  $("#view-manner").addEventListener("change", function (e) {
    var t = e.target; if (!t.getAttribute || !t.getAttribute("data-key")) return;
    var c = store.get("manner", {}); c[t.getAttribute("data-key")] = t.checked; store.set("manner", c);
    var all = $$('#view-manner input[data-key]'); updateProg(all.filter(function (x) { return x.checked; }).length, all.length);
  });
  $("#view-manner").addEventListener("click", function (e) {
    var sp = e.target.closest("[data-speak]");
    if (sp) { speak(plain(PHRASES[parseInt(sp.getAttribute("data-speak"), 10)].ja), { rate: speechRate() }); return; }
    if (e.target.id === "cam-on") {
      var msg = $("#cam-msg");
      getMedia(true, false).then(function (m) {
        if (m.stream && m.hasVideo) {
          camCheck.stream = m.stream; media = { stream: null, hasVideo: false, hasAudio: false, note: "" };
          $("#cam-box").hidden = false; $("#cam-v").srcObject = m.stream; $("#cam-on").hidden = true; $("#cam-off").hidden = false; msg.innerHTML = "";
        } else msg.innerHTML = '<div class="note err-note">' + esc(m.note || "カメラが使えません。") + "</div>";
      });
    }
    if (e.target.id === "cam-off") { stopCamCheck(); $("#cam-box").hidden = true; $("#cam-on").hidden = false; $("#cam-off").hidden = true; }
  });

  /* ---------- init ---------- */
  applySettings();
  var start = (location.hash || "").replace("#", "");
  show(start === "sim" || start === "manner" ? start : "list");
  window.addEventListener("beforeunload", function () { stopMedia(); stopCamCheck(); });
})();
