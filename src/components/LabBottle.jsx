import { useId } from 'react'

const shapes = {
  Maharaja:
    'M143 106 L143 137 Q143 148 119 160 Q59 182 60 244 L71 326 Q75 346 100 346 H260 Q285 346 289 326 L300 244 Q301 182 241 160 Q217 148 217 137 L217 106Z',

  Imperial:
    'M140 105 V144 L85 178 L60 211 V313 L91 346 H269 L300 313 V211 L275 178 L220 144 V105Z',

  Classic:
    'M141 105 V150 Q141 163 116 165 H94 Q70 165 70 190 V321 Q70 346 95 346 H265 Q290 346 290 321 V190 Q290 165 266 165 H244 Q219 163 219 150 V105Z'
}

export default function LabBottle({
  color,
  name,
  design,
  filled
}) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g,'')
  const shape = shapes[design] || shapes.Maharaja

  const label = name.trim() || 'Your Creation'

  return (
    <div className="lab-bottle">
      <div
        className="lab-bottle-glow"
        style={{background:color}}
      />

      <svg
        viewBox="0 0 360 405"
        role="img"
        aria-label={`${label} perfume bottle`}
      >
        <defs>
          <linearGradient id={`${uid}gold`}>
            <stop offset="0%" stopColor="#825623"/>
            <stop offset="25%" stopColor="#eac57d"/>
            <stop offset="50%" stopColor="#fff0be"/>
            <stop offset="75%" stopColor="#c8974e"/>
            <stop offset="100%" stopColor="#805224"/>
          </linearGradient>

          <linearGradient id={`${uid}glass`}>
            <stop offset="0%" stopColor="#fff4cf" stopOpacity=".45"/>
            <stop offset="18%" stopColor="#fff4cf" stopOpacity=".05"/>
            <stop offset="65%" stopColor="#fff4cf" stopOpacity=".02"/>
            <stop offset="100%" stopColor="#fff4cf" stopOpacity=".32"/>
          </linearGradient>

          <linearGradient id={`${uid}liquid`}
            x1="0" y1="0" x2=".8" y2="1">
            <stop offset="0%" stopColor={color}/>
            <stop offset="65%" stopColor={color} stopOpacity=".85"/>
            <stop offset="100%" stopColor="#4d3019"/>
          </linearGradient>

          <clipPath id={`${uid}clip`}>
            <path d={shape}/>
          </clipPath>
        </defs>

        <g className="lab-aura">
          <circle cx="180" cy="207" r="163"
            fill="none" stroke="#d6b478"
            strokeWidth=".7" opacity=".4"/>

          {Array.from({length:24},(_,i) => (
            <path
              key={i}
              d="M180 44 Q163 64 180 86 Q197 64 180 44Z"
              transform={`rotate(${i*15} 180 207)`}
              stroke="#d6b478"
              fill="none"
              opacity=".27"
            />
          ))}
        </g>

        <ellipse cx="180" cy="368"
          rx="125" ry="15"
          fill="#000" opacity=".4"/>

        <g className="lab-floating">
          <path
            d={shape}
            fill="#302519"
            stroke={`url(#${uid}gold)`}
            strokeWidth="3"
          />

          <g clipPath={`url(#${uid}clip)`}>
            <rect
              x="45"
              y="172"
              width="280"
              height="185"
              fill={`url(#${uid}liquid)`}
              style={{
                transform:filled
                  ? 'translateY(0px)'
                  : 'translateY(190px)',
                transition:'transform 1.8s ease'
              }}
            />

            {filled && (
              <path
                d="M40 174 Q110 165 180 174 T320 174"
                fill="none" stroke="#fff0ca"
                opacity=".65"
                strokeWidth="2"
              />
            )}

            <rect
              x="45" y="100"
              width="280" height="255"
              fill={`url(#${uid}glass)`}
            />

            <path
              d="M105 181 Q72 200 80 259 L92 315"
              fill="none"
              stroke="#ffffff"
              opacity=".25"
              strokeWidth="7"
              strokeLinecap="round"
            />

            <path
              d="M258 181 Q287 207 278 267 L270 314"
              fill="none"
              stroke="#fff6df"
              opacity=".32"
              strokeWidth="3"
            />
          </g>

          <rect
            x="136" y="84"
            width="88" height="33" rx="5"
            fill={`url(#${uid}gold)`}
          />

          {[91,99,107].map(y => (
            <path
              key={y}
              d={`M138 ${y}H222`}
              stroke="#765126" opacity=".7"
            />
          ))}

          {design==='Maharaja' && (
            <path
              d="M150 84 Q125 57 153 41
                Q175 29 180 11
                Q185 29 207 41
                Q235 57 210 84Z"
              fill={`url(#${uid}gold)`}
              stroke="#f2d49a"
            />
          )}

          {design==='Imperial' && (
            <path
              d="M145 84 L129 43 L149 23
                H211 L231 43 L215 84Z"
              fill={`url(#${uid}gold)`}
              stroke="#f2d49a"
            />
          )}

          {design==='Classic' && (
            <rect
              x="138" y="27"
              width="84" height="57" rx="9"
              fill={`url(#${uid}gold)`}
            />
          )}

          <rect
            x="90" y="204"
            width="180" height="99" rx="5"
            fill="#0a291f"
            stroke={`url(#${uid}gold)`}
            strokeWidth="2"
          />

          <rect
            x="96" y="210"
            width="168" height="87"
            fill="none" stroke="#c8a465"
            strokeWidth=".7"
          />

          <text x="180" y="235"
            fill="#e8c88e"
            fontSize="22"
            textAnchor="middle">गन्ध</text>

          <text x="180" y="257"
            fill="#fff1ce"
            fontSize="14"
            letterSpacing="4"
            fontFamily="Georgia"
            textAnchor="middle">GANDHA</text>

          <text x="180" y="281"
            fill="#dfc389"
            fontSize={label.length>20?10:12}
            fontFamily="Georgia"
            fontStyle="italic"
            textAnchor="middle">
            {label.length>25?label.slice(0,24)+'…':label}
          </text>

          <path d="M100 344H260"
            stroke={`url(#${uid}gold)`}
            strokeWidth="8"
            strokeLinecap="round"/>
        </g>
      </svg>
    </div>
  )
}
