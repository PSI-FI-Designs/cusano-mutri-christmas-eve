import {
  ACESFilmicToneMapping,
  BufferAttribute,
  BufferGeometry,
  CircleGeometry,
  Color,
  CylinderGeometry,
  DirectionalLight,
  DoubleSide,
  Float32BufferAttribute,
  Fog,
  Group,
  HemisphereLight,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  PerspectiveCamera,
  RingGeometry,
  Scene,
  ShaderMaterial,
  SphereGeometry,
  SRGBColorSpace,
  Vector2,
  Vector3,
  WebGLRenderer,
  Raycaster,
} from "three";
import { Line2 } from "three/examples/jsm/lines/Line2.js";
import { LineMaterial } from "three/examples/jsm/lines/LineMaterial.js";
import { LineGeometry } from "three/examples/jsm/lines/LineGeometry.js";
import { TERRAIN } from "./terrain-meta.js";
import { QUIET, STOPS } from "./story.js";

// World units are kilometers. North is -Z, east is +X, up is +Y.
// Relief is exaggerated so the Matese reads on a phone.
const EXAG = 5.8;
const FOV = 46;

const GOLD = new Color("#e0b15c");
const STRAW = new Color("#f3ddb0");
const WINE = new Color("#e7a0a8");

const tmp = new Vector3();
const tmp2 = new Vector3();
const ndc = new Vector2();
const raycaster = new Raycaster();

function clamp(v, a, b) {
  return Math.max(a, Math.min(b, v));
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function ease(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function projection() {
  const midLat = (TERRAIN.lat0 + TERRAIN.lat1) / 2;
  const midLon = (TERRAIN.lon0 + TERRAIN.lon1) / 2;
  const kmPerLat = 111.32;
  const kmPerLon = 111.32 * Math.cos((midLat * Math.PI) / 180);
  return {
    toX: (lon) => (lon - midLon) * kmPerLon,
    toZ: (lat) => -(lat - midLat) * kmPerLat,
    toLon: (x) => x / kmPerLon + midLon,
    toLat: (z) => midLat - z / kmPerLat,
  };
}

function sampleMeters(dem, lat, lon) {
  const { lat0, lat1, lon0, lon1, rows, cols } = TERRAIN;
  const fc = clamp(((lon - lon0) / (lon1 - lon0)) * (cols - 1), 0, cols - 1.001);
  const fr = clamp(((lat - lat0) / (lat1 - lat0)) * (rows - 1), 0, rows - 1.001);
  const c0 = Math.floor(fc);
  const r0 = Math.floor(fr);
  const tc = fc - c0;
  const tr = fr - r0;
  const at = (r, c) => dem[r * cols + c];
  return (
    (at(r0, c0) * (1 - tc) + at(r0, c0 + 1) * tc) * (1 - tr) +
    (at(r0 + 1, c0) * (1 - tc) + at(r0 + 1, c0 + 1) * tc) * tr
  );
}

function buildTerrain(dem, albedo, proj) {
  const { rows, cols, lat0, lat1, lon0, lon1 } = TERRAIN;
  const positions = new Float32Array(rows * cols * 3);
  const uvs = new Float32Array(rows * cols * 2);
  for (let r = 0; r < rows; r++) {
    const lat = lat0 + ((lat1 - lat0) * r) / (rows - 1);
    const v = r / (rows - 1);
    for (let c = 0; c < cols; c++) {
      const lon = lon0 + ((lon1 - lon0) * c) / (cols - 1);
      const i = r * cols + c;
      positions[i * 3] = proj.toX(lon);
      positions[i * 3 + 1] = (dem[i] / 1000) * EXAG;
      positions[i * 3 + 2] = proj.toZ(lat);
      uvs[i * 2] = c / (cols - 1);
      uvs[i * 2 + 1] = v;
    }
  }
  const indices = new Uint32Array((rows - 1) * (cols - 1) * 6);
  let k = 0;
  for (let r = 0; r < rows - 1; r++) {
    for (let c = 0; c < cols - 1; c++) {
      const i = r * cols + c;
      // Counter-clockwise from above so normals point up (north is -Z).
      indices[k++] = i;
      indices[k++] = i + 1;
      indices[k++] = i + cols;
      indices[k++] = i + 1;
      indices[k++] = i + cols + 1;
      indices[k++] = i + cols;
    }
  }
  const geo = new BufferGeometry();
  geo.setAttribute("position", new Float32BufferAttribute(positions, 3));
  geo.setAttribute("uv", new Float32BufferAttribute(uvs, 2));
  geo.setIndex(new BufferAttribute(indices, 1));
  geo.computeVertexNormals();

  const mat = new MeshStandardMaterial({
    map: albedo,
    emissiveMap: albedo,
    emissive: new Color(0xffffff),
    emissiveIntensity: 0.62,
    roughness: 1,
    metalness: 0,
  });
  mat.onBeforeCompile = (shader) => {
    shader.vertexShader = shader.vertexShader
      .replace(
        "#include <fog_pars_vertex>",
        "#include <fog_pars_vertex>\nvarying float vH;",
      )
      .replace("#include <fog_vertex>", "#include <fog_vertex>\nvH = position.y;");
    shader.fragmentShader = shader.fragmentShader
      .replace(
        "#include <fog_pars_fragment>",
        "#include <fog_pars_fragment>\nvarying float vH;",
      )
      .replace(
        "#include <fog_fragment>",
        `#include <fog_fragment>
         {
           float mist = smoothstep(2.4, 0.2, vH);
           gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(0.55, 0.40, 0.30), mist * 0.22);
         }`,
      );
  };

  const mesh = new Mesh(geo, mat);
  mesh.frustumCulled = false;

  const edge = [];
  for (let c = 0; c < cols; c++) edge.push(c);
  for (let r = 1; r < rows - 1; r++) edge.push(r * cols + cols - 1);
  for (let c = cols - 1; c >= 0; c--) edge.push((rows - 1) * cols + c);
  for (let r = rows - 2; r >= 1; r--) edge.push(r * cols);
  edge.push(edge[0]);
  const skirtPos = [];
  const skirtIdx = [];
  for (let i = 0; i < edge.length; i++) {
    const vi = edge[i];
    skirtPos.push(
      positions[vi * 3],
      positions[vi * 3 + 1],
      positions[vi * 3 + 2],
      positions[vi * 3],
      -0.35,
      positions[vi * 3 + 2],
    );
  }
  for (let i = 0; i < edge.length - 1; i++) {
    const a = i * 2;
    const b = a + 1;
    const c = a + 2;
    const d = a + 3;
    skirtIdx.push(a, b, c, c, b, d);
  }
  const skirtGeo = new BufferGeometry();
  skirtGeo.setAttribute("position", new Float32BufferAttribute(skirtPos, 3));
  skirtGeo.setIndex(skirtIdx);
  skirtGeo.computeVertexNormals();
  const skirt = new Mesh(
    skirtGeo,
    new MeshBasicMaterial({ color: 0x6a4636, side: DoubleSide }),
  );
  skirt.frustumCulled = false;
  return { mesh, skirt };
}

function makeSky() {
  const geo = new SphereGeometry(420, 28, 18);
  const mat = new ShaderMaterial({
    side: DoubleSide,
    depthWrite: false,
    uniforms: {
      uZenith: { value: new Color("#2a211c") },
      uHorizon: { value: new Color("#c4784a") },
      uGround: { value: new Color("#6b4a38") },
      uSun: { value: new Vector3(-0.62, 0.28, 0.42).normalize() },
    },
    vertexShader: `
      varying vec3 vDir;
      void main() {
        vec4 world = modelMatrix * vec4(position, 1.0);
        vDir = world.xyz - cameraPosition;
        gl_Position = projectionMatrix * viewMatrix * world;
      }
    `,
    fragmentShader: `
      varying vec3 vDir;
      uniform vec3 uZenith;
      uniform vec3 uHorizon;
      uniform vec3 uGround;
      uniform vec3 uSun;
      void main() {
        vec3 dir = normalize(vDir);
        float h = dir.y;
        vec3 col = mix(uHorizon, uZenith, smoothstep(0.0, 0.78, h));
        col = mix(uGround, col, smoothstep(-0.85, 0.04, h));
        float sun = pow(max(dot(dir, normalize(uSun)), 0.0), 70.0);
        float band = pow(clamp(1.0 - abs(h * 2.4), 0.0, 1.0), 3.0);
        col += vec3(1.0, 0.62, 0.28) * sun * 0.65;
        col += uHorizon * band * 0.18;
        gl_FragColor = vec4(col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,
  });
  const sky = new Mesh(geo, mat);
  sky.frustumCulled = false;
  sky.renderOrder = -1;
  return sky;
}

function placeOnGround(proj, dem, lat, lon) {
  const x = proj.toX(lon);
  const z = proj.toZ(lat);
  const y = (sampleMeters(dem, lat, lon) / 1000) * EXAG;
  return new Vector3(x, y, z);
}

function buildPin(colorHex, index) {
  const color = new Color(colorHex);
  const group = new Group();
  const stemGeo = new CylinderGeometry(0.04, 0.075, 1, 12);
  stemGeo.translate(0, 0.5, 0);
  const headGeo = new SphereGeometry(0.15, 20, 16);
  headGeo.translate(0, 1.08, 0);
  const hitGeo = new SphereGeometry(0.46, 10, 8);
  hitGeo.translate(0, 1.02, 0);
  const stemMat = new MeshStandardMaterial({
    color: color.clone().multiplyScalar(0.72),
    emissive: color,
    emissiveIntensity: 0.18,
    roughness: 0.5,
    metalness: 0.12,
  });
  const headMat = new MeshStandardMaterial({
    color,
    emissive: color,
    emissiveIntensity: 0.42,
    roughness: 0.34,
    metalness: 0.18,
  });
  const hitMat = new MeshBasicMaterial({
    transparent: true,
    opacity: 0.01,
    depthWrite: false,
    colorWrite: false,
  });
  const stem = new Mesh(stemGeo, stemMat);
  const head = new Mesh(headGeo, headMat);
  const hit = new Mesh(hitGeo, hitMat);
  hit.userData.index = index;
  group.add(stem, head, hit);

  const ring = new Mesh(
    new RingGeometry(0.42, 0.62, 40),
    new MeshBasicMaterial({
      color,
      transparent: true,
      opacity: 0.28,
      depthWrite: false,
      side: DoubleSide,
      toneMapped: false,
    }),
  );
  ring.rotation.x = Math.PI / 2;
  return { group, head, headMat, hit, ring, color };
}

function buildArc(a, b, c) {
  const points = [];
  const colors = [];
  const legs = [
    [a, b, GOLD, STRAW, 36],
    [b, c, STRAW, WINE, 24],
  ];
  for (const [p, q, c0, c1, n] of legs) {
    for (let i = 0; i <= n; i++) {
      if (points.length && i === 0) continue;
      const u = i / n;
      const x = p.x + (q.x - p.x) * u;
      const z = p.z + (q.z - p.z) * u;
      const ground = p.y + (q.y - p.y) * u;
      const y = ground + Math.sin(Math.PI * u) * 7.2 + 0.7;
      points.push(new Vector3(x, y, z));
      const col = c0.clone().lerp(c1, u);
      colors.push(col.r, col.g, col.b);
    }
  }
  // Keep the ribbon above the ridges it crosses.
  return { points, colors };
}

function liftArc(points, terrainY) {
  for (const p of points) {
    const floor = terrainY(p.x, p.z) + 0.55;
    if (p.y < floor) p.y = floor;
  }
}

function makeRibbon(positions, colors, width) {
  const geo = new LineGeometry();
  geo.setPositions(positions);
  geo.setColors(colors);
  const mat = new LineMaterial({
    linewidth: width,
    vertexColors: true,
    transparent: true,
    opacity: 1,
    depthWrite: false,
    toneMapped: false,
  });
  const line = new Line2(geo, mat);
  line.frustumCulled = false;
  line.renderOrder = 2;
  return { line, mat };
}

export function createMap({ canvas, dem, albedo, onSelect, onInteract, chrome }) {
  const proj = projection();
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const renderer = new WebGLRenderer({
    canvas,
    antialias: true,
    alpha: false,
    powerPreference: "high-performance",
  });
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.setClearColor(0x6b4a38, 1);
  albedo.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());

  const scene = new Scene();
  scene.fog = new Fog(0x6a4636, 70, 480);
  const sky = makeSky();
  scene.add(sky);

  const { mesh, skirt } = buildTerrain(dem, albedo, proj);
  const plain = new Mesh(
    new CircleGeometry(480, 72),
    new MeshBasicMaterial({ color: 0x6a4636 }),
  );
  plain.rotation.x = -Math.PI / 2;
  plain.position.y = -0.35;
  plain.frustumCulled = false;
  scene.add(plain, mesh, skirt);

  scene.add(new HemisphereLight(0xffe1c4, 0x3a2a22, 0.55));
  const sun = new DirectionalLight(0xffc894, 1.35);
  sun.position.set(-18, 16, 14);
  scene.add(sun);

  const terrainY = (x, z) => (sampleMeters(dem, proj.toLat(z), proj.toLon(x)) / 1000) * EXAG;
  const terrainClearance = (x, z) => {
    let peak = 0;
    for (const dx of [-1.2, 0, 1.2]) {
      for (const dz of [-1.2, 0, 1.2]) peak = Math.max(peak, terrainY(x + dx, z + dz));
    }
    return peak;
  };

  const pins = [];
  const hits = [];
  STOPS.forEach((stop, index) => {
    if (!stop.place) return;
    const base = placeOnGround(proj, dem, stop.place.lat, stop.place.lon);
    const pin = buildPin(stop.place.color, index);
    pin.group.position.copy(base);
    pin.ring.position.set(base.x, base.y + 0.08, base.z);
    pin.base = base;
    pin.index = index;
    pin.stop = stop;
    scene.add(pin.group, pin.ring);
    hits.push(pin.hit);
    pins.push(pin);

    const button = document.createElement("button");
    button.type = "button";
    button.className = "label";
    button.style.setProperty("--c", stop.place.color);
    button.innerHTML = `<strong></strong><em></em>`;
    button.querySelector("strong").textContent = stop.place.name;
    button.querySelector("em").textContent = stop.place.sub;
    button.addEventListener("click", (event) => {
      event.stopPropagation();
      onSelect(index);
    });
    document.getElementById("labels").appendChild(button);
    pin.label = button;
  });

  const quiet = QUIET.map((town) => {
    const base = placeOnGround(proj, dem, town.lat, town.lon);
    const dot = new Mesh(
      new SphereGeometry(1, 10, 8),
      new MeshBasicMaterial({ color: 0x8a7358 }),
    );
    dot.position.copy(base);
    dot.position.y += 0.05;
    scene.add(dot);
    const label = document.createElement("span");
    label.className = "label is-quiet";
    label.textContent = town.name;
    document.getElementById("labels").appendChild(label);
    return { dot, label, base, name: town.name };
  });

  const [cusano, falanghina, taurasi] = pins.map((p) => p.base);
  const arc = buildArc(cusano, falanghina, taurasi);
  liftArc(arc.points, terrainY);
  const flatPos = [];
  for (const p of arc.points) flatPos.push(p.x, p.y, p.z);
  const halo = makeRibbon(flatPos, arc.colors, 12);
  const core = makeRibbon(flatPos, arc.colors, 3.5);
  scene.add(halo.line, core.line);

  const distLabels = [
    { text: "35 km from Cusano", at: arc.points[Math.floor(arc.points.length * 0.28)] },
    { text: "52 km from Cusano", at: arc.points[Math.floor(arc.points.length * 0.78)] },
  ].map((item) => {
    const el = document.createElement("span");
    el.className = "label-dist";
    el.textContent = item.text;
    document.getElementById("labels").appendChild(el);
    return { el, at: item.at };
  });

  const camera = new PerspectiveCamera(FOV, 1, 0.08, 520);
  const state = { yaw: -0.38, pitch: 0.66, dist: 24, tx: cusano.x, ty: cusano.y, tz: cusano.z };
  let home = { ...state };
  let flight = null;
  let current = 0;
  let arcMix = 0.4;
  let shiftX = 0;
  let shiftY = 0;
  let ready = false;

  function poseFor(stop) {
    let tx;
    let ty;
    let tz;
    if (stop.camera.focus === "all") {
      tx = (cusano.x + falanghina.x + taurasi.x) / 3;
      ty = (cusano.y + falanghina.y + taurasi.y) / 3;
      tz = (cusano.z + falanghina.z + taurasi.z) / 3;
    } else {
      const pin = pins.find((p) => p.index === STOPS.indexOf(stop));
      tx = pin.base.x;
      ty = pin.base.y;
      tz = pin.base.z;
    }
    return {
      yaw: stop.camera.yaw,
      pitch: stop.camera.pitch,
      dist: stop.camera.dist,
      tx,
      ty,
      tz,
    };
  }

  function resize() {
    const w = canvas.clientWidth || window.innerWidth;
    const h = canvas.clientHeight || window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(dpr);
    renderer.setSize(w, h, false);
    camera.aspect = w / Math.max(1, h);
    camera.updateProjectionMatrix();
    halo.mat.resolution.set(w, h);
    core.mat.resolution.set(w, h);
  }

  function placeCamera() {
    const cp = Math.cos(state.pitch);
    const sp = Math.sin(state.pitch);
    const sy = Math.sin(state.yaw);
    const cy = Math.cos(state.yaw);
    const offset = new Vector3(state.dist * cp * sy, state.dist * sp, state.dist * cp * cy);
    const target = new Vector3(state.tx, state.ty, state.tz);
    camera.position.copy(target).add(offset);
    const floor = terrainClearance(camera.position.x, camera.position.z) + 2.2;
    if (camera.position.y < floor) camera.position.y = floor;
    camera.up.set(0, 1, 0);
    camera.lookAt(target);
    camera.updateMatrixWorld();

    const forward = offset.clone().negate().normalize();
    const right = new Vector3().crossVectors(forward, new Vector3(0, 1, 0));
    if (right.lengthSq() < 1e-6) right.set(1, 0, 0);
    right.normalize();
    const up = new Vector3().crossVectors(right, forward).normalize();
    const h = canvas.clientHeight || window.innerHeight;
    const worldH = 2 * Math.tan((FOV * Math.PI) / 180 / 2) * state.dist;
    const look = target.clone();
    look.addScaledVector(right, -(shiftX / h) * worldH);
    look.addScaledVector(up, -(shiftY / h) * worldH);
    camera.lookAt(look);
    camera.updateMatrixWorld();
  }

  function updateShift() {
    const box = chrome?.();
    const w = canvas.clientWidth || window.innerWidth;
    const h = canvas.clientHeight || window.innerHeight;
    let freeLeft = 0;
    let freeRight = w;
    let freeTop = box?.header ? box.header.bottom : 64;
    let freeBottom = h;
    if (box?.card) {
      const card = box.card;
      if (card.width < w * 0.72) {
        if (card.left < w * 0.4) freeLeft = card.right;
        else freeRight = card.left;
      } else {
        freeBottom = card.top;
      }
    }
    const freeCx = (freeLeft + freeRight) / 2;
    const freeCy = (freeTop + freeBottom) / 2;
    const aimX = freeCx - w / 2;
    const aimY = h / 2 - freeCy;
    shiftX = lerp(shiftX, aimX, 0.12);
    shiftY = lerp(shiftY, aimY, 0.12);
  }

  function stepFlight(dt) {
    if (!flight) return;
    flight.t += dt / flight.dur;
    const k = ease(clamp(flight.t, 0, 1));
    let dyaw = flight.to.yaw - flight.from.yaw;
    while (dyaw > Math.PI) dyaw -= Math.PI * 2;
    while (dyaw < -Math.PI) dyaw += Math.PI * 2;
    state.yaw = flight.from.yaw + dyaw * k;
    state.pitch = lerp(flight.from.pitch, flight.to.pitch, k);
    state.dist = lerp(flight.from.dist, flight.to.dist, k);
    state.tx = lerp(flight.from.tx, flight.to.tx, k);
    state.ty = lerp(flight.from.ty, flight.to.ty, k);
    state.tz = lerp(flight.from.tz, flight.to.tz, k);
    if (flight.t >= 1) flight = null;
  }

  function projectToScreen(vec, out) {
    tmp2.copy(vec).applyMatrix4(camera.matrixWorldInverse);
    if (tmp2.z > -0.15) return false;
    tmp.copy(vec).project(camera);
    const w = canvas.clientWidth || window.innerWidth;
    const h = canvas.clientHeight || window.innerHeight;
    out.x = (tmp.x * 0.5 + 0.5) * w;
    out.y = (-tmp.y * 0.5 + 0.5) * h;
    return tmp.x > -1.2 && tmp.x < 1.2 && tmp.y > -1.2 && tmp.y < 1.2;
  }

  function obscured(x, y) {
    const box = chrome?.();
    if (!box) return false;
    const pad = 6;
    if (box.header && y < box.header.bottom + pad && x > box.header.left - pad && x < box.header.right + pad) {
      return true;
    }
    if (box.card && y > box.card.top - pad && x > box.card.left - pad && x < box.card.right + pad) {
      return true;
    }
    return false;
  }

  const screenPt = { x: 0, y: 0 };

  function layoutLabels(now) {
    const selected = STOPS[current]?.id;
    const worldPerPx =
      (2 * Math.tan((FOV * Math.PI) / 180 / 2) * camera.position.distanceTo(tmp.set(state.tx, state.ty, state.tz))) /
      (canvas.clientHeight || window.innerHeight);

    for (const pin of pins) {
      const dist = camera.position.distanceTo(pin.group.position);
      const px = pin.index === current ? 48 : 34;
      const pulse = pin.index === current ? 1 + Math.sin(now * 0.003) * 0.05 : 1;
      pin.group.scale.setScalar(worldPerPx * px * pulse);
      pin.headMat.emissiveIntensity = pin.index === current ? 0.7 : 0.28;
      const ringPx = Math.max(0.7, worldPerPx * 36);
      pin.ring.scale.setScalar(ringPx / 0.62);
      pin.ring.material.opacity = pin.index === current ? 0.5 : 0.22;

      pin.group.updateWorldMatrix(true, true);
      const viewW = canvas.clientWidth || window.innerWidth;
      const viewH = canvas.clientHeight || window.innerHeight;
      const visible = projectToScreen(pin.head.getWorldPosition(tmp), screenPt);
      const edged =
        screenPt.x < 20 || screenPt.x > viewW - 20 || screenPt.y < 8 || screenPt.y > viewH - 8;
      const hide = !visible || edged || obscured(screenPt.x, screenPt.y);
      pin.label.style.opacity = hide ? "0" : "1";
      pin.label.style.pointerEvents = hide ? "none" : "auto";
      pin.label.style.left = `${screenPt.x}px`;
      pin.label.style.top = `${screenPt.y}px`;
      pin.label.classList.toggle("is-selected", pin.index === current);
      pin.label.querySelector("em").style.display = selected === "journey" ? "none" : "";
    }

    for (const town of quiet) {
      const dist = camera.position.distanceTo(town.base);
      const show = dist < 36;
      town.dot.visible = show;
      if (show) {
        const perPx = (2 * Math.tan((FOV * Math.PI) / 180 / 2) * dist) / (canvas.clientHeight || 800);
        town.dot.scale.setScalar(perPx * 3.2);
        town.dot.position.y = town.base.y + perPx * 6;
      }
      const visible = show && projectToScreen(town.dot.position, screenPt);
      const viewW = canvas.clientWidth || window.innerWidth;
      const viewH = canvas.clientHeight || window.innerHeight;
      const edged =
        screenPt.x < 24 || screenPt.x > viewW - 24 || screenPt.y < 8 || screenPt.y > viewH - 8;
      let blocked = !visible || edged || obscured(screenPt.x, screenPt.y);
      if (!blocked) {
        for (const pin of pins) {
          const lx = parseFloat(pin.label.style.left);
          const ly = parseFloat(pin.label.style.top);
          if (Math.hypot(lx - screenPt.x, ly - screenPt.y) < 70) blocked = true;
        }
      }
      town.label.style.opacity = blocked ? "0" : "0.8";
      town.label.style.left = `${screenPt.x}px`;
      town.label.style.top = `${screenPt.y}px`;
    }

    const showDist = selected === "journey";
    for (const item of distLabels) {
      const viewW = canvas.clientWidth || window.innerWidth;
      const viewH = canvas.clientHeight || window.innerHeight;
      const visible = showDist && projectToScreen(item.at, screenPt);
      const edged =
        screenPt.x < 108 || screenPt.x > viewW - 108 || screenPt.y < 64 || screenPt.y > viewH - 64;
      let crowded = false;
      if (visible && !edged) {
        for (const pin of pins) {
          if (pin.label.style.opacity === "0") continue;
          const lx = parseFloat(pin.label.style.left);
          const ly = parseFloat(pin.label.style.top);
          if (Math.hypot(lx - screenPt.x, ly - screenPt.y) < 74) crowded = true;
        }
      }
      item.el.style.opacity = visible && !edged && !crowded && !obscured(screenPt.x, screenPt.y) ? "1" : "0";
      item.el.style.left = `${screenPt.x}px`;
      item.el.style.top = `${screenPt.y}px`;
    }
  }

  function pick(clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    ndc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    ndc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(ndc, camera);
    const found = raycaster.intersectObjects(hits, false);
    if (found.length) onSelect(found[0].object.userData.index);
  }

  const pointers = new Map();
  let gesture = null;
  let lastTap = 0;

  function onDown(event) {
    canvas.setPointerCapture?.(event.pointerId);
    pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
    flight = null;
    if (pointers.size === 1) {
      gesture = { mode: "rotate", moved: 0 };
    } else {
      const [a, b] = [...pointers.values()];
      gesture = { mode: "pinch", dist: Math.hypot(a.x - b.x, a.y - b.y), moved: 20 };
    }
  }

  function onMove(event) {
    const prev = pointers.get(event.pointerId);
    if (!prev) return;
    const dx = event.clientX - prev.x;
    const dy = event.clientY - prev.y;
    pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
    if (pointers.size === 1 && gesture?.mode === "rotate") {
      gesture.moved += Math.abs(dx) + Math.abs(dy);
      state.yaw -= dx * 0.0052;
      state.pitch = clamp(state.pitch + dy * 0.0036, 0.34, 1.28);
      if (gesture.moved > 8) onInteract?.();
    } else if (pointers.size >= 2 && gesture?.mode === "pinch") {
      const [a, b] = [...pointers.values()];
      const d = Math.hypot(a.x - b.x, a.y - b.y);
      if (gesture.dist > 0 && d > 0) {
        state.dist = clamp(state.dist * (gesture.dist / d), 8, 200);
        gesture.dist = d;
        gesture.moved += 8;
        onInteract?.();
      }
    }
    event.preventDefault();
  }

  function onUp(event) {
    const was = gesture;
    pointers.delete(event.pointerId);
    if (pointers.size === 0 && was?.mode === "rotate" && was.moved < 10) {
      const now = performance.now();
      if (now - lastTap < 320) {
        lastTap = 0;
        flyTo(home, true);
      } else {
        lastTap = now;
        pick(event.clientX, event.clientY);
      }
    } else if (pointers.size === 1) {
      gesture = { mode: "rotate", moved: 30 };
    } else {
      gesture = null;
    }
  }

  function onWheel(event) {
    event.preventDefault();
    flight = null;
    onInteract?.();
    state.dist = clamp(state.dist * Math.exp(event.deltaY * 0.00105), 8, 200);
  }

  canvas.addEventListener("pointerdown", onDown);
  canvas.addEventListener("pointermove", onMove, { passive: false });
  canvas.addEventListener("pointerup", onUp);
  canvas.addEventListener("pointercancel", onUp);
  canvas.addEventListener("wheel", onWheel, { passive: false });
  canvas.addEventListener("dblclick", (event) => {
    event.preventDefault();
    flyTo(home, true);
  });

  function flyTo(to, reset) {
    const from = { ...state };
    let dyaw = to.yaw - from.yaw;
    while (dyaw > Math.PI) dyaw -= Math.PI * 2;
    while (dyaw < -Math.PI) dyaw += Math.PI * 2;
    const target = { ...to, yaw: from.yaw + dyaw };
    flight = { from, to: target, t: 0, dur: reduce ? 0.01 : reset ? 0.9 : 1.35 };
    if (reset) home = { ...to, yaw: target.yaw };
  }

  function goTo(index, opts = {}) {
    current = index;
    const to = poseFor(STOPS[index]);
    home = { ...to };
    if (opts.intro) {
      state.yaw = to.yaw;
      state.pitch = Math.min(1.2, to.pitch + 0.1);
      state.dist = to.dist * 1.32;
      state.tx = to.tx;
      state.ty = to.ty;
      state.tz = to.tz;
    }
    flyTo(to, false);
    // flyTo overwrites duration; intro is a little slower.
    if (opts.intro && flight) flight.dur = reduce ? 0.01 : 1.8;
    if (!opts.intro && reduce) flight.dur = 0.01;
  }

  const compass = document.querySelector(".compass");
  let last = performance.now();

  function frame(now) {
    requestAnimationFrame(frame);
    if (document.hidden) {
      last = now;
      return;
    }
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    stepFlight(dt);
    updateShift();
    placeCamera();
    sky.position.copy(camera.position);

    const journey = STOPS[current]?.id === "journey";
    const aim = journey ? 1 : 0.42;
    arcMix = lerp(arcMix, aim, 0.08);
    core.mat.opacity = 0.95 * arcMix;
    halo.mat.opacity = 0.2 * arcMix;

    layoutLabels(now);

    const northFrom = new Vector3(state.tx, state.ty, state.tz);
    const northTo = northFrom.clone();
    northTo.z -= 4;
    if (projectToScreen(northFrom, screenPt)) {
      const ax = screenPt.x;
      const ay = screenPt.y;
      if (projectToScreen(northTo, screenPt)) {
        const ang = Math.atan2(screenPt.x - ax, -(screenPt.y - ay));
        compass.style.transform = `rotate(${ang}rad)`;
      }
    }

    renderer.render(scene, camera);
    if (!ready) {
      ready = true;
window.__MAP_READY = true;
      window.__MAP_STATE = () => ({ flight: flight ? 1 : null });
    }
  }

  resize();
  addEventListener("resize", resize);
  if (window.visualViewport) window.visualViewport.addEventListener("resize", resize);
  requestAnimationFrame(frame);

  return {
    goTo,
    resize,
  };
}
