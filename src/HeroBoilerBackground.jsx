import React from "react";
import * as THREE from "three";
import { buildBoilerAssembly } from "./boilerModel";

export default function HeroBoilerBackground() {
  const hostRef = React.useRef(null);

  React.useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    const heroSection = host.closest(".hero") || host;

    let visible = true;
    const obs = new IntersectionObserver(
      (entries) => {
        visible = !!entries[0]?.isIntersecting;
      },
      { threshold: 0.01 },
    );
    obs.observe(host);

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isMobile = window.innerWidth < 768;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isMobile,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      obs.disconnect();
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.4 : 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 60);

    // Subtle industrial hero lighting
    scene.add(new THREE.HemisphereLight(0xdcebf2, 0x18262d, 0.9));

    const key = new THREE.DirectionalLight(0xfff1df, 2.0);
    key.position.set(7, 8, 6);
    scene.add(key);

    const rim = new THREE.DirectionalLight(0x69b8d8, 1.3);
    rim.position.set(-7, 4, -5);
    scene.add(rim);

    const warm = new THREE.PointLight(0xff8a3d, 1.0, 16);
    warm.position.set(4, 0, 4);
    scene.add(warm);

    const boiler = buildBoilerAssembly({ isMobile });
    scene.add(boiler.root);

    // Smooth cursor parallax + drag/touch-to-rotate state
    let targetHoverX = 0;
    let targetHoverY = 0;
    let hoverX = 0;
    let hoverY = 0;

    let targetRotY = 0;
    let targetRotX = 0;
    let rotY = 0;
    let rotX = 0;

    let isDragging = false;
    let lastX = 0;
    let lastY = 0;

    const isInteractiveTarget = (target) =>
      target instanceof Element && !!target.closest("a, button, input, select, textarea");

    const onPointerDown = (e) => {
      if (isInteractiveTarget(e.target)) return;
      isDragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
    };

    const onPointerMove = (e) => {
      // Smooth pointer parallax even when not dragging
      targetHoverX = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
      targetHoverY = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;

      if (!isDragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      targetRotY += dx * 0.0085;
      targetRotX = Math.max(-0.55, Math.min(0.65, targetRotX + dy * 0.0055));
    };

    const onPointerUp = () => {
      isDragging = false;
    };

    // Touch events with passive: true so vertical page scrolling stays natural
    let lastTouchX = 0;
    let lastTouchY = 0;
    let touchActive = false;

    const onTouchStart = (e) => {
      if (isInteractiveTarget(e.target) || e.touches.length !== 1) return;
      touchActive = true;
      lastTouchX = e.touches[0].clientX;
      lastTouchY = e.touches[0].clientY;
    };

    const onTouchMove = (e) => {
      if (!touchActive || e.touches.length !== 1) return;
      const tx = e.touches[0].clientX;
      const ty = e.touches[0].clientY;
      const dx = tx - lastTouchX;
      const dy = ty - lastTouchY;
      lastTouchX = tx;
      lastTouchY = ty;
      // Rotate smoothly when dragging horizontally or diagonally
      targetRotY += dx * 0.01;
      if (Math.abs(dx) > Math.abs(dy) * 0.6) {
        targetRotX = Math.max(-0.45, Math.min(0.55, targetRotX + dy * 0.004));
      }
    };

    const onTouchEnd = () => {
      touchActive = false;
    };

    heroSection.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerup", onPointerUp);
    window.addEventListener("pointercancel", onPointerUp);
    heroSection.addEventListener("touchstart", onTouchStart, { passive: true });
    heroSection.addEventListener("touchmove", onTouchMove, { passive: true });
    heroSection.addEventListener("touchend", onTouchEnd, { passive: true });
    heroSection.addEventListener("touchcancel", onTouchEnd, { passive: true });

    const resize = () => {
      const rect = host.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      camera.aspect = rect.width / rect.height;
      camera.updateProjectionMatrix();
      renderer.setSize(rect.width, rect.height, false);
    };
    resize();
    window.addEventListener("resize", resize);

    let rafId = 0;
    const start = performance.now();

    const animate = () => {
      rafId = window.requestAnimationFrame(animate);
      if (!visible) return;
      const t = (performance.now() - start) * 0.001;

      // Damped smooth interpolation for mouse/touch response
      const damp = reducedMotion ? 1 : 0.085;
      hoverX += (targetHoverX - hoverX) * damp;
      hoverY += (targetHoverY - hoverY) * damp;
      rotY += (targetRotY - rotY) * damp;
      rotX += (targetRotX - rotX) * damp;

      // Fully assembled boiler state
      boiler.updateFromProgress(1, t, { cutaway: false, exploded: false });

      // Position slightly right on desktop so left-aligned hero text stays crisp
      const mobile = window.innerWidth < 768;
      boiler.root.position.x = mobile ? 0.1 : 1.75;
      boiler.root.position.y = mobile ? -0.35 : -0.05;
      boiler.root.rotation.y =
        (mobile ? -0.35 : -0.48) +
        (reducedMotion ? 0 : Math.sin(t * 0.2) * 0.1) +
        hoverX * 0.24 +
        rotY;
      boiler.root.rotation.x = 0.08 + hoverY * 0.12 + rotX;

      camera.position.set(0, 1.4, mobile ? 10.5 : 8.2);
      camera.lookAt(mobile ? 0 : 0.65, -0.05, 0);

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      window.cancelAnimationFrame(rafId);
      obs.disconnect();
      window.removeEventListener("resize", resize);
      heroSection.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", onPointerUp);
      heroSection.removeEventListener("touchstart", onTouchStart);
      heroSection.removeEventListener("touchmove", onTouchMove);
      heroSection.removeEventListener("touchend", onTouchEnd);
      heroSection.removeEventListener("touchcancel", onTouchEnd);
      boiler.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === host) {
        host.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={hostRef} className="hero-3d-bg" aria-hidden="true" />;
}
