// ─────────────────────────────────────────────────────────────
//  Moteur de l'effet : portrait vivant en points noir et blanc
//  startAscii(canvas, { gray }) → renvoie une fonction "stop" pour tout nettoyer
// ─────────────────────────────────────────────────────────────
const CELL = 5;              // Limite le nombre de particules pour garder l'animation fluide.
const PUSH_RADIUS = 90;      // zone où le doigt repousse les caractères

export function startAscii(canvas, { gray }) {
  const ctx = canvas.getContext("2d");
  const dpr = Math.min(window.devicePixelRatio || 1, 2); // net sur écrans Retina
  const ratio = gray.height / gray.width;
  // Portraits plus grands sur ordinateur, avec une hauteur adaptee aux petits ecrans.
  const W = Math.floor(Math.min(window.innerWidth - 32, 760, (window.innerHeight * 0.84) / ratio));
  const H = Math.round(W * ratio);

  canvas.width = W * dpr;
  canvas.height = H * dpr;
  canvas.style.width = W + "px";
  canvas.style.height = "auto";
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  // 1) LECTURE DE LA PHOTO : on la réduit à (colonnes × lignes) pixels,
  //    chaque pixel = la luminosité d’un point.
  const cols = Math.floor(W / CELL);
  const rows = Math.floor(H / CELL);
  const small = document.createElement("canvas");
  small.width = cols;
  small.height = rows;
  const sctx = small.getContext("2d");
  sctx.drawImage(gray, 0, 0, cols, rows);
  const px = sctx.getImageData(0, 0, cols, rows).data;

  // 2) UNE PARTICULE PAR POINT : position finale (hx, hy) + départ éparpillé
  const cells = [];
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      const i = (y * cols + x) * 4;
      const l = (0.299 * px[i] + 0.587 * px[i + 1] + 0.114 * px[i + 2]) / 255;
      if (l < 0.07) continue; // fond noir : rien à dessiner
      const a = Math.random() * Math.PI * 2;
      const r = 8 + Math.random() * 14;
      cells.push({
        hx: x * CELL, hy: y * CELL,
        x: x * CELL + Math.cos(a) * r, y: y * CELL + Math.sin(a) * r,
        vx: 0, vy: 0, l, gx: x, gy: y,
        delay: (y / rows) * 180 + Math.random() * 30,
      });
    }
  }

  const pointer = { x: -999, y: -999, active: false };
  const start = performance.now();
  let raf;

  function frame(now) {
    const t = now - start;
    ctx.clearRect(0, 0, W, H);

    // Onde de lumière qui descend sur le visage
    const sweep = ((t / 2800) % 1.6) * H * 1.3 - H * 0.15;

    // ── Points : ressort vers leur place + répulsion du doigt ──
    for (const c of cells) {
      if (t < c.delay) continue;
      c.vx += (c.hx - c.x) * 0.06;
      c.vy += (c.hy - c.y) * 0.06;

      if (pointer.active) {
        const dx = c.x - pointer.x, dy = c.y - pointer.y;
        const d2 = dx * dx + dy * dy;
        if (d2 < PUSH_RADIUS ** 2 && d2 > 0.01) {
          const d = Math.sqrt(d2);
          const f = ((PUSH_RADIUS - d) / PUSH_RADIUS) * 5;
          c.vx += (dx / d) * f;
          c.vy += (dy / d) * f;
        }
      }
      c.vx *= 0.82; c.vy *= 0.82; // frottement
      c.x += c.vx; c.y += c.vy;

      const flicker = Math.sin(t / 380 + c.gx * 0.5 + c.gy * 0.3) * 0.07;
      const wave = Math.max(0, 1 - Math.abs(c.hy - sweep) / 40) * 0.35;
      const v = Math.min(1, Math.max(0, c.l + flicker + wave));
      const radius = 0.35 + v * 1.35;
      ctx.fillStyle = "#fff";
      ctx.beginPath();
      ctx.arc(c.x + CELL / 2, c.y + CELL / 2, radius, 0, Math.PI * 2);
      ctx.fill();
    }

    raf = requestAnimationFrame(frame);
  }
  raf = requestAnimationFrame(frame);

  // Souris + tactile
  const move = (e) => {
    const r = canvas.getBoundingClientRect();
    const p = e.touches ? e.touches[0] : e;
    pointer.x = ((p.clientX - r.left) / r.width) * W;
    pointer.y = ((p.clientY - r.top) / r.height) * H;
    pointer.active = true;
  };
  const leave = () => { pointer.active = false; };
  canvas.addEventListener("mousemove", move);
  canvas.addEventListener("touchstart", move, { passive: true });
  canvas.addEventListener("touchmove", move, { passive: true });
  canvas.addEventListener("mouseleave", leave);
  canvas.addEventListener("touchend", leave);

  return () => {
    cancelAnimationFrame(raf);
    canvas.removeEventListener("mousemove", move);
    canvas.removeEventListener("touchstart", move);
    canvas.removeEventListener("touchmove", move);
    canvas.removeEventListener("mouseleave", leave);
    canvas.removeEventListener("touchend", leave);
  };
}
