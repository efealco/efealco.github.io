import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";

const gsap = window.gsap;
const ScrollTrigger = window.ScrollTrigger;
gsap.registerPlugin(ScrollTrigger);

const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
if (reduced) document.documentElement.classList.add("reduced");

/* Shared pointer state (normalized 0..1, y down) */
const pointer = { x: 0.5, y: 0.5, px: 0, py: 0, vx: 0, vy: 0 };
window.addEventListener("pointermove", (e) => {
  pointer.px = e.clientX;
  pointer.py = e.clientY;
  pointer.x = e.clientX / window.innerWidth;
  pointer.y = e.clientY / window.innerHeight;
}, { passive: true });

/* =========================================================
   i18n
   ========================================================= */
const EN = {
  "nav.about": "About", "nav.exp": "Experience", "nav.work": "Projects", "nav.skills": "Skills", "nav.beyond": "Beyond code", "nav.contact": "Contact",
  "hero.eyebrow": "Full-Stack Developer · Istanbul",
  "hero.lead": "For 5 years I've been building modern, scalable web and mobile applications — turning complex requirements into <em>reliable</em>, intuitive software.",
  "hero.cta1": "See my work", "hero.cta2": "Say hello",
  "hero.meta1": "React · Angular · React Native", "hero.meta2": "Node.js · Python · C++ · Qt", "hero.scroll": "Scroll",
  "about.label": "About",
  "about.statement": "I'm Efe — a frontend-heavy full-stack developer who loves working where product, design and engineering meet, turning complex requirements into reliable, intuitive and maintainable software.",
  "about.p1": "My focus is JavaScript and TypeScript; I build with React, Angular and React Native. With Node.js, Python, C++, Java and Qt I also ship backend and system-level solutions, so I can work across the whole development lifecycle.",
  "about.p2": "I've worked on industrial digitalization projects with teams in Germany, Austria, Poland and Romania — including a traffic control system deployed across 500+ towers in Germany.",
  "about.stat1": "years of experience", "about.stat2": "towers running our system", "about.stat3": "countries of collaboration",
  "about.hint": "↖ drag & play",
  "services.label": "What I do", "services.title": "From the visible interface <em>to the invisible architecture.</em>",
  "services.s1t": "Web applications", "services.s1d": "Fast, accessible and maintainable enterprise products with React, Angular and Next.js.",
  "services.s2t": "Mobile apps", "services.s2d": "Cross-platform with React Native; native experiences with Kotlin and SwiftUI.",
  "services.s3t": "Backend & systems", "services.s3d": "Node.js and Python microservices, PostgreSQL, system-level work with C++/Qt.",
  "services.s4t": "Infrastructure & AI", "services.s4d": "Docker, Jenkins and CI/CD pipelines; AI-assisted development and training.",
  "journey.label": "Experience", "journey.title": "Five years, four countries, <em>a lot of systems.</em>",
  "journey.y1": "Nov 2026 — Now", "journey.m1": "Freelance · Remote",
  "journey.d1": "Teaching AI-assisted software development and full-stack technologies, mentoring developers.",
  "journey.y2": "Jun 2024 — Jul 2026", "journey.m2": "Istanbul · Remote",
  "journey.d2": "Industrial digitalization projects with Cloudflight GmbH teams across Germany, Poland, Romania and Austria. On a traffic control system deployed across 500+ towers in Germany: AngularJS frontend, backend microservices, PostgreSQL, system integration and Docker/Jenkins infrastructure improvements.",
  "journey.y3": "Nov 2022 — Jul 2024",
  "journey.d3": "Designed and built a role-based digital operations board in React that unifies sales, production and delivery workflows for paperless manufacturing; delivered mobile solutions with React Native.",
  "journey.y4": "Jan 2022 — Oct 2022", "journey.m4": "Istanbul · Intern → Full-time",
  "journey.d4": "Built enterprise-grade web applications with React and TypeScript, focused on scalable, maintainable and reusable frontend architecture.",
  "journey.certs": "Certificate programs", "journey.cv": "Download my CV (PDF)",
  "work.label": "Selected work", "work.title": "Open-source <em>side projects.</em>",
  "work.bd": "A multi-tenant, AI-assisted helpdesk. In the live demo the whole backend, PostgreSQL included, runs in the browser. SLA tracking, Claude-powered triage and reply drafts, analytics; 480+ tests.",
  "work.ats": "Replay, debug and compare Claude agent runs: an animated swimlane graph, a timeline with the critical path, cost and cache analytics, and a diff between two runs.",
  "work.fm": "A web and mobile guitar app from a single React Native codebase. The tuner's note detection is written from scratch in TypeScript; there is also an audio-clock metronome and practice tracking. The demo shows web and iPhone views side by side, synced live.",
  "work.p1": "A modular, scalable analytics dashboard built with Feature-Sliced Design. Server state with TanStack Query, UI state with Zustand; mocked API with MSW and tests with Vitest.",
  "work.p2": "Full-stack task management with Django + React. JWT auth, async notifications via Celery, object-level permissions and Docker containerisation.",
  "work.p3": "A drag-and-drop Kanban board with light/dark themes. Smooth interactions with dnd-kit, a scalable state architecture and persistent local storage.",
  "work.p4": "A SaaS dashboard for freelance developers: role-based auth, CRUD flows, mock payments and tests.",
  "work.p5": "SwiftUI booking and filterable/sortable menu apps built for the Meta iOS Developer program.",
  "work.p6": "A responsive restaurant site with a reservation flow, built for the Meta Front-End Developer program.",
  "work.more": "See all", "work.demo": "Live demo",
  "skills.label": "Toolbox", "skills.title": "The right tool <em>for every job.</em>",
  "skills.g1": "Core", "skills.g2": "State & Data", "skills.g3": "Mobile", "skills.g4": "Backend", "skills.g5": "Infra & Tools",
  "skills.hint": "drag to rotate",
  "beyond.label": "Beyond code", "beyond.title": "When I need to unwind, <em>I pick up my guitar.</em>",
  "beyond.sub": "Strum the strings with your cursor. Don't forget to turn the sound on.",
  "beyond.soundOff": "Sound off", "beyond.soundOn": "Sound on",
  "contact.label": "Contact", "contact.l1": "Got an idea?", "contact.l2": "Let's talk.", "contact.write": "Write me", "contact.cv": "Download CV ↓",
  "footer.made": "Made with Three.js, GSAP and plenty of coffee.", "footer.top": "↑ Back to top",
  "meta.desc": "Efe Alço — frontend-heavy Full-Stack Software Developer with 5 years of experience. React, Angular, React Native, Node.js.",
  "aria.top": "Back to top", "aria.nav": "Main menu", "aria.lang": "Change language", "aria.menu": "Menu", "aria.scroll": "Scroll down",
  "aria.portrait": "Oil-painting style portrait of Efe Alço",
};
const TR = { "beyond.soundOn": "Ses açık" };
document.querySelectorAll("[data-i18n]").forEach((el) => {
  const k = el.dataset.i18n;
  if (!(k in TR)) TR[k] = el.innerHTML.trim();
});
// data-i18n-attr="attribute:key" translates an attribute instead of the content
const i18nAttrs = [...document.querySelectorAll("[data-i18n-attr]")].map((el) => {
  const [attr, k] = el.dataset.i18nAttr.split(":");
  TR[k] = el.getAttribute(attr);
  return { el, attr, k };
});

let lang = localStorage.getItem("lang") || "tr";
const langListeners = [];
function applyLang(l) {
  lang = l;
  localStorage.setItem("lang", l);
  document.documentElement.lang = l;
  const dict = l === "en" ? EN : TR;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const k = el.dataset.i18n;
    if (k === "beyond.soundOff") return; // handled by sound toggle
    const v = dict[k] ?? TR[k];
    if (v == null) return;
    el.innerHTML = v;
    if (el.dataset.text !== undefined) el.dataset.text = el.textContent;
  });
  i18nAttrs.forEach(({ el, attr, k }) => el.setAttribute(attr, dict[k] ?? TR[k]));
  document.querySelectorAll(".lang span[data-lang]").forEach((s) => s.classList.toggle("is-active", s.dataset.lang === l));
  langListeners.forEach((fn) => fn(l));
}
const t = (k) => (lang === "en" ? EN : TR)[k] ?? TR[k];
document.getElementById("langToggle").addEventListener("click", () => {
  applyLang(lang === "tr" ? "en" : "tr");
  ScrollTrigger.refresh();
});
applyLang(lang);

/* =========================================================
   Smooth scroll (Lenis) bound to GSAP's ticker
   ========================================================= */
let lenis = null;
if (!reduced && window.Lenis) {
  lenis = new window.Lenis({ duration: 1.15, easing: (x) => Math.min(1, 1.001 - Math.pow(2, -10 * x)) });
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
  lenis.stop();
}
document.querySelectorAll('a[href^="#"]').forEach((a) => {
  a.addEventListener("click", (e) => {
    const id = a.getAttribute("href");
    const target = id === "#top" ? 0 : document.querySelector(id);
    if (target === null) return;
    e.preventDefault();
    closeMenu();
    if (lenis) lenis.scrollTo(target, { offset: 0, duration: 1.6 });
    else window.scrollTo({ top: target === 0 ? 0 : target.getBoundingClientRect().top + window.scrollY, behavior: reduced ? "auto" : "smooth" });
  });
});

/* =========================================================
   Nav: hide on scroll down, active link, mobile menu, progress
   ========================================================= */
const nav = document.querySelector(".nav");
const burger = document.getElementById("burger");
const mobileMenu = document.getElementById("mobileMenu");
function closeMenu() {
  mobileMenu.classList.remove("is-open");
  mobileMenu.inert = true;
  burger.setAttribute("aria-expanded", "false");
  document.body.classList.remove("menu-open");
  lenis?.start();
}
burger.addEventListener("click", () => {
  const open = !mobileMenu.classList.contains("is-open");
  mobileMenu.classList.toggle("is-open", open);
  mobileMenu.inert = !open;
  burger.setAttribute("aria-expanded", String(open));
  document.body.classList.toggle("menu-open", open);
  if (open) lenis?.stop(); else lenis?.start();
});
window.addEventListener("keydown", (e) => {
  if (e.key !== "Escape" || !mobileMenu.classList.contains("is-open")) return;
  closeMenu();
  burger.focus();
});

let lastY = 0;
const progressBar = document.getElementById("progressBar");
function onScroll() {
  const y = window.scrollY;
  nav.classList.toggle("is-scrolled", y > 40);
  nav.classList.toggle("is-hidden", y > lastY && y > window.innerHeight * 0.8 && !document.body.classList.contains("menu-open"));
  lastY = y;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progressBar.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
}
window.addEventListener("scroll", onScroll, { passive: true });

/* =========================================================
   Custom cursor + magnetic elements
   ========================================================= */
if (finePointer) {
  const cursor = document.querySelector(".cursor");
  const dot = cursor.querySelector(".cursor__dot");
  const ring = cursor.querySelector(".cursor__ring");
  const label = cursor.querySelector(".cursor__label");
  const pos = { x: innerWidth / 2, y: innerHeight / 2 };
  const ringPos = { x: pos.x, y: pos.y };
  gsap.ticker.add(() => {
    pos.x = pointer.px; pos.y = pointer.py;
    ringPos.x += (pos.x - ringPos.x) * 0.18;
    ringPos.y += (pos.y - ringPos.y) * 0.18;
    dot.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
    ring.style.transform = `translate3d(${ringPos.x}px, ${ringPos.y}px, 0)`;
  });
  document.addEventListener("pointerover", (e) => {
    const labeled = e.target.closest("[data-cursor]");
    const interactive = e.target.closest("a, button, [data-tilt], .sphere, #objectsCanvas, .guitar");
    cursor.classList.toggle("is-label", !!labeled);
    label.textContent = labeled ? labeled.dataset.cursor : "";
    cursor.classList.toggle("is-hover", !!interactive && !labeled);
  });

  document.querySelectorAll("[data-magnetic]").forEach((el) => {
    const strength = el.classList.contains("contact__mail") ? 0.45 : 0.3;
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      const x = e.clientX - (r.left + r.width / 2);
      const y = e.clientY - (r.top + r.height / 2);
      gsap.to(el, { x: x * strength, y: y * strength, duration: 0.6, ease: "power3.out" });
    });
    el.addEventListener("pointerleave", () => gsap.to(el, { x: 0, y: 0, duration: 0.9, ease: "elastic.out(1, 0.35)" }));
  });

  /* 3D tilt + moving glare */
  document.querySelectorAll("[data-tilt]").forEach((el) => {
    const max = el.classList.contains("card") ? 8 : 10;
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      el.style.setProperty("--ry", `${(px - 0.5) * max * 2}deg`);
      el.style.setProperty("--rx", `${(0.5 - py) * max * 2}deg`);
      el.style.setProperty("--gx", `${px * 100}%`);
      el.style.setProperty("--gy", `${py * 100}%`);
    });
    el.addEventListener("pointerleave", () => {
      el.style.setProperty("--rx", "0deg");
      el.style.setProperty("--ry", "0deg");
    });
  });
}

/* =========================================================
   HERO — painterly WebGL portrait
   depth-aware parallax, brush ripples that follow the cursor,
   chromatic smear on fast movement and a noise "paint" dissolve
   driven by intro + scroll.
   ========================================================= */
const heroState = { reveal: 0, scroll: 0 };
let heroReady = Promise.resolve();

function initHero() {
  const canvas = document.getElementById("heroCanvas");
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: false, powerPreference: "high-performance" });
  } catch (err) {
    document.documentElement.classList.add("no-webgl");
    return Promise.resolve();
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

  const uniforms = {
    uTex: { value: null },
    uRes: { value: new THREE.Vector2(1, 1) },
    uImg: { value: new THREE.Vector2(1672, 941) },
    uFocus: { value: new THREE.Vector2(0.72, 0.5) },
    uMouse: { value: new THREE.Vector2(0.5, 0.5) },
    uMouseSmooth: { value: new THREE.Vector2(0.5, 0.5) },
    uVel: { value: 0 },
    uTime: { value: 0 },
    uReveal: { value: 0 },
    uScroll: { value: 0 },
    uBg: { value: new THREE.Vector3(0xf4 / 255, 0xec / 255, 0xdf / 255) },
  };

  const material = new THREE.ShaderMaterial({
    uniforms,
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
    `,
    fragmentShader: /* glsl */ `
      precision highp float;
      uniform sampler2D uTex;
      uniform vec2 uRes, uImg, uFocus, uMouse, uMouseSmooth;
      uniform float uVel, uTime, uReveal, uScroll;
      uniform vec3 uBg;
      varying vec2 vUv;

      // --- noise helpers ---
      vec2 hash2(vec2 p) {
        p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)));
        return -1.0 + 2.0 * fract(sin(p) * 43758.5453123);
      }
      float noise(vec2 p) {
        vec2 i = floor(p), f = fract(p);
        vec2 u = f * f * (3.0 - 2.0 * f);
        return mix(mix(dot(hash2(i), f), dot(hash2(i + vec2(1, 0)), f - vec2(1, 0)), u.x),
                   mix(dot(hash2(i + vec2(0, 1)), f - vec2(0, 1)), dot(hash2(i + vec2(1, 1)), f - vec2(1, 1)), u.x), u.y);
      }
      float fbm(vec2 p) {
        float v = 0.0, a = 0.5;
        for (int i = 0; i < 5; i++) { v += a * noise(p); p *= 2.03; a *= 0.5; }
        return v;
      }
      float grain(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }

      // object-fit: cover with a focal point
      vec2 coverUv(vec2 uv) {
        float rs = uRes.x / uRes.y, ri = uImg.x / uImg.y;
        vec2 s = rs > ri ? vec2(1.0, ri / rs) : vec2(rs / ri, 1.0);
        return uv * s + (1.0 - s) * uFocus;
      }

      // rough depth map of the portrait (1 = person, 0 = wall)
      float depth(vec2 iuv) {
        vec2 a = vec2(uImg.x / uImg.y, 1.0);
        float head = 1.0 - smoothstep(0.13, 0.21, length((iuv - vec2(0.712, 0.75)) * a));
        vec2 b = (iuv - vec2(0.715, 0.2)) * a;
        float body = 1.0 - smoothstep(0.75, 1.05, length(b / vec2(0.42, 0.36)));
        return clamp(max(head, body), 0.0, 1.0);
      }

      void main() {
        vec2 uv = vUv;
        float aspect = uRes.x / uRes.y;

        // brush ripple around the cursor (screen space)
        vec2 m = vec2(uMouse.x, 1.0 - uMouse.y);
        vec2 dm = (uv - m) * vec2(aspect, 1.0);
        float md = length(dm);
        float ring = smoothstep(0.32, 0.0, md);
        float n = fbm(uv * 6.0 + uTime * 0.15);
        uv += normalize(dm + 1e-4) * ring * (0.012 + uVel * 0.05) * (0.5 + n);

        vec2 iuv = coverUv(uv);

        // depth parallax: wall drifts against the cursor, person follows
        vec2 par = (vec2(uMouseSmooth.x, 1.0 - uMouseSmooth.y) - 0.5) * 0.028;
        float d = depth(iuv);
        iuv += par * (d - 0.45);
        // slow "breathing" + scroll push
        iuv = (iuv - uFocus) * (1.0 - 0.04 * uScroll - 0.006 * sin(uTime * 0.4)) + uFocus;
        iuv.y += uScroll * 0.06 * (1.0 - d);

        // chromatic smear with velocity
        float ca = 0.0015 + uVel * 0.012 * ring;
        vec3 col;
        col.r = texture2D(uTex, iuv + vec2(ca, 0.0)).r;
        col.g = texture2D(uTex, iuv).g;
        col.b = texture2D(uTex, iuv - vec2(ca, 0.0)).b;

        // warm light sweep across the wall
        float sweep = smoothstep(0.35, 0.0, abs(uv.x - fract(uTime * 0.03) * 2.0 + 0.5 - uv.y * 0.4));
        col += vec3(1.0, 0.86, 0.6) * sweep * 0.05 * (1.0 - d);

        // paint-stroke dissolve: intro reveal & scroll-out
        float strokes = fbm(vec2(uv.x * 2.5, uv.y * 9.0) + 3.1) * 0.5 + 0.5;
        float diag = (uv.x * 0.7 + (1.0 - uv.y) * 0.3);
        float revealEdge = uReveal * 1.6 - 0.3;
        float rIn = smoothstep(revealEdge, revealEdge - 0.18, diag * 0.75 + strokes * 0.5);
        float outEdge = uScroll * 1.3;
        float rOut = smoothstep(outEdge - 0.15, outEdge, strokes * 0.85 + (1.0 - uv.y) * 0.25);
        float vis = rIn * rOut;
        col = mix(uBg, col, vis);

        // painted edge highlight on the dissolve boundary
        float edge = vis * (1.0 - vis) * 4.0;
        col = mix(col, vec3(0.29, 0.47, 0.66), edge * 0.35);

        // film grain + vignette
        col += (grain(vUv * uRes + fract(uTime) * 100.0) - 0.5) * 0.035;
        float vig = smoothstep(1.25, 0.35, length((vUv - vec2(0.6, 0.5)) * vec2(1.0, 1.2)));
        col *= mix(0.9, 1.0, vig);

        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material);
  scene.add(mesh);

  function resize() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    renderer.setSize(w, h, false);
    uniforms.uRes.value.set(w, h);
    // keep the face in frame on portrait screens
    uniforms.uFocus.value.set(w / h < 1 ? 0.71 : 0.72, w / h < 1 ? 0.62 : 0.5);
  }
  resize();
  window.addEventListener("resize", resize);

  let visible = true;
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(canvas);

  const smooth = new THREE.Vector2(0.5, 0.5);
  let lastPX = pointer.x, lastPY = pointer.y, vel = 0;
  gsap.ticker.add((time) => {
    if (!visible) return;
    const dx = pointer.x - lastPX, dy = pointer.y - lastPY;
    lastPX = pointer.x; lastPY = pointer.y;
    vel += (Math.min(Math.hypot(dx, dy) * 6, 1) - vel) * 0.08;
    smooth.x += (pointer.x - smooth.x) * 0.05;
    smooth.y += (pointer.y - smooth.y) * 0.05;
    uniforms.uMouse.value.set(pointer.x, pointer.y);
    uniforms.uMouseSmooth.value.copy(smooth);
    uniforms.uVel.value = reduced ? 0 : vel;
    uniforms.uTime.value = reduced ? 0 : time;
    uniforms.uReveal.value = heroState.reveal;
    uniforms.uScroll.value = heroState.scroll;
    renderer.render(scene, camera);
  });

  return new Promise((resolve) => {
    new THREE.TextureLoader().load(
      innerWidth < 700 ? "assets/avatar-sm.jpg" : "assets/avatar.jpg",
      (tex) => {
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.minFilter = THREE.LinearFilter;
        tex.generateMipmaps = false;
        uniforms.uTex.value = tex;
        // shader outputs straight sRGB values; disable output conversion
        renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
        tex.colorSpace = THREE.NoColorSpace;
        resolve();
      },
      undefined,
      () => { document.documentElement.classList.add("no-webgl"); resolve(); }
    );
  });
}
heroReady = initHero();

/* =========================================================
   ABOUT — floating 3D objects (draggable, mouse-reactive)
   ========================================================= */
function initObjects() {
  const canvas = document.getElementById("objectsCanvas");
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  } catch { return; }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

  const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
  camera.position.set(0, 0, 9);

  scene.add(new THREE.HemisphereLight(0xfff4e0, 0x4a78a8, 0.6));
  const key = new THREE.DirectionalLight(0xffe2b8, 2.2);
  key.position.set(4, 5, 6);
  scene.add(key);
  const rim = new THREE.DirectionalLight(0x8fb6e0, 2.0);
  rim.position.set(-5, -2, -3);
  scene.add(rim);

  const mat = (color, opts = {}) => new THREE.MeshPhysicalMaterial({
    color, roughness: 0.35, metalness: 0.0, clearcoat: 1, clearcoatRoughness: 0.15, ...opts,
  });

  const group = new THREE.Group();
  scene.add(group);

  // guitar pick
  const pick = new THREE.Shape();
  pick.moveTo(0, -1.1);
  pick.bezierCurveTo(0.55, -0.55, 1.0, 0.3, 0.85, 0.75);
  pick.bezierCurveTo(0.65, 1.15, -0.65, 1.15, -0.85, 0.75);
  pick.bezierCurveTo(-1.0, 0.3, -0.55, -0.55, 0, -1.1);
  const pickGeo = new THREE.ExtrudeGeometry(pick, { depth: 0.12, bevelEnabled: true, bevelThickness: 0.06, bevelSize: 0.06, bevelSegments: 6, curveSegments: 32 });
  pickGeo.center();

  const items = [
    { geo: new THREE.TorusKnotGeometry(0.62, 0.22, 200, 32), m: mat("#4a78a8"), p: [-0.4, 0.55, 0.4], s: 1 },
    { geo: pickGeo, m: mat("#c8714f", { roughness: 0.25 }), p: [1.55, 1.55, -0.2], s: 0.75 },
    { geo: new THREE.IcosahedronGeometry(0.62, 0), m: mat("#d9a35f", { flatShading: true }), p: [1.55, -1.1, 0.6], s: 1 },
    { geo: new RoundedBoxGeometry(0.95, 0.95, 0.95, 6, 0.16), m: mat("#f4ecdf", { roughness: 0.5 }), p: [-1.7, -1.35, -0.4], s: 0.9 },
    { geo: new THREE.SphereGeometry(0.38, 48, 48), m: mat("#a9c4de", { transmission: 0.6, thickness: 0.8, roughness: 0.1 }), p: [-1.85, 1.75, -0.8], s: 1 },
    { geo: new THREE.TorusGeometry(0.42, 0.11, 32, 80), m: mat("#1d2433", { roughness: 0.3 }), p: [0.25, -1.9, -0.6], s: 1 },
    { geo: new THREE.ConeGeometry(0.35, 0.7, 4), m: mat("#c8714f", { flatShading: true }), p: [2.1, 0.25, -1.2], s: 0.8 },
  ];

  const meshes = items.map((it, i) => {
    const mesh = new THREE.Mesh(it.geo, it.m);
    mesh.position.set(...it.p);
    mesh.scale.setScalar(0);
    mesh.userData = {
      base: new THREE.Vector3(...it.p),
      scale: it.s,
      speed: 0.4 + Math.random() * 0.5,
      phase: Math.random() * Math.PI * 2,
      spin: new THREE.Vector3((Math.random() - 0.5) * 0.6, (Math.random() - 0.5) * 0.8, (Math.random() - 0.5) * 0.4),
      push: new THREE.Vector3(),
    };
    mesh.rotation.set(Math.random() * 3, Math.random() * 3, 0);
    group.add(mesh);
    return mesh;
  });

  // soft contact shadow
  const shadowTex = (() => {
    const c = document.createElement("canvas"); c.width = c.height = 128;
    const g = c.getContext("2d");
    const grd = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    grd.addColorStop(0, "rgba(29,36,51,0.28)"); grd.addColorStop(1, "rgba(29,36,51,0)");
    g.fillStyle = grd; g.fillRect(0, 0, 128, 128);
    return new THREE.CanvasTexture(c);
  })();
  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(6, 1.6), new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false }));
  shadow.position.set(0, -2.9, -1);
  scene.add(shadow);

  // dragging rotates the whole cluster with inertia; clicking an object bumps it
  const rot = { x: 0, y: 0, vx: 0, vy: 0.0025 };
  let dragging = false, lx = 0, ly = 0;
  const raycaster = new THREE.Raycaster();
  const ndc = new THREE.Vector2();
  canvas.addEventListener("pointerdown", (e) => {
    dragging = true; lx = e.clientX; ly = e.clientY;
    canvas.setPointerCapture(e.pointerId);
    const r = canvas.getBoundingClientRect();
    ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    raycaster.setFromCamera(ndc, camera);
    const hit = raycaster.intersectObjects(meshes)[0];
    if (hit) {
      const o = hit.object;
      gsap.fromTo(o.scale, { x: o.userData.scale * 1.25, y: o.userData.scale * 1.25, z: o.userData.scale * 1.25 },
        { x: o.userData.scale, y: o.userData.scale, z: o.userData.scale, duration: 1.2, ease: "elastic.out(1, 0.3)" });
      o.userData.spin.multiplyScalar(-1).addScalar(0.8);
    }
  });
  canvas.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    rot.vy = (e.clientX - lx) * 0.0025;
    rot.vx = (e.clientY - ly) * 0.0025;
    lx = e.clientX; ly = e.clientY;
  });
  const end = () => { dragging = false; };
  canvas.addEventListener("pointerup", end);
  canvas.addEventListener("pointercancel", end);

  function resize() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
  resize();
  window.addEventListener("resize", resize);

  let visible = false, appeared = false;
  new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    if (visible && !appeared) {
      appeared = true;
      meshes.forEach((m, i) => gsap.to(m.scale, { x: m.userData.scale, y: m.userData.scale, z: m.userData.scale, duration: 1.6, delay: 0.1 + i * 0.09, ease: "elastic.out(1, 0.45)" }));
    }
  }, { threshold: 0.15 }).observe(canvas);

  const clock = new THREE.Clock();
  gsap.ticker.add(() => {
    if (!visible) return;
    const t = clock.getElapsedTime();
    if (!dragging) { rot.vy += (0.0025 - rot.vy) * 0.02; rot.vx *= 0.95; }
    rot.y += rot.vy; rot.x += rot.vx;
    rot.x = THREE.MathUtils.clamp(rot.x, -0.6, 0.6);
    group.rotation.y = rot.y + (pointer.x - 0.5) * 0.35;
    group.rotation.x = rot.x + (pointer.y - 0.5) * 0.2;

    meshes.forEach((m) => {
      const u = m.userData;
      m.position.x = u.base.x;
      m.position.y = u.base.y + Math.sin(t * u.speed + u.phase) * 0.18;
      m.position.z = u.base.z + Math.cos(t * u.speed * 0.8 + u.phase) * 0.12;
      if (!reduced) {
        m.rotation.x += u.spin.x * 0.01;
        m.rotation.y += u.spin.y * 0.01;
        m.rotation.z += u.spin.z * 0.01;
      }
    });
    renderer.render(scene, camera);
  });
}
initObjects();

/* =========================================================
   SKILLS — 3D tag sphere (fibonacci distribution)
   ========================================================= */
function initSphere() {
  const el = document.getElementById("sphere");
  const tags = [
    "React", "TypeScript", "Angular", "React Native", "Next.js", "JavaScript", "Node.js", "Python",
    "C++", "Qt", "Java", "Kotlin", "PostgreSQL", "Docker", "Jenkins", "Django",
    "TanStack Query", "Zustand", "Redux", "GraphQL", "REST", "Tailwind", "MUI", "GSAP",
    "Three.js", "SwiftUI", "Vite", "Vitest", "Git", "AI", "Microservices", "Figma",
  ];
  const accent = new Set(["React", "TypeScript", "Angular", "React Native", "Node.js"]);
  const warm = new Set(["Python", "C++", "Qt", "Docker", "AI", "Kotlin"]);
  const n = tags.length;
  const pts = tags.map((tag, i) => {
    const y = 1 - (i / (n - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const th = Math.PI * (3 - Math.sqrt(5)) * i;
    const span = document.createElement("span");
    span.textContent = tag;
    if (accent.has(tag)) span.classList.add("is-accent");
    else if (warm.has(tag)) span.classList.add("is-warm");
    el.appendChild(span);
    return { x: Math.cos(th) * r, y, z: Math.sin(th) * r, span };
  });

  let ax = 0.3, ay = 0, vx = 0.0015, vy = 0.004;
  let dragging = false, lx = 0, ly = 0;
  el.addEventListener("pointerdown", (e) => { dragging = true; lx = e.clientX; ly = e.clientY; el.setPointerCapture(e.pointerId); });
  el.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    vy = (e.clientX - lx) * 0.005; vx = -(e.clientY - ly) * 0.005;
    lx = e.clientX; ly = e.clientY;
  });
  const end = () => { dragging = false; };
  el.addEventListener("pointerup", end);
  el.addEventListener("pointercancel", end);

  let visible = false;
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(el);

  gsap.ticker.add(() => {
    if (!visible) return;
    const R = el.clientWidth * 0.4;
    if (!dragging) { vx += (0.0012 - vx) * 0.02; vy += (0.0035 - vy) * 0.02; }
    if (!reduced) { ax += vx; ay += vy; }
    const cx = Math.cos(ax), sx = Math.sin(ax), cy = Math.cos(ay), sy = Math.sin(ay);
    for (const p of pts) {
      // rotate around Y then X
      const x1 = p.x * cy + p.z * sy;
      const z1 = -p.x * sy + p.z * cy;
      const y2 = p.y * cx - z1 * sx;
      const z2 = p.y * sx + z1 * cx;
      const scale = 0.6 + (z2 + 1) * 0.35;
      p.span.style.transform = `translate3d(-50%, -50%, 0) translate3d(${x1 * R}px, ${y2 * R}px, 0) scale(${scale})`;
      p.span.style.opacity = (0.18 + (z2 + 1) * 0.41).toFixed(3);
      p.span.style.zIndex = String(Math.round((z2 + 1) * 100));
      p.span.style.filter = z2 < -0.3 ? `blur(${(-z2 - 0.3) * 2}px)` : "none";
    }
  });
}
initSphere();

/* =========================================================
   GUITAR — pluckable SVG strings + Karplus-Strong synthesis
   ========================================================= */
function initGuitar() {
  const wrap = document.getElementById("guitar");
  const svg = document.getElementById("strings");
  const soundBtn = document.getElementById("soundToggle");
  const soundLabel = soundBtn.querySelector("[data-i18n]");
  const NS = "http://www.w3.org/2000/svg";
  const freqs = [82.41, 110.0, 146.83, 196.0, 246.94, 329.63];
  const colors = ["#d9a35f", "#d9a35f", "#d9a35f", "#e8dccb", "#e8dccb", "#e8dccb"];
  const widths = [3.2, 2.7, 2.2, 1.7, 1.3, 1];
  let W = 0, H = 0;
  const notes = [...wrap.querySelectorAll(".guitar__notes span")];

  const strings = freqs.map((f, i) => {
    const path = document.createElementNS(NS, "path");
    path.setAttribute("stroke", colors[i]);
    path.setAttribute("stroke-width", widths[i]);
    svg.appendChild(path);
    return { path, y: 0, amp: 0, x: 0.5, t: 0, f, i };
  });

  function layout() {
    W = wrap.clientWidth; H = wrap.clientHeight;
    svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
    strings.forEach((s, i) => {
      s.y = H * (0.12 + i * 0.152);
      if (notes[i]) notes[i].style.top = `${s.y}px`;
    });
  }
  layout();
  window.addEventListener("resize", layout);

  let audio = null, soundOn = false;
  function setSoundLabel() {
    soundLabel.textContent = t(soundOn ? "beyond.soundOn" : "beyond.soundOff");
  }
  langListeners.push(setSoundLabel);
  setSoundLabel();
  soundBtn.addEventListener("click", () => {
    soundOn = !soundOn;
    if (soundOn && !audio) audio = new (window.AudioContext || window.webkitAudioContext)();
    if (soundOn) audio.resume();
    soundBtn.classList.toggle("is-sound", soundOn);
    setSoundLabel();
    if (soundOn) strum();
  });

  const bufferCache = new Map();
  function karplus(freq) {
    if (bufferCache.has(freq)) return bufferCache.get(freq);
    const sr = audio.sampleRate;
    const len = Math.floor(sr * 2.2);
    const buf = audio.createBuffer(1, len, sr);
    const out = buf.getChannelData(0);
    const period = Math.round(sr / freq);
    const ring = new Float32Array(period);
    for (let i = 0; i < period; i++) ring[i] = Math.random() * 2 - 1;
    let idx = 0, prev = 0;
    for (let i = 0; i < len; i++) {
      const cur = ring[idx];
      const next = ring[(idx + 1) % period];
      ring[idx] = 0.996 * 0.5 * (cur + next);
      out[i] = cur * 0.6 + prev * 0.4; // gentle lowpass for warmth
      prev = cur;
      idx = (idx + 1) % period;
    }
    bufferCache.set(freq, buf);
    return buf;
  }
  function play(freq, vel) {
    if (!soundOn || !audio) return;
    const src = audio.createBufferSource();
    src.buffer = karplus(freq);
    const g = audio.createGain();
    g.gain.value = 0.18 + vel * 0.25;
    src.connect(g).connect(audio.destination);
    src.start();
  }

  function pluck(s, xNorm, strength) {
    s.amp = Math.min(28, 10 + strength * 40);
    s.x = Math.min(0.9, Math.max(0.1, xNorm));
    s.t = 0;
    play(s.f, Math.min(1, strength));
  }
  function strum() {
    strings.forEach((s, i) => setTimeout(() => pluck(s, 0.6, 0.4), i * 45));
  }

  let prevY = null, prevT = 0;
  wrap.addEventListener("pointermove", (e) => {
    const r = wrap.getBoundingClientRect();
    const y = e.clientY - r.top, x = (e.clientX - r.left) / r.width;
    const now = performance.now();
    if (prevY !== null) {
      const speed = Math.abs(y - prevY) / Math.max(1, now - prevT);
      for (const s of strings) {
        if ((prevY - s.y) * (y - s.y) < 0) pluck(s, x, Math.min(1, speed * 0.6));
      }
    }
    prevY = y; prevT = now;
  });
  wrap.addEventListener("pointerleave", () => { prevY = null; });
  wrap.addEventListener("pointerdown", (e) => {
    const r = wrap.getBoundingClientRect();
    const y = e.clientY - r.top;
    let best = strings[0];
    for (const s of strings) if (Math.abs(s.y - y) < Math.abs(best.y - y)) best = s;
    pluck(best, (e.clientX - r.left) / r.width, 0.5);
  });

  gsap.ticker.add((time, dt) => {
    for (const s of strings) {
      s.t += dt / 1000;
      const a = s.amp * Math.exp(-s.t * 2.6) * Math.sin(s.t * (28 + s.i * 6));
      const cx = s.x * W;
      s.path.setAttribute("d", `M 0 ${s.y} Q ${cx} ${s.y + a * 2} ${W} ${s.y}`);
    }
  });
}
initGuitar();

/* =========================================================
   Text helpers
   ========================================================= */
function splitChars(el) {
  const text = el.textContent;
  el.textContent = "";
  return [...text].map((ch) => {
    const s = document.createElement("span");
    s.className = "char";
    s.textContent = ch === " " ? " " : ch;
    el.appendChild(s);
    return s;
  });
}
function splitWords(el) {
  // keep inline markup (e.g. <em>) by splitting only text nodes
  const words = [];
  const walk = (node) => {
    [...node.childNodes].forEach((child) => {
      if (child.nodeType === 3) {
        const frag = document.createDocumentFragment();
        child.textContent.split(/(\s+)/).forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
          const w = document.createElement("span");
          w.className = "word";
          w.textContent = part;
          frag.appendChild(w);
          words.push(w);
        });
        child.replaceWith(frag);
      } else if (child.nodeType === 1) walk(child);
    });
  };
  walk(el);
  return words;
}

/* =========================================================
   Scroll-driven animations
   ========================================================= */
const heroChars = [...document.querySelectorAll("[data-split]")].map(splitChars);

function setupScroll() {
  // hero dissolve as you scroll away
  ScrollTrigger.create({
    trigger: "#hero", start: "top top", end: "bottom top", scrub: true,
    onUpdate: (self) => { heroState.scroll = self.progress; },
  });
  gsap.to(".hero__content", {
    yPercent: -30, opacity: 0, ease: "none",
    scrollTrigger: { trigger: "#hero", start: "top top", end: "70% top", scrub: true },
  });

  // about statement: words light up as you read
  let statementTween = null;
  const buildStatement = () => {
    statementTween?.scrollTrigger?.kill();
    statementTween?.kill();
    const words = splitWords(document.getElementById("aboutStatement"));
    statementTween = gsap.to(words, {
      opacity: 1, stagger: 0.05, ease: "none",
      scrollTrigger: { trigger: "#aboutStatement", start: "top 80%", end: "bottom 45%", scrub: true },
    });
  };
  buildStatement();
  langListeners.push(() => { buildStatement(); });

  gsap.from(".about__cols p, .stats", {
    y: 40, opacity: 0, stagger: 0.12, duration: 1.1, ease: "power3.out",
    scrollTrigger: { trigger: ".about__cols", start: "top 85%" },
  });

  // counters
  document.querySelectorAll("[data-count]").forEach((el) => {
    const target = +el.dataset.count;
    const obj = { v: 0 };
    el.textContent = "0";
    gsap.to(obj, {
      v: target, duration: 2, ease: "power2.out",
      scrollTrigger: { trigger: el, start: "top 90%" },
      onUpdate: () => { el.textContent = Math.round(obj.v); },
    });
  });

  // marquee: constant drift + skew/speed from scroll velocity
  const track = document.getElementById("marquee");
  let mx = 0, dir = -1, boost = 0;
  const half = () => track.scrollWidth / 2;
  ScrollTrigger.create({
    trigger: ".marquee", start: "top bottom", end: "bottom top",
    onUpdate: (self) => {
      dir = self.direction === 1 ? -1 : 1;
      boost = Math.min(Math.abs(self.getVelocity()) / 200, 12);
    },
  });
  gsap.ticker.add(() => {
    if (reduced) return;
    boost *= 0.94;
    mx += dir * (0.6 + boost);
    const h = half();
    if (mx <= -h) mx += h;
    if (mx > 0) mx -= h;
    track.style.transform = `translate3d(${mx}px,0,0) skewX(${-dir * boost * 0.8}deg)`;
  });

  // section titles: rise + unblur
  gsap.utils.toArray(".section-title").forEach((el) => {
    gsap.from(el, {
      y: 60, opacity: 0, filter: "blur(8px)", duration: 1.3, ease: "power4.out",
      scrollTrigger: { trigger: el, start: "top 88%" },
    });
  });

  // service cards flip in from depth
  gsap.from(".service", {
    rotateX: -50, y: 80, opacity: 0, transformOrigin: "50% 100%",
    stagger: 0.12, duration: 1.3, ease: "power4.out",
    scrollTrigger: { trigger: ".services__list", start: "top 85%" },
    clearProps: "transform",
  });

  // experience timeline: draw line + light up nodes
  const tl = document.querySelector(".timeline");
  const prog = document.createElement("span");
  prog.className = "timeline__progress";
  tl.appendChild(prog);
  gsap.to(prog, { scaleY: 1, ease: "none", scrollTrigger: { trigger: tl, start: "top 70%", end: "bottom 60%", scrub: true } });
  gsap.utils.toArray(".timeline__item").forEach((item) => {
    gsap.from(item.children, {
      x: 40, opacity: 0, stagger: 0.1, duration: 1, ease: "power3.out",
      scrollTrigger: { trigger: item, start: "top 82%", onEnter: () => item.classList.add("is-on") },
    });
  });

  // projects: horizontal pinned scroll on desktop, stacked reveal on mobile
  const mm = gsap.matchMedia();
  mm.add("(min-width: 901px)", () => {
    const trackEl = document.getElementById("workTrack");
    const dist = () => trackEl.scrollWidth - window.innerWidth;
    const tween = gsap.to(trackEl, {
      x: () => -dist(), ease: "none",
      scrollTrigger: {
        trigger: ".work__pin", start: "top 12%", end: () => "+=" + dist(),
        pin: true, refreshPriority: 1, scrub: 1, invalidateOnRefresh: true, anticipatePin: 1,
      },
    });
    // cards lean in as they travel
    gsap.utils.toArray(".work__track .card").forEach((card) => {
      // animate CSS variables: an inline transform would override the hover tilt
      gsap.fromTo(card, { "--enter-ry": "-18deg", "--enter-z": "-120px" }, {
        "--enter-ry": "0deg", "--enter-z": "0px", ease: "none",
        scrollTrigger: { trigger: card, containerAnimation: tween, start: "left 100%", end: "left 55%", scrub: true },
      });
    });
  });
  mm.add("(max-width: 900px)", () => {
    gsap.utils.toArray(".work__track .card").forEach((card) => {
      gsap.from(card, { y: 80, opacity: 0, rotateX: -20, transformPerspective: 1400, duration: 1.1, ease: "power3.out", clearProps: "transform", scrollTrigger: { trigger: card, start: "top 88%" } });
    });
  });

  // active nav link; the pin above has refreshPriority 1, so these positions include its scroll distance
  document.querySelectorAll(".nav__links a").forEach((a) => {
    const sec = document.querySelector(a.getAttribute("href"));
    if (!sec) return;
    ScrollTrigger.create({
      trigger: sec, start: "top 50%", end: "bottom 50%",
      onToggle: (self) => a.classList.toggle("is-active", self.isActive),
    });
  });

  gsap.from(".group", {
    x: -30, opacity: 0, stagger: 0.08, duration: 0.9, ease: "power3.out",
    scrollTrigger: { trigger: ".skills__groups", start: "top 85%" },
  });
  gsap.from(".sphere-wrap", {
    scale: 0.6, opacity: 0, rotate: -20, duration: 1.6, ease: "expo.out",
    scrollTrigger: { trigger: ".sphere-wrap", start: "top 85%" },
  });

  // beyond panel expands from inset
  gsap.from(".beyond", {
    clipPath: "inset(12% 8% 12% 8% round 60px)", ease: "none",
    scrollTrigger: { trigger: ".beyond", start: "top bottom", end: "top 35%", scrub: true },
  });

  // contact title lines slide up
  gsap.from(".contact__title .line > *", {
    yPercent: 110, rotate: 4, stagger: 0.12, duration: 1.3, ease: "power4.out",
    scrollTrigger: { trigger: ".contact__title", start: "top 85%" },
  });
  gsap.from(".contact__circle", {
    scale: 0, rotate: -90, duration: 1.4, ease: "elastic.out(1, 0.5)",
    scrollTrigger: { trigger: ".contact__row", start: "top 90%" },
  });
  gsap.from(".contact__links li", {
    y: 30, opacity: 0, stagger: 0.1, duration: 1, ease: "power3.out",
    scrollTrigger: { trigger: ".contact__links", start: "top 92%" },
  });
}

/* =========================================================
   Preloader → intro timeline
   ========================================================= */
function intro() {
  const countEl = document.getElementById("loaderCount");
  const bar = document.getElementById("loaderBar");
  const counter = { v: 0 };
  let assetsDone = false;
  Promise.all([heroReady, document.fonts?.ready ?? Promise.resolve()]).then(() => { assetsDone = true; });

  const tl = gsap.timeline();
  // count to ~85 quickly, wait for assets, then finish
  tl.to(counter, {
    v: 85, duration: reduced ? 0.2 : 1.4, ease: "power2.inOut",
    onUpdate: () => { countEl.textContent = Math.round(counter.v); bar.style.width = counter.v + "%"; },
  });
  tl.call(() => {
    const finish = () => {
      gsap.to(counter, {
        v: 100, duration: 0.4, ease: "power1.out",
        onUpdate: () => { countEl.textContent = Math.round(counter.v); bar.style.width = counter.v + "%"; },
        onComplete: reveal,
      });
    };
    if (assetsDone) finish();
    else Promise.all([heroReady, document.fonts?.ready ?? Promise.resolve()]).then(finish);
  });
  tl.pause();
  tl.play();

  function reveal() {
    // if the 12 s fallback already showed the static page, don't bring the loader back
    if (document.documentElement.classList.contains("static")) document.querySelector(".loader").style.display = "none";
    window.siteRevealed = true;
    document.documentElement.classList.remove("static");
    const r = gsap.timeline({
      onComplete: () => {
        document.querySelector(".loader").remove();
        document.body.classList.remove("is-loading");
        lenis?.start();
        setupScroll();
        ScrollTrigger.refresh();
      },
    });
    r.to(".loader__inner, .loader__bar", { opacity: 0, y: -20, duration: 0.5, ease: "power2.in" })
      .to(".loader__panel", { yPercent: -100, duration: 1.1, stagger: 0.1, ease: "expo.inOut" }, "-=0.1")
      .to(heroState, { reveal: 1, duration: reduced ? 0.01 : 2.4, ease: "power2.out" }, "-=0.9")
      .from(heroChars.flat(), { yPercent: 115, rotate: 8, duration: 1.4, stagger: 0.05, ease: "expo.out" }, "-=2.0")
      .to(".reveal-up", { opacity: 1, y: 0, duration: 1.1, stagger: 0.1, ease: "power3.out" }, "-=1.1")
      .call(() => document.body.classList.add("nav-in"), null, "-=1.2");
  }
}

document.getElementById("year").textContent = new Date().getFullYear();
window.siteStarted = true;
intro();
