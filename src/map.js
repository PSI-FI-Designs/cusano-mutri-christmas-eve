import maplibregl from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import { QUIET, STOPS } from "./story.js";

const IMAGERY =
  "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}";
const STREETS_FALLBACK =
  "https://tiles.openfreemap.org/planet/20261214_190122_pt/{z}/{x}/{y}.pbf";

async function streetTileUrl() {
  try {
    const response = await fetch("https://tiles.openfreemap.org/planet", {
      signal: AbortSignal.timeout(4000),
    });
    if (response.ok) {
      const json = await response.json();
      if (json?.tiles?.[0]) return json.tiles[0];
    }
  } catch {
    // The dated planet path still serves the same roads, rivers, and towns.
  }
  return STREETS_FALLBACK;
}
const DEM = "https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png";

const RELIEF_LAYERS = [
  "relief-water",
  "relief-river",
  "relief-stream",
  "relief-road-minor",
  "relief-road-secondary",
  "relief-road-major-casing",
  "relief-road-major",
  "relief-water-name",
  "relief-village",
  "relief-town",
];

/** Same mesh for both drapes. 1.6× is enough to read the Matese without sandcastle spikes. */
const EXAGGERATION = 1.6;

const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function curveThrough(a, b, c, steps = 72) {
  const ctrl = [2 * b[0] - 0.5 * a[0] - 0.5 * c[0], 2 * b[1] - 0.5 * a[1] - 0.5 * c[1]];
  const coords = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const u = 1 - t;
    coords.push([
      u * u * a[0] + 2 * u * t * ctrl[0] + t * t * c[0],
      u * u * a[1] + 2 * u * t * ctrl[1] + t * t * c[1],
    ]);
  }
  return coords;
}

function along(coords, t) {
  const i = Math.round(t * (coords.length - 1));
  return coords[Math.max(0, Math.min(coords.length - 1, i))];
}

function pinButton(stop) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "label";
  button.style.setProperty("--c", stop.place.color);
  button.innerHTML = `<strong></strong><em></em><span class="pin-stem" aria-hidden="true"></span>`;
  button.querySelector("strong").textContent = stop.place.name;
  button.querySelector("em").textContent = stop.place.sub;
  return button;
}

function textMarker(className, text) {
  const el = document.createElement("span");
  el.className = className;
  el.textContent = text;
  return el;
}

export async function createMap({ container, onSelect, onInteract, onReady, onError }) {
  const streetsUrl = await streetTileUrl();
  const places = STOPS.filter((stop) => stop.place);
  const cusano = [places[0].place.lon, places[0].place.lat];
  const falanghina = [places[1].place.lon, places[1].place.lat];
  const taurasi = [places[2].place.lon, places[2].place.lat];
  const route = curveThrough(cusano, falanghina, taurasi);

  let mode = "satellite";
  let ready = false;
  let current = 0;
  let queued = { index: 0, intro: true };

  const map = new maplibregl.Map({
    container,
    style: {
      version: 8,
      glyphs: "https://tiles.openfreemap.org/fonts/{fontstack}/{range}.pbf",
      sources: {
        satellite: {
          type: "raster",
          tiles: [IMAGERY],
          tileSize: 256,
          maxzoom: 19,
          attribution: "Imagery: Esri, Maxar, Earthstar Geographics, and the GIS User Community",
        },
        streets: {
          type: "vector",
          tiles: [streetsUrl],
          maxzoom: 14,
          attribution: "© OpenStreetMap contributors, OpenFreeMap",
        },
        dem: {
          type: "raster-dem",
          tiles: [DEM],
          tileSize: 256,
          encoding: "terrarium",
          maxzoom: 15,
          attribution: "Elevation: AWS Terrain Tiles",
        },
        route: {
          type: "geojson",
          lineMetrics: true,
          data: { type: "Feature", properties: {}, geometry: { type: "LineString", coordinates: route } },
        },
      },
      layers: [
        { id: "background", type: "background", paint: { "background-color": "#14110e" } },
        {
          id: "satellite",
          type: "raster",
          source: "satellite",
          paint: {
            "raster-fade-duration": 0,
            "raster-contrast": 0,
            "raster-saturation": 0,
            "raster-resampling": "linear",
          },
        },
        {
          id: "hillshade",
          type: "hillshade",
          source: "dem",
          layout: { visibility: "none" },
          paint: {
            "hillshade-method": "multidirectional",
            "hillshade-exaggeration": 0.32,
            "hillshade-illumination-direction": 315,
            "hillshade-illumination-altitude": 50,
            "hillshade-illumination-anchor": "map",
            "hillshade-shadow-color": "#2a2118",
            "hillshade-highlight-color": "#fff6e8",
            "hillshade-accent-color": "#6a5344",
          },
        },
        {
          id: "relief-water",
          type: "fill",
          source: "streets",
          "source-layer": "water",
          layout: { visibility: "none" },
          filter: ["!=", ["get", "brunnel"], "tunnel"],
          paint: { "fill-color": "#7eafc4", "fill-opacity": 0.92 },
        },
        {
          id: "relief-river",
          type: "line",
          source: "streets",
          "source-layer": "waterway",
          layout: { visibility: "none", "line-cap": "round", "line-join": "round" },
          filter: ["all", ["==", ["get", "class"], "river"], ["!=", ["get", "brunnel"], "tunnel"]],
          paint: {
            "line-color": "#2f6f96",
            "line-width": ["interpolate", ["linear"], ["zoom"], 8, 1.4, 14, 3.4],
          },
        },
        {
          id: "relief-stream",
          type: "line",
          source: "streets",
          "source-layer": "waterway",
          minzoom: 11,
          layout: { visibility: "none", "line-cap": "round" },
          filter: ["all", ["!=", ["get", "class"], "river"], ["!=", ["get", "brunnel"], "tunnel"]],
          paint: {
            "line-color": "#4d86a6",
            "line-width": ["interpolate", ["linear"], ["zoom"], 11, 0.8, 15, 2],
          },
        },
        {
          id: "relief-road-minor",
          type: "line",
          source: "streets",
          "source-layer": "transportation",
          minzoom: 12,
          layout: { visibility: "none", "line-cap": "round", "line-join": "round" },
          filter: [
            "all",
            ["match", ["geometry-type"], ["LineString", "MultiLineString"], true, false],
            ["!=", ["get", "brunnel"], "tunnel"],
            ["match", ["get", "class"], ["minor", "service", "street"], true, false],
          ],
          paint: {
            "line-color": "#c4b49a",
            "line-width": ["interpolate", ["linear"], ["zoom"], 12, 0.6, 16, 2.4],
          },
        },
        {
          id: "relief-road-secondary",
          type: "line",
          source: "streets",
          "source-layer": "transportation",
          minzoom: 9,
          layout: { visibility: "none", "line-cap": "round", "line-join": "round" },
          filter: [
            "all",
            ["match", ["geometry-type"], ["LineString", "MultiLineString"], true, false],
            ["!=", ["get", "brunnel"], "tunnel"],
            ["match", ["get", "class"], ["tertiary", "secondary"], true, false],
          ],
          paint: {
            "line-color": "#8d6844",
            "line-width": ["interpolate", ["linear"], ["zoom"], 9, 1.1, 15, 3.6],
          },
        },
        {
          id: "relief-road-major-casing",
          type: "line",
          source: "streets",
          "source-layer": "transportation",
          layout: { visibility: "none", "line-cap": "round", "line-join": "round" },
          filter: [
            "all",
            ["match", ["geometry-type"], ["LineString", "MultiLineString"], true, false],
            ["!=", ["get", "brunnel"], "tunnel"],
            ["match", ["get", "class"], ["motorway", "trunk", "primary"], true, false],
          ],
          paint: {
            "line-color": "#f7f0e2",
            "line-width": ["interpolate", ["linear"], ["zoom"], 7, 2.4, 15, 7],
          },
        },
        {
          id: "relief-road-major",
          type: "line",
          source: "streets",
          "source-layer": "transportation",
          layout: { visibility: "none", "line-cap": "round", "line-join": "round" },
          filter: [
            "all",
            ["match", ["geometry-type"], ["LineString", "MultiLineString"], true, false],
            ["!=", ["get", "brunnel"], "tunnel"],
            ["match", ["get", "class"], ["motorway", "trunk", "primary"], true, false],
          ],
          paint: {
            "line-color": "#a15c2e",
            "line-width": ["interpolate", ["linear"], ["zoom"], 7, 1.3, 15, 4.6],
          },
        },
        {
          id: "route-casing",
          type: "line",
          source: "route",
          layout: { "line-cap": "round", "line-join": "round" },
          paint: {
            "line-color": "#1a120c",
            "line-width": ["interpolate", ["linear"], ["zoom"], 8, 4.5, 14, 8],
            "line-opacity": 0.4,
          },
        },
        {
          id: "route",
          type: "line",
          source: "route",
          layout: { "line-cap": "round", "line-join": "round" },
          paint: {
            "line-width": ["interpolate", ["linear"], ["zoom"], 8, 2.2, 14, 4],
            "line-opacity": 0.9,
            "line-gradient": [
              "interpolate",
              ["linear"],
              ["line-progress"],
              0,
              "#e0b15c",
              0.55,
              "#f0d9a0",
              1,
              "#9a303c",
            ],
          },
        },
        {
          id: "relief-water-name",
          type: "symbol",
          source: "streets",
          "source-layer": "waterway",
          minzoom: 11,
          layout: {
            visibility: "none",
            "symbol-placement": "line",
            "text-field": ["coalesce", ["get", "name"], ["get", "name:latin"]],
            "text-font": ["Noto Sans Regular"],
            "text-size": 11,
          },
          paint: { "text-color": "#245f82", "text-halo-color": "#f4ead8", "text-halo-width": 1.2 },
        },
        {
          id: "relief-village",
          type: "symbol",
          source: "streets",
          "source-layer": "place",
          minzoom: 10,
          filter: ["==", ["get", "class"], "village"],
          layout: {
            visibility: "none",
            "text-field": ["coalesce", ["get", "name"], ["get", "name:latin"]],
            "text-font": ["Noto Sans Regular"],
            "text-size": ["interpolate", ["linear"], ["zoom"], 10, 11, 14, 13],
            "text-max-width": 8,
          },
          paint: { "text-color": "#3c2c20", "text-halo-color": "#f6efe2", "text-halo-width": 1.4 },
        },
        {
          id: "relief-town",
          type: "symbol",
          source: "streets",
          "source-layer": "place",
          minzoom: 7,
          filter: ["match", ["get", "class"], ["city", "town"], true, false],
          layout: {
            visibility: "none",
            "text-field": ["coalesce", ["get", "name"], ["get", "name:latin"]],
            "text-font": ["Noto Sans Bold"],
            "text-size": ["interpolate", ["linear"], ["zoom"], 7, 12, 13, 15],
            "text-max-width": 8,
          },
          paint: { "text-color": "#2a1c14", "text-halo-color": "#f7f1e6", "text-halo-width": 1.6 },
        },
      ],
      terrain: { source: "dem", exaggeration: EXAGGERATION },
    },
    center: cusano,
    zoom: 12.2,
    pitch: 48,
    bearing: -24,
    maxPitch: 68,
    minZoom: 7.4,
    maxZoom: 17,
    renderWorldCopies: false,
    fadeDuration: 0,
    attributionControl: false,
    logoPosition: "bottom-right",
    doubleClickZoom: false,
    dragRotate: true,
    pitchWithRotate: true,
    touchPitch: true,
    canvasContextAttributes: { antialias: true },
    maxBounds: [
      [13.5, 40.05],
      [16.4, 42.2],
    ],
  });

  map.addControl(new maplibregl.AttributionControl({ compact: true }), "bottom-right");
  map.keyboard.disable();
  map.touchZoomRotate.enable();
  map.dragPan.enable();

  const markers = [];

  places.forEach((stop) => {
    const index = STOPS.indexOf(stop);
    const element = pinButton(stop);
    element.addEventListener("click", (event) => {
      event.stopPropagation();
      onSelect(index);
    });
    const marker = new maplibregl.Marker({
      element,
      anchor: "bottom",
      pitchAlignment: "viewport",
      rotationAlignment: "viewport",
      opacityWhenCovered: 0.3,
      subpixelPositioning: true,
    })
      .setLngLat([stop.place.lon, stop.place.lat])
      .addTo(map);
    markers.push({ kind: "pin", index, element, marker });
  });

  for (const town of QUIET) {
    const element = textMarker("label is-quiet", town.name);
    const marker = new maplibregl.Marker({
      element,
      anchor: "top",
      pitchAlignment: "viewport",
      opacityWhenCovered: 0.15,
      subpixelPositioning: true,
    })
      .setLngLat([town.lon, town.lat])
      .addTo(map);
    markers.push({ kind: "quiet", element, marker });
  }

  const distances = [
    { text: "35 km from Cusano", at: along(route, 0.3) },
    { text: "52 km from Cusano", at: along(route, 0.74) },
  ].map((item) => {
    const element = textMarker("label-dist", item.text);
    const marker = new maplibregl.Marker({
      element,
      anchor: "center",
      pitchAlignment: "viewport",
      opacityWhenCovered: 0.2,
    })
      .setLngLat(item.at)
      .addTo(map);
    return { kind: "dist", element, marker };
  });

  function chromePadding() {
    const el = map.getContainer();
    const w = el.clientWidth || window.innerWidth;
    const h = el.clientHeight || window.innerHeight;
    const headerBottom = document.querySelector(".top")?.getBoundingClientRect().bottom ?? 64;
    const top = Math.max(72, Math.round(headerBottom) + 58);
    const hidden = document.getElementById("card")?.classList.contains("is-hidden");
    if (hidden) return { top: Math.min(top, 84), right: 16, bottom: 22, left: 16 };
    if (w >= 920 || h <= 520) {
      const cardWidth = h <= 520 ? Math.min(420, w * 0.5) : 400;
      return { top: 18, right: 20, bottom: 18, left: Math.round(cardWidth + 34) };
    }
    return { top, right: 12, bottom: Math.round(Math.min(h * 0.58, 520) + 20), left: 12 };
  }

  function framed(index) {
    const stop = STOPS[index];
    const padding = chromePadding();
    const mobile = (map.getContainer().clientWidth || window.innerWidth) < 920;
    if (stop.id === "journey") {
      return {
        center: mobile ? [14.66, 41.15] : [14.7, 41.15],
        zoom: mobile ? 8.58 : 9.35,
        bearing: -6,
        pitch: mobile ? 32 : 46,
        padding: { ...padding, top: padding.top + (mobile ? 36 : 0) },
      };
    }
    const preset = {
      cusano: { zoom: mobile ? 13.15 : 13.85, pitch: mobile ? 50 : 60, bearing: -30 },
      falanghina: { zoom: mobile ? 11.7 : 12.35, pitch: mobile ? 48 : 56, bearing: -12 },
      taurasi: { zoom: mobile ? 12.75 : 13.45, pitch: mobile ? 50 : 58, bearing: 20 },
    }[stop.id];
    return {
      center: [stop.place.lon, stop.place.lat],
      zoom: preset.zoom,
      pitch: preset.pitch,
      bearing: preset.bearing,
      padding,
    };
  }

  function applySky(next) {
    if (next === "relief") {
      map.setSky({
        "sky-color": "#d7c4a2",
        "sky-horizon-blend": 0.55,
        "horizon-color": "#f3e6d0",
        "horizon-fog-blend": 0.08,
        "fog-color": "#ead9bc",
        "fog-ground-blend": 0.02,
        "atmosphere-blend": 0.2,
      });
      return;
    }
    map.setSky({
      "sky-color": "#8ea6bb",
      "sky-horizon-blend": 0.35,
      "horizon-color": "#d5dde6",
      "horizon-fog-blend": 0,
      "fog-color": "#c5d0db",
      "fog-ground-blend": 0,
      "atmosphere-blend": 0,
    });
  }

  function updateToggle() {
    for (const id of ["mode-satellite", "mode-relief"]) {
      const button = document.getElementById(id);
      if (!button) continue;
      const on = (id === "mode-satellite" && mode === "satellite") || (id === "mode-relief" && mode === "relief");
      button.setAttribute("aria-pressed", on ? "true" : "false");
    }
    document.getElementById("app")?.setAttribute("data-basemap", mode);
  }

  function setMode(next) {
    if (next !== "satellite" && next !== "relief") return;
    mode = next;
    updateToggle();
    if (!ready) return;
    map.setLayoutProperty("satellite", "visibility", next === "satellite" ? "visible" : "none");
    for (const id of RELIEF_LAYERS) {
      map.setLayoutProperty(id, "visibility", next === "relief" ? "visible" : "none");
    }
    map.setLayoutProperty("hillshade", "visibility", next === "relief" ? "visible" : "none");
    map.setPaintProperty("hillshade", "hillshade-exaggeration", 0.72);
    map.setPaintProperty("hillshade", "hillshade-highlight-color", next === "relief" ? "#fff6e8" : "rgba(255, 246, 232, 0)");
    map.setPaintProperty("background", "background-color", next === "relief" ? "#efe2c8" : "#14110e");
    applySky(next);
  }

  function updatePins() {
    const journey = STOPS[current]?.id === "journey";
    for (const item of markers) {
      if (item.kind !== "pin") continue;
      item.element.classList.toggle("is-selected", item.index === current);
      const em = item.element.querySelector("em");
      if (em) em.hidden = journey;
    }
    const opacity = journey ? 0.95 : 0.62;
    map.setPaintProperty("route", "line-opacity", opacity);
    map.setPaintProperty("route-casing", "line-opacity", journey ? 0.48 : 0.28);
  }

  function fly(index, { intro = false, reset = false } = {}) {
    current = index;
    updatePins();
    const camera = framed(index);
    const duration = reduce ? 0 : reset ? 650 : intro ? 1500 : 1100;
    if (intro && !reduce) {
      map.jumpTo({
        ...camera,
        zoom: Math.max(8.6, camera.zoom - 1.05),
        pitch: Math.max(32, camera.pitch - 16),
      });
    }
    map.easeTo({ ...camera, duration });
  }

  function goTo(index, opts = {}) {
    queued = { index, intro: !!opts.intro };
    if (!ready) return;
    fly(index, opts);
  }

  function refit() {
    if (!ready) return;
    map.easeTo({ padding: chromePadding(), duration: reduce ? 0 : 420 });
  }

  function obscured(x, y) {
    const pad = 0;
    const boxes = [];
    const header = document.querySelector(".top");
    const card = document.getElementById("card");
    const toggle = document.querySelector(".basemap");
    if (header) boxes.push(header.getBoundingClientRect());
    if (card && !card.classList.contains("is-hidden")) boxes.push(card.getBoundingClientRect());
    if (toggle) boxes.push(toggle.getBoundingClientRect());
    return boxes.some((box) => x > box.left - pad && x < box.right + pad && y > box.top - pad && y < box.bottom + pad);
  }

  function layoutOverlays() {
    if (!ready) return;
    const w = map.getContainer().clientWidth;
    const h = map.getContainer().clientHeight;
    const zoom = map.getZoom();
    const pins = markers.filter((item) => item.kind === "pin");
    const pinPoints = pins.map((item) => {
      const point = map.project(item.marker.getLngLat());
      return { item, point };
    });

    for (const { item, point } of pinPoints) {
      const off =
        point.x < 4 || point.y < 4 || point.x > w - 4 || point.y > h - 4 || obscured(point.x, point.y);
      item.element.classList.toggle("is-hidden-pin", off);
    }

    for (const item of markers) {
      if (item.kind !== "quiet") continue;
      const point = map.project(item.marker.getLngLat());
      let hide = mode !== "satellite" || zoom < 12;
      if (!hide) {
        const off = point.x < 8 || point.y < 8 || point.x > w - 8 || point.y > h - 8 || obscured(point.x, point.y);
        const crowded = pinPoints.some(
          (pin) => !pin.item.element.classList.contains("is-hidden-pin") && Math.hypot(pin.point.x - point.x, pin.point.y - point.y) < 68,
        );
        hide = off || crowded;
      }
      item.element.classList.toggle("is-hidden-pin", hide);
    }

    const showDist = STOPS[current]?.id === "journey";
    for (const item of distances) {
      const point = map.project(item.marker.getLngLat());
      let hide = !showDist;
      if (!hide) {
        const off = point.x < 70 || point.y < 48 || point.x > w - 70 || point.y > h - 36 || obscured(point.x, point.y);
        const crowded = pinPoints.some(
          (pin) => !pin.item.element.classList.contains("is-hidden-pin") && Math.hypot(pin.point.x - point.x, pin.point.y - point.y) < 78,
        );
        hide = off || crowded;
      }
      item.element.classList.toggle("is-hidden-pin", hide);
    }

    const compass = document.querySelector(".compass");
    if (compass) compass.style.transform = `rotate(${-map.getBearing()}deg)`;
  }

  map.on("load", () => {
    ready = true;
    applySky(mode);
    setMode(mode);
    fly(queued.index, { intro: queued.intro });
    window.__MAP_READY = true;
    onReady?.();
  });

  map.on("error", (event) => {
    const error = event?.error;
    const message = error?.message || "";
    if (error?.name === "AJAXError" || /tile|sprite|glyph|Failed to fetch/i.test(message)) return;
    if (/WebGL|style/i.test(message)) onError?.(error);
  });

  map.on("render", layoutOverlays);
  for (const name of ["dragstart", "zoomstart", "rotatestart", "pitchstart"]) {
    map.on(name, (event) => {
      if (event.originalEvent) onInteract?.();
    });
  }
  map.on("dblclick", (event) => {
    event.preventDefault();
    if (ready) fly(current, { reset: true });
  });

  document.getElementById("mode-satellite")?.addEventListener("click", () => setMode("satellite"));
  document.getElementById("mode-relief")?.addEventListener("click", () => setMode("relief"));
  updateToggle();

  addEventListener("resize", () => map.resize());
  window.visualViewport?.addEventListener("resize", () => map.resize());

  window.__MAP_STATE = () => ({
    mode,
    ready,
    idle: ready && map.loaded() && map.areTilesLoaded() && !map.isMoving(),
    zoom: ready ? map.getZoom() : 0,
    pitch: ready ? map.getPitch() : 0,
    exaggeration: EXAGGERATION,
  });

  return {
    goTo,
    resize: () => map.resize(),
    refit,
    setMode,
  };
}
