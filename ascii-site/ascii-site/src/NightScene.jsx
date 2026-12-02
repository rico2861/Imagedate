export default function NightScene() {
  return (
    <svg
      className="night-scene"
      viewBox="0 0 640 220"
      role="img"
      aria-labelledby="night-scene-title night-scene-description"
    >
      <title id="night-scene-title">Une course à deux sous les étoiles</title>
      <desc id="night-scene-description">
        Une femme et un homme souriants courent ensemble dans une nuit étoilée.
      </desc>

      <defs>
        <radialGradient id="moon-glow">
          <stop offset="0" stopColor="#ffe7ad" stopOpacity=".3" />
          <stop offset="1" stopColor="#ffe7ad" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="night-ground" x1="0" x2="1">
          <stop offset="0" stopColor="#7386d8" stopOpacity="0" />
          <stop offset=".5" stopColor="#9da9ff" stopOpacity=".75" />
          <stop offset="1" stopColor="#7386d8" stopOpacity="0" />
        </linearGradient>
      </defs>

      <circle className="moon-glow" cx="540" cy="60" r="70" fill="url(#moon-glow)" />
      <path d="M545 30a29 29 0 1 0 27 43 25 25 0 0 1-27-43Z" fill="#ffe7ad" />
      <g className="scene-stars" fill="#fff1c9">
        <circle cx="92" cy="48" r="2" />
        <circle cx="160" cy="91" r="1.5" />
        <circle cx="226" cy="34" r="2" />
        <circle cx="438" cy="35" r="1.5" />
        <circle cx="487" cy="112" r="2" />
        <circle cx="590" cy="118" r="1.5" />
      </g>
      <path className="scene-horizon" d="M44 183Q160 158 270 179t326 0" fill="none" stroke="url(#night-ground)" strokeWidth="2" />

      <g className="runner runner-woman" transform="translate(270 20)">
        <g className="runner-leg runner-leg-back">
          <path d="M-5 105-18 128-34 143" fill="none" stroke="#8f83cf" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
          <path d="m-34 143-13 1" fill="none" stroke="#f4e9e1" strokeWidth="7" strokeLinecap="round" />
        </g>
        <g className="runner-leg runner-leg-front">
          <path d="M6 105 20 126 36 137" fill="none" stroke="#a99ce8" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
          <path d="m36 137 13-1" fill="none" stroke="#f4e9e1" strokeWidth="7" strokeLinecap="round" />
        </g>
        <g className="runner-arm runner-arm-back">
          <path d="m-10 68-22 12-10 17" fill="none" stroke="#f0a2b3" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
        </g>
        <path d="M-11 60Q0 54 12 61L16 103Q1 110-14 102Z" fill="#f0a2b3" />
        <g className="runner-arm runner-arm-front">
          <path d="m10 68 19-12 14 7" fill="none" stroke="#ffc2c9" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
        </g>
        <path d="M-12 38Q-17 11 2 12q18 1 17 24-7-10-17-12-4 12-14 14Z" fill="#32263e" />
        <circle cx="2" cy="34" r="15" fill="#d99476" />
        <path d="M-12 31Q-15 12 2 12q16 0 17 20-8-9-17-10-5 9-14 9Z" fill="#32263e" />
        <circle cx="8" cy="34" r="1.5" fill="#32263e" />
        <path d="M5 42q5 5 10 0" fill="none" stroke="#7d3e4b" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M-14 30q-15-6-12-18" fill="none" stroke="#32263e" strokeWidth="5" strokeLinecap="round" />
        <circle className="runner-heart" cx="34" cy="48" r="5" fill="#ffb5c5" />
      </g>

      <g className="runner runner-man" transform="translate(365 20)">
        <g className="runner-leg runner-leg-back">
          <path d="M-5 105-22 124-29 143" fill="none" stroke="#34446f" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
          <path d="m-29 143-13 1" fill="none" stroke="#f4e9e1" strokeWidth="7" strokeLinecap="round" />
        </g>
        <g className="runner-leg runner-leg-front">
          <path d="M6 105 20 125 35 138" fill="none" stroke="#43558a" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
          <path d="m35 138 13 0" fill="none" stroke="#f4e9e1" strokeWidth="7" strokeLinecap="round" />
        </g>
        <g className="runner-arm runner-arm-back">
          <path d="m-10 68-22-12-11 8" fill="none" stroke="#61c9c4" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
        </g>
        <path d="M-11 60Q0 54 12 61L16 103Q1 110-14 102Z" fill="#61c9c4" />
        <g className="runner-arm runner-arm-front">
          <path d="m10 68 22 13 5 17" fill="none" stroke="#8ae3d7" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
        </g>
        <circle cx="1" cy="33" r="16" fill="#a96f53" />
        <path d="M-15 31q1-21 18-19 13 1 14 15-14-8-32 4Z" fill="#211e2c" />
        <circle cx="7" cy="34" r="1.5" fill="#211e2c" />
        <path d="M4 42q5 5 10 0" fill="none" stroke="#713f37" strokeWidth="1.8" strokeLinecap="round" />
      </g>

      <path d="M250 183q40-9 80 0m18 0q45-10 91 0" fill="none" stroke="#9da9ff" strokeOpacity=".35" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
