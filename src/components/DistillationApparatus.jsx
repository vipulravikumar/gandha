export default function DistillationApparatus({
  temperature, collectingNow,
  heat,
  cooling,
  progress,
  running,
  ingredient
}) {
  const steaming = temperature >= 95 && running
  const collecting = steaming && collectingNow && cooling > 0
  const active = running && heat > 0

  return (
    <svg
      viewBox="0 0 850 530"
      className="distillation-svg"
      role="img"
      aria-label="Traditional Deg Bhapka distillation apparatus"
    >
      <defs>
        <linearGradient id="dsCopper" x1="0" x2="1">
          <stop offset="0%" stopColor="#623518"/>
          <stop offset="18%" stopColor="#b66c39"/>
          <stop offset="40%" stopColor="#e8aa70"/>
          <stop offset="60%" stopColor="#c78048"/>
          <stop offset="82%" stopColor="#9b5529"/>
          <stop offset="100%" stopColor="#522a14"/>
        </linearGradient>

        <linearGradient id="dsBrass" x1="0" x2="1">
          <stop offset="0%" stopColor="#8b5c27"/>
          <stop offset="40%" stopColor="#efd392"/>
          <stop offset="100%" stopColor="#946329"/>
        </linearGradient>

        <linearGradient id="dsWater" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#66c5c7" stopOpacity=".6"/>
          <stop offset="100%" stopColor="#174b5a" stopOpacity=".9"/>
        </linearGradient>

        <linearGradient id="dsFire" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#ffd76c"/>
          <stop offset="55%" stopColor="#ff812b"/>
          <stop offset="100%" stopColor="#df3714"/>
        </linearGradient>

        <radialGradient id="dsFireGlow">
          <stop offset="0%" stopColor="#ff852d" stopOpacity=".7"/>
          <stop offset="100%" stopColor="#ff852d" stopOpacity="0"/>
        </radialGradient>

        <clipPath id="degInside">
          <path d="M130 194
            Q86 217 88 281
            Q90 356 160 366
            L270 366
            Q340 356 342 281
            Q344 217 300 194Z"/>
        </clipPath>

        <clipPath id="receiverInside">
          <path d="M627 228 L627 267
            Q567 288 568 346
            Q568 397 622 401
            L687 401
            Q741 397 741 346
            Q742 288 682 267
            L682 228Z"/>
        </clipPath>

        <pattern id="dsGrid"
          width="35"
          height="35"
          patternUnits="userSpaceOnUse">
          <path d="M35 0H0V35"
            fill="none"
            stroke="#d6b478"
            strokeOpacity=".065"/>
        </pattern>

        <pattern id="brickPattern"
          width="56"
          height="24"
          patternUnits="userSpaceOnUse">
          <rect width="56" height="24" fill="#613b28"/>
          <path d="M0 0H56M0 12H56M28 0V12M0 12V24"
            stroke="#a26a45"
            strokeWidth="1.5"/>
        </pattern>
      </defs>

      <rect width="850" height="530"
        fill="url(#dsGrid)"/>

      <ellipse cx="430" cy="463" rx="370" ry="26"
        fill="#020c09" opacity=".6"/>

      <path d="M37 454H813"
        stroke="#9d8454"
        strokeWidth="1"
        opacity=".6"/>

      <g>
        <rect x="84" y="355"
          width="266" height="100" rx="8"
          fill="url(#brickPattern)"
          stroke="#aa744d"/>

        <path d="M134 454V404
          Q135 374 166 374
          H266
          Q297 374 298 404
          V454Z"
          fill="#1c100a"
          stroke="#aa744d"
          strokeWidth="3"/>

        <path d="M147 438H282"
          stroke="#6a3720"
          strokeWidth="12"
          strokeLinecap="round"/>

        {active && (
          <g>
            <ellipse cx="217" cy="411"
              rx="108" ry="80"
              fill="url(#dsFireGlow)"
              opacity={heat/100}/>

            {[0,1,2,3,4].map(i => (
              <g
                key={i}
                transform={`translate(${157+i*29} 439)
                  scale(1 ${.3+heat/100*.75})`}
              >
                <path
                  className="ds-flame"
                  style={{animationDelay:`-${i*.16}s`}}
                  d="M0 0 Q-19 -18 -4 -38
                    Q4 -51 0 -65
                    Q24 -44 17 -26
                    Q30 -9 14 0Z"
                  fill="url(#dsFire)"
                />

                <path
                  className="ds-flame"
                  style={{animationDelay:`-${i*.23}s`}}
                  d="M3 0 Q-4 -12 8 -34
                    Q19 -10 12 0Z"
                  fill="#ffe891"
                />
              </g>
            ))}
          </g>
        )}
      </g>

      <g>
        <path d="M130 194
          Q86 217 88 281
          Q90 356 160 366
          L270 366
          Q340 356 342 281
          Q344 217 300 194Z"
          fill="url(#dsCopper)"
          stroke="#d39a65"
          strokeWidth="3"/>

        <g clipPath="url(#degInside)">
          <path d="M75 252
            Q130 238 215 252
            T360 252V380H75Z"
            fill="#315c59"
            opacity=".8"/>

          <path d="M75 252
            Q130 238 215 252
            T360 252"
            stroke="#9ed5ca"
            strokeWidth="2"
            fill="none"/>

          {Array.from({length:22},(_,i) => (
            <ellipse
              key={i}
              cx={114+(i*47)%206}
              cy={254+(i*31)%77}
              rx={7+(i%4)}
              ry={3+(i%3)}
              fill={ingredient.color}
              stroke="#ffe6bb"
              strokeOpacity=".4"
              transform={`rotate(${i*29}
                ${114+(i*47)%206}
                ${254+(i*31)%77})`}
              className={running?'ds-petal':''}
              style={{animationDelay:`-${i*.28}s`}}
            />
          ))}

          {temperature>65 && running &&
            Array.from(
              {length:temperature>=95?20:7},
              (_,i) => (
                <circle
                  key={i}
                  cx={115+(i*43)%204}
                  cy={340}
                  r={2+(i%4)}
                  fill="none"
                  stroke="#d2f0e7"
                  opacity=".8"
                  className="ds-bubble"
                  style={{
                    animationDelay:`-${i*.19}s`,
                    animationDuration:`${1.3+(i%5)*.3}s`
                  }}
                />
              )
            )
          }

          {steaming &&
            Array.from({length:7},(_,i) => (
              <path
                key={i}
                d={`M${132+i*26} 243 q-12 -15 0 -30 t0 -30`}
                stroke="#e8f5e9"
                strokeWidth="3"
                fill="none"
                strokeLinecap="round"
                className="ds-steam"
                style={{animationDelay:`-${i*.4}s`}}
              />
            ))
          }
        </g>

        <path d="M111 199
          Q126 145 215 143
          Q304 145 319 199Z"
          fill="url(#dsCopper)"
          stroke="#dfaa71"
          strokeWidth="2"/>

        <rect x="103" y="192"
          width="224" height="15" rx="6"
          fill="url(#dsBrass)"/>

        <rect x="195" y="124"
          width="40" height="27" rx="5"
          fill="url(#dsBrass)"/>

        <path d="M111 238 Q93 284 122 321"
          stroke="#ffe1b2"
          strokeWidth="5"
          fill="none"
          opacity=".35"
          strokeLinecap="round"/>

        <rect x="155" y="280"
          width="120" height="43" rx="6"
          fill="#0b241e" opacity=".92"
          stroke="#d6b478"/>

        <text x="215" y="308"
          textAnchor="middle" fill="#f4d594"
          fontSize="23" fontFamily="Georgia">
          {Math.round(temperature)}°C
        </text>
      </g>

      <g>
        <path d="M215 130
          Q218 88 270 88
          H394 Q422 88 449 104
          L623 190 Q655 205 655 240"
          stroke="#6a4823"
          strokeWidth="25"
          fill="none"
          strokeLinecap="round"/>

        <path d="M215 130
          Q218 88 270 88
          H394 Q422 88 449 104
          L623 190 Q655 205 655 240"
          stroke="#bb9654"
          strokeWidth="18"
          fill="none"
          strokeLinecap="round"/>

        <path d="M215 130
          Q218 88 270 88
          H394 Q422 88 449 104
          L623 190 Q655 205 655 240"
          stroke="#3a2d1d"
          strokeWidth="9"
          fill="none"
          strokeLinecap="round"/>

        {steaming && (
          <path d="M215 130
            Q218 88 270 88
            H394 Q422 88 449 104
            L623 190 Q655 205 655 240"
            stroke="#fff0c9"
            strokeWidth="5"
            strokeDasharray="8 17"
            fill="none"
            strokeLinecap="round"
            className="ds-vapour"/>
        )}

        <rect x="299" y="74"
          width="12" height="28" rx="3"
          fill="url(#dsBrass)"/>

        <rect x="365" y="74"
          width="12" height="28" rx="3"
          fill="url(#dsBrass)"/>
      </g>

      <g>
        <rect x="508" y="285"
          width="297" height="168" rx="9"
          fill="#123c42"
          stroke="#5e9b9f"
          strokeWidth="2"/>

        <rect x="512" y="301"
          width="289" height="148" rx="5"
          fill="url(#dsWater)"
          opacity={.25+cooling*.007}/>

        <path d="M511 303
          Q543 295 575 303
          T639 303 T703 303 T768 303
          L802 303"
          stroke="#91d5d4"
          strokeWidth="2"
          fill="none"
          className={running?'ds-water':''}/>

        <path d="M627 228 L627 267
          Q567 288 568 346
          Q568 397 622 401
          L687 401
          Q741 397 741 346
          Q742 288 682 267
          L682 228Z"
          fill="url(#dsCopper)"
          stroke="#e8ac71"
          strokeWidth="3"/>

        <g clipPath="url(#receiverInside)">
          <rect
            x="560"
            y={381-progress*.55}
            width="190"
            height={25+progress*.55}
            fill="#77b7b9"
            opacity=".8"
          />

          <rect
            x="560"
            y={365-progress*.55}
            width="190"
            height="16"
            fill={progress>0?ingredient.color:'#d5a34b'}
          />

          <path d="M584 323 Q576 366 599 380"
            stroke="#fff1cf"
            strokeWidth="4"
            fill="none"
            opacity=".4"/>

          {collecting &&
            [0,1,2].map(i => (
              <path
                key={i}
                d="M655 244 Q644 258 655 262 Q666 258 655 244Z"
                fill="#c1e6e4"
                className="ds-drop"
                style={{
                  animationDelay:`-${i*.5}s`,
                  '--fall':`${95-progress*.5}px`
                }}
              />
            ))
          }
        </g>

        <rect x="621" y="222"
          width="67" height="16" rx="5"
          fill="url(#dsBrass)"/>

        {cooling>0 && running &&
          [0,1,2,3,4].map(i => (
            <circle
              key={i}
              cx={i%2===0?532+i*4:785-i*5}
              cy="425"
              r={3+i%3}
              stroke="#a7eced"
              fill="none"
              className="ds-cooling"
              style={{animationDelay:`-${i*.5}s`}}
            />
          ))
        }

        <text x="656" y="435"
          textAnchor="middle"
          fill="#c3eeee"
          fontSize="13"
          letterSpacing="2">
          COOLING {cooling}%
        </text>
      </g>

      <g
        fontFamily="Georgia"
        fill="#e0c185"
        fontSize="18"
      >
        <text x="53" y="112">Deg</text>
        <path d="M86 108H126L151 157"
          fill="none" stroke="#c6a970"/>

        <text x="331" y="37" textAnchor="middle">
          Chonga
        </text>
        <path d="M331 46V72"
          fill="none" stroke="#c6a970"/>

        <text x="739" y="181">Bhapka</text>
        <path d="M757 191L702 254"
          fill="none" stroke="#c6a970"/>

        <text x="216" y="490" textAnchor="middle">
          Bhatti
        </text>

        <text x="657" y="490" textAnchor="middle">
          Cooling Bath
        </text>
      </g>

      <g
        fontFamily="Arial"
        fontSize="11"
        letterSpacing="1.5"
        fill="#98b4a6"
      >
        <text x="53" y="130">COPPER STILL</text>
        <text x="216" y="509" textAnchor="middle">
          FURNACE
        </text>
        <text x="657" y="509" textAnchor="middle">
          GACHCHI
        </text>
      </g>

      <g transform="translate(382 224)">
        <rect width="108" height="110" rx="5"
          stroke="#d6b47855"
          fill="#081e19"/>

        <text x="54" y="25"
          fill="#afbfad"
          fontSize="10"
          fontFamily="Arial"
          textAnchor="middle">
          PROGRESS
        </text>

        <text x="54" y="62"
          fill="#e8cc94"
          fontSize="27"
          fontFamily="Georgia"
          textAnchor="middle">
          {Math.floor(progress)}%
        </text>

        <rect x="14" y="82"
          width="80" height="5" rx="3"
          fill="#ffffff20"/>

        <rect x="14" y="82"
          width={progress*.8} height="5" rx="3"
          fill="#d6b478"/>
      </g>
    </svg>
  )
}
