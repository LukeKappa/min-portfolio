// 3D Revolving ASCII Donut Animation for CRT Monitor
// Based on Andy Sloane's donut.c projection algorithm
// Optimized: zero per-frame array allocations, cached viewport dims,
// and automatic pause when scrolled off-screen or tab is backgrounded.
(function () {
  function startDonut() {
    const crt = document.querySelector(".crt");
    const el = document.querySelector(".crt pre code") || document.querySelector(".crt pre");
    if (!crt || !el) return;

    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const luminance = ".,-~:;=!*#$@";
    const interval = 1000 / 30;
    let A = 0;
    let B = 0;
    let lastTime = 0;
    let rafId = null;
    let inView = true;
    let pageVisible = !document.hidden;

    let w = 0, h = 0, r1 = 0, r2 = 0;
    let buf = [];
    let zbuf = new Float32Array(0);

    function updateDims() {
      const isMobile = window.innerWidth <= 480;
      const nw = isMobile ? 30 : 44;
      const nh = isMobile ? 12 : 15;
      r1 = isMobile ? 14 : 20;
      r2 = isMobile ? 6 : 9;
      if (nw !== w || nh !== h) {
        w = nw;
        h = nh;
        buf = new Array(w * h);
        zbuf = new Float32Array(w * h);
      }
    }

    function render(time) {
      rafId = null;
      if (!inView || !pageVisible) return;
      rafId = requestAnimationFrame(render);
      if (time - lastTime < interval) return;
      lastTime = time;

      A += 0.045;
      B += 0.025;
      const cA = Math.cos(A), sA = Math.sin(A);
      const cB = Math.cos(B), sB = Math.sin(B);
      const size = w * h;

      buf.fill(" ");
      zbuf.fill(0);

      for (let j = 0; j < 6.28; j += 0.07) {
        const ct = Math.cos(j), st = Math.sin(j);
        const hDist = ct + 2;
        for (let i = 0; i < 6.28; i += 0.02) {
          const sp = Math.sin(i), cp = Math.cos(i);
          const D = 1 / (sp * hDist * sA + st * cA + 5);
          const t = sp * hDist * cA - st * sA;

          const x = 0 | (w / 2 + r1 * D * (cp * hDist * cB - t * sB));
          const y = 0 | (h / 2 + r2 * D * (cp * hDist * sB + t * cB));
          if (y >= 0 && y < h && x >= 0 && x < w) {
            const o = x + w * y;
            if (D > zbuf[o]) {
              zbuf[o] = D;
              const N = 0 | (8 * ((st * sA - sp * ct * cA) * cB - sp * ct * sA - st * cA - cp * ct * sB));
              buf[o] = luminance[N > 0 ? N : 0];
            }
          }
        }
      }

      let output = "";
      for (let k = 0; k < size; k++) {
        output += k % w === w - 1 ? "\n" : buf[k];
      }
      el.textContent = output;
    }

    function syncLoop() {
      if (inView && pageVisible) {
        if (rafId === null) rafId = requestAnimationFrame(render);
      } else if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    }

    updateDims();
    window.addEventListener("resize", updateDims, { passive: true });
    document.addEventListener("visibilitychange", function () {
      pageVisible = !document.hidden;
      syncLoop();
    });

    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        function (entries) {
          inView = entries[0].isIntersecting;
          syncLoop();
        },
        { threshold: 0.01 }
      );
      observer.observe(crt);
    }

    syncLoop();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", startDonut);
  } else {
    startDonut();
  }
})();
