export default function AttarBottle({ color, name }) {
  return (
    <div className="bottle-scene">
      <div className="bottle-glow" />

      <svg
        viewBox="0 0 520 600"
        className="bottle-art"
        role="img"
        aria-label={`${name} attar bottle`}
      >
        <defs>
          <linearGradient id="gold" x1="0" x2="1">
            <stop offset="0%" stopColor="#79501f"/>
            <stop offset="22%" stopColor="#e9c479"/>
            <stop offset="47%" stopColor="#fff0bb"/>
            <stop offset="72%" stopColor="#c69a50"/>
            <stop offset="100%" stopColor="#755023"/>
          </linearGradient>

          <linearGradient id="glass" x1="0" y1="0" x2="1" y2="0.7">
            <stop offset="0%" stopColor="#ffffff" stopOpacity=".35"/>
            <stop offset="25%" stopColor="#f6e3b0" stopOpacity=".04"/>
            <stop offset="75%" stopColor="#ffffff" stopOpacity=".12"/>
            <stop offset="100%" stopColor="#fff2cd" stopOpacity=".35"/>
          </linearGradient>

          <linearGradient id="liquid" x1="0" y1="0" x2="0.8" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity=".62"/>
            <stop offset="60%" stopColor={color} stopOpacity=".94"/>
            <stop offset="100%" stopColor="#241207"/>
          </linearGradient>

          <radialGradient id="shadow">
            <stop offset="0%" stopColor="#000" stopOpacity=".8"/>
            <stop offset="100%" stopColor="#000" stopOpacity="0"/>
          </radialGradient>

          <clipPath id="vessel">
            <path d="M222 235 L222 259
              Q222 277 193 290
              Q137 313 143 382
              L157 466
              Q160 487 185 489
              L335 489
              Q360 487 363 466
              L377 382
              Q383 313 327 290
              Q298 277 298 259
              L298 235 Z"/>
          </clipPath>
        </defs>

        <g className="ornament">
          <circle cx="260" cy="295" r="224"
            fill="none" stroke="#d5b478" strokeOpacity=".27"/>

          <circle cx="260" cy="295" r="214"
            fill="none" stroke="#d5b478" strokeOpacity=".18"
            strokeDasharray="2 7"/>

          {Array.from({length: 36}, (_, i) => (
            <g key={i} transform={`rotate(${i * 10} 260 295)`}>
              <path
                d="M260 73 Q243 97 260 119 Q277 97 260 73Z"
                fill="none"
                stroke="#d5b478"
                strokeWidth=".7"
                strokeOpacity=".36"
              />
              <circle cx="260" cy="83" r="1.8"
                fill="#e7c788" opacity=".6"/>
            </g>
          ))}
        </g>

        <g className="inner-ornament">
          {Array.from({length: 16}, (_, i) => (
            <ellipse
              key={i}
              cx="260"
              cy="295"
              rx="98"
              ry="173"
              transform={`rotate(${i * 11.25} 260 295)`}
              fill="none"
              stroke="#d8b477"
              strokeWidth=".6"
              opacity=".17"
            />
          ))}
        </g>

        <ellipse cx="260" cy="523" rx="148" ry="27"
          fill="url(#shadow)"/>

        <g className="floating-bottle">
          <path d="M222 235 L222 259
            Q222 277 193 290
            Q137 313 143 382
            L157 466
            Q160 487 185 489
            L335 489
            Q360 487 363 466
            L377 382
            Q383 313 327 290
            Q298 277 298 259
            L298 235 Z"
            fill="#382811"
            stroke="url(#gold)"
            strokeWidth="3"/>

          <g clipPath="url(#vessel)">
            <path d="M130 345 Q195 333 260 345
              Q325 357 390 345 L390 500 L130 500Z"
              fill="url(#liquid)"/>

            <rect x="130" y="230" width="260" height="270"
              fill="url(#glass)"/>

            <path d="M198 302 Q153 325 160 383 L170 450"
              stroke="#fff4cc" strokeWidth="7" opacity=".25"
              fill="none" strokeLinecap="round"/>

            <path d="M329 302 Q366 320 360 381 L350 450"
              stroke="#fff5d4" strokeWidth="3" opacity=".3"
              fill="none"/>
          </g>

          <rect x="218" y="202" width="84" height="39" rx="7"
            fill="url(#gold)"/>

          {[209,216,223,230].map(y => (
            <path key={y} d={`M219 ${y}H301`}
              stroke="#573615" opacity=".55"/>
          ))}

          <path d="M229 202 L214 170
            Q211 151 235 140
            Q254 130 260 108
            Q266 130 285 140
            Q309 151 306 170
            L291 202Z"
            fill="url(#gold)"
            stroke="#eed49c" strokeWidth="1.2"/>

          <path d="M260 110 Q244 145 244 171 L249 199
            M260 110 Q276 145 276 171 L271 199"
            fill="none" stroke="#79501f" opacity=".65"/>

          <circle cx="260" cy="105" r="7" fill="url(#gold)"/>

          <rect x="177" y="331" width="166" height="105" rx="7"
            fill="#102a23" stroke="url(#gold)" strokeWidth="2"/>

          <rect x="183" y="337" width="154" height="93" rx="4"
            fill="none" stroke="#cda969" strokeWidth=".7"/>

          <text x="260" y="369" textAnchor="middle"
            fill="#e7c78b" fontSize="24"
            fontFamily="serif">गन्ध</text>

          <text x="260" y="393" textAnchor="middle"
            fill="#f6e4bc" fontSize="14"
            letterSpacing="3" fontFamily="Georgia">GANDHA</text>

          <text x="260" y="413" textAnchor="middle"
            fill="#d7b779" fontSize="9"
            letterSpacing="2" fontFamily="Georgia">{name}</text>

          <rect x="165" y="475" width="190" height="15" rx="7"
            fill="url(#gold)"/>
        </g>

        <path d="M136 528 H384" stroke="#d7b779" opacity=".45"/>
        <path d="M253 528 L260 521 L267 528 L260 535Z"
          fill="#d7b779"/>
      </svg>
    </div>
  )
}
