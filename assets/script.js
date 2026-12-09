/* ============================================================
   中本聪档案 · zhongbencong.com  —  script.js
   依赖极简，无任何第三方库（纯 Vanilla JS）
   语言切换与文案由 i18n.js 统一负责，本文件只处理交互。
   ============================================================ */

(function () {
  "use strict";

  var SNA = window.SNA || { t: function () { return ""; }, lang: "zh", onChange: function () {} };

  /* ---------- 1. 首页名言轮播 ---------- */
  var quotes = [
    {
      zh: "传统货币的根本问题，在于支撑其运转所必需的那一整套「信任」。",
      en: "The root problem with conventional currency is all the trust that's required to make it work.",
      srcZh: "—— 2009.02.11 · P2P Foundation 首发帖",
      srcEn: "— 11 Feb 2009 · P2P Foundation"
    },
    {
      zh: "我想，这是我们第一次尝试一种去中心化的、不基于信任的系统。",
      en: "I think this is the first time we're trying a decentralized, non-trust-based system.",
      srcZh: "—— 2009.02.15 · P2P Foundation",
      srcEn: "— 15 Feb 2009 · P2P Foundation"
    },
    {
      zh: "趁早拿一些是划算的，万一它流行起来呢。",
      en: "It might make sense just to get some in case it catches on.",
      srcZh: "—— 2009.01.16 · 密码学邮件列表（流传最广的一句话）",
      srcEn: "— 16 Jan 2009 · cryptography mailing list"
    },
    {
      zh: "丢失的币只会让其余每枚币的价值略微变高。不妨把它看作是对所有人的捐赠。",
      en: "Lost coins only make everyone else's coins worth slightly more. Think of it as a donation to everyone.",
      srcZh: "—— 2010.06.21 · Bitcointalk 论坛",
      srcEn: "— 21 Jun 2010 · Bitcointalk"
    },
    {
      zh: "比特币的天性如此：v0.1 一经发布，核心设计就已在余下的生命周期里「板上钉钉」。",
      en: "The nature of Bitcoin is such that once version 0.1 was released, the core design was set in stone for the rest of its lifetime.",
      srcZh: "—— 2010.06.17 · Bitcointalk 论坛",
      srcEn: "— 17 Jun 2010 · Bitcointalk"
    },
    {
      zh: "维基解密捅了马蜂窝，而蜂群正朝我们涌来。",
      en: "WikiLeaks has kicked the hornet's nest, and the swarm is headed towards us.",
      srcZh: "—— 2010.12 · 论坛最后一帖",
      srcEn: "— Dec 2010 · his final forum post"
    }
  ];

  var quoteText = document.getElementById("quoteText");
  var quoteSrc = document.getElementById("quoteSrc");
  var qi = 0;
  var quoteTimer = null;

  function renderQuote() {
    if (!quoteText || !quoteSrc) return;
    var q = quotes[qi];
    var isEn = document.body.getAttribute("data-lang") === "en";
    var txt = isEn ? q.en : q.zh;
    quoteText.textContent = isEn ? "“" + txt + "”" : "「 " + txt + " 」";
    quoteSrc.textContent = isEn ? q.srcEn : q.srcZh;
    quoteText.style.opacity = "1";
  }

  if (quoteText && quoteSrc) {
    renderQuote();
    quoteTimer = setInterval(function () {
      qi = (qi + 1) % quotes.length;
      renderQuote();
    }, 6000);
    SNA.onChange(function () { renderQuote(); });
  }

  /* ---------- 2. 白皮书目录：点击跳转 + 滚动高亮（双语） ---------- */
  var tocLinks = document.querySelectorAll(".wp-toc a, .wp-toc-mobile a");
  var tocObserver = null;

  function tocSecId(href) {
    return href.replace(/^#/, "");
  }
  function secElFor(id) {
    var isEn = document.body.getAttribute("data-lang") === "en";
    var scope = document.getElementById(isEn ? "wpEn" : "wpZh");
    if (scope) return scope.querySelector("#" + (isEn ? "en-" : "") + id);
    return document.getElementById((isEn ? "en-" : "") + id);
  }

  function setupTocObserver() {
    if (!tocLinks.length || !("IntersectionObserver" in window)) return;
    if (tocObserver) tocObserver.disconnect();
    var pairs = [];
    tocLinks.forEach(function (a) {
      var id = tocSecId(a.getAttribute("href"));
      var sec = secElFor(id);
      if (sec) pairs.push({ link: a, sec: sec });
    });
    tocObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        tocLinks.forEach(function (a) { a.classList.remove("active"); });
        var found = pairs.filter(function (p) { return p.sec === entry.target; })[0];
        if (found) found.link.classList.add("active");
      });
    }, { rootMargin: "-30% 0px -60% 0px" });
    pairs.forEach(function (p) { tocObserver.observe(p.sec); });
  }

  if (tocLinks.length) {
    /* 拦截点击：按当前语言跳到对应正文的锚点 */
    document.addEventListener("click", function (e) {
      var a = e.target.closest ? e.target.closest(".wp-toc a, .wp-toc-mobile a") : null;
      if (!a) return;
      var id = tocSecId(a.getAttribute("href"));
      var sec = secElFor(id);
      if (!sec) return;
      e.preventDefault();
      var top = sec.getBoundingClientRect().top + window.pageYOffset - 76;
      /* 白皮书很长，章节跳转用即时定位，避免长距离平滑滚动 */
      var root = document.documentElement;
      root.style.scrollBehavior = "auto";
      window.scrollTo(0, top);
      window.requestAnimationFrame(function () { root.style.scrollBehavior = ""; });
      var details = a.closest("details");
      if (details) details.removeAttribute("open");
      /* 点击即高亮当前章节（不必等滚动监听） */
      tocLinks.forEach(function (x) { x.classList.remove("active"); });
      a.classList.add("active");
    });
    setupTocObserver();
    SNA.onChange(function () { setupTocObserver(); });
  }

  /* ---------- 3. 档案卡：折叠预览与展开全文 ---------- */
  var archiveCards = document.querySelectorAll(".mail-card");
  if (archiveCards.length) {
    window.measureArchiveCards = function () {
      archiveCards.forEach(function (card) {
        var body = card.querySelector(".mail-body");
        if (!body) return;
        if (card.offsetParent === null) return;
        if (card.classList.contains("expanded")) return;
        card.classList.add("measuring");
        var fullH = body.scrollHeight;
        card.classList.remove("measuring");
        if (fullH <= 300) {
          card.classList.add("no-clip");
        } else {
          card.classList.remove("no-clip");
          if (!card.querySelector(".expand-btn")) {
            var btn = document.createElement("button");
            btn.className = "expand-btn";
            btn.type = "button";
            btn.setAttribute("aria-expanded", "false");
            btn.innerHTML = '<span class="ex-label"></span><span class="ex-arrow">↓</span>';
            btn.querySelector(".ex-label").textContent = SNA.t("expand") || "阅读全文";
            var src = card.querySelector(".mail-src");
            card.insertBefore(btn, src || null);
          }
        }
      });
      if (window.SNA && SNA.refresh) SNA.refresh();
    };

    document.addEventListener("click", function (e) {
      var btn = e.target.closest ? e.target.closest(".expand-btn") : null;
      if (!btn) return;
      var card = btn.closest(".mail-card");
      if (!card) return;
      var open = card.classList.toggle("expanded");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      var label = btn.querySelector(".ex-label");
      var arrow = btn.querySelector(".ex-arrow");
      if (label) label.textContent = SNA.t(open ? "collapse" : "expand") || (open ? "收起" : "阅读全文");
      if (arrow) arrow.textContent = open ? "↑" : "↓";
      if (!open) {
        var top = card.getBoundingClientRect().top + window.pageYOffset - 84;
        window.scrollTo({ top: top, behavior: "smooth" });
      }
    });

    window.addEventListener("load", function () { window.measureArchiveCards(); });
    SNA.onChange(function () {
      window.requestAnimationFrame(function () { window.measureArchiveCards(); });
    });
  }


  /* ---------- 3.5 固定链接：右上角 # 复制本篇地址 ---------- */
  function copyText(txt) {
    function fallback() {
      var ta = document.createElement("textarea");
      ta.value = txt;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.top = "-1000px";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); } catch (e) {}
      document.body.removeChild(ta);
    }
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(txt).catch(fallback);
    } else {
      fallback();
    }
  }

  document.addEventListener("click", function (e) {
    var a = e.target.closest ? e.target.closest(".card-anchor") : null;
    if (!a) return;
    e.preventDefault();
    var id = a.getAttribute("data-cid");
    if (!id) return;
    try { history.replaceState(null, "", "#" + id); }
    catch (err) { location.hash = id; }
    copyText(location.href.split("#")[0] + "#" + id);
    a.classList.add("copied");
    a.textContent = "✓";
    window.setTimeout(function () {
      a.classList.remove("copied");
      a.textContent = "#";
    }, 1500);
    if (typeof window.jumpToCard === "function") window.jumpToCard(id);
  });

  /* ---------- 4. 回到顶部 ---------- */
  var toTop = document.getElementById("toTop");
  if (toTop) {
    window.addEventListener("scroll", function () {
      if (window.scrollY > 480) toTop.classList.add("show");
      else toTop.classList.remove("show");
    }, { passive: true });
    toTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
})();
