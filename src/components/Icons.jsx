// Flat, outline-free SVG icon set (Papumba-style colour blocks). Replaces every emoji on the site.
// Usage: <Icon name="star" size={28} />  — all drawn on a 48×48 grid.

const INK = '#111114'
const eyes = (y = 22, dx = 6, cx = 24, r = 2.6) => (
  <g fill={INK}><circle cx={cx - dx} cy={y} r={r} /><circle cx={cx + dx} cy={y} r={r} /></g>
)
const smile = (y = 29, w = 6, cx = 24) => <path d={`M${cx - w} ${y} q${w} ${w * 0.9} ${w * 2} 0`} fill="none" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />

const P = {
  // ── characters & nature
  star: <path d="M24 4l5.9 12 13.1 1.9-9.5 9.3 2.3 13.1L24 34.1 12.2 40.3l2.3-13.1L5 17.9 18.1 16z" fill="#fdc412" />,
  starC: <path d="M24 4l5.9 12 13.1 1.9-9.5 9.3 2.3 13.1L24 34.1 12.2 40.3l2.3-13.1L5 17.9 18.1 16z" fill="currentColor" strokeLinejoin="round" />,
  sparkle: <path d="M24 3c2 11 5 15 18 21-13 6-16 10-18 21-2-11-5-15-18-21 13-6 16-10 18-21z" fill="#fff" />,
  sprout: <g><path d="M23 44V24" stroke="#6cb52e" strokeWidth="4" strokeLinecap="round" /><path d="M23 26C23 15 15 9 5 10c0 11 7 17 18 16z" fill="#9cd152" /><path d="M24 22c0-9 7-14 17-13 0 9-7 14-17 13z" fill="#6cb52e" /></g>,
  leaf: <g><path d="M8 40C6 20 20 6 42 6c1 22-12 36-34 34z" fill="#9cd152" /><path d="M10 38L32 16" stroke="#6cb52e" strokeWidth="3" strokeLinecap="round" /></g>,
  rocket: <g><path d="M24 3c9 6 12 16 10 28H14C12 19 15 9 24 3z" fill="#f3f3f3" /><path d="M24 3c4 3 7 7 8.5 11h-17C17 10 20 6 24 3z" fill="#f76e48" /><circle cx="24" cy="21" r="4.5" fill="#73bcf3" /><path d="M14 24l-7 9 7 2zM34 24l7 9-7 2z" fill="#f76e48" /><path d="M18 33c0 6 3 10 6 12 3-2 6-6 6-12z" fill="#fdc412" /></g>,
  telescope: <g><rect x="8" y="14" width="30" height="10" rx="5" transform="rotate(-20 23 19)" fill="#8f6bf2" /><rect x="34" y="8" width="7" height="12" rx="2" transform="rotate(-20 37 14)" fill="#73bcf3" /><path d="M22 26l-8 18M24 26l8 18" stroke={INK} strokeWidth="3" strokeLinecap="round" /></g>,
  gamepad: <g><path d="M12 14h24c6 0 9 6 9 14s-3 12-7 12-6-6-10-6h-8c-4 0-6 6-10 6s-7-4-7-12 3-14 9-14z" fill="#f76e48" /><path d="M14 22v8M10 26h8" stroke="#fff" strokeWidth="3" strokeLinecap="round" /><circle cx="33" cy="23" r="2.6" fill="#fdc412" /><circle cx="37" cy="28" r="2.6" fill="#9cd152" /></g>,
  smile: <g><circle cx="24" cy="24" r="20" fill="#fdc412" />{eyes(20)}{smile(28, 8)}<circle cx="13" cy="28" r="3" fill="#f67499" opacity=".7" /><circle cx="35" cy="28" r="3" fill="#f67499" opacity=".7" /></g>,
  cool: <g><circle cx="24" cy="24" r="20" fill="#fdc412" /><path d="M8 18h32v3c0 4-3 7-7 7h-3c-3 0-5-2-6-5-1 3-3 5-6 5h-3c-4 0-7-3-7-7z" fill={INK} />{smile(31, 7)}</g>,
  sick: <g><circle cx="24" cy="24" r="20" fill="#c9d77a" />{eyes(20)}<rect x="14" y="27" width="20" height="10" rx="4" fill="#fff" /><path d="M14 30H8M34 30h6" stroke="#fff" strokeWidth="2" /></g>,
  microbe: <g>{[0, 60, 120, 180, 240, 300].map((a) => <g key={a} transform={`rotate(${a} 24 24)`}><rect x="22.5" y="2" width="3" height="8" rx="1.5" fill="#6cb52e" /><circle cx="24" cy="4" r="3.2" fill="#f67499" /></g>)}<circle cx="24" cy="24" r="15" fill="#9cd152" />{eyes(22, 5)}{smile(28, 4)}</g>,
  sun: <g>{Array.from({ length: 8 }).map((_, i) => <rect key={i} x="22" y="1" width="4" height="9" rx="2" fill="#ff9c00" transform={`rotate(${i * 45} 24 24)`} />)}<circle cx="24" cy="24" r="13" fill="#fdc412" />{eyes(22, 4.5, 24, 2)}{smile(27, 4)}</g>,
  car: <g><path d="M6 30c0-5 2-8 6-9l5-7c1-2 3-3 5-3h7c2 0 4 1 5 3l4 7c4 1 6 4 6 9v5H6z" fill="#f76e48" /><path d="M18 15h5v7h-9zM27 15h4l4 7h-8z" fill="#bfe4ff" /><circle cx="15" cy="36" r="5" fill={INK} /><circle cx="33" cy="36" r="5" fill={INK} /><circle cx="15" cy="36" r="2" fill="#d9dde6" /><circle cx="33" cy="36" r="2" fill="#d9dde6" /><path d="M25 25l-3 4h3l-2 4 5-5h-3l2-3z" fill="#fdc412" /></g>,
  battery: <g><rect x="12" y="8" width="24" height="36" rx="6" fill="#73bcf3" /><rect x="19" y="3" width="10" height="6" rx="2" fill="#3d9be9" /><path d="M26 14l-8 13h6l-2 11 9-15h-6z" fill="#fdc412" /></g>,
  bike: <g><circle cx="12" cy="32" r="8" fill="none" stroke={INK} strokeWidth="3" /><circle cx="36" cy="32" r="8" fill="none" stroke={INK} strokeWidth="3" /><path d="M12 32l7-14h12l5 14M19 18l7 14h10M17 14h6M29 12h5" stroke="#6cb52e" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" fill="none" /></g>,
  worm: <g><path d="M6 34c4-10 10-10 13-2s9 8 12 0 9-8 11 2" stroke="#f67499" strokeWidth="8" strokeLinecap="round" fill="none" /><circle cx="40" cy="30" r="1.8" fill={INK} /><path d="M4 42h40" stroke="#a0643c" strokeWidth="3" strokeLinecap="round" /></g>,
  banana: <g><path d="M8 12c2 16 12 26 30 26 3 0 5-2 4-4-14 0-22-9-26-22z" fill="#fdc412" /><path d="M14 12c3 13 10 20 24 22" stroke="#ff9c00" strokeWidth="2" fill="none" /><rect x="10" y="7" width="5" height="7" rx="2" fill="#6b4a2b" /></g>,
  whale: <g><path d="M4 28c0-9 8-14 18-14 11 0 18 7 18 16H22C11 30 4 33 4 28z" fill="#3d9be9" /><path d="M40 30c2-4 4-6 6-6-1 4-1 8 0 12-2 0-4-2-6-6z" fill="#3d9be9" /><path d="M6 30c5 4 14 5 34 0-6 6-14 8-22 8-6 0-10-3-12-8z" fill="#e3f2fd" /><circle cx="13" cy="23" r="2" fill={INK} /><path d="M20 12c0-4-3-6-5-6M20 12c0-4 3-6 5-6" stroke="#73bcf3" strokeWidth="2.4" strokeLinecap="round" fill="none" /></g>,
  lion: <g>{Array.from({ length: 12 }).map((_, i) => <circle key={i} cx={24 + Math.cos(i / 12 * 6.283) * 15} cy={25 + Math.sin(i / 12 * 6.283) * 15} r="7" fill="#f76e48" />)}<circle cx="24" cy="25" r="13" fill="#fdc412" />{eyes(23, 5)}<ellipse cx="24" cy="29" rx="3" ry="2" fill="#6b4a2b" /></g>,
  fox: <g><path d="M6 6l12 10h12l12-10-2 18c0 10-8 18-16 18S8 34 8 24z" fill="#ff9c00" /><path d="M12 28c4 0 8 3 12 12 4-9 8-12 12-12-2 8-6 14-12 14s-10-6-12-14z" fill="#fff" />{eyes(24, 6)}<circle cx="24" cy="38" r="2.4" fill={INK} /></g>,
  monkey: <g><circle cx="9" cy="22" r="7" fill="#a0643c" /><circle cx="39" cy="22" r="7" fill="#a0643c" /><circle cx="24" cy="23" r="16" fill="#a0643c" /><path d="M12 28c0-6 5-9 12-9s12 3 12 9-5 12-12 12-12-6-12-12z" fill="#f2c79a" />{eyes(24, 5)}{smile(32, 4)}</g>,
  elephant: <g><circle cx="10" cy="22" r="9" fill="#9fb3c8" /><circle cx="38" cy="22" r="9" fill="#9fb3c8" /><circle cx="24" cy="22" r="13" fill="#b8c9da" />{eyes(20, 5)}<path d="M24 26v10c0 4 4 6 7 4" stroke="#b8c9da" strokeWidth="7" strokeLinecap="round" fill="none" /></g>,
  flower: <g>{[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cx="24" cy="12" rx="7" ry="10" fill="currentColor" transform={`rotate(${a} 24 22)`} />)}<circle cx="24" cy="22" r="6" fill="#fdc412" /><path d="M24 30v16" stroke="#6cb52e" strokeWidth="3" /></g>,
  tulip: <g><path d="M24 44V26" stroke="#6cb52e" strokeWidth="3" /><path d="M24 36c-4-6-10-6-12-4 3 4 8 6 12 4z" fill="#9cd152" /><path d="M13 10l5 6 6-8 6 8 5-6v10c0 7-5 11-11 11s-11-4-11-11z" fill="currentColor" /></g>,
  mushroom: <g><path d="M4 24C4 13 13 6 24 6s20 7 20 18z" fill="#f76e48" /><circle cx="15" cy="15" r="3" fill="#fff" /><circle cx="29" cy="12" r="3.5" fill="#fff" /><circle cx="36" cy="19" r="2.5" fill="#fff" /><path d="M17 24h14l-2 18h-10z" fill="#f3e7d4" /></g>,
  butterfly: <g><ellipse cx="14" cy="17" rx="10" ry="11" fill="#8f6bf2" /><ellipse cx="34" cy="17" rx="10" ry="11" fill="#8f6bf2" /><ellipse cx="15" cy="34" rx="8" ry="8" fill="#f67499" /><ellipse cx="33" cy="34" rx="8" ry="8" fill="#f67499" /><rect x="22" y="10" width="4" height="32" rx="2" fill={INK} /></g>,
  bee: <g><ellipse cx="17" cy="14" rx="8" ry="6" fill="#e3f2fd" /><ellipse cx="31" cy="14" rx="8" ry="6" fill="#e3f2fd" /><ellipse cx="24" cy="28" rx="16" ry="12" fill="#fdc412" /><path d="M18 17v22M28 17v22" stroke={INK} strokeWidth="4" /><circle cx="35" cy="26" r="2" fill={INK} /></g>,
  tree: <g><rect x="21" y="28" width="6" height="16" rx="2" fill="#a0643c" /><circle cx="24" cy="18" r="13" fill="#6cb52e" /><circle cx="15" cy="25" r="8" fill="#9cd152" /><circle cx="33" cy="25" r="8" fill="#9cd152" /></g>,
  factory: <g><path d="M4 44V24l10-6v6l10-6v6l10-6v26z" fill="#8a8f99" /><rect x="34" y="8" width="8" height="36" fill="#6b7079" /><circle cx="38" cy="6" r="4" fill="#b7bbc2" /><circle cx="32" cy="2" r="3" fill="#cfd2d6" /><rect x="9" y="32" width="5" height="5" fill="#fdc412" /><rect x="19" y="32" width="5" height="5" fill="#fdc412" /></g>,
  bunny: <g><ellipse cx="17" cy="12" rx="4.5" ry="11" fill="#f3f3f3" /><ellipse cx="31" cy="12" rx="4.5" ry="11" fill="#f3f3f3" /><ellipse cx="17" cy="13" rx="2" ry="7" fill="#f67499" /><ellipse cx="31" cy="13" rx="2" ry="7" fill="#f67499" /><circle cx="24" cy="31" r="13" fill="#f3f3f3" />{eyes(29, 5)}<circle cx="24" cy="34" r="2" fill="#f67499" /></g>,
  rainbow: <g fill="none" strokeWidth="5"><path d="M4 40a20 20 0 0 1 40 0" stroke="#f76e48" /><path d="M9 40a15 15 0 0 1 30 0" stroke="#fdc412" /><path d="M14 40a10 10 0 0 1 20 0" stroke="#9cd152" /><path d="M19 40a5 5 0 0 1 10 0" stroke="#73bcf3" /></g>,
  wave: <g><path d="M2 30c6-8 12-8 16 0s10 8 14 0 10-8 14 0v14H2z" fill="#3d9be9" /><path d="M2 22c6-8 12-8 16 0s10 8 14 0 10-8 14 0" stroke="#73bcf3" strokeWidth="4" fill="none" strokeLinecap="round" /></g>,
  plant: <g><path d="M24 26C24 16 16 9 8 12c0 8 6 14 16 14zM24 22c0-10 8-16 16-13 0 9-7 13-16 13z" fill="#6cb52e" /><path d="M24 30V20" stroke="#6cb52e" strokeWidth="3" /><path d="M11 28h26l-4 16H15z" fill="#f76e48" /><rect x="9" y="26" width="30" height="6" rx="3" fill="#ff9c00" /></g>,
  globe: <g><circle cx="24" cy="24" r="20" fill="#3d9be9" /><path d="M14 10c5 2 7 6 5 10s-8 3-9 8 3 8 2 12c-5-3-8-9-8-16 0-6 4-11 10-14zM30 6c7 2 12 8 13 15-4 0-7-3-10-1s-2 7-6 8-6-4-4-8 6-5 7-14z" fill="#9cd152" /></g>,
  moon: <path d="M30 4a20 20 0 1 0 14 30A16 16 0 0 1 30 4z" fill="#fdc412" />,
  heart: <path d="M24 42S4 30 4 17c0-7 5-11 10.5-11 4 0 7.5 2.5 9.5 6 2-3.5 5.5-6 9.5-6C39 6 44 10 44 17c0 13-20 25-20 25z" fill="#9cd152" />,
  heartPink: <path d="M24 42S4 30 4 17c0-7 5-11 10.5-11 4 0 7.5 2.5 9.5 6 2-3.5 5.5-6 9.5-6C39 6 44 10 44 17c0 13-20 25-20 25z" fill="#f67499" />,
  caterpillar: <g>{[8, 17, 26].map((x, i) => <circle key={x} cx={x} cy={30 - (i % 2) * 3} r="7" fill={i % 2 ? '#6cb52e' : '#9cd152'} />)}<circle cx="37" cy="24" r="9" fill="#9cd152" /><circle cx="40" cy="22" r="2" fill={INK} /><path d="M35 15l-3-6M40 15l2-6" stroke={INK} strokeWidth="2" strokeLinecap="round" /></g>,
  grumpy: <g><path d="M14 20l7 3M34 20l-7 3" stroke={INK} strokeWidth="3.4" strokeLinecap="round" /><circle cx="18" cy="27" r="2.8" fill={INK} /><circle cx="30" cy="27" r="2.8" fill={INK} /><path d="M17 37q7-6 14 0" stroke={INK} strokeWidth="3" strokeLinecap="round" fill="none" /></g>,
  // ── interface
  play: <path d="M14 8.5c0-2.3 2.5-3.7 4.5-2.5l21 13c1.9 1.2 1.9 3.9 0 5l-21 13c-2 1.2-4.5-.2-4.5-2.5z" fill="currentColor" />,
  arrowRight: <path d="M8 24h30M28 13l11 11-11 11" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" />,
  arrowDown: <path d="M24 8v30M13 28l11 11 11-11" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" />,
  external: <path d="M16 12h20v20M36 12L12 36" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" />,
  close: <path d="M12 12l24 24M36 12L12 36" stroke="currentColor" strokeWidth="5" strokeLinecap="round" fill="none" />,
  check: <path d="M9 25l10 10 20-22" stroke="currentColor" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none" />,
  cross: <path d="M13 13l22 22M35 13L13 35" stroke="currentColor" strokeWidth="6" strokeLinecap="round" fill="none" />,
  refresh: <g fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"><path d="M38 20A15 15 0 1 0 39 30" /><path d="M40 8v12H28" /></g>,
  soundOn: <g><path d="M6 18h8l11-9v30l-11-9H6z" fill="currentColor" /><path d="M31 17c3 4 3 10 0 14M36 12c6 7 6 17 0 24" stroke="currentColor" strokeWidth="4" strokeLinecap="round" fill="none" /></g>,
  soundOff: <g><path d="M6 18h8l11-9v30l-11-9H6z" fill="currentColor" /><path d="M32 18l10 12M42 18L32 30" stroke="currentColor" strokeWidth="4" strokeLinecap="round" /></g>,
  trophy: <g><path d="M14 6h20v12c0 7-4 12-10 12S14 25 14 18z" fill="#fdc412" /><path d="M14 10H6c0 8 4 11 9 11M34 10h8c0 8-4 11-9 11" stroke="#ff9c00" strokeWidth="3.4" fill="none" /><rect x="21" y="29" width="6" height="8" fill="#ff9c00" /><rect x="13" y="37" width="22" height="7" rx="2" fill="#8f6bf2" /></g>,
  house: <g><path d="M24 5L4 22h6v20h28V22h6z" fill="#f76e48" /><rect x="19" y="28" width="10" height="14" rx="2" fill="#fdc412" /><rect x="12" y="24" width="6" height="6" rx="1" fill="#bfe4ff" /></g>,
  bulb: <g><path d="M24 4c8 0 14 6 14 14 0 6-4 9-6 12v4H16v-4c-2-3-6-6-6-12 0-8 6-14 14-14z" fill="#fdc412" /><rect x="16" y="36" width="16" height="4" rx="2" fill="#8a8f99" /><rect x="18" y="41" width="12" height="4" rx="2" fill="#8a8f99" /><path d="M20 20l4 6 4-6" stroke="#ff9c00" strokeWidth="2.6" fill="none" strokeLinecap="round" /></g>,
  book: <g><path d="M4 10c7-2 14-1 20 3v30c-6-4-13-5-20-3z" fill="#f67499" /><path d="M44 10c-7-2-14-1-20 3v30c6-4 13-5 20-3z" fill="#8f6bf2" /><path d="M24 13v30" stroke="#fff" strokeWidth="1.6" /></g>,
  map: <g><path d="M4 10l13-5 14 5 13-5v33l-13 5-14-5-13 5z" fill="#9cd152" /><path d="M17 5v33M31 10v33" stroke="#6cb52e" strokeWidth="2.4" /><path d="M10 22c4-4 10 4 14-2s10 2 14-2" stroke="#fff" strokeWidth="2.4" strokeDasharray="3 3" fill="none" /><circle cx="36" cy="18" r="3.5" fill="#f76e48" /></g>,
  film: <g><rect x="4" y="12" width="40" height="30" rx="5" fill="#f76e48" /><path d="M4 12l34-8 2 7" fill="#111114" /><path d="M11 9.5l5 5M19 7.6l5 5M27 5.7l5 5" stroke="#fff" strokeWidth="2.6" /><path d="M20 21v14l11-7z" fill="#fff" /></g>,
  question: <g><circle cx="24" cy="24" r="20" fill="#8f6bf2" /><path d="M18 18c0-4 3-7 6-7s7 2 7 6c0 5-7 5-7 11" stroke="#fff" strokeWidth="4.4" strokeLinecap="round" fill="none" /><circle cx="24" cy="35" r="2.8" fill="#fff" /></g>,
  family: <g><circle cx="14" cy="12" r="6" fill="#f2c79a" /><path d="M5 40c0-12 4-18 9-18s9 6 9 18z" fill="#3d9be9" /><circle cx="34" cy="12" r="6" fill="#c98c5a" /><path d="M25 40c0-12 4-18 9-18s9 6 9 18z" fill="#f67499" /><circle cx="24" cy="26" r="4.5" fill="#f2c79a" /><path d="M17 44c0-8 3-12 7-12s7 4 7 12z" fill="#fdc412" /></g>,
  child: <g><circle cx="24" cy="15" r="10" fill="#c98c5a" /><path d="M14 13c0-7 5-10 10-10s10 3 10 10c-3-3-6-4-10-4s-7 1-10 4z" fill={INK} /><path d="M10 46c0-12 6-18 14-18s14 6 14 18z" fill="#fdc412" /></g>,
  microscope: <g><rect x="18" y="4" width="9" height="20" rx="3" transform="rotate(-25 22 14)" fill="#73bcf3" /><path d="M30 18c6 3 8 9 6 15" stroke="#8a8f99" strokeWidth="4" fill="none" strokeLinecap="round" /><rect x="12" y="28" width="16" height="4" rx="2" fill="#8a8f99" /><rect x="8" y="40" width="32" height="5" rx="2.5" fill="#8f6bf2" /><path d="M22 32v8" stroke="#8a8f99" strokeWidth="4" /></g>,
  free: <g><path d="M4 18l6-10h28l6 10-20 26z" fill="#9cd152" /><path d="M4 18h40M17 8l-3 10 10 26 10-26-3-10" stroke="#6cb52e" strokeWidth="2.4" fill="none" strokeLinejoin="round" /></g>,
  india: <g><rect x="4" y="9" width="40" height="10" fill="#ff9c00" /><rect x="4" y="19" width="40" height="10" fill="#fff" /><rect x="4" y="29" width="40" height="10" fill="#6cb52e" /><circle cx="24" cy="24" r="4" fill="none" stroke="#1f4fd1" strokeWidth="1.6" /></g>,
  tv: <g><rect x="4" y="10" width="40" height="28" rx="6" fill="#73bcf3" /><rect x="9" y="15" width="30" height="18" rx="3" fill="#e3f2fd" /><path d="M21 19v10l8-5z" fill="#f76e48" /><path d="M16 4l8 6 8-6" stroke={INK} strokeWidth="2.6" fill="none" strokeLinecap="round" /><rect x="14" y="38" width="20" height="4" rx="2" fill="#3d9be9" /></g>,
  brain: <g><path d="M24 8c-3-4-12-3-13 3-6 1-8 8-5 12-3 4-1 11 5 12 1 6 9 8 13 3 4 5 12 3 13-3 6-1 8-8 5-12 3-4 1-11-5-12-1-6-10-7-13-3z" fill="#f67499" /><path d="M24 8v30M17 18c3 0 5 2 5 5M31 18c-3 0-5 2-5 5M15 28c3 1 6 0 7-2M33 28c-3 1-6 0-7-2" stroke="#d94f7c" strokeWidth="2.4" fill="none" strokeLinecap="round" /></g>,
  mail: <g><rect x="4" y="10" width="40" height="28" rx="5" fill="#f67499" /><path d="M6 13l18 14 18-14" stroke="#fff" strokeWidth="3" fill="none" strokeLinejoin="round" /><path d="M24 22c-2-3-7-2-6 2 0 3 6 6 6 6s6-3 6-6c1-4-4-5-6-2z" fill="#fdc412" transform="translate(12 -14) scale(.6)" /></g>,
  party: <g><path d="M6 44L16 14l18 18z" fill="#fdc412" /><path d="M10 33l6 6M13 24l11 11" stroke="#f76e48" strokeWidth="3" /><circle cx="30" cy="8" r="3" fill="#8f6bf2" /><circle cx="40" cy="18" r="3" fill="#73bcf3" /><path d="M26 18c2-4 6-6 10-4M34 26c4-2 8 0 10 2" stroke="#f67499" strokeWidth="3" fill="none" strokeLinecap="round" /><rect x="38" y="6" width="4" height="4" fill="#9cd152" transform="rotate(30 40 8)" /></g>,
}

export default function Icon({ name, size = 24, className = '', style, title, ...rest }) {
  const body = P[name]
  if (!body) return null
  return (
    <svg className={`ico ${className}`} width={size} height={size} viewBox="0 0 48 48" style={{ display: 'inline-block', verticalAlign: '-0.18em', flexShrink: 0, overflow: 'visible', ...style }}
      role={title ? 'img' : undefined} aria-hidden={title ? undefined : true} aria-label={title} {...rest}>
      {body}
    </svg>
  )
}

export const iconNames = Object.keys(P)
