export default function LetterIllustrations() {
  return (
    <svg
      className="letter-illustrations"
      viewBox="0 0 420 150"
      role="img"
      aria-labelledby="letter-illustrations-title"
    >
      <title id="letter-illustrations-title">
        Un visage de points, une pizza et une équipe de gourmandises
      </title>

      <defs>
        <radialGradient id="dot-halo">
          <stop stopColor="#f4b4c3" stopOpacity=".24" />
          <stop offset="1" stopColor="#f4b4c3" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="cheese" cx=".35" cy=".2" r=".9">
          <stop stopColor="#ffe99a" />
          <stop offset=".72" stopColor="#efb84f" />
          <stop offset="1" stopColor="#d98b42" />
        </radialGradient>
        <linearGradient id="crust" x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#e9a85d" />
          <stop offset="1" stopColor="#a85d3e" />
        </linearGradient>
        <radialGradient id="nori">
          <stop stopColor="#526b4c" />
          <stop offset="1" stopColor="#182c2c" />
        </radialGradient>
        <radialGradient id="rice" cx=".35" cy=".25">
          <stop stopColor="#fffdf0" />
          <stop offset="1" stopColor="#dfd5bb" />
        </radialGradient>
        <radialGradient id="salmon" cx=".3" cy=".2">
          <stop stopColor="#ffbd98" />
          <stop offset="1" stopColor="#d76f68" />
        </radialGradient>
        <linearGradient id="chocolate" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#a46a57" />
          <stop offset=".5" stopColor="#75434a" />
          <stop offset="1" stopColor="#452936" />
        </linearGradient>
        <linearGradient id="dessert-cup" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#ffd5d8" />
          <stop offset="1" stopColor="#d97891" />
        </linearGradient>
        <filter id="illustration-shadow" x="-.3" y="-.3" width="1.6" height="1.8">
          <feDropShadow dx="0" dy="4" stdDeviation="3" floodColor="#000" floodOpacity=".32" />
        </filter>
      </defs>

      <ellipse cx="57" cy="72" rx="57" ry="62" fill="url(#dot-halo)" />
      <g className="dot-face" fill="#fff1c9">
        <circle cx="45" cy="39" r="2.2" /><circle cx="57" cy="34" r="2.8" />
        <circle cx="69" cy="39" r="2.2" /><circle cx="35" cy="49" r="2.4" />
        <circle cx="79" cy="49" r="2.4" /><circle cx="31" cy="62" r="2.8" />
        <circle cx="83" cy="62" r="2.8" /><circle cx="32" cy="76" r="2.4" />
        <circle cx="82" cy="76" r="2.4" /><circle cx="37" cy="89" r="2.8" />
        <circle cx="77" cy="89" r="2.8" /><circle cx="47" cy="98" r="2.3" />
        <circle cx="67" cy="98" r="2.3" /><circle cx="57" cy="52" r="1.8" />
        <circle cx="47" cy="65" r="2.6" /><circle cx="67" cy="65" r="2.6" />
        <circle cx="52" cy="80" r="2" /><circle cx="57" cy="83" r="2.5" />
        <circle cx="62" cy="80" r="2" />
        <circle className="face-sparkle" cx="21" cy="44" r="2" />
        <circle className="face-sparkle" cx="92" cy="88" r="1.8" />
      </g>

      <g transform="translate(180 70)">
        <ellipse cx="0" cy="39" rx="34" ry="6" fill="#000" opacity=".22" />
        <g className="pizza-slice" filter="url(#illustration-shadow)">
          <path d="M0-38 35 25Q0 41-35 25Z" fill="url(#cheese)" stroke="#ffdf87" strokeWidth="1.5" />
          <path d="M-35 23Q0 36 35 23l4 9Q0 47-39 32Z" fill="url(#crust)" />
          <path d="M-24 13q-4 9 2 12m39-17q-3 8 2 10" fill="none" stroke="#fff0b5" strokeWidth="2" strokeLinecap="round" opacity=".7" />
          <circle cx="-12" cy="-5" r="6" fill="#d95e58" />
          <circle cx="13" cy="8" r="6" fill="#d95e58" />
          <circle cx="-5" cy="22" r="4.5" fill="#d95e58" />
          <circle cx="-13" cy="-7" r="1.5" fill="#f99b7f" />
          <circle cx="12" cy="6" r="1.5" fill="#f99b7f" />
          <path d="M-6-21q6-8 12 0-6 7-12 0Z" fill="#f2858b" />
          <circle cx="-3" cy="0" r="1.4" fill="#473140" />
          <circle cx="5" cy="0" r="1.4" fill="#473140" />
          <path d="M-3 6q4 4 8 0" fill="none" stroke="#473140" strokeWidth="1.5" strokeLinecap="round" />
        </g>
      </g>

      <g className="snack-team" transform="translate(326 73)">
        <g className="sushi-roll" filter="url(#illustration-shadow)">
          <circle cx="-39" cy="0" r="21" fill="url(#nori)" stroke="#71815c" strokeWidth="1.5" />
          <circle cx="-39" cy="0" r="15.5" fill="url(#rice)" />
          <circle cx="-39" cy="0" r="7.5" fill="url(#salmon)" />
          <path d="M-43-4q4-3 8 0" fill="none" stroke="#ffdbbb" strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="-42" cy="-2" r="1.4" fill="#293d38" />
          <circle cx="-36" cy="-2" r="1.4" fill="#293d38" />
          <path d="M-42 3q3 3 6 0" fill="none" stroke="#293d38" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="-49" cy="7" r=".8" fill="#c6a77a" /><circle cx="-31" cy="9" r=".8" fill="#c6a77a" />
        </g>

        <g className="chocolate-bar" filter="url(#illustration-shadow)">
          <rect x="-12" y="-17" width="38" height="31" rx="5" fill="url(#chocolate)" stroke="#c28a72" strokeWidth="1" />
          <path d="M0-16v29M13-16v29M-11-2h36" fill="none" stroke="#c28a72" strokeWidth="1.5" opacity=".8" />
          <path d="M-8-13h6m7 0h6m7 0h5" stroke="#f1c6a2" strokeWidth="1.2" strokeLinecap="round" opacity=".7" />
          <circle cx="-3" cy="-7" r="1.5" fill="#fff1c9" />
        </g>

        <g className="cream-dessert" filter="url(#illustration-shadow)">
          <path d="M35 2h36l-5 29H41Z" fill="url(#dessert-cup)" stroke="#ffd0d5" strokeWidth="1.2" />
          <path d="M39 2q-4-7 3-10 0-8 8-7 5-10 12-3 9-2 9 8 7 3 2 12Z" fill="url(#rice)" />
          <path d="M47-2q3-5 8-2 4-5 8-1" fill="none" stroke="#fff" strokeWidth="1.4" strokeLinecap="round" opacity=".8" />
          <circle cx="53" cy="-15" r="3.2" fill="#d95e58" />
          <path d="M37 9h33" stroke="#fff0e8" strokeWidth="1.4" opacity=".8" />
          <circle cx="48" cy="18" r="1" fill="#fff1d2" opacity=".8" />
          <circle cx="60" cy="23" r="1" fill="#fff1d2" opacity=".8" />
        </g>

        <g className="hot-water-bottle">
          <path d="M-4 23h10l4 6v26q-7 7-14 0V29Z" fill="url(#dessert-cup)" stroke="#ffd0d5" strokeWidth="1" />
          <path d="M-1 23v-5h5v5" fill="none" stroke="#e493a1" strokeWidth="3" strokeLinecap="round" />
          <path d="M-1 29v18" stroke="#fff" strokeWidth="1" opacity=".35" strokeLinecap="round" />
          <circle cx="0" cy="38" r="1.3" fill="#fff1c9" />
          <circle cx="5" cy="38" r="1.3" fill="#fff1c9" />
          <path d="M0 44q3 3 6 0" fill="none" stroke="#fff1c9" strokeWidth="1.4" strokeLinecap="round" />
        </g>
      </g>
    </svg>
  );
}
