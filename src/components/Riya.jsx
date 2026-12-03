// Riya, CliDemy's guide, drawn as a friendly SVG character (blinks and waves).
export default function Riya({ size = 320, wave = true, className = '' }) {
  return (
    <svg className={`riya ${className}`} width={size} height={size * 1.25} viewBox="0 0 240 300" role="img" aria-label="Riya waving hello">
      <style>{`
        .riya .eye { transform-box: fill-box; transform-origin: center; animation: blink 4s infinite; }
        .riya .arm { transform-box: fill-box; transform-origin: 10% 90%; animation: ${wave ? 'riyawave 1.2s ease-in-out infinite' : 'none'}; }
        .riya .body { transform-box: fill-box; transform-origin: bottom center; animation: riyabreath 3s ease-in-out infinite; }
        @keyframes riyawave { 0%,100% { transform: rotate(0deg) } 50% { transform: rotate(-22deg) } }
        @keyframes riyabreath { 0%,100% { transform: scaleY(1) } 50% { transform: scaleY(1.02) } }
      `}</style>
      <g stroke="#111114" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
        {/* legs */}
        <path d="M98 250 v34 h-16" fill="none" />
        <path d="M142 250 v34 h16" fill="none" />
        <g className="body">
          {/* dress / t-shirt */}
          <path d="M70 170 q50 -26 100 0 l14 86 q-64 16 -128 0 z" fill="#5bc24a" />
          <path d="M108 200 q12 -18 24 0 q-12 16 -24 0z" fill="#fff8ec" strokeWidth="3" />
          <path d="M120 186 v26" strokeWidth="3" />
          {/* left arm (down) */}
          <path d="M74 178 q-22 30 -14 58" fill="none" strokeWidth="14" stroke="#111114" />
          <path d="M74 178 q-22 30 -14 58" fill="none" strokeWidth="8" stroke="#c98a5e" />
          {/* waving arm */}
          <g className="arm">
            <path d="M166 178 q30 -16 38 -60" fill="none" strokeWidth="14" stroke="#111114" />
            <path d="M166 178 q30 -16 38 -60" fill="none" strokeWidth="8" stroke="#c98a5e" />
            <circle cx="205" cy="112" r="13" fill="#c98a5e" />
          </g>
          {/* hair back + puffs */}
          <circle cx="58" cy="86" r="24" fill="#2b1d16" />
          <circle cx="182" cy="86" r="24" fill="#2b1d16" />
          <path d="M60 72 q-8 30 12 46" fill="#ff7a59" strokeWidth="3" />
          {/* head */}
          <circle cx="120" cy="104" r="60" fill="#c98a5e" />
          {/* fringe */}
          <path d="M62 96 q4 -58 58 -58 q54 0 58 58 q-20 -26 -44 -30 q-4 14 -22 16 q8 -10 6 -18 q-34 6 -56 32z" fill="#2b1d16" />
          {/* bow */}
          <path d="M150 50 l18 -14 l4 22 z M150 50 l-4 -22 l22 10 z" fill="#ff8fc7" strokeWidth="3" />
          {/* face */}
          <g className="eye"><ellipse cx="98" cy="108" rx="8" ry="10" fill="#111114" stroke="none" /><circle cx="101" cy="104" r="3" fill="#fff" stroke="none" /></g>
          <g className="eye"><ellipse cx="142" cy="108" rx="8" ry="10" fill="#111114" stroke="none" /><circle cx="145" cy="104" r="3" fill="#fff" stroke="none" /></g>
          <ellipse cx="84" cy="128" rx="10" ry="6" fill="#ff8f8f" stroke="none" opacity=".6" />
          <ellipse cx="156" cy="128" rx="10" ry="6" fill="#ff8f8f" stroke="none" opacity=".6" />
          <path d="M104 132 q16 18 32 0" fill="#fff" strokeWidth="4" />
        </g>
      </g>
    </svg>
  )
}
