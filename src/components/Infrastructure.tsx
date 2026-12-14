import { Database, Server, Box, Network } from "lucide-react";
const nodes = [
  [108, 222, Server, "Compute", "M108 222l112 56"],
  [510, 197, Database, "Database", "M510 197l-130 65"],
  [95, 425, Network, "Network", "M95 425l157-79"],
  [507, 446, Box, "Containers", "M507 446l-163-82"],
] as const;
const cloud = "M237 289a49 49 0 0 1-5-98 77 77 0 0 1 150 14 42 42 0 0 1-3 84Z";
function Plate({ y, scale = 1 }: { y: number; scale?: number }) {
  return (
    <g transform={`translate(0 ${y}) scale(${scale})`} strokeLinejoin="round">
      <path
        d="M-138 0v16q0 5 8 9L-12 84q12 6 24 0l118-59q8-4 8-9V0Z"
        fill="url(#side)"
        stroke="#68baff"
      />
      <path
        d="M-130 -7L-12 -66Q0 -72 12 -66L130 -7Q146 0 130 8L12 67Q0 73 -12 67L-130 8Q-146 0 -130 -7Z"
        fill="url(#top)"
        stroke="url(#rim)"
        strokeWidth="2"
      />
      <path
        d="M-131 17L-12 76Q0 82 12 76L131 17"
        fill="none"
        stroke="#48dcff"
        strokeWidth="2"
        filter="url(#shine)"
      />
      {[-1, 1].map((s) => (
        <g key={s} transform={`scale(${s} 1)`}>
          {[84, 94, 104].map((x) => (
            <circle key={x} cx={x} cy={82 - x / 2} r="2.1" fill="white" />
          ))}
        </g>
      ))}
    </g>
  );
}
export function Infrastructure() {
  return (
    <svg
      className="infra"
      viewBox="0 0 600 550"
      role="img"
      aria-label="Cloud infrastructure connecting compute, storage, networking and containers"
    >
      <defs>
        <linearGradient id="side">
          <stop stopColor="#388fff" />
          <stop offset=".48" stopColor="#0c245e" />
          <stop offset=".52" stopColor="#165acf" />
          <stop offset="1" stopColor="#08317d" />
        </linearGradient>
        <linearGradient id="top" x2=".25" y2="1">
          <stop stopColor="#3674de" />
          <stop offset=".56" stopColor="#112f73" />
          <stop offset="1" stopColor="#428bfa" />
        </linearGradient>
        <linearGradient id="rim">
          <stop stopColor="#9cdcff" />
          <stop offset=".33" stopColor="#528dff" />
          <stop offset=".6" stopColor="white" />
          <stop offset="1" stopColor="#7afaff" />
        </linearGradient>
        <linearGradient id="glass" x2=".73" y2="1">
          <stop stopColor="#b3f6ff" />
          <stop offset=".34" stopColor="#59baff" />
          <stop offset=".76" stopColor="#216cf5" />
          <stop offset="1" stopColor="#68dbff" />
        </linearGradient>
        <radialGradient id="halo">
          <stop stopColor="#097fff" stopOpacity=".58" />
          <stop offset="1" stopColor="#1267ff" stopOpacity="0" />
        </radialGradient>
        <filter id="shine" x="-80%" y="-80%" width="260%" height="260%">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <pattern id="iso" width="92" height="46" patternUnits="userSpaceOnUse">
          <path
            d="M0 0L92 46M0 46L92 0"
            stroke="#559aff"
            strokeOpacity=".29"
            strokeWidth=".8"
          />
          <circle cx="46" cy="23" r="1.6" fill="#81bfff" />
        </pattern>
        <mask style={{ maskType: "alpha" }} id="fade">
          <ellipse
            cx="300"
            cy="300"
            rx="355"
            ry="290"
            fill="url(#halo)"
            style={{ maskType: "alpha" }}
          />
        </mask>
      </defs>
      <ellipse cx="300" cy="282" rx="296" ry="246" fill="url(#halo)" />
      <g style={{ maskType: "alpha" }}>
        <rect width="600" height="550" fill="url(#iso)" mask="url(#fade)" />
      </g>
      {Array.from({ length: 75 }, (_, i) => (
        <circle
          key={i}
          cx={17 + ((i * 173) % 570)}
          cy={48 + ((i * i * 37) % 445)}
          r={i % 6 === 0 ? 1.9 : 0.9}
          fill="#65bbff"
          opacity={0.25 + (i % 7) / 10}
        />
      ))}
      <g stroke="#438ffb" fill="none" strokeWidth="1.2">
        <path d="M18 304l119 60v28m-87-110 122 61 45-22M378 330l72 36 99-49 43 22M312 404v32l116 58M235 264l-45-23v-64l-81-40M366 245l40-20v-74l76-38M208 481l64-32v-51" />
        {nodes.map(([, , , label, d]) => (
          <g key={label}>
            <path
              d={d}
              stroke="#46beff"
              strokeWidth="2.6"
              filter="url(#shine)"
            />
            <path
              d={d}
              stroke="white"
              strokeDasharray="6 58"
              strokeLinecap="round"
              strokeWidth="3"
              className="pulse"
            />
          </g>
        ))}
      </g>
      {[
        [137, 392],
        [450, 366],
        [549, 317],
        [428, 494],
        [109, 137],
        [482, 113],
        [208, 481],
        [50, 282],
        [406, 151],
        [190, 177],
      ].map(([cx, cy]) => (
        <circle
          key={cx}
          cx={cx}
          cy={cy}
          r="3"
          stroke="#40caff"
          fill="#cffaff"
          filter="url(#shine)"
        />
      ))}
      <g transform="translate(300 0)">
        <Plate y={335} />
        <Plate y={308} />
        <Plate y={281} />
      </g>
      <g className="float">
        {Array.from({ length: 13 }, (_, i) => (
          <path
            key={i}
            d={cloud}
            transform={`translate(${7 - i * 1.25} ${i * 0.8 - 11})`}
            fill="url(#glass)"
            stroke="#88e6ff"
            strokeWidth=".5"
          />
        ))}
        <path
          d={cloud}
          transform="translate(-10)"
          fill="url(#glass)"
          stroke="white"
          strokeWidth="3.5"
          filter="url(#shine)"
        />
        <path
          d={cloud}
          transform="translate(6 12) scale(.945 .94)"
          fill="none"
          stroke="white"
          opacity=".5"
        />
      </g>
      {nodes.map(([x, y, Icon, label], i) => (
        <g key={label} transform={`translate(${x} ${y})`} className="node">
          <title>{label}</title>
          <Plate y={0} scale={0.47} />
          <g style={{ animationDelay: -i + "s" }} className="float">
            <Icon
              x={-25}
              y={-58}
              width={50}
              height={50}
              stroke="#c9f5ff"
              fill="#164b98"
              strokeWidth={1.45}
              filter="url(#shine)"
            />
          </g>
          <g className="node-label" transform="translate(0 -89)">
            <rect
              x="-61"
              y="-17"
              width="122"
              height="33"
              rx="9"
              fill="#0f172a"
              stroke="#60a5fa"
            />
            <text
              textAnchor="middle"
              y="5"
              fontFamily="Jet"
              fontSize="15"
              fill="white"
            >
              {label}
            </text>
          </g>
        </g>
      ))}
    </svg>
  );
}
