export default function NightScene() {
  return (
    <svg
      className="night-scene"
      viewBox="0 0 640 120"
      role="img"
      aria-labelledby="night-scene-title"
    >
      <title id="night-scene-title">Ciel de nuit étoilé</title>

      <defs>
        <radialGradient id="moon-glow">
          <stop offset="0" stopColor="#ffe7ad" stopOpacity=".3" />
          <stop offset="1" stopColor="#ffe7ad" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="night-horizon" x1="0" x2="1">
          <stop offset="0" stopColor="#7386d8" stopOpacity="0" />
          <stop offset=".5" stopColor="#9da9ff" stopOpacity=".75" />
          <stop offset="1" stopColor="#7386d8" stopOpacity="0" />
        </linearGradient>
      </defs>

      <circle className="moon-glow" cx="540" cy="45" r="56" fill="url(#moon-glow)" />
      <path d="M545 20a24 24 0 1 0 23 37 21 21 0 0 1-23-37Z" fill="#ffe7ad" />
      <g className="scene-stars" fill="#fff1c9">
        <circle cx="76" cy="40" r="2" />
        <circle cx="144" cy="78" r="1.5" />
        <circle cx="210" cy="25" r="2" />
        <circle cx="288" cy="58" r="1.5" />
        <circle cx="366" cy="34" r="2" />
        <circle cx="433" cy="83" r="1.5" />
        <circle cx="485" cy="18" r="1.5" />
        <circle cx="600" cy="82" r="2" />
      </g>
      <path className="shooting-star" d="m104 16 22 12" fill="none" stroke="#fff1c9" strokeWidth="2" strokeLinecap="round" />
      <path className="scene-horizon" d="M18 105Q160 94 310 105t312 0" fill="none" stroke="url(#night-horizon)" strokeWidth="2" />
    </svg>
  );
}
