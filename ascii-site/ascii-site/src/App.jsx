import { useEffect, useRef, useState } from "react";
import { startAscii } from "./ascii.js";
import { CONFIG } from "./config.js";
import NightScene from "./NightScene.jsx";
import LetterIllustrations from "./LetterIllustrations.jsx";

const surprises = [
  "Tu es mon moment préféré de la journée.",
  "Ton sourire mérite son propre ciel étoilé.",
  "Petit rappel : tu es incroyable, même les jours où tu en doutes.",
  "Je t’aime plus que mon cerveau aime penser à toi. Et il y pense tout le temps.",
];

// Charge une image et renvoie une Promise
const loadImage = (src) =>
  new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });

export default function App() {
  const canvasRef = useRef(null);
  const audioRef = useRef(null);
  const [entered, setEntered] = useState(false);   // l’écran d’accueil est-il passé ?
  const [playing, setPlaying] = useState(false);   // la musique joue-t-elle ?
  const [portrait, setPortrait] = useState(0);     // quel portrait est affiché
  const [lineIdx, setLineIdx] = useState(0);       // quelle phrase est affichée
  const [letterOpen, setLetterOpen] = useState(false);
  const [surpriseIndex, setSurpriseIndex] = useState(null);
  const n = CONFIG.portraits.length;

  // 1) MUSIQUE : on tente la lecture automatique sans quitter l’écran d’accueil.
  useEffect(() => {
    const audio = new Audio(CONFIG.music);
    audio.loop = true; // rejoue en boucle quand elle est terminée
    audio.volume = CONFIG.musicVolume;
    audioRef.current = audio;
    audio.addEventListener("play", () => setPlaying(true));
    audio.addEventListener("pause", () => setPlaying(false));
    audio.addEventListener("ended", () => { audio.currentTime = 0; audio.play(); }); // sécurité
    audio.play().catch(() => {});
    return () => audio.pause();
  }, []);

  // Le toucher sur « Ouvrir » lance la musique ET passe à la page
  const enter = () => {
    audioRef.current.play().catch(() => {});
    setEntered(true);
  };
  const toggleMusic = () => {
    const a = audioRef.current;
    if (a.paused) a.play(); else a.pause();
  };

  // 2) PHRASES qui défilent
  useEffect(() => {
    if (!entered) return;
    const id = setInterval(() => setLineIdx((i) => (i + 1) % CONFIG.lines.length), CONFIG.lineSeconds * 1000);
    return () => clearInterval(id);
  }, [entered]);

  // 3) PORTRAIT ASCII : démarre après l’accueil, relancé à chaque changement de portrait
  useEffect(() => {
    if (!entered) return;
    let stop, resizeFrame, cancelled = false, gray;
    const p = CONFIG.portraits[portrait];
    const render = () => {
      if (!gray || cancelled) return;
      cancelAnimationFrame(resizeFrame);
      resizeFrame = requestAnimationFrame(() => {
        if (cancelled) return;
        if (stop) stop();
        stop = startAscii(canvasRef.current, { gray });
      });
    };
    loadImage(p.gray).then((image) => {
      if (!cancelled) {
        gray = image;
        render();
      }
    });
    window.addEventListener("resize", render);
    return () => {
      cancelled = true;
      window.removeEventListener("resize", render);
      cancelAnimationFrame(resizeFrame);
      if (stop) stop();
    };
  }, [entered, portrait]);

  // 4) PHOTO SUIVANTE automatiquement (en pause quand le message est ouvert)
  useEffect(() => {
    if (!entered || n < 2 || letterOpen) return;
    const id = setTimeout(() => setPortrait((i) => (i + 1) % n), CONFIG.portraitSeconds * 1000);
    return () => clearTimeout(id);
  }, [entered, portrait, letterOpen, n]);

  useEffect(() => {
    if (!entered || letterOpen) return;
    const navigate = (event) => {
      if (event.key === "ArrowLeft") setPortrait((i) => (i + n - 1) % n);
      if (event.key === "ArrowRight") setPortrait((i) => (i + 1) % n);
    };
    window.addEventListener("keydown", navigate);
    return () => window.removeEventListener("keydown", navigate);
  }, [entered, letterOpen, n]);

  return (
    <>
      {!entered && (
        <div className="splash">
          <div className="ambient" aria-hidden="true">
            {Array.from({ length: 8 }, (_, i) => (
              <span className={`balloon balloon-${i + 1}`} key={i} />
            ))}
            {Array.from({ length: 14 }, (_, i) => (
              <span className={`sparkle sparkle-${i + 1}`} key={i} />
            ))}
          </div>
          <p>{CONFIG.splashText}</p>
          <button onClick={enter}>{CONFIG.splashButton}</button>
        </div>
      )}

      {entered && (
        <>
          <button className={"music" + (playing ? "" : " off")} onClick={toggleMusic} aria-label="Musique">♪</button>

          <main className="stage">
            <div className="ambient stage-ambient" aria-hidden="true">
              {Array.from({ length: 14 }, (_, i) => (
                <span className={`sparkle sparkle-${i + 1}`} key={i} />
              ))}
            </div>
            <p className="line" key={lineIdx}>{CONFIG.lines[lineIdx]}</p>

            <NightScene />

            <div className="portrait-frame">
              <canvas ref={canvasRef} />
              {portrait === 0 && (
                <div className="wave-greeting" role="img" aria-label="Coucou !">
                  <span aria-hidden="true">👋</span>
                  <span aria-hidden="true">Coucou !</span>
                </div>
              )}
            </div>

            {n > 1 && (
              <div className="slide-controls" role="group" aria-label="Navigation du diaporama">
                <button onClick={() => setPortrait((i) => (i + n - 1) % n)} aria-label="Photo précédente">‹</button>
                <span aria-live="polite">{String(portrait + 1).padStart(2, "0")} <i>/</i> {String(n).padStart(2, "0")}</span>
                <button onClick={() => setPortrait((i) => (i + 1) % n)} aria-label="Photo suivante">›</button>
              </div>
            )}

            <div className="surprise">
              <button
                className="surpriseBtn"
                onClick={() => setSurpriseIndex((i) => (i === null ? 0 : (i + 1) % surprises.length))}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />
                </svg>
                {surpriseIndex === null ? "Une petite surprise" : "Encore une pensée"}
                <span className="surprise-hearts" key={surpriseIndex} aria-hidden="true">
                  {[0, 1, 2].map((heart) => (
                    <svg viewBox="0 0 24 24" key={heart}>
                      <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />
                    </svg>
                  ))}
                </span>
              </button>
              {surpriseIndex !== null && (
                <p className="surprise-note" key={surpriseIndex} aria-live="polite">
                  {surprises[surpriseIndex]}
                </p>
              )}
            </div>

            <button className="letterBtn" onClick={() => setLetterOpen(true)}>{CONFIG.letterButton}</button>
          </main>
        </>
      )}

      {letterOpen && (
        <div className="modal" onClick={() => setLetterOpen(false)}>
          <div className="letter" onClick={(e) => e.stopPropagation()}>
            <h2>{CONFIG.letterTitle}</h2>
            {CONFIG.letter.map((t, i) => (
              <p key={i} style={{ animationDelay: `${0.3 + i * 0.9}s` }}>{t}</p>
            ))}
            <LetterIllustrations />
            <p className="sign" style={{ animationDelay: `${0.3 + CONFIG.letter.length * 0.9}s` }}>{CONFIG.signature}</p>
            <button onClick={() => setLetterOpen(false)}>{CONFIG.closeButton}</button>
          </div>
        </div>
      )}
    </>
  );
}
