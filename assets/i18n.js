/* ============================================================
   中本聪档案 · 全站双语（中文 / English）
   - 静态文案：元素上标 data-i18n / data-i18n-html / data-i18n-ph
     首次切换时把中文原文存进 dataset，切回中文即还原，无需重复维护中文词典。
   - 动态文案：SNA.t("key", {n: 3})，词典 DYN 内中英各一份。
   - 导航栏右侧常驻「中 / EN」开关，所有页面共用。
   ============================================================ */

(function () {
  "use strict";

  /* ---------------- 英文词典（静态元素） ---------------- */
  var EN = {
    /* 导航 / 页脚（全站） */
    "brand": "Satoshi Nakamoto Archive",
    "nav.home": "Home",
    "nav.emails": "Emails",
    "nav.posts": "Forum Posts",
    "nav.whitepaper": "Whitepaper",
    "nav.whitepaper.short": "Whitepaper",

    /* 栏目编号（中文模式为「档案 01 / 邮件列表」等） */
    "num.doc1": "DOC.01 / MAILING LIST",
    "num.doc2": "DOC.02 / FORUM",
    "num.doc3": "DOC.03 / WHITEPAPER",
    "num.quotes": "SELECTED WORDS",
    "num.timeline": "TIMELINE 2007 – 2011",
    "num.emails": "DOC.01 / MAILING LIST & EMAIL — FULL ARCHIVE",
    "num.posts": "DOC.02 / FORUM — FULL ARCHIVE",
    "toTop": "Back to top",
    "anchor.copy": "Copy link to this entry",
    "footer.note": "Sources: Satoshi Nakamoto Institute (satoshi.nakamotoinstitute.org), the metzdowd cryptography mailing list, bitcoin-list and the public bitcointalk.org archive. Chinese translations are by this site's translators, for reference only — the original text prevails.",
    "footer.disclaimer": '<b>Non-commercial notice:</b> This is a non-profit public archive. It carries no advertising, membership, payment or trading features; it does not recommend or facilitate any cryptocurrency transaction or investment; all content is provided for historical and academic study and does not constitute investment advice. This notice describes how this site is operated only and does not impose any additional restriction on the rights granted by CC BY-SA 4.0.',
    "footer.license": '<b>Copyright &amp; License (CC BY-SA 4.0):</b> The <b>public</b> emails, forum posts and whitepaper archived here were compiled from the <a href="https://satoshi.nakamotoinstitute.org/" target="_blank" rel="noopener">Satoshi Nakamoto Institute</a> and are used under the <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="license noopener">Creative Commons Attribution-ShareAlike 4.0 International License</a>. The original texts are by Satoshi Nakamoto. This site has re-typeset the material, completed timestamps and added Chinese translations; those additions are likewise released under CC BY-SA 4.0. Five <b>private letters</b> are included as a supplement; they come from the evidence in COPA v. Wright, Bitcoin Magazine (23 February 2024) and public transcript archives, are not part of the SNI collection, and their rights status is governed by their respective original sources — this site neither asserts nor grants any license over them. Some works may be subject to other licenses — please cite the original source. This is an independent third-party archive, not affiliated with the Satoshi Nakamoto Institute.',
    "footer.contact": '<b>Contact &amp; corrections:</b> For content licensing, copyright complaints or factual errors, please email <a href="mailto:zhongbencong.com@gmail.com">zhongbencong.com@gmail.com</a>. This is a non-commercial contact address, used only for matters concerning this site.',

    /* 首页 */
    "home.hero.name": "Satoshi Nakamoto",
    "home.hero.lede": "He left the world a nine-page whitepaper, hundreds of emails and forum posts, and a peer-to-peer electronic cash system that has run for over a decade with no one able to stop it — then he disappeared. This site archives his complete public writings for study and reference.",
    "home.chip1": "<b>2008.10.31</b>&nbsp;&nbsp;Whitepaper published",
    "home.chip2": "<b>2009.01.03</b>&nbsp;&nbsp;Genesis block mined",
    "home.chip3": "<b>2010.12.12</b>&nbsp;&nbsp;Final post, then gone",

    "home.p1.title": "Early Emails",
    "home.p1.desc": "Correspondence from 2008–2010 across the metzdowd cryptography mailing list, bitcoin-list and the P2P Foundation: from the first “Bitcoin P2P e-cash paper” announcement to the v0.1 release, and his reflections on trust and the banking system.",
    "home.p1.foot": "44 emails · complete",
    "home.p2.foot": "543 posts · complete",
    "home.p2.title": "Bitcointalk Posts",
    "home.p2.desc": "The complete record of Satoshi's posts on the Bitcoin forum, the predecessor of bitcointalk: the opening post, mining difficulty, early scalability estimates, escrow design, and his final post on 12 December 2010.",
    "home.p3.title": "The Whitepaper",
    "home.p3.desc": "“Bitcoin: A Peer-to-Peer Electronic Cash System” — the full Chinese translation alongside the original English text. Nine pages that defined the timestamp server, proof-of-work, the longest-chain rule and the incentive model.",
    "home.p3.foot": "9 pages · 12 sections",
    "home.go": "Enter →",

    "home.quotes.title": "In his own words",
    "home.quotes.desc": "Taken from his public emails and forum posts. Chinese renderings are by this site's translators; every original can be traced in the archive sections.",

    "home.mystery.title": "A real person who refused to be found",
    "home.mystery.p1": "On 31 October 2008 an email signed “Satoshi Nakamoto” appeared on the metzdowd cryptography mailing list. Over the next two years, in extraordinarily restrained language, he designed, implemented, defended and maintained Bitcoin — writing code, answering mail, patching bugs, coordinating a community — then quietly stepped back in December 2010 and handed the source code to that community.",
    "home.mystery.p2": "His emails and posts never discuss who he is or why he did it; they discuss almost nothing but technology and mechanism. That stance — leave only the work, never the person — is why “who is Satoshi Nakamoto” became one of the internet's most famous unsolved questions. This site does not speculate about his identity. It only presents what he wrote.",
    "home.mystery.tag": "Our stance",
    "home.mystery.stance": "Archive · no advocacy · no hype · not investment advice",

    "home.timeline.title": "Timeline",
    "home.tl1.date": "Around 2007",
    "home.tl1.title": "The whitepaper takes shape",
    "home.tl1.desc": "By his own account, Satoshi wrote the whitepaper before the implementation; coding began in 2007.",
    "home.tl2.date": "2008.08.21",
    "home.tl2.title": "Letters to Wei Dai and Adam Back",
    "home.tl2.desc": "He wrote to Wei Dai, author of the b-money proposal, and Adam Back, inventor of Hashcash, to say his paper cited their work and that a decentralised electronic cash system was about to appear.",
    "home.tl3.date": "2008.10.31",
    "home.tl3.title": "“Bitcoin P2P e-cash paper”",
    "home.tl3.desc": "The whitepaper was published on the metzdowd cryptography mailing list, announcing a fully peer-to-peer electronic cash system with no trusted third party.",
    "home.tl4.date": "2009.01.03",
    "home.tl4.title": "The genesis block",
    "home.tl4.desc": "Block zero was mined, carrying the day's Times headline in its coinbase: <i>The Times 03/Jan/2009 Chancellor on brink of second bailout for banks</i>.",
    "home.tl5.date": "2009.01.08",
    "home.tl5.title": "Bitcoin v0.1 released",
    "home.tl5.desc": "The first working client (Windows, with C++ source) was announced to the mailing list, together with the 21 million cap and the four-year halving schedule.",
    "home.tl6.date": "2009.11.22",
    "home.tl6.title": "The forum opens",
    "home.tl6.desc": "The official Bitcoin forum — the predecessor of bitcointalk — was set up, moving early discussion off the mailing list and letting a community take shape.",
    "home.tl7.date": "2010.07 – 2010.08",
    "home.tl7.title": "Defence and maintenance",
    "home.tl7.desc": "He answered scalability doubts with Visa comparisons, patched the block-size overflow bug and designed escrow transactions — handling Bitcoin's most critical early crises.",
    "home.tl8.date": "2010.12.12",
    "home.tl8.title": "The last post",
    "home.tl8.desc": "After a final public post he stopped posting; in April 2011 he told developer Mike Hearn that he had “moved on to other things”, and no further public letter has appeared since.",

    /* 档案页（邮件 / 论坛） */
    "doc.emails.h2": "Early Emails",
    "doc.emails.lede": '<b style="color:var(--accent)">Complete archive</b>: all <b style="color:var(--accent)">39</b> public emails plus <b style="color:var(--accent)">5</b> private letters — 44 texts in total, in chronological order, unabridged: the metzdowd cryptography mailing list (18), bitcoin-list (16), p2p-research (5), and the private correspondence with Adam Back and Wei Dai (2008–2009). Every email carries a Chinese translation — part human, part machine, for reference only. Cite the English original. Each card links to the Satoshi Nakamoto Institute record and the original source.',
    "doc.posts.h2": "Bitcointalk Posts",
    "doc.posts.lede": '<b style="color:var(--accent)">Complete archive</b>: all <b style="color:var(--accent)">543</b> posts by Satoshi, unabridged, in chronological order — 4 on the P2P Foundation (three in February 2009, plus the “I am not Dorian Nakamoto” statement of 7 March 2014) and 539 on Bitcointalk (November 2009 – December 2010), down to his final post on 12 December 2010. Each card links to the Satoshi Nakamoto Institute record and the original bitcointalk.org thread. Every post carries a Chinese translation — part human, part machine, for reference only. Cite the English original.',

    "archive.note.read": '<b style="color:var(--text)">How to read:</b> the Chinese translations are part human, part machine, and for reference only — cite the English original. Quoted passages from other people appear as indented grey blocks; <code>code</code> blocks are code. Cards are collapsed to a preview by default — click <b style="color:var(--accent)">“Read more”</b> to expand. Use the <b style="color:var(--accent)">中 / EN</b> switch in the top navigation to read in Chinese only or English only — never mixed. The <b style="color:var(--accent)">#</b> at the top right of a card copies a permanent link to that entry, ready to paste into a citation.',
    "archive.note.read.posts": '<b style="color:var(--text)">How to read:</b> quoted passages from other people appear as indented grey blocks; <code>code</code> blocks are code. Emoticons and inline images in the original posts appear as text placeholders - this site neither loads nor copies third-party images; the originals remain available via the SNI archive link on each card. The tags “Last post” / “Farewell” mark the end of his public writing. Cards are collapsed to a preview by default — click <b style="color:var(--accent)">“Read more”</b>. Use the <b style="color:var(--accent)">中 / EN</b> switch in the top navigation to read in Chinese only or English only — never mixed. The <b style="color:var(--accent)">#</b> at the top right of a card copies a permanent link to that entry.',
    "archive.note.editor": '<div class="en-label">Note · 5 private letters</div><p>The archive below includes <b>5 private letters</b> (3 to Adam Back, 2 to Wei Dai, 2008.08–2009.01), marked “Private”. They are not part of the 39 public emails held by the Satoshi Nakamoto Institute: the three to Back were first published in February 2024 as witness evidence in <i>COPA v. Craig Wright</i> at the High Court of England and Wales; the two to Dai were released by Wei Dai himself and transcribed by Gwern Branwen. <b>The English text follows those public transcripts, unaltered</b>; the Chinese translations are by this site and for reference only.</p>',

    "tag.private": "Private letter",
    "tag.first": "First public",
    "tag.v01": "v0.1 release",
    "tag.long": "First long post",
    "tag.scale": "Scalability",
    "tag.bug": "Overflow bug",
    "tag.final": "Farewell",
    "tag.last": "Last post",
    "tag.earliest": "Earliest",
    "tag.bmoney": "b-money origin",
    "tag.toweidai": "To b-money\'s author",

    "meta.from": "From:",
    "meta.to": "To:",
    "meta.where": "Posted:",
    "meta.subject": "Subject:",
    "meta.date": "Date:",

    "src.sni": "SNI record",
    "src.orig": "Original source",
    "src.letter": "Letter",
    "src.source": "Source:",

    "sec.cryptography": "metzdowd cryptography list",
    "sec.bitcoin-list": "bitcoin-list",
    "sec.p2p-research": "p2p-research forum",
    "sec.bitcointalk": "Bitcointalk forum",
    "sec.p2pfoundation": "P2P Foundation forum",

    "archive.search.ph": "Search titles and text…",
    "archive.filter.all": "All",
    "archive.lang.label": "Language",

    /* 白皮书 */
    "wp.h2": "The Whitepaper",
    "wp.lede": '“Bitcoin: A Peer-to-Peer Electronic Cash System” by Satoshi Nakamoto, published 31 October 2008. This page presents the full Chinese translation (by this site\'s translators, for study) beside the original English text — switch language with <b>中 / EN</b> in the top navigation. The original PDF is at <a href="https://bitcoin.org/bitcoin.pdf" target="_blank" rel="noopener">bitcoin.org/bitcoin.pdf</a>.',
    "wp.toc.title": "CONTENTS",
    "wp.toc.summary": "Abstract",
    "wp.toc1": "01 · Introduction",
    "wp.toc2": "02 · Transactions",
    "wp.toc3": "03 · Timestamp Server",
    "wp.toc4": "04 · Proof-of-Work",
    "wp.toc5": "05 · Network",
    "wp.toc6": "06 · Incentive",
    "wp.toc7": "07 · Reclaiming Disk Space",
    "wp.toc8": "08 · Simplified Payment Verification",
    "wp.toc9": "09 · Combining and Splitting Value",
    "wp.toc10": "10 · Privacy",
    "wp.toc11": "11 · Calculations",
    "wp.toc12": "12 · Conclusion",
    "wp.doc.title": "Bitcoin: A Peer-to-Peer Electronic Cash System",
    "wp.doc.author": "Satoshi Nakamoto &nbsp;／&nbsp; October 31, 2008",
    "wp.abstract": "Abstract",
    "wp.note": 'References, figures and appendix code are in the original PDF: <a href="https://bitcoin.org/bitcoin.pdf" target="_blank" rel="noopener">https://bitcoin.org/bitcoin.pdf</a> &nbsp;·&nbsp; The English text follows the original paper; the Chinese translation is for study only.',
    "wp.mobile.toc": "Contents · 13"
  };

  /* ---------------- 动态词典（中英各一份） ---------------- */
  var DYN = {
    "count": { zh: "共 {n} 条结果", en: "{n} results" },
    "empty": { zh: "没有匹配的结果，试试其他关键词。", en: "No matching entries — try another keyword." },
    "page": { zh: "第 {a} / {b} 页　·　共 {n} 条", en: "Page {a} of {b}　·　{n} items" },
    "kw": { zh: "（关键词：{q}）", en: " (keyword: {q})" },
    "prev": { zh: "← 上一页", en: "← Prev" },
    "next": { zh: "下一页 →", en: "Next →" },
    "expand": { zh: "阅读全文", en: "Read more" },
    "collapse": { zh: "收起", en: "Collapse" },
    "quote": { zh: "「 {t} 」", en: "“{t}”" }
  };

  var lang = "zh";
  var listeners = [];

  function t(key, vars) {
    var d = DYN[key];
    var s;
    if (d) s = lang === "en" ? d.en : d.zh;
    else s = lang === "en" ? (EN[key] || "") : "";
    if (vars) {
      s = s.replace(/\{(\w+)\}/g, function (_, k) {
        return vars[k] != null ? vars[k] : "";
      });
    }
    return s;
  }

  /* 静态元素：首轮把中文原文存进 dataset，之后按语言还原/替换 */
  function applyStatic() {
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      if (el.dataset.zhText === undefined) el.dataset.zhText = el.textContent;
      var key = el.getAttribute("data-i18n");
      el.textContent = lang === "en" ? (EN[key] != null ? EN[key] : el.dataset.zhText) : el.dataset.zhText;
    });
    document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
      if (el.dataset.zhHtml === undefined) el.dataset.zhHtml = el.innerHTML;
      var key = el.getAttribute("data-i18n-html");
      el.innerHTML = lang === "en" ? (EN[key] != null ? EN[key] : el.dataset.zhHtml) : el.dataset.zhHtml;
    });
    document.querySelectorAll("[data-i18n-ph]").forEach(function (el) {
      if (el.dataset.zhPh === undefined) el.dataset.zhPh = el.getAttribute("placeholder") || "";
      var key = el.getAttribute("data-i18n-ph");
      el.setAttribute("placeholder", lang === "en" ? (EN[key] != null ? EN[key] : el.dataset.zhPh) : el.dataset.zhPh);
    });
    document.querySelectorAll("[data-i18n-title]").forEach(function (el) {
      if (el.dataset.zhTitle === undefined) el.dataset.zhTitle = el.getAttribute("title") || "";
      var key = el.getAttribute("data-i18n-title");
      el.setAttribute("title", lang === "en" ? (EN[key] != null ? EN[key] : el.dataset.zhTitle) : el.dataset.zhTitle);
    });
  }

  /* 展开按钮上的「阅读全文 / 收起」 */
  function applyExpandButtons() {
    document.querySelectorAll(".mail-card").forEach(function (card) {
      var btn = card.querySelector(".expand-btn");
      if (!btn) return;
      var label = btn.querySelector(".ex-label");
      var arrow = btn.querySelector(".ex-arrow");
      if (!label) return;
      var open = card.classList.contains("expanded");
      label.textContent = t(open ? "collapse" : "expand");
      if (arrow) arrow.textContent = open ? "↑" : "↓";
    });
  }

  function apply() {
    document.documentElement.setAttribute("lang", lang === "en" ? "en" : "zh-CN");
    document.body.setAttribute("data-lang", lang);
    applyStatic();
    applyExpandButtons();

    var titleEn = document.body.getAttribute("data-title-en");
    var descEn = document.body.getAttribute("data-desc-en");
    if (titleEn && document.body.dataset.zhTitle === undefined) {
      document.body.dataset.zhTitle = document.title;
    }
    if (descEn) {
      var meta = document.querySelector('meta[name="description"]');
      if (meta) {
        if (meta.dataset.zhContent === undefined) meta.dataset.zhContent = meta.getAttribute("content") || "";
        meta.setAttribute("content", lang === "en" ? descEn : meta.dataset.zhContent);
      }
    }
    if (titleEn) document.title = lang === "en" ? titleEn : document.body.dataset.zhTitle;

    listeners.forEach(function (fn) { try { fn(lang); } catch (e) {} });
  }

  function set(next) {
    lang = next === "en" ? "en" : "zh";
    try { localStorage.setItem("sna-lang", lang); } catch (e) {}
    apply();
  }

  /* ---------------- 导航栏语言开关 ---------------- */
  function buildSwitch() {
    var inner = document.querySelector(".site-nav .inner");
    if (!inner || inner.querySelector(".lang-global")) return;
    var wrap = document.createElement("div");
    wrap.className = "lang-global";
    wrap.setAttribute("role", "group");
    wrap.setAttribute("aria-label", "Language / 语言");
    wrap.innerHTML =
      '<button type="button" class="lg-btn" data-lang="zh">中</button>' +
      '<button type="button" class="lg-btn" data-lang="en">EN</button>';
    inner.appendChild(wrap);
    wrap.querySelectorAll(".lg-btn").forEach(function (b) {
      b.addEventListener("click", function () { set(b.getAttribute("data-lang")); });
    });
  }

  function syncSwitch() {
    document.querySelectorAll(".lang-global .lg-btn").forEach(function (b) {
      b.classList.toggle("active", b.getAttribute("data-lang") === lang);
      b.setAttribute("aria-pressed", b.getAttribute("data-lang") === lang ? "true" : "false");
    });
  }

  /* ---------------- 对外 API ---------------- */
  window.SNA = {
    t: t,
    set: set,
    get lang() { return lang; },
    onChange: function (fn) { if (typeof fn === "function") listeners.push(fn); },
    refresh: function () { applyExpandButtons(); syncSwitch(); }
  };

  function init() {
    buildSwitch();
    var saved = null;
    try { saved = localStorage.getItem("sna-lang"); } catch (e) {}
    lang = saved === "en" ? "en" : "zh";
    apply();
    syncSwitch();
    listeners.push(syncSwitch);
    /* 动态创建的卡片/按钮出现后再同步一次 */
    window.addEventListener("load", function () {
      applyExpandButtons();
      syncSwitch();
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
