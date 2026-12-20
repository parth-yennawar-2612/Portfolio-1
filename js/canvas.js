/**
 * HERO TOPOGRAPHIC FLOW FIELD CANVAS
 * Subtle pointer-reactive architectural dot & vector field.
 */
(function initHeroCanvas() {
  const canvas = document.getElementById("hero-canvas");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let width = 0;
  let height = 0;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  let particles = [];
  let rafId = null;
  let isHeroVisible = true;
  let time = 0;

  const pointer = { x: -9999, y: -9999, active: false };

  function getPalette() {
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    return {
      dot: isDark ? "rgba(242, 239, 233, 0.22)" : "rgba(20, 20, 19, 0.16)",
      accent: isDark ? "rgba(255, 98, 56, 0.55)" : "rgba(217, 78, 40, 0.48)",
      line: isDark ? "rgba(242, 239, 233, 0.06)" : "rgba(20, 20, 19, 0.05)"
    };
  }

  function resize() {
    const rect = canvas.parentElement.getBoundingClientRect();
    width = rect.width;
    height = rect.height;
    dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    buildGrid();
    if (reducedMotion) renderFrame();
  }

  function buildGrid() {
    particles = [];
    const spacing = width < 720 ? 44 : 38;
    const cols = Math.ceil(width / spacing) + 1;
    const rows = Math.ceil(height / spacing) + 1;

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        particles.push({
          ox: c * spacing,
          oy: r * spacing,
          x: c * spacing,
          y: r * spacing,
          vx: 0,
          vy: 0,
          phase: (c * 0.35 + r * 0.25)
        });
      }
    }
  }

  function renderFrame() {
    ctx.clearRect(0, 0, width, height);
    const palette = getPalette();

    // Subtle architectural contour curves
    ctx.strokeStyle = palette.line;
    ctx.lineWidth = 1;
    for (let i = 0; i < 4; i++) {
      ctx.beginPath();
      const baseY = height * (0.2 + i * 0.22);
      for (let x = 0; x <= width; x += 40) {
        const y =
          baseY +
          Math.sin(x * 0.004 + time * 0.5 + i) * 24 +
          Math.cos(x * 0.002 - time * 0.35) * 14;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }

    const influenceRadius = 155;

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      const waveX = Math.sin(time * 0.8 + p.phase) * 2.2;
      const waveY = Math.cos(time * 0.7 + p.phase) * 2.2;

      let targetX = p.ox + waveX;
      let targetY = p.oy + waveY;
      let distRatio = 0;

      if (pointer.active) {
        const dx = p.ox - pointer.x;
        const dy = p.oy - pointer.y;
        const dist = Math.hypot(dx, dy);

        if (dist < influenceRadius && dist > 0.001) {
          distRatio = 1 - dist / influenceRadius;
          const push = distRatio * 22;
          targetX += (dx / dist) * push;
          targetY += (dy / dist) * push;
        }
      }

      p.x += (targetX - p.x) * 0.14;
      p.y += (targetY - p.y) * 0.14;

      ctx.fillStyle = distRatio > 0.28 ? palette.accent : palette.dot;
      const radius = 1.25 + distRatio * 1.9;

      ctx.beginPath();
      ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function tick() {
    if (!isHeroVisible || reducedMotion) return;
    time += 0.016;
    renderFrame();
    rafId = requestAnimationFrame(tick);
  }

  window.addEventListener("resize", resize, { passive: true });

  window.addEventListener(
    "pointermove",
    (e) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = pointer.y >= 0 && pointer.y <= height;
    },
    { passive: true }
  );

  window.addEventListener("pointerleave", () => {
    pointer.active = false;
  });

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        isHeroVisible = entries[0].isIntersecting;
        if (isHeroVisible && !reducedMotion) {
          cancelAnimationFrame(rafId);
          tick();
        } else {
          cancelAnimationFrame(rafId);
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(canvas.parentElement);
  }

  resize();
  if (!reducedMotion) tick();
})();
