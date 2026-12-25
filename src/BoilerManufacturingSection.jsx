import React from "react";
import * as THREE from "three";
import { ArrowRight, Eye, Layers, RotateCcw } from "lucide-react";
import { BOILER_STAGES } from "./boilerProcessData";
import { buildBoilerAssembly } from "./boilerModel";

function detectWebGL() {
  try {
    const canvas = document.createElement("canvas");
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext("webgl2") || canvas.getContext("webgl"))
    );
  } catch {
    return false;
  }
}

export default function BoilerManufacturingSection() {
  const sectionRef = React.useRef(null);
  const canvasHostRef = React.useRef(null);
  const calloutElsRef = React.useRef([]);
  const progressBarRef = React.useRef(null);

  const scrollProgressRef = React.useRef(0);
  const smoothedProgressRef = React.useRef(0);
  const visibleRef = React.useRef(false);
  const optionsRef = React.useRef({ cutaway: false, exploded: false });
  const dragOffsetRef = React.useRef({ x: 0, y: 0 });

  const [shouldLoad3D, setShouldLoad3D] = React.useState(false);
  const [webglSupported, setWebglSupported] = React.useState(true);
  const [activeIndex, setActiveIndex] = React.useState(0);
  const [cutaway, setCutaway] = React.useState(false);
  const [exploded, setExploded] = React.useState(false);

  React.useEffect(() => {
    optionsRef.current = { cutaway, exploded };
  }, [cutaway, exploded]);

  // Lazy-load 3D engine only when section approaches viewport
  React.useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    setWebglSupported(detectWebGL());

    const loadObserver = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setShouldLoad3D(true);
          loadObserver.disconnect();
        }
      },
      { rootMargin: "200px 0px" },
    );
    loadObserver.observe(el);

    const visObserver = new IntersectionObserver(
      (entries) => {
        visibleRef.current = !!entries[0]?.isIntersecting;
      },
      { threshold: 0.01 },
    );
    visObserver.observe(el);

    return () => {
      loadObserver.disconnect();
      visObserver.disconnect();
    };
  }, []);

  // Scroll progress tracking (forward + reverse scroll synced)
  React.useEffect(() => {
    const updateScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
      const raw = Math.max(0, Math.min(1, -rect.top / scrollable));
      scrollProgressRef.current = raw;

      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${raw.toFixed(4)})`;
      }

      const idx = Math.min(
        BOILER_STAGES.length - 1,
        Math.floor(raw * BOILER_STAGES.length),
      );
      setActiveIndex((prev) => (prev !== idx ? idx : prev));
    };

    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("resize", updateScroll);
    return () => {
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", updateScroll);
    };
  }, []);

  // Three.js Scene Lifecycle
  React.useEffect(() => {
    if (!shouldLoad3D || !webglSupported) return;
    const host = canvasHostRef.current;
    if (!host) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isMobile = window.innerWidth < 768;

    const renderer = new THREE.WebGLRenderer({
      antialias: !isMobile,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2));
    renderer.shadowMap.enabled = !isMobile;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 60);
    camera.position.set(0.4, 1.85, 8.8);

    // Industrial studio lighting rig
    const hemi = new THREE.HemisphereLight(0xdcebf2, 0x263238, 0.85);
    scene.add(hemi);

    const key = new THREE.DirectionalLight(0xfff4e6, 2.0);
    key.position.set(6, 9, 7);
    if (!isMobile) {
      key.castShadow = true;
      key.shadow.mapSize.set(1024, 1024);
      key.shadow.camera.near = 2;
      key.shadow.camera.far = 24;
      key.shadow.camera.left = -5;
      key.shadow.camera.right = 5;
      key.shadow.camera.top = 5;
      key.shadow.camera.bottom = -5;
      key.shadow.bias = -0.0005;
    }
    scene.add(key);

    const rim = new THREE.DirectionalLight(0x6fb7d6, 1.1);
    rim.position.set(-7, 4, -6);
    scene.add(rim);

    const warmFill = new THREE.PointLight(0xff8c42, 0.7, 14);
    warmFill.position.set(3.5, -0.5, 4.0);
    scene.add(warmFill);

    // Subtle circular studio floor grid
    const gridHelper = new THREE.GridHelper(12, 18, 0x456b7d, 0x26414e);
    gridHelper.position.y = -1.62;
    gridHelper.material.opacity = 0.28;
    gridHelper.material.transparent = true;
    scene.add(gridHelper);

    const boiler = buildBoilerAssembly({ isMobile });
    scene.add(boiler.root);

    // Pointer drag orbit offset (subtle, resets with button)
    let isDragging = false;
    let lastX = 0;
    let lastY = 0;
    const onPointerDown = (e) => {
      isDragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
    };
    const onPointerMove = (e) => {
      if (!isDragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      dragOffsetRef.current.x = Math.max(-1.2, Math.min(1.2, dragOffsetRef.current.x + dx * 0.007));
      dragOffsetRef.current.y = Math.max(-0.45, Math.min(0.65, dragOffsetRef.current.y + dy * 0.005));
    };
    const onPointerUp = () => {
      isDragging = false;
    };
    renderer.domElement.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerup", onPointerUp);

    const resize = () => {
      const rect = host.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      camera.aspect = rect.width / rect.height;
      camera.updateProjectionMatrix();
      renderer.setSize(rect.width, rect.height, false);
    };
    resize();
    window.addEventListener("resize", resize);

    const tempVec = new THREE.Vector3();
    let rafId = 0;
    const startTime = performance.now();

    const animate = () => {
      rafId = window.requestAnimationFrame(animate);
      if (!visibleRef.current && !isDragging) return;

      const t = (performance.now() - startTime) * 0.001;
      const target = scrollProgressRef.current;
      const diff = target - smoothedProgressRef.current;
      if (reducedMotion || Math.abs(diff) > 0.32) {
        smoothedProgressRef.current = target;
      } else {
        smoothedProgressRef.current += diff * 0.18;
      }
      const p = smoothedProgressRef.current;

      boiler.updateFromProgress(p, t, optionsRef.current);
      boiler.root.rotation.y += dragOffsetRef.current.x;
      boiler.root.rotation.x += dragOffsetRef.current.y;

      // Controlled camera dolly choreography
      const camZ = isMobile ? 10.6 : 8.5 - Math.sin(p * Math.PI) * 0.65 + (optionsRef.current.exploded ? 1.45 : 0);
      const camY = 1.65 + Math.sin(p * Math.PI * 1.1) * 0.55;
      const camX = -0.3 + Math.cos(p * Math.PI) * 0.65;
      camera.position.set(camX, camY, camZ);
      camera.lookAt(0.15, 0.05, 0.05);

      renderer.render(scene, camera);

      // Update projected 2D callout anchors (DOM directly, zero React re-render)
      const stageIdx = Math.min(
        BOILER_STAGES.length - 1,
        Math.floor(p * BOILER_STAGES.length),
      );
      const callouts = BOILER_STAGES[stageIdx].callouts || [];
      const rect = host.getBoundingClientRect();
      for (let i = 0; i < calloutElsRef.current.length; i++) {
        const el = calloutElsRef.current[i];
        if (!el) continue;
        const c = callouts[i];
        if (!c || isMobile) {
          el.style.opacity = "0";
          continue;
        }
        tempVec.set(c.anchor[0], c.anchor[1], c.anchor[2]);
        boiler.root.localToWorld(tempVec);
        tempVec.project(camera);
        if (tempVec.z > 1) {
          el.style.opacity = "0";
          continue;
        }
        const x = (tempVec.x * 0.5 + 0.5) * rect.width;
        const y = (-tempVec.y * 0.5 + 0.5) * rect.height;
        el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
        el.style.opacity = "1";
      }
    };
    animate();

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      renderer.domElement.removeEventListener("pointerdown", onPointerDown);
      boiler.dispose();
      gridHelper.geometry.dispose();
      gridHelper.material.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === host) {
        host.removeChild(renderer.domElement);
      }
    };
  }, [shouldLoad3D, webglSupported]);

  const scrollToStage = (idx) => {
    const el = sectionRef.current;
    if (!el) return;
    const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
    const targetFrac = Math.min(0.99, (idx + 0.5) / BOILER_STAGES.length);
    const sectionTop = window.scrollY + el.getBoundingClientRect().top;
    const top = sectionTop + targetFrac * scrollable;
    window.scrollTo({ top, behavior: "smooth" });
  };

  const resetView = () => {
    dragOffsetRef.current = { x: 0, y: 0 };
    setCutaway(false);
    setExploded(false);
  };

  const stage = BOILER_STAGES[activeIndex];

  return (
    <section
      className="process-section"
      id="manufacturing"
      ref={sectionRef}
      aria-label="How an industrial boiler is manufactured"
    >
      <div className="process-sticky">
        <div className="process-top page-width">
          <div>
            <div className="eyebrow eyebrow-light">
              <span /> ENGINEERING EXCELLENCE
            </div>
            <h2>How an Industrial Boiler Comes to Life</h2>
            <p className="process-intro">
              Discover the engineering, precision manufacturing and advanced technology behind every industrial boiler.
            </p>
          </div>
          <div className="process-counter">
            <strong>{stage.number}</strong>
            <span>/ 07</span>
          </div>
        </div>

        <div className="process-body process-body-full">
          {/* Left: 3D Boiler Stage */}
          <div className="process-canvas-shell">
            {webglSupported ? (
              <div className="process-canvas-host" ref={canvasHostRef}>
                {!shouldLoad3D && (
                  <div className="process-loading">Preparing 3D boiler model…</div>
                )}
              </div>
            ) : (
              <div className="process-fallback">
                <img
                  src="/images/products/oil-gas-boiler.png"
                  alt="Three-pass horizontal wetback packaged steam boiler"
                />
                <span>Interactive 3D view requires WebGL. Showing boiler reference.</span>
              </div>
            )}

            {/* Projected 3D technical callouts (desktop/tablet) */}
            <div className="process-callouts" aria-hidden="true">
              {[0, 1, 2].map((slot) => (
                <div
                  key={slot}
                  className="process-callout"
                  ref={(el) => {
                    calloutElsRef.current[slot] = el;
                  }}
                >
                  <span className="callout-dot" />
                  <span className="callout-label">
                    {stage.callouts?.[slot]?.label || ""}
                  </span>
                </div>
              ))}
            </div>

            <div className="process-view-controls">
              <button
                type="button"
                className={cutaway ? "is-active" : ""}
                onClick={() => setCutaway((v) => !v)}
              >
                <Eye size={14} /> Cutaway
              </button>
              <button
                type="button"
                className={exploded ? "is-active" : ""}
                onClick={() => setExploded((v) => !v)}
              >
                <Layers size={14} /> Exploded
              </button>
              <button type="button" onClick={resetView} aria-label="Reset 3D view">
                <RotateCcw size={14} /> Reset
              </button>
              <span className="drag-hint">Drag to rotate · Scroll to build</span>
            </div>
          </div>

          {/* Right: Synchronized Stage Details */}
          <article className="process-info" key={stage.id}>
            <div className="eyebrow eyebrow-light">
              <span /> {stage.eyebrow}
            </div>
            <h3>{stage.title}</h3>
            <p className="process-summary">{stage.summary}</p>

            <div className="process-details">
              <div>
                <small>WHAT IS BEING MANUFACTURED</small>
                <p>{stage.whatIsMade}</p>
              </div>
              <div>
                <small>WHY IT MATTERS</small>
                <p>{stage.whyItMatters}</p>
              </div>
            </div>

            <div className="process-terms" aria-label="Key technical terms">
              {stage.terms.map((term) => (
                <span key={term}>{term}</span>
              ))}
            </div>

            {stage.ctaLabel && (
              <a href={stage.ctaHref} className="button button-primary process-cta">
                {stage.ctaLabel} <ArrowRight size={17} />
              </a>
            )}
          </article>
        </div>

        {/* Bottom Progress Bar & Stage Selector */}
        <div className="process-rail page-width">
          <div className="process-progress-track" aria-hidden="true">
            <div className="process-progress-fill" ref={progressBarRef} />
          </div>
          <div className="process-stage-nav" role="tablist" aria-label="Manufacturing stages">
            {BOILER_STAGES.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={idx === activeIndex}
                className={idx === activeIndex ? "is-active" : idx < activeIndex ? "is-done" : ""}
                onClick={() => scrollToStage(idx)}
              >
                <span className="stage-num">{s.number}</span>
                <span className="stage-name">{s.shortLabel}</span>
              </button>
            ))}
          </div>
          <p className="process-model-note">
            Conceptual 3D visualization of a three-pass horizontal wetback packaged steam boiler (IBR design). Final construction varies by capacity and fuel.
          </p>
        </div>
      </div>
    </section>
  );
}
