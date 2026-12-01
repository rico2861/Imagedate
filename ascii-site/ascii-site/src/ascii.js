// ─────────────────────────────────────────────────────────────
//  Moteur de l'effet : portrait ASCII vivant + lentille qui révèle le vrai visage
//  startAscii(canvas, { gray, color }) → renvoie une fonction "stop" pour tout nettoyer
// ─────────────────────────────────────────────────────────────
const CHARS = "@%#?*+=-:. "; // du plus clair (@) au plus sombre (espace)
const CELL = 4;              // taille d’une case en px (plus petit = plus fin)
const PUSH_RADIUS = 90;      // zone où le doigt repousse les caractères

export function startAscii(canvas, { gray, color }) {
  const ctx = canvas.getContext("2d");
  const dpr = Math.min(window.devicePixelRatio || 1, 2); // net sur écrans Retina
  const ratio = gray.height / gray.width;
  // largeur : max 560 px, et la hauteur ne dépasse jamais 62 % de l’écran
  const W = Math.floor(Math.min(window.innerWidth - 24, 560, (window.innerHeight * 0.62) / ratio));
  const H = Math.round(W * ratio);

  canvas.width = W * dpr;
  canvas.height = H * dpr;
  canvas.style.width = W + "px";
  canvas.style.height = H + "px";
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  // 1) LECTURE DE LA PHOTO : on la réduit à (colonnes × lignes) pixels,
  //    chaque pixel = la luminosité d’un caractère.
  const cols = Math.floor(W / CELL);
  const rows = Math.floor(H / CELL);
  const small = document.createElement("canvas");
  small.width = cols;
  small.height = rows;
  const sctx = small.getContext("2d");
  sctx.drawImage(gray, 0, 0, cols, rows);
  const px = sctx.getImageData(0, 0, cols, rows).data;

  // 2) UNE PARTICULE PAR CARACTÈRE : position finale (hx, hy) + départ éparpillé
  const cells = [];
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      const i = (y * cols + x) * 4;
      const l = (0.299 * px[i] + 0.587 * px[i + 1] + 0.114 * px[i + 2]) / 255;
      if (l < 0.07) continue; // fond noir : rien à dessiner
      const a = Math.random() * Math.PI * 2;
      const r = 150 + Math.random() * 350;
      cells.push({
        hx: x * CELL, hy: y * CELL,
        x: x * CELL + Math.cos(a) * r, y: y * CELL + Math.sin(a) * r,
        vx: 0, vy: 0, l, gx: x, gy: y,
        delay: Math.random() * 500,
      });
    }
  }

  // 3) CALQUE "LENTILLE" : le visage en couleur, visible seulement dans un cercle doux
  const lens = document.createElement("canvas");
  lens.width = W * dpr;
  lens.height = H * dpr;
  const lctx = lens.getContext("2d");
  lctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const lensPos = { x: W * 0.5, y: H * 0.45 };

  const pointer = { x: -999, y: -999, active: false };
  const start = performance.now();
  let raf;

  function frame(now) {
    const t = now - start;
    ctx.clearRect(0, 0, W, H); // fond transparent : on voit la couleur de la page

    // Couleur discrète sous les caractères : la ressemblance reste visible
    const reveal = Math.min(1, Math.max(0, (t - 2200) / 1800));
    if (reveal > 0) {
      ctx.globalAlpha = 0.22 * reveal;
      ctx.drawImage(color, 0, 0, W, H);
      ctx.globalAlpha = 1;
    }

    ctx.font = `${CELL + 3}px ui-monospace, Menlo, monospace`;
    ctx.textBaseline = "top";

    // Onde de lumière qui descend sur le visage
    const sweep = ((t / 2800) % 1.6) * H * 1.3 - H * 0.15;

    // ── Caractères : ressort vers leur place + répulsion du doigt ──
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
      const ch = CHARS[Math.floor((1 - v) * (CHARS.length - 1))];

      ctx.fillStyle = `rgba(255,255,255,${0.3 + 0.7 * v})`;
      ctx.fillText(ch, c.x, c.y);
    }

    // ── Lentille : suit le doigt, sinon se promène seule sur le visage ──
    const tx = pointer.active ? pointer.x : W * (0.5 + 0.2 * Math.sin(t / 2300));
    const ty = pointer.active ? pointer.y : H * (0.42 + 0.17 * Math.sin(t / 1700 + 1));
    lensPos.x += (tx - lensPos.x) * 0.12;
    lensPos.y += (ty - lensPos.y) * 0.12;
    if (reveal > 0) {
      const R = pointer.active ? 155 : Math.min(W, H) * 0.38;
      lctx.globalCompositeOperation = "source-over";
      lctx.clearRect(0, 0, W, H);
      lctx.drawImage(color, 0, 0, W, H);
      lctx.globalCompositeOperation = "destination-in"; // garde seulement le cercle
      const g = lctx.createRadialGradient(lensPos.x, lensPos.y, 0, lensPos.x, lensPos.y, R);
      g.addColorStop(0, "rgba(0,0,0,1)");
      g.addColorStop(0.55, "rgba(0,0,0,0.9)");
      g.addColorStop(1, "rgba(0,0,0,0)");
      lctx.fillStyle = g;
      lctx.fillRect(0, 0, W, H);
      ctx.globalAlpha = 0.95 * reveal;
      ctx.drawImage(lens, 0, 0, W, H);
      ctx.globalAlpha = 1;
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
