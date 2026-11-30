(() => {
  const now = new Date();
  const m = now.getMonth(); // 0 = Jan, 1 = Feb, ..., 11 = Dec
  const d = now.getDate();
  const force = new URLSearchParams(window.location.search).has("snow");
  const isSnowSeason = m === 11 || m === 0 || (m === 1 && d === 1) || (m == 10 && d == 30);

  if (!force && !isSnowSeason) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const canvas = document.createElement("canvas");
  canvas.id = "ascii-snow";
  canvas.setAttribute("aria-hidden", "true");
  document.body.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  const chars = ["*", ".", "+", "·", "˙"];
  const count = 80;
  let w, h, flakes;

  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  }

  function init() {
    resize();
    flakes = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vy: 0.4 + Math.random() * 0.9,
      vx: (Math.random() - 0.5) * 0.3,
      ch: chars[(Math.random() * chars.length) | 0],
      size: 12 + ((Math.random() * 6) | 0)
    }));
  }

  function tick() {
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = getComputedStyle(document.body).color || "#ffffff";
    for (const f of flakes) {
      ctx.font = `${f.size}px monospace`;
      ctx.fillText(f.ch, f.x, f.y);
      f.y += f.vy;
      f.x += f.vx;
      if (f.y > h + 20) {
        f.y = -10;
        f.x = Math.random() * w;
      }
      if (f.x < -10) f.x = w + 10;
      if (f.x > w + 10) f.x = -10;
    }
    requestAnimationFrame(tick);
  }

  window.addEventListener("resize", resize);
  init();
  tick();
})();
