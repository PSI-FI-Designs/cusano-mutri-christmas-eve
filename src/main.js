import "@fontsource/cormorant-garamond/latin-500.css";
import "@fontsource/cormorant-garamond/latin-500-italic.css";
import "@fontsource/cormorant-garamond/latin-600.css";
import "@fontsource/outfit/latin-400.css";
import "@fontsource/outfit/latin-500.css";
import "./style.css";

import { STOPS } from "./story.js";
import { createMap } from "./map.js";

const card = document.getElementById("card");
const eyebrow = document.getElementById("eyebrow");
const title = document.getElementById("title");
const kicker = document.getElementById("kicker");
const body = document.getElementById("body");
const facts = document.getElementById("facts");
const pills = document.getElementById("pills");
const hint = document.getElementById("hint");
const reopen = document.getElementById("reopen");
const collapse = document.getElementById("collapse");
const statusEl = document.getElementById("status");

let index = 0;
let map = null;

function buildFigure(fig) {
  const href = import.meta.env.BASE_URL + fig.src;
  const figure = document.createElement("figure");
  figure.className = "place-map";
  const link = document.createElement("a");
  link.href = href;
  link.target = "_blank";
  link.rel = "noopener";
  const img = document.createElement("img");
  img.src = href;
  img.width = fig.width;
  img.height = fig.height;
  img.decoding = "async";
  img.alt = fig.alt;
  link.appendChild(img);
  const caption = document.createElement("figcaption");
  caption.textContent = fig.caption;
  if (fig.credit) {
    const creditEl = document.createElement("span");
    creditEl.className = "place-map-credit";
    creditEl.textContent = fig.credit;
    caption.appendChild(creditEl);
  }
  if (fig.hint) {
    const hintEl = document.createElement("span");
    hintEl.className = "place-map-hint";
    hintEl.textContent = fig.hint;
    caption.appendChild(hintEl);
  }
  figure.append(link, caption);
  return figure;
}

function buildTonight(item) {
  const box = document.createElement("aside");
  box.className = "tonight-bottle";
  box.setAttribute("aria-label", item.title);
  const h = document.createElement("h3");
  h.textContent = item.title;
  const k = document.createElement("p");
  k.className = "tonight-kicker";
  k.textContent = item.kicker;
  const img = document.createElement("img");
  img.src = import.meta.env.BASE_URL + item.src;
  img.width = item.width;
  img.height = item.height;
  img.loading = "lazy";
  img.decoding = "async";
  img.alt = item.alt;
  const p = document.createElement("p");
  p.textContent = item.text;
  const c = document.createElement("p");
  c.className = "tonight-credit";
  c.textContent = item.credit;
  box.append(h, k, img, p, c);
  return box;
}

function renderStop(i) {
  const stop = STOPS[i];
  eyebrow.textContent = stop.eyebrow;
  title.textContent = stop.title;
  kicker.textContent = stop.kicker;
  body.replaceChildren();
  stop.paragraphs.forEach((paragraph, i) => {
    const p = document.createElement("p");
    p.textContent = paragraph;
    body.appendChild(p);
    // The location map follows the paragraph that introduces where the village is.
    if (stop.figure && i === 1) body.appendChild(buildFigure(stop.figure));
    // Optional place photographs follow the last paragraph of the stop.
    if (stop.photos && i === stop.paragraphs.length - 1) {
      stop.photos.forEach((photo) => body.appendChild(buildFigure(photo)));
    }
  });
  // Tonight's bottle card follows the story text of the stop that carries it.
  if (stop.tonight) body.appendChild(buildTonight(stop.tonight));
  body.scrollTop = 0;
  const markScroll = () => {
    body.classList.toggle("can-scroll", body.scrollHeight > body.clientHeight + 2);
  };
  requestAnimationFrame(() => {
    markScroll();
    requestAnimationFrame(markScroll);
  });
  facts.replaceChildren();
  for (const fact of stop.facts) {
    const li = document.createElement("li");
    li.textContent = fact;
    facts.appendChild(li);
  }
  for (const button of pills.querySelectorAll("button")) {
    const on = Number(button.dataset.index) === i;
    button.setAttribute("aria-selected", on ? "true" : "false");
  }
}

function buildPills() {
  pills.replaceChildren();
  STOPS.forEach((stop, i) => {
    const button = document.createElement("button");
    button.type = "button";
    button.dataset.index = String(i);
    button.textContent = stop.pill;
    button.style.setProperty("--pill", stop.place?.color || "#e0b15c");
    button.style.setProperty("--ink", stop.place?.ink || "#1a120c");
    button.setAttribute("role", "tab");
    button.addEventListener("click", () => go(i));
    pills.appendChild(button);
  });
}

function go(i) {
  index = (i + STOPS.length) % STOPS.length;
  renderStop(index);
  map?.goTo(index);
  hint.classList.add("is-gone");
}

function setCollapsed(collapsed) {
  card.classList.toggle("is-hidden", collapsed);
  reopen.hidden = !collapsed;
  collapse.setAttribute("aria-expanded", collapsed ? "false" : "true");
  map?.refit();
}

function showFallback(message) {
  clearTimeout(slowNote);
  statusEl.hidden = true;
  const fallback = document.getElementById("fallback");
  fallback.hidden = false;
  fallback.textContent = message || "The map could not start.";
}

buildPills();
renderStop(0);
collapse.setAttribute("aria-expanded", "true");

document.getElementById("prev").addEventListener("click", () => go(index - 1));
document.getElementById("next").addEventListener("click", () => go(index + 1));
collapse.addEventListener("click", () => setCollapsed(true));
reopen.addEventListener("click", () => setCollapsed(false));

addEventListener("keydown", (event) => {
  if (event.key === "ArrowRight") {
    event.preventDefault();
    go(index + 1);
  } else if (event.key === "ArrowLeft") {
    event.preventDefault();
    go(index - 1);
  } else if (event.key === "Escape") {
    setCollapsed(true);
  }
});

const slowNote = setTimeout(() => {
  statusEl.hidden = false;
}, 280);

async function start() {
  try {
    map = await createMap({
      container: document.getElementById("view"),
      onSelect: (i) => go(i),
      onInteract: () => hint.classList.add("is-gone"),
      onReady: () => {
        clearTimeout(slowNote);
        statusEl.hidden = true;
      },
      onError: (error) => showFallback(error?.message),
    });
    map.goTo(0, { intro: true });
  } catch (error) {
    showFallback(error?.message || "This map needs WebGL, which this browser didn’t start.");
    console.error(error);
  }
}

start();
