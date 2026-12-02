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
      const warmth = Math.min(1, Math.max(0, (v - 0.07) / 0.78));
      const red = 255;
      const green = Math.round(warmth < 0.55
        ? 70 + (153 - 70) * (warmth / 0.55)
        : 153 + (241 - 153) * ((warmth - 0.55) / 0.45));
      const blue = warmth < 0.55
        ? 82
        : Math.round(82 + (200 - 82) * ((warmth - 0.55) / 0.45));
      ctx.fillStyle = `rgba(${red}, ${green}, ${blue}, ${Math.min(1, 0.42 + v)})`;
      ctx.beginPath();
      ctx.arc(c.x + CELL / 2, c.y + CELL / 2, radius, 0, Math.PI * 2);
      ctx.fill();
    }

    // Un fil rouge lumineux traverse le portrait, comme dans la maquette.
    const firstCurve = [
      [-W * 0.08, H * 0.57], [W * 0.15, H * 0.48],
      [W * 0.25, H * 0.78], [W * 0.46, H * 0.54],
    ];
    const secondCurve = [
      firstCurve[3], [W * 0.62, H * 0.30],
      [W * 0.80, H * 0.78], [W * 1.08, H * 0.49],
    ];
    const threadPoint = (curve, progress) => {
      const inverse = 1 - progress;
      return {
        x: inverse ** 3 * curve[0][0] + 3 * inverse ** 2 * progress * curve[1][0]
          + 3 * inverse * progress ** 2 * curve[2][0] + progress ** 3 * curve[3][0],
        y: inverse ** 3 * curve[0][1] + 3 * inverse ** 2 * progress * curve[1][1]
          + 3 * inverse * progress ** 2 * curve[2][1] + progress ** 3 * curve[3][1],
      };
    };
    const threadProgress = (t % 4200) / 4200;
    const spark = threadProgress < 0.5
      ? threadPoint(firstCurve, threadProgress * 2)
      : threadPoint(secondCurve, (threadProgress - 0.5) * 2);
    const threadGradient = ctx.createLinearGradient(0, H * 0.5, W, H * 0.5);
    threadGradient.addColorStop(0, "rgba(255, 91, 73, .2)");
    threadGradient.addColorStop(0.5, "rgba(255, 74, 91, .95)");
    threadGradient.addColorStop(1, "rgba(255, 177, 91, .28)");
    ctx.save();
    ctx.globalAlpha = 0.7 + Math.sin(t / 700) * 0.15;
    ctx.beginPath();
    ctx.moveTo(...firstCurve[0]);
    ctx.bezierCurveTo(...firstCurve[1], ...firstCurve[2], ...firstCurve[3]);
    ctx.bezierCurveTo(...secondCurve[1], ...secondCurve[2], ...secondCurve[3]);
    ctx.strokeStyle = threadGradient;
    ctx.lineWidth = 1.8;
    ctx.lineCap = "round";
    ctx.shadowColor = "#ff574f";
    ctx.shadowBlur = 12;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(spark.x, spark.y, 2.2, 0, Math.PI * 2);
    ctx.fillStyle = "#ffe6b5";
    ctx.shadowColor = "#ff765f";
    ctx.shadowBlur = 16;
    ctx.fill();
    ctx.restore();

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
