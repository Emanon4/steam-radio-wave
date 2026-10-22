/* 蒸汽电波 VaporTech — 交互 + 三语 i18n（v2：抖音为主） */
(function () {
  "use strict";
  document.documentElement.classList.add("js");

  /* ---------------- i18n 词典 ---------------- */
  var I18N = {
    zh: {
      "a11y.skip": "跳到主要内容",
      "a11y.nav": "主导航", "a11y.menu": "菜单", "a11y.lang": "语言",
      "nav.about": "关于", "nav.content": "内容", "nav.works": "作品", "nav.brands": "合作", "nav.follow": "关注",
      "hero.eyebrow": "AI 创作内容厂牌",
      "hero.tagline": "AI 时代，你唯一的限制，也许只有想象力。",
      "hero.sub": "来，和我们一起玩点不一样的 AI。",
      "hero.cta1": "关注抖音", "hero.cta2": "看作品",
      "about.eyebrow": "关于这道电波",
      "about.title": "一道关于 AI 的电波",
      "about.body": "蒸汽电波 VaporTech 是一个聚焦 AI 创作的内容厂牌，主阵地在抖音。我们紧跟每一波 AI 热潮，把新工具拆开、玩透，再用蒸汽波的霓虹审美，做成好看又好懂的视频，也用它探索新的内容样式。",
      "stat.fansN": "112.9万", "stat.fans": "抖音粉丝",
      "stat.likesN": "1017.4万", "stat.likes": "总获赞",
      "stat.worksN": "65", "stat.works": "作品",
      "content.eyebrow": "一路追着热潮",
      "content.title": "AI 的每一波热潮，我们都在现场",
      "content.lead": "新工具一出来就拆开玩透，再用它探索新的内容样式。",
      "content.w1t": "DeepSeek 玩法",
      "content.w1d": "国产大模型出圈的第一时间，把它玩出各种花样。",
      "content.w2t": "OpenClaw 热潮",
      "content.w2d": "一个人用 AI 当导演，开一家动画公司。",
      "content.w2e": "MaxClaw 一人动画公司 · 26.8万",
      "content.w3t": "AIGC 视频和图像",
      "content.w3d": "AI 演技、AI 短剧、一镜到底，把脑洞变成影视级画面。",
      "content.w3e": "「这真的不是演员？」· 124.2万",
      "content.w4t": "Vibe coding",
      "content.w4d": "不会写代码也能做产品，修图 App、小游戏，说出来就能做出来。",
      "content.w4e": "用 AI 做修图 App · 76.0万",
      "content.w5t": "Agent",
      "content.w5d": "让 AI 替你干活：求职、开会、做汇报。",
      "content.w5e": "AI 帮你改简历 · 141.8万",
      "content.w6t": "下一站",
      "content.w6d": "Personal agent 横评，以及正在探索的数字人：在控制成本的前提下，玩出更多内容形式。",
      "works.eyebrow": "作品精选",
      "works.title": "挑几条抖音，先睹为快",
      "works.lead": "都是抖音上的热门作品，点开直达原视频。",
      "work.1": "看不懂的体检报告？AI 帮你读",
      "work.1v": "554.8万",
      "work.2": "投了上百份简历没回音？用 AI 破局",
      "work.2v": "141.8万",
      "work.3": "这真的不是演员？AI 有了演技",
      "work.3v": "124.2万",
      "work.4": "旅拍回来，顺手用 AI 做了个修图 App",
      "work.4v": "76.0万",
      "work.5": "一个人开动画公司，用 MaxClaw 当导演",
      "work.5v": "26.8万",
      "works.all": "在抖音看全部 65 个作品 →",
      "brands.eyebrow": "品牌合作",
      "brands.title": "把产品讲进一个真实场景",
      "brands.lead": "产品不当主角：一个真实痛点，一个 AI 解法，植入自然，流量也成立。",
      "brands.wall": "合作过的品牌",
      "brands.c1t": "痛点测评",
      "brands.c1d": "从一个生活或工作难题切入，产品是解题的工具。适合功能型产品。",
      "brands.c1e": "体检报告解读 · 554.8万",
      "brands.c2t": "AI 定制短片",
      "brands.c2d": "用 AI 影像做广告片级画面，成本和周期都低于实拍。",
      "brands.c2e": "「这真的不是演员？」· 124.2万",
      "brands.c3t": "系列栏目",
      "brands.c3d": "围绕一个产品做多期内容，从不同场景持续触达。",
      "brands.c3e": "豆包 Agent 办公系列",
      "brands.cta": "商务合作 · 微信 qianpai857",
      "follow.eyebrow": "接收信号",
      "follow.title": "锁定这道频率",
      "follow.body": "主阵地在抖音，搜「蒸汽电波」就能找到。小红书、B站也同步更新，商务合作加微信。",
      "follow.dy": "抖音", "follow.main": "主阵地", "follow.dyid": "抖音号",
      "follow.fans": "粉丝", "follow.likes": "赞",
      "follow.saves": "赞藏", "follow.xhsid": "小红书号",
      "xhs.fansN": "1.1万", "xhs.savesN": "6.8万",
      "follow.xhs": "小红书", "follow.bili": "哔哩哔哩",
      "follow.wx": "商务合作", "follow.wxsub": "微信 qianpai857 · 点击复制",
      "foot.copy": "© 2026 蒸汽电波 VaporTech · 用想象力构建 · 托管于 GitHub Pages",
      "foot.top": "回到顶部 ↑",
      "foot.music": "♪ 背景音乐 glaciære · CC BY 4.0",
      "bgm.play": "播放背景音乐", "bgm.pause": "暂停背景音乐",
      "_title": "蒸汽电波 VaporTech · AI 创作内容厂牌",
      "_copied": "已复制微信号", "_copyfail": "复制失败，请手动复制：qianpai857"
    },
    en: {
      "a11y.skip": "Skip to content",
      "a11y.nav": "Main navigation", "a11y.menu": "Menu", "a11y.lang": "Language",
      "nav.about": "About", "nav.content": "Content", "nav.works": "Works", "nav.brands": "Brands", "nav.follow": "Follow",
      "hero.eyebrow": "AI creative studio",
      "hero.tagline": "In the age of AI, your only limit might be your imagination.",
      "hero.sub": "Come play with AI, a little differently.",
      "hero.cta1": "Follow on Douyin", "hero.cta2": "See the works",
      "about.eyebrow": "About this signal",
      "about.title": "A signal tuned to AI",
      "about.body": "VaporTech is a content studio focused on AI creation, with Douyin as home base. We ride every wave of AI, take the new tools apart and play them to the limit, then turn them into vaporwave-neon videos that are easy on the eyes and easy to get, and use them to explore new forms of content.",
      "stat.fansN": "1.13M", "stat.fans": "Douyin fans",
      "stat.likesN": "10.17M", "stat.likes": "total likes",
      "stat.worksN": "65", "stat.works": "videos",
      "content.eyebrow": "Riding the waves",
      "content.title": "Every wave of AI, we were there",
      "content.lead": "New tools get taken apart the day they land, then put to work on new kinds of content.",
      "content.w1t": "DeepSeek",
      "content.w1d": "The moment China’s open model went viral, we found every way to play with it.",
      "content.w2t": "OpenClaw",
      "content.w2d": "One person, an AI director, and a whole animation studio.",
      "content.w2e": "MaxClaw one-person studio · 268K",
      "content.w3t": "AI video & images",
      "content.w3d": "AI acting, AI drama, one-take shots: wild ideas at film quality.",
      "content.w3e": "“Not an actor?” · 1.24M",
      "content.w4t": "Vibe coding",
      "content.w4d": "No code, still shipping: photo apps and mini-games, built by describing them.",
      "content.w4e": "An AI-built photo app · 760K",
      "content.w5t": "Agents",
      "content.w5d": "Let AI do the work: job hunting, meetings, reports.",
      "content.w5e": "AI fixes your résumé · 1.42M",
      "content.w6t": "Next stop",
      "content.w6d": "A head-to-head of personal agents, and digital humans in the works: more formats without more cost.",
      "works.eyebrow": "Selected works",
      "works.title": "A few Douyin picks",
      "works.lead": "All trending on Douyin. Tap any to watch the original.",
      "work.1": "Can’t read your medical report? Let AI explain it",
      "work.1v": "5.5M",
      "work.2": "Hundreds of applications, no replies? Break through with AI",
      "work.2v": "1.42M",
      "work.3": "Not an actor? AI that can act",
      "work.3v": "1.24M",
      "work.4": "Back from a trip, I built a photo-editing app with AI",
      "work.4v": "760K",
      "work.5": "A one-person animation studio, directed by MaxClaw",
      "work.5v": "268K",
      "works.all": "See all 65 videos on Douyin →",
      "brands.eyebrow": "Brand partners",
      "brands.title": "Put the product in a real moment",
      "brands.lead": "The product isn’t the star: one real pain point, one AI fix. The placement feels natural and the views still come.",
      "brands.wall": "Brands we’ve worked with",
      "brands.c1t": "Problem-first reviews",
      "brands.c1d": "Start from a real problem at home or at work; the product is how it gets solved. Best for feature-led products.",
      "brands.c1e": "Medical report explainer · 5.5M",
      "brands.c2t": "Custom AI films",
      "brands.c2d": "Commercial-grade visuals made with AI, faster and cheaper than a live shoot.",
      "brands.c2e": "“Not an actor?” · 1.24M",
      "brands.c3t": "Series",
      "brands.c3d": "Several episodes around one product, each from a different everyday scene.",
      "brands.c3e": "Doubao Agent at-work series",
      "brands.cta": "Business · WeChat qianpai857",
      "follow.eyebrow": "Tune in",
      "follow.title": "Lock onto the frequency",
      "follow.body": "Home base is Douyin, just search “蒸汽电波”. Also posting on Xiaohongshu and Bilibili. For business, add the WeChat.",
      "follow.dy": "Douyin", "follow.main": "Home base", "follow.dyid": "Douyin ID",
      "follow.fans": "fans", "follow.likes": "likes",
      "follow.saves": "likes & saves", "follow.xhsid": "RED ID",
      "xhs.fansN": "11K", "xhs.savesN": "68K",
      "follow.xhs": "Xiaohongshu", "follow.bili": "Bilibili",
      "follow.wx": "Business", "follow.wxsub": "WeChat qianpai857 · click to copy",
      "foot.copy": "© 2026 蒸汽电波 VaporTech · built with imagination · hosted on GitHub Pages",
      "foot.top": "Back to top ↑",
      "foot.music": "♪ Music: glaciære · CC BY 4.0",
      "bgm.play": "Play background music", "bgm.pause": "Pause background music",
      "_title": "蒸汽电波 VaporTech · AI creative studio",
      "_copied": "WeChat ID copied", "_copyfail": "Copy failed, copy manually: qianpai857"
    },
    ja: {
      "a11y.skip": "本文へスキップ",
      "a11y.nav": "メインナビゲーション", "a11y.menu": "メニュー", "a11y.lang": "言語",
      "nav.about": "概要", "nav.content": "コンテンツ", "nav.works": "作品", "nav.brands": "コラボ", "nav.follow": "フォロー",
      "hero.eyebrow": "AIクリエイティブスタジオ",
      "hero.tagline": "AIの時代、あなたの唯一の限界は、想像力だけかもしれない。",
      "hero.sub": "さあ、ちょっと違うAIで遊ぼう。",
      "hero.cta1": "抖音をフォロー", "hero.cta2": "作品を見る",
      "about.eyebrow": "この電波について",
      "about.title": "AIに合わせた電波",
      "about.body": "蒸汽电波 VaporTech は、AIクリエイションに特化したコンテンツスタジオ。主戦場は抖音（Douyin）。AIの波が来るたびに最新ツールを分解し、遊び尽くし、ヴェイパーウェイヴのネオン美学で観やすく分かりやすい動画に。新しいコンテンツの形も探り続けています。",
      "stat.fansN": "112.9万", "stat.fans": "抖音フォロワー",
      "stat.likesN": "1017.4万", "stat.likes": "総いいね",
      "stat.worksN": "65", "stat.works": "作品数",
      "content.eyebrow": "波を追って",
      "content.title": "AIのブームには、いつも現場にいた",
      "content.lead": "新ツールは出た瞬間に遊び尽くし、新しいコンテンツの形を探る。",
      "content.w1t": "DeepSeek",
      "content.w1d": "中国発の大規模モデルが話題になった瞬間から、あらゆる遊び方を試した。",
      "content.w2t": "OpenClaw",
      "content.w2d": "AIを監督に、一人でアニメ会社を立ち上げる。",
      "content.w2e": "MaxClaw 一人アニメ会社 · 26.8万",
      "content.w3t": "AI動画・画像",
      "content.w3d": "AIの演技、AIドラマ、ワンカット。妄想を映画級の映像に。",
      "content.w3e": "「これが俳優じゃない？」· 124.2万",
      "content.w4t": "Vibe coding",
      "content.w4d": "コードが書けなくても作れる。写真アプリもミニゲームも、言葉にすれば形になる。",
      "content.w4e": "AIで写真編集アプリ · 76.0万",
      "content.w5t": "エージェント",
      "content.w5d": "AIに仕事を任せる：就活、会議、報告。",
      "content.w5e": "AIで履歴書を直す · 141.8万",
      "content.w6t": "次の駅",
      "content.w6d": "パーソナルエージェントの比較レビュー、そして開発中のデジタルヒューマン。コストを抑えて、もっと多彩な表現を。",
      "works.eyebrow": "セレクト作品",
      "works.title": "抖音のピックアップ",
      "works.lead": "すべて抖音で話題の作品。タップで元動画へ。",
      "work.1": "読めない健康診断、AIが解説",
      "work.1v": "554.8万",
      "work.2": "履歴書を出しても返事なし？AIで突破",
      "work.2v": "141.8万",
      "work.3": "これが俳優じゃない？演技するAI",
      "work.3v": "124.2万",
      "work.4": "旅行帰りにAIで写真編集アプリを作った",
      "work.4v": "76.0万",
      "work.5": "一人でアニメ会社、監督はMaxClaw",
      "work.5v": "26.8万",
      "works.all": "抖音で全65作品を見る →",
      "brands.eyebrow": "ブランドコラボ",
      "brands.title": "商品を、リアルな場面の中へ",
      "brands.lead": "主役は商品ではなく、リアルな悩みとAIの解決策。自然に溶け込み、再生数もついてくる。",
      "brands.wall": "コラボしたブランド",
      "brands.c1t": "お悩み起点のレビュー",
      "brands.c1d": "生活や仕事の悩みから入り、商品はその解決ツール。機能型の商品に最適。",
      "brands.c1e": "健康診断の解説 · 554.8万",
      "brands.c2t": "AIカスタム映像",
      "brands.c2d": "AI映像でCM級のクオリティ。実写より低コスト・短納期。",
      "brands.c2e": "「これが俳優じゃない？」· 124.2万",
      "brands.c3t": "シリーズ企画",
      "brands.c3d": "一つの商品を複数回、異なる場面から届け続ける。",
      "brands.c3e": "豆包 Agent 仕事シリーズ",
      "brands.cta": "お仕事 · WeChat qianpai857",
      "follow.eyebrow": "チューニング",
      "follow.title": "この周波数に合わせて",
      "follow.body": "主戦場は抖音、「蒸汽电波」で検索。小紅書とBilibiliでも更新中。お仕事のご相談はWeChatまで。",
      "follow.dy": "抖音", "follow.main": "メイン", "follow.dyid": "抖音ID",
      "follow.fans": "フォロワー", "follow.likes": "いいね",
      "follow.saves": "保存", "follow.xhsid": "小紅書ID",
      "xhs.fansN": "1.1万", "xhs.savesN": "6.8万",
      "follow.xhs": "小紅書", "follow.bili": "Bilibili",
      "follow.wx": "お仕事", "follow.wxsub": "WeChat qianpai857 · クリックでコピー",
      "foot.copy": "© 2026 蒸汽电波 VaporTech · 想像力で構築 · GitHub Pages 配信",
      "foot.top": "トップへ ↑",
      "foot.music": "♪ 音楽: glaciære · CC BY 4.0",
      "bgm.play": "背景音楽を再生", "bgm.pause": "背景音楽を停止",
      "_title": "蒸汽电波 VaporTech · AIクリエイティブスタジオ",
      "_copied": "WeChat IDをコピーしました", "_copyfail": "コピー失敗。手動でコピー: qianpai857"
    }
  };

  var LANGS = { zh: "zh", en: "en", ja: "ja" };
  var current = "zh";

  function detectLang() {
    var saved = null;
    try { saved = localStorage.getItem("vt-lang"); } catch (e) {}
    if (saved && I18N[saved]) return saved;
    var n = (navigator.language || "zh").toLowerCase();
    if (n.indexOf("ja") === 0) return "ja";
    if (n.indexOf("zh") === 0) return "zh";
    if (n.indexOf("en") === 0) return "en";
    return "zh";
  }

  function applyLang(lang) {
    if (!I18N[lang]) lang = "zh";
    current = lang;
    var dict = I18N[lang];
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (dict[key] != null) el.textContent = dict[key];
    });
    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-aria");
      if (dict[key] != null) el.setAttribute("aria-label", dict[key]);
    });
    // 背景音乐按钮在播放态时，aria-label 用「暂停」而非默认的「播放」
    var bgmB = document.getElementById("bgm");
    if (bgmB && bgmB.classList.contains("playing") && dict["bgm.pause"]) {
      bgmB.setAttribute("aria-label", dict["bgm.pause"]);
    }
    document.documentElement.setAttribute("lang", LANGS[lang]);
    document.title = dict["_title"];
    document.querySelectorAll(".lang button").forEach(function (b) {
      var on = b.getAttribute("data-lang") === lang;
      b.classList.toggle("on", on);
      b.setAttribute("aria-pressed", on ? "true" : "false");
    });
    try { localStorage.setItem("vt-lang", lang); } catch (e) {}
  }

  document.querySelectorAll(".lang button").forEach(function (b) {
    b.addEventListener("click", function () { applyLang(b.getAttribute("data-lang")); });
  });

  applyLang(detectLang());

  /* ---------------- 导航：滚动态 + 汉堡菜单 ---------------- */
  var nav = document.getElementById("nav");
  var onScroll = function () {
    if (window.scrollY > 12) nav.classList.add("scrolled");
    else nav.classList.remove("scrolled");
    document.body.classList.toggle("scrolled-deep", window.scrollY > window.innerHeight * 0.6);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  var toggle = document.getElementById("navToggle");
  var navLinks = document.getElementById("navLinks");
  function closeMenu() {
    navLinks.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  }
  toggle.addEventListener("click", function () {
    var open = navLinks.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    if (open) {
      var first = navLinks.querySelector("a");
      if (first) first.focus();
    }
  });
  navLinks.querySelectorAll("a").forEach(function (a) {
    a.addEventListener("click", closeMenu);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && navLinks.classList.contains("open")) {
      closeMenu();
      toggle.focus();
    }
  });
  document.addEventListener("click", function (e) {
    if (!navLinks.classList.contains("open")) return;
    if (!navLinks.contains(e.target) && !toggle.contains(e.target)) closeMenu();
  });

  /* ---------------- 滚动入场 ---------------- */
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add("in");
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("in"); });
  }

  /* ---------------- 复制微信号 ---------------- */
  var toast = document.getElementById("toast");
  var toastTimer = null;
  function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add("show");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove("show"); }, 2200);
  }
  document.querySelectorAll("[data-wx]").forEach(function (copyBtn) {
    copyBtn.addEventListener("click", function () {
      var wx = copyBtn.getAttribute("data-wx") || "";
      var ok = function () { showToast(I18N[current]["_copied"]); };
      var fail = function () { showToast(I18N[current]["_copyfail"]); };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(wx).then(ok).catch(fail);
      } else {
        try {
          var ta = document.createElement("textarea");
          ta.value = wx;
          ta.style.position = "fixed";
          ta.style.opacity = "0";
          document.body.appendChild(ta);
          ta.select();
          document.execCommand("copy");
          document.body.removeChild(ta);
          ok();
        } catch (e) { fail(); }
      }
    });
  });

  /* ---------------- 背景音乐（默认静音，点击播放） ---------------- */
  var bgmBtn = document.getElementById("bgm");
  var bgmAudio = document.getElementById("bgmAudio");
  if (bgmBtn && bgmAudio) {
    bgmAudio.volume = 0.45;
    bgmBtn.addEventListener("click", function () {
      if (bgmAudio.paused) {
        bgmAudio.play().then(function () {
          bgmBtn.classList.add("playing");
          bgmBtn.setAttribute("aria-pressed", "true");
          bgmBtn.setAttribute("aria-label", I18N[current]["bgm.pause"]);
        }).catch(function () {});
      } else {
        bgmAudio.pause();
        bgmBtn.classList.remove("playing");
        bgmBtn.setAttribute("aria-pressed", "false");
        bgmBtn.setAttribute("aria-label", I18N[current]["bgm.play"]);
      }
    });
  }
})();
