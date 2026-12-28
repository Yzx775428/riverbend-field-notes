"use strict";
(() => {
  const data = window.RIVERBEND_DISPATCHES;
  const $ = (id) => document.getElementById(id);
  const board = $("stories"), query = $("search"), order = $("sort"), dialog = $("article-dialog");
  const categories = Array.from(document.querySelectorAll("[data-category]"));
  const base = "assets/";
  let category = "All", trigger = null, position = 0;
  const dateFormat = new Intl.DateTimeFormat("en-GB", { day: "2-digit", month: "short", year: "numeric", timeZone: "UTC" });
  const formatDate = (date) => dateFormat.format(new Date(date + "T12:00:00Z"));
  const node = (tag, value, classes = "") => {
    const el = document.createElement(tag);
    if (classes) el.className = classes;
    if (value != null) el.textContent = value;
    return el;
  };
  function meta(el, s, withLength = false) {
    const date = node("time", formatDate(s.date)); date.dateTime = s.date;
    const sep = node("span", "·", "meta-sep"); sep.setAttribute("aria-hidden", "true");
    el.replaceChildren(node("span", s.category, "topic"), sep, date);
    if (withLength) {
      const dot = sep.cloneNode(true);
      el.append(dot, node("span", s.reading + " min read"));
    }
  }
  const normalize = (x) => x.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const indexed = data.map((s) => ({s, text: normalize([s.title, s.dek, s.category, ...s.body].join(" "))}));
  function setSelected(value) {
    category = value;
    categories.forEach((button) => button.setAttribute("aria-pressed", String(button.dataset.category === value)));
  }
  function openArticle(s, button) {
    if (dialog.open) return;
    trigger = button; position = window.scrollY;
    meta($("article-meta"), s, true);
    $("article-title").textContent = s.title;
    $("article-dek").textContent = s.dek;
    $("article-art").src = base + s.id + ".svg";
    $("article-art").alt = s.alt;
    $("article-caption").textContent = s.caption;
    $("article-body").replaceChildren(...s.body.map((text) => node("p", text)));
    dialog.showModal();
    document.body.classList.add("reading");
    dialog.scrollTop = 0;
    $("close").focus({preventScroll: true});
  }
  function makeCard(s) {
    const card = node("article", null, "card");
    card.dataset.story = s.id; card.dataset.date = s.date;
    const img = node("img", null, "card-art");
    img.src = base + s.id + ".svg"; img.alt = s.alt;
    img.width = 960; img.height = 540; img.loading = "lazy"; img.decoding = "async";
    const info = node("div", null, "card-info");
    const details = node("p", null, "meta"); meta(details, s);
    const h = node("h3");
    const action = node("button", s.title, "card-button");
    action.type = "button"; action.dataset.open = s.id;
    h.append(action);
    const dek = node("p", s.dek, "card-dek");
    const arrow = node("span", "↗", "card-arrow"); arrow.setAttribute("aria-hidden", "true");
    info.append(details, h, dek, arrow);
    card.append(img, info);
    action.addEventListener("click", () => openArticle(s, action));
    return card;
  }
  function render() {
    const tokens = normalize(query.value).trim().split(/\s+/).filter(Boolean);
    const shown = indexed.filter(({s,text}) => (category === "All" || category === s.category) && tokens.every((token) => text.includes(token)))
      .map(({s}) => s)
      .sort((a, b) => (order.value === "old" ? a.date.localeCompare(b.date) : b.date.localeCompare(a.date)) || a.id.localeCompare(b.id));
    $("count").textContent = shown.length + (shown.length === 1 ? " dispatch" : " dispatches");
    if (!shown.length) {
      board.replaceChildren($("empty-template").content.cloneNode(true));
      $("reset").addEventListener("click", () => {
        query.value = ""; order.value = "new"; setSelected("All"); render();
        query.focus({preventScroll:true});
      });
    } else {
      board.replaceChildren(...shown.map(makeCard));
    }
  }
  const featured = data.find((s) => s.id === "river");
  $("feature-title").textContent = featured.title;
  $("feature-dek").textContent = featured.dek;
  meta($("feature-meta"), featured, true);
  $("lead-button").addEventListener("click", () => openArticle(featured, $("lead-button")));
  categories.forEach((b) => b.addEventListener("click", () => { setSelected(b.dataset.category); render(); }));
  query.addEventListener("input", render); order.addEventListener("change", render);
  $("close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("close", () => {
    document.body.classList.remove("reading");
    if (trigger && trigger.isConnected) trigger.focus({preventScroll:true});
    else query.focus({preventScroll:true});
    if (Math.abs(window.scrollY - position) > 1) window.scrollTo(0,position);
    trigger = null;
  });
  render();
})();
