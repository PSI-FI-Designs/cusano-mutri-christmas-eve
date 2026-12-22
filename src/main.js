import "@fontsource/cormorant-garamond/latin-500.css";
import "@fontsource/cormorant-garamond/latin-500-italic.css";
import "@fontsource/cormorant-garamond/latin-600.css";
import "@fontsource/outfit/latin-400.css";
import "@fontsource/outfit/latin-500.css";
import "./style.css";

import { TextureLoader, SRGBColorSpace } from "three";
import { STOPS } from "./story.js";
import { TERRAIN } from "./terrain-meta.js";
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
const canvas = document.getElementById("view");

let index = 0;
let map = null;

function renderStop(i) {
  const stop = STOPS[i];
  eyebrow.textContent = stop.eyebrow;
  title.textContent = stop.title;
  kicker.textContent = stop.kicker;
  body.replaceChildren();
  for (const paragraph of stop.paragraphs) {
    const p = document.createElement("p");
    p.textContent = paragraph;
    body.appendChild(p);
  }
  body.scrollTop = 0;
  requestAnimationFrame(() => {
    body.classList.toggle("can-scroll", body.scrollHeight > body.clientHeight + 6);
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
  const [buffer, albedo] = await Promise.all([
    fetch("/dem.bin").then((response) => {
      if (!response.ok) throw new Error("The elevation file did not load.");
      return response.arrayBuffer();
    }),
    new TextureLoader().loadAsync("/albedo.webp"),
  ]);
  const dem = new Uint16Array(buffer);
  if (dem.length !== TERRAIN.rows * TERRAIN.cols) {
    throw new Error("Elevation grid does not match this map.");
  }
  albedo.colorSpace = SRGBColorSpace;
  albedo.anisotropy = 8;
  map = createMap({
    canvas,
    dem,
    albedo,
    onSelect: (i) => go(i),
    onInteract: () => hint.classList.add("is-gone"),
    chrome: () => ({
      card: card.classList.contains("is-hidden") ? null : card.getBoundingClientRect(),
      header: document.querySelector(".top").getBoundingClientRect(),
    }),
  });
  map.goTo(0, { immediate: false, intro: true });
    clearTimeout(slowNote);
    statusEl.hidden = true;
  } catch (error) {
    clearTimeout(slowNote);
    statusEl.hidden = true;
    const fallback = document.getElementById("fallback");
    fallback.hidden = false;
    fallback.textContent = error?.message || "The map could not start.";
    console.error(error);
  }
}

start();
