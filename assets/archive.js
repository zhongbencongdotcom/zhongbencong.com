/* ============================================================
   中本聪档案 — archive.js
   全收录档案页（emails.html / posts.html）：搜索 + 年份筛选 + 分页
   ============================================================ */
(function () {
  "use strict";

  var SNA = window.SNA || { t: function () { return ""; }, onChange: function () {} };

  var list = document.getElementById("cardList");
  if (!list) return;

  var cards = Array.prototype.slice.call(list.querySelectorAll(".mail-card"));
  var searchInput = document.getElementById("searchInput");
  var countNote = document.getElementById("countNote");
  var pager = document.getElementById("pager");
  var prevBtn = document.getElementById("prevBtn");
  var nextBtn = document.getElementById("nextBtn");
  var pageInfo = document.getElementById("pageInfo");

  var PER_PAGE = 20;
  var filtered = cards.slice();
  var page = 0;

  var isPosts = !!pager; // 论坛页启用分页，邮件页全量展示

  /* 预建搜索文本 */
  cards.forEach(function (card) {
    card._search = (card.textContent || "").toLowerCase().replace(/\s+/g, " ");
    card._year = card.getAttribute("data-year") || "";
  });

  var yearFilter = "all";
  var query = "";

  function applyFilter(resetPage) {
    query = searchInput ? searchInput.value.trim().toLowerCase() : "";
    filtered = cards.filter(function (card) {
      if (yearFilter !== "all" && card._year !== yearFilter) return false;
      if (query && card._search.indexOf(query) === -1) return false;
      return true;
    });
    if (resetPage) page = 0;
    render();
  }

  function render() {
    cards.forEach(function (card) { card.style.display = "none"; card.classList.remove("target"); });
    var start, end;
    if (isPosts) {
      start = page * PER_PAGE;
      end = start + PER_PAGE;
    } else {
      start = 0;
      end = filtered.length;
    }
    filtered.slice(start, end).forEach(function (card) {
      card.style.display = "";
    });
    /* 语言切换等重绘后，保持深链接目标卡的高亮 */
    var hid = "";
    try { hid = decodeURIComponent(location.hash.slice(1)); } catch (e) { hid = location.hash.slice(1); }
    if (hid) {
      var t = document.getElementById(hid);
      if (t && t.classList.contains("mail-card")) t.classList.add("target");
    }
    var totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
    if (page >= totalPages) page = totalPages - 1;

    if (countNote) {
      if (!filtered.length) {
        countNote.textContent = SNA.t("empty") || "没有匹配的结果";
      } else {
        var qNote = query ? SNA.t("kw", { q: query }) : "";
        countNote.textContent = SNA.t("count", { n: filtered.length }) + qNote;
      }
    }
    if (isPosts) {
      pageInfo.textContent = SNA.t("page", { a: page + 1, b: totalPages, n: filtered.length });
      prevBtn.textContent = SNA.t("prev") || "← 上一页";
      nextBtn.textContent = SNA.t("next") || "下一页 →";
      prevBtn.disabled = page <= 0;
      nextBtn.disabled = page >= totalPages - 1;
      prevBtn.style.opacity = prevBtn.disabled ? "0.4" : "1";
      nextBtn.style.opacity = nextBtn.disabled ? "0.4" : "1";
    }
    if (typeof window.measureArchiveCards === "function") window.measureArchiveCards();
  }

  /* 年份筛选 */
  var filterBtns = document.querySelectorAll(".filter-btn");
  filterBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      filterBtns.forEach(function (b) { b.classList.remove("active"); });
      btn.classList.add("active");
      yearFilter = btn.getAttribute("data-year") || "all";
      applyFilter(true);
    });
  });

  /* 搜索（防抖） */
  if (searchInput) {
    var t = null;
    searchInput.addEventListener("input", function () {
      clearTimeout(t);
      t = setTimeout(function () { applyFilter(true); }, 220);
    });
  }

  /* 分页 */
  if (isPosts) {
    prevBtn.addEventListener("click", function () {
      if (page > 0) { page--; render(); window.scrollTo({ top: list.offsetTop - 90, behavior: "smooth" }); }
    });
    nextBtn.addEventListener("click", function () {
      var totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
      if (page < totalPages - 1) { page++; render(); window.scrollTo({ top: list.offsetTop - 90, behavior: "smooth" }); }
    });
  }


  /* 固定链接：定位到指定卡片（跨分页、跨筛选都能跳） */
  function jumpToCard(id) {
    var card = null;
    for (var i = 0; i < cards.length; i++) {
      if (cards[i].id === id) { card = cards[i]; break; }
    }
    if (!card) return false;

    var idx = filtered.indexOf(card);
    if (idx === -1) {
      yearFilter = "all";
      if (searchInput) searchInput.value = "";
      filterBtns.forEach(function (b) {
        b.classList.toggle("active", (b.getAttribute("data-year") || "all") === "all");
      });
      filtered = cards.slice();
      page = 0;
      idx = filtered.indexOf(card);
    }
    if (idx === -1) return false;

    if (isPosts) page = Math.floor(idx / PER_PAGE);
    render();
    card.classList.add("target");

    var btn = card.querySelector(".expand-btn");
    if (btn && !card.classList.contains("expanded")) btn.click();

    var top = card.getBoundingClientRect().top + window.pageYOffset - 84;
    window.scrollTo({ top: Math.max(0, top), behavior: "auto" });
    return true;
  }
  window.jumpToCard = jumpToCard;

  function jumpFromHash() {
    var h = location.hash.slice(1);
    if (!h) return;
    try { h = decodeURIComponent(h); } catch (e) {}
    jumpToCard(h);
  }

  applyFilter(true);
  if (location.hash.length > 1) window.setTimeout(jumpFromHash, 80);
  window.addEventListener("hashchange", jumpFromHash);
  window.addEventListener("load", function () { if (location.hash.length > 1) jumpFromHash(); });
  SNA.onChange(function () { render(); });
})();
