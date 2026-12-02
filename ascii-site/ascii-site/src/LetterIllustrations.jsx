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

      <g className="dot-face" fill="#fff1c9">
        <circle cx="45" cy="39" r="2" /><circle cx="57" cy="34" r="2.5" />
        <circle cx="69" cy="39" r="2" /><circle cx="35" cy="49" r="2" />
        <circle cx="79" cy="49" r="2" /><circle cx="31" cy="62" r="2.5" />
        <circle cx="83" cy="62" r="2.5" /><circle cx="32" cy="76" r="2" />
        <circle cx="82" cy="76" r="2" /><circle cx="37" cy="89" r="2.5" />
        <circle cx="77" cy="89" r="2.5" /><circle cx="47" cy="98" r="2" />
        <circle cx="67" cy="98" r="2" /><circle cx="57" cy="57" r="2.5" />
        <circle cx="47" cy="70" r="2" /><circle cx="67" cy="70" r="2" />
        <circle cx="51" cy="82" r="2" /><circle cx="57" cy="84" r="2.5" />
        <circle cx="63" cy="82" r="2" />
      </g>

      <g transform="translate(180 70)">
        <g className="pizza-slice">
          <path d="M0-38 35 29Q0 42-35 29Z" fill="#f1be62" />
          <path d="M-35 25Q0 37 35 25l4 9Q0 49-39 34Z" fill="#bd7144" />
          <circle cx="-10" cy="-4" r="6" fill="#e97972" />
          <circle cx="12" cy="8" r="6" fill="#e97972" />
          <circle cx="-5" cy="22" r="5" fill="#e97972" />
          <path d="M-6-20q6-8 12 0-6 7-12 0Z" fill="#fff1c9" />
          <circle cx="-3" cy="1" r="1.5" fill="#473140" />
          <circle cx="5" cy="1" r="1.5" fill="#473140" />
          <path d="M-3 7q4 4 8 0" fill="none" stroke="#473140" strokeWidth="1.5" strokeLinecap="round" />
        </g>
      </g>

      <g className="snack-team" transform="translate(326 73)">
        <g className="sushi-roll">
          <circle cx="-39" cy="0" r="21" fill="#293d38" />
          <circle cx="-39" cy="0" r="15" fill="#fff1d2" />
          <circle cx="-39" cy="0" r="7" fill="#f08e79" />
          <circle cx="-42" cy="-2" r="1.5" fill="#293d38" />
          <circle cx="-36" cy="-2" r="1.5" fill="#293d38" />
          <path d="M-42 3q3 3 6 0" fill="none" stroke="#293d38" strokeWidth="1.5" strokeLinecap="round" />
        </g>

        <g className="chocolate-bar">
          <rect x="-12" y="-17" width="38" height="31" rx="5" fill="#75434a" />
          <path d="M0-17v31M13-17v31M-12-2h38" fill="none" stroke="#bc7a75" strokeWidth="2" />
          <circle cx="-3" cy="-7" r="1.5" fill="#fff1c9" />
        </g>

        <g className="cream-dessert">
          <path d="M35 2h36l-5 29H41Z" fill="#f0a2b3" />
          <path d="M39 2q-4-7 3-10 0-8 8-7 5-10 12-3 9-2 9 8 7 3 2 12Z" fill="#fff1d2" />
          <circle cx="53" cy="-15" r="3" fill="#e97972" />
          <path d="M37 9h33" stroke="#e7a4a8" strokeWidth="2" />
        </g>

        <g className="hot-water-bottle">
          <path d="M-4 23h10l4 6v26q-7 7-14 0V29Z" fill="#d87978" />
          <path d="M-1 23v-5h5v5" fill="none" stroke="#d87978" strokeWidth="3" strokeLinecap="round" />
          <circle cx="0" cy="38" r="1.3" fill="#fff1c9" />
          <circle cx="5" cy="38" r="1.3" fill="#fff1c9" />
          <path d="M0 44q3 3 6 0" fill="none" stroke="#fff1c9" strokeWidth="1.4" strokeLinecap="round" />
        </g>
      </g>
    </svg>
  );
}
