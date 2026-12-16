// The Learning Map drawn as a real graph: 2D by default, 3D on request.
// The boxes and "vs" buttons are ordinary page buttons placed over the drawing, so keyboard use and the
// page's own click handling stay as they are. If the drawing cannot start, the flat map underneath remains.
(function () {
  if (typeof window === "undefined" || typeof ForceGraph3D === "undefined") return;
  const POS = {   // one fixed place per concept in each view; nothing is laid out at random
    "2d": { goal: [30, 105, 0], functional: [-190, 5, 0], nonfunctional: [160, 5, 0], performance: [15, -105, 0], usability: [285, -105, 0] },
    "3d": { goal: [30, 105, 0], functional: [-190, 5, 90], nonfunctional: [160, 5, -40], performance: [15, -105, 70], usability: [285, -105, -130] },
    // where the map is narrow (a phone, or beside an open review) it stands upright, so every box and "vs" has its own space
    "n2d": { goal: [0, 143, 0], functional: [-95, 70, 0], nonfunctional: [85, 70, 0], performance: [-85, -125, 0], usability: [100, -125, 0] },
    "n3d": { goal: [0, 143, 0], functional: [-95, 70, 40], nonfunctional: [85, 70, -20], performance: [-112, -125, 45], usability: [118, -125, 15] }
  };
  const FIT = { wide: { w: 680, h: 290, c: { x: 47, y: 0, z: 0 } }, narrow: { w: 340, h: 330, c: { x: 0, y: 0, z: 0 } } };
  const ATN = { FvP: 0.5, FvU: 0.3, PvU: 0.57 };
  const AT3 = { "n3d": { PvU: 0.63 }, "3d": { FvP: 0.52 } };   // seen from an angle, two of them need a little more room
  const still = () => { try { return window.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) { return false; } };
  const COL = { goal: "#141c27", functional: "#2447d6", nonfunctional: "#9aa6b6", performance: "#2447d6", usability: "#2447d6" };
  const VS = { FvP: ["functional", "performance"], FvU: ["functional", "usability"], PvU: ["performance", "usability"] };
  const AT = { FvP: 0.5, FvU: 0.4, PvU: 0.53 };   // how far along its line each "vs" sits, so they do not land on other lines
  const nodes = Object.keys(POS["2d"]).map(id => ({ id }));
  const links = [
    { source: "goal", target: "functional", kind: "tree" }, { source: "goal", target: "nonfunctional", kind: "tree" },
    { source: "nonfunctional", target: "performance", kind: "tree" }, { source: "nonfunctional", target: "usability", kind: "tree" },
    ...Object.entries(VS).map(([key, [a, b]]) => ({ source: a, target: b, kind: "vs", key }))
  ];
  let dim = "2d"; try { dim = sessionStorage.getItem("ee-dim") || "2d"; } catch (e) {}
  let G = null, host = null, wrap = null, selected = "", open = "", ok = true, view = dim, narrow = false;
  const lay = () => (narrow ? "n" : "") + view;
  // The upright layout is drawn for a map about as wide as it is tall. Where the map is wider, the boxes spread sideways to use the room.
  const spread = () => (narrow && host && host.clientHeight ? Math.max(1, Math.min(1.5, (host.clientWidth / host.clientHeight) / (340 / 330))) : 1);
  const pos = id => { const p = POS[lay()][id], k = spread(); return [p[0] * k, p[1], p[2]]; };

  function place() {
    nodes.forEach(n => { [n.fx, n.fy, n.fz] = pos(n.id); [n.x, n.y, n.z] = pos(n.id); });
  }
  function aim() {
    const w = host.clientWidth, h = host.clientHeight, cam = G.camera();
    const half = Math.tan((cam.fov * Math.PI / 180) / 2);
    const F = FIT[narrow ? "narrow" : "wide"];
    const D = Math.max(F.h / (2 * half), F.w * spread() / (2 * half * (w / h))) * 1.04;
    const c = F.c;
    if (view === "2d") G.cameraPosition({ x: c.x, y: c.y, z: D }, c, 0);
    else { const E = D * 1.3; G.cameraPosition({ x: c.x + E * 0.45, y: c.y + E * 0.2, z: E * 0.87 }, { x: c.x, y: c.y - 15, z: 0 }, 0); }
    const ctl = G.controls();
    ctl.enableZoom = false; ctl.enablePan = false; ctl.enableRotate = view === "3d"; ctl.autoRotate = false;   // the 3D map turns only when the student drags it ctl.autoRotateSpeed = 0.9;
    if (ctl.target) { ctl.target.set(c.x, view === "3d" ? c.y - 15 : c.y, c.z); ctl.update && ctl.update(); }
  }
  function style() {
    G.nodeVisibility(() => false)   // the labelled boxes are the points; the drawing supplies the lines and the depth
      .linkColor(l => (l.kind === "vs" ? (l.key === open ? "#2447d6" : "#76818f") : "#4b5565"))
      .linkWidth(l => (l.kind === "vs" ? (l.key === open ? 3 : 0.7) : 1.8))
      .linkDirectionalParticles(l => (l.kind === "vs" && l.key === open && !still() ? 3 : 0));   // no moving dots when the student asks for reduced motion
  }
  function create() {
    host = document.createElement("div"); host.className = "g3-host";
    G = ForceGraph3D({ controlType: "orbit" })(host)
      .backgroundColor("rgba(0,0,0,0)").showNavInfo(false).enableNodeDrag(false)
      .nodeLabel(() => "").nodeOpacity(1).nodeResolution(20).linkOpacity(0.9)
      .linkDirectionalParticleWidth(3).linkDirectionalParticleSpeed(0.012)
      .cooldownTicks(4)
      .onNodeClick(n => { const b = wrap && wrap.querySelector(`.node.n-${n.id} button`); if (b) b.click(); })
      .onLinkClick(l => { const b = l.kind === "vs" && wrap && wrap.querySelector(`button.edge.e-${l.key}`); if (b) b.click(); });
    place(); G.graphData({ nodes, links }); style();
    (function tick() {
      if (wrap && wrap.isConnected) {
        const at = id => { const p = pos(id); return G.graph2ScreenCoords(p[0], p[1], p[2]); };
        const put = (el, p) => { if (el) { el.style.left = p.x + "px"; el.style.top = p.y + "px"; } };
        nodes.forEach(n => put(wrap.querySelector(`.n-${n.id}`), at(n.id)));
        Object.entries(VS).forEach(([key, [a, b]]) => { const A = pos(a), B = pos(b);
          const t = (AT3[lay()] && AT3[lay()][key]) || (narrow ? ATN : AT)[key];
          put(wrap.querySelector(`.e-${key}`), G.graph2ScreenCoords(A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t, A[2] + (B[2] - A[2]) * t)); });
      }
      requestAnimationFrame(tick);
    })();
  }
  function mount() {
    if (!ok) return;
    try {
      const slot = document.querySelector("#app .cmap [data-graph]");
      if (!slot) { if (G) G.pauseAnimation(); wrap = null; return; }
      if (!G) create();
      wrap = slot.closest(".cmap"); slot.appendChild(host);
      view = dim;
      narrow = slot.clientWidth < 640; wrap.classList.toggle("tall", narrow);
      selected = slot.dataset.selected || ""; open = slot.dataset.open || "";
      G.width(slot.clientWidth).height(slot.clientHeight);
      place(); aim(); style(); G.resumeAnimation();
      wrap.classList.add("live"); wrap.classList.toggle("is3d", view === "3d");
      wrap.querySelectorAll("[data-dim]").forEach(b => { const on = b.dataset.dim === dim; b.classList.toggle("on", on); b.setAttribute("aria-pressed", on ? "true" : "false"); });
      const ctl = G.controls(); if (!host._spin) { host._spin = true; (function spin() { if (ctl.autoRotate && wrap && wrap.isConnected) ctl.update(); requestAnimationFrame(spin); })(); host.addEventListener("pointerdown", () => { ctl.autoRotate = false; }); document.addEventListener("pointerover", ev => { if (ev.target.closest && ev.target.closest(".cmap")) ctl.autoRotate = false; });
        document.addEventListener("focusin", ev => { if (ev.target.closest && ev.target.closest(".cmap")) ctl.autoRotate = false; }); }   // the map holds still while a keyboard user is on it
    } catch (e) { ok = false; if (wrap) wrap.classList.remove("live"); }
  }
  document.addEventListener("click", ev => {
    const t = ev.target.closest && ev.target.closest("[data-dim]");
    if (!t || !G) return;
    if (t.dataset.dim === dim) return;   // selecting the view already shown changes nothing
    dim = t.dataset.dim === "3d" ? "3d" : "2d";
    try { sessionStorage.setItem("ee-dim", dim); } catch (e) {}
    mount();
  });
  window.addEventListener("resize", () => { if (wrap && wrap.isConnected) mount(); });
  window.EEGraph = { mount };
})();
