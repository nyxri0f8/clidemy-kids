// Hand-drawn SVG mini-worlds with looping CSS animation.
const S = {}
const L = { stroke: '#111114', strokeWidth: 4, strokeLinejoin: 'round', strokeLinecap: 'round' }

const sceneCss = `
.scene { width: 100%; height: 100%; display: block; }
.scene .bounce { transform-box: fill-box; transform-origin: bottom center; animation: sc-bounce 1.1s ease-in-out infinite; }
.scene .bounce.d1 { animation-delay: -.3s } .scene .bounce.d2 { animation-delay: -.6s } .scene .bounce.d3 { animation-delay: -.85s }
@keyframes sc-bounce { 0%,100% { transform: translateY(0) scale(1.05, .95) } 50% { transform: translateY(-22px) scale(.96, 1.04) } }
.scene .spin { transform-box: fill-box; transform-origin: center; animation: spin 14s linear infinite; }
.scene .fastspin { transform-box: fill-box; transform-origin: center; animation: spin 2.5s linear infinite; }
.scene .fall { animation: sc-fall 6s linear infinite; }
.scene .fall.d1 { animation-delay: -2s } .scene .fall.d2 { animation-delay: -4s }
@keyframes sc-fall { from { transform: translate(0, -60px) rotate(0) } to { transform: translate(60px, 520px) rotate(360deg) } }
.scene .photon { animation: sc-photon 2.2s ease-in infinite; }
.scene .photon.d1 { animation-delay: -.7s } .scene .photon.d2 { animation-delay: -1.4s }
@keyframes sc-photon { from { transform: translate(0,0); opacity: 1 } 90% { opacity: 1 } to { transform: translate(-150px, 210px); opacity: 0 } }
.scene .drive { animation: sc-drive 7s linear infinite; }
@keyframes sc-drive { from { transform: translateX(-260px) } to { transform: translateX(760px) } }
.scene .dash { animation: sc-dash 1s linear infinite; }
@keyframes sc-dash { to { transform: translateX(-80px) } }
.scene .pulse { transform-box: fill-box; transform-origin: center; animation: sc-pulse 1.2s ease-in-out infinite; }
@keyframes sc-pulse { 50% { transform: scale(1.25) } }
.scene .sway { transform-box: fill-box; transform-origin: bottom center; animation: sc-sway 3s ease-in-out infinite; }
@keyframes sc-sway { 0%,100% { transform: rotate(-3deg) } 50% { transform: rotate(3deg) } }
.scene .cloudmove { animation: sc-cloud 18s linear infinite; }
@keyframes sc-cloud { from { transform: translateX(-200px) } to { transform: translateX(700px) } }
`

function Face({ x, y, s = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <circle cx="-9" cy="-4" r="4.5" fill="#1e2a4a" /><circle cx="9" cy="-4" r="4.5" fill="#1e2a4a" />
      <path d="M-8 6 q8 8 16 0" fill="none" {...L} strokeWidth="3" />
    </g>
  )
}

export function MicrobeScene() {
  return (
    <svg className="scene" viewBox="0 0 500 420" aria-hidden>
      <style>{sceneCss}</style>
      <rect width="500" height="420" fill="#e9f6d8" />
      <circle cx="420" cy="70" r="36" fill="#ffc83d" {...S} />
      {[60, 170, 380].map((x, i) => (
        <g key={x} className="sway" style={{ animationDelay: `${-i}s` }}>
          <rect x={x - 8} y="180" width="16" height="120" fill="#a0643c" {...S} />
          <circle cx={x} cy="165" r="58" fill={['#3fae5a', '#5bc24a', '#2e8b3a'][i]} {...S} />
        </g>
      ))}
      <path d="M0 300 q120 -30 250 0 t250 0 v120 h-500z" fill="#7bd86a" {...S} />
      {/* leaves falling */}
      {[120, 260, 330].map((x, i) => (
        <path key={x} className={`fall d${i}`} d={`M${x} 40 q14 -14 26 0 q-14 14 -26 0z`} fill="#8bd34a" {...S} strokeWidth="3" />
      ))}
      {/* apple core being cleaned up */}
      <g transform="translate(250 330)">
        <path d="M-16 -30 q16 -10 32 0 q-8 14 0 30 q-16 10 -32 0 q8 -16 0 -30z" fill="#ff7a59" {...S} />
        <path d="M0 -32 v-12" {...L} stroke="#6b3f1f" />
      </g>
      {/* microbe crew */}
      <g className="bounce"><circle cx="150" cy="350" r="30" fill="#8bd34a" {...S} /><Face x={150} y={350} /></g>
      <g className="bounce d1"><circle cx="340" cy="350" r="26" fill="#ff8fc7" {...S} /><path d="M314 340 l-12 -8 M366 340 l12 -8" {...S} /><Face x={340} y={350} s={0.9} /></g>
      <g className="bounce d2"><rect x="410" y="320" width="56" height="40" rx="20" fill="#8b6cff" {...S} /><Face x={438} y={342} s={0.9} /></g>
      <g className="bounce d3"><circle cx="60" cy="360" r="22" fill="#4da8ff" {...S} /><Face x={60} y={360} s={0.8} /></g>
    </svg>
  )
}

export function SolarScene() {
  return (
    <svg className="scene" viewBox="0 0 500 420" aria-hidden>
      <style>{sceneCss}</style>
      <rect width="500" height="420" fill="#fff3c7" />
      <g className="spin" style={{ transformOrigin: '400px 80px' }}>
        {Array.from({ length: 12 }).map((_, i) => (
          <rect key={i} x="395" y="0" width="10" height="34" rx="5" fill="#ffb21a" transform={`rotate(${i * 30} 400 80)`} />
        ))}
      </g>
      <circle cx="400" cy="80" r="44" fill="#ffc83d" {...S} />
      <Face x={400} y={82} s={1.2} />
      {/* photons */}
      {[0, 1, 2].map((i) => <circle key={i} className={`photon d${i}`} cx={360 - i * 20} cy={120 + i * 10} r="7" fill="#ffd84d" {...S} strokeWidth="2" />)}
      {/* city */}
      <rect x="30" y="200" width="90" height="170" fill="#4da8ff" {...S} />
      <rect x="140" y="150" width="110" height="220" fill="#8b6cff" {...S} />
      <rect x="270" y="230" width="90" height="140" fill="#ff7a59" {...S} />
      <rect x="378" y="260" width="96" height="110" fill="#5bc24a" {...S} />
      {[[45, 220], [80, 220], [45, 270], [80, 270], [160, 180], [205, 180], [160, 240], [205, 240], [285, 260], [320, 260], [395, 290], [435, 290]].map(([x, y]) => (
        <rect key={`${x}-${y}`} x={x} y={y} width="22" height="26" rx="4" fill="#fff8ec" {...S} strokeWidth="3" />
      ))}
      {/* rooftop solar panels */}
      {[[30, 200, 90], [140, 150, 110], [270, 230, 90], [378, 260, 96]].map(([x, y, w]) => (
        <path key={x} d={`M${x + 8} ${y - 4} l10 -20 h${w - 36} l10 20z`} fill="#2f6fe0" {...S} strokeWidth="3" />
      ))}
      <rect x="0" y="370" width="500" height="50" fill="#7bd86a" {...S} />
    </svg>
  )
}

export function EVScene() {
  return (
    <svg className="scene" viewBox="0 0 500 420" aria-hidden>
      <style>{sceneCss}</style>
      <rect width="500" height="420" fill="#e3f2fd" />
      <g className="cloudmove"><path d="M60 80 a26 26 0 0 1 50 -6 a22 22 0 0 1 36 18 h-96 a20 20 0 0 1 10 -12z" fill="#fff" {...S} /></g>
      <path d="M0 250 q130 -80 260 -20 t240 -40 v110 h-500z" fill="#7bd86a" {...S} />
      {/* wind turbine on hill */}
      <path d="M380 210 v-110" stroke="#fff" strokeWidth="7" strokeLinecap="round" />
      <g className="fastspin" style={{ transformOrigin: '380px 100px' }}>
        <path d="M380 100 l-6 -56 l12 0z M380 100 l52 20 l-6 10z M380 100 l-46 32 l-6 -10z" fill="#fff" {...S} strokeWidth="3" />
      </g>
      {/* road */}
      <rect x="0" y="300" width="500" height="90" fill="#55555f" {...S} />
      <g className="dash">
        {Array.from({ length: 9 }).map((_, i) => <rect key={i} x={i * 80} y="340" width="44" height="10" rx="5" fill="#ffc83d" />)}
      </g>
      {/* charging station */}
      <rect x="40" y="226" width="44" height="76" rx="10" fill="#5bc24a" {...S} />
      <path className="pulse" d="M66 240 l-12 20 h10 l-6 18 l16 -24 h-10z" fill="#ffc83d" {...S} strokeWidth="2.5" />
      {/* car */}
      <g className="drive">
        <g className="bounce" style={{ animationDuration: '.5s' }}>
          <path d="M20 330 q0 -26 26 -30 l26 -26 h70 l30 26 q26 4 26 30z" fill="#ff7a59" {...S} />
          <path d="M80 280 h28 v20 h-46z M116 280 h22 l20 20 h-42z" fill="#e3f2fd" {...S} strokeWidth="3" />
          <circle cx="58" cy="334" r="16" fill="#1e2a4a" /><circle cx="58" cy="334" r="6" fill="#fff" />
          <circle cx="160" cy="334" r="16" fill="#1e2a4a" /><circle cx="160" cy="334" r="6" fill="#fff" />
          <path d="M100 312 l-6 10 h6 l-4 9 l10 -12 h-6z" fill="#ffc83d" {...S} strokeWidth="2" />
        </g>
      </g>
    </svg>
  )
}

export const sceneFor = { microbes: MicrobeScene, solar: SolarScene, ev: EVScene }
