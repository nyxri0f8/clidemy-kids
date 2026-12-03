import { useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { ContactShadows, Environment, Lightformer } from '@react-three/drei'
import * as THREE from 'three'
import { journey } from '../journey.js'
import { sfx } from '../sound.js'
import './HeroCrew.css'

// Rendered 3D cartoon crew standing on the hero hills (vinyl-toy / animated-film look).
// Heads follow the pointer, eyes blink, bodies breathe; tap one to make it jump, twirl and say hi.

const PI = Math.PI
// Tap targets: invisible hit mesh -> tap handler. The canvas never takes pointer events (so hero buttons
// stay clickable); page clicks are raycast against these instead.
const hits = new Map()
const clamp = (v, a, b) => Math.min(b, Math.max(a, v))
const v2 = (pts) => pts.map(([x, y]) => new THREE.Vector2(x, y))

// ── materials
const Skin = ({ c }) => <meshPhysicalMaterial color={c} roughness={0.52} sheen={0.6} sheenRoughness={0.5} sheenColor="#ffcbb5" clearcoat={0.18} clearcoatRoughness={0.55} />
const Cloth = ({ c }) => <meshPhysicalMaterial color={c} roughness={0.78} sheen={1} sheenRoughness={0.55} sheenColor="#ffffff" />
const Gloss = ({ c, r = 0.3 }) => <meshPhysicalMaterial color={c} roughness={r} clearcoat={1} clearcoatRoughness={0.18} />
const Hair = ({ c }) => <meshPhysicalMaterial color={c} roughness={0.42} clearcoat={0.7} clearcoatRoughness={0.35} sheen={0.4} sheenColor="#a77a5a" />
const Fur = ({ c }) => <meshPhysicalMaterial color={c} roughness={0.82} sheen={1} sheenRoughness={0.45} sheenColor="#fff4dc" />

// Place a child on the surface of a sphere of radius r (face features), facing outwards
function OnHead({ r, x = 0, y = 0, out = 0, children }) {
  const z = Math.sqrt(Math.max(0, r * r - x * x - y * y))
  return <group position={[x, y, z + out]} rotation={[-Math.asin(y / r), Math.asin(x / r), 0]}>{children}</group>
}

// Glossy cartoon eye with iris, pupil, two catchlights and a skin eyelid that blinks
function Eye({ r = 0.12, iris = '#4a2a14', lid = '#c68a5f', blink }) {
  const lidRef = useRef()
  useFrame(() => { if (lidRef.current) lidRef.current.rotation.x = THREE.MathUtils.lerp(-0.62, PI / 2 + 0.05, blink.current.v) })
  return (
    <group scale={[1, 1.14, 0.72]}>
      <mesh><sphereGeometry args={[r, 32, 32]} /><meshPhysicalMaterial color="#fbfbf8" roughness={0.12} clearcoat={1} /></mesh>
      <mesh position={[0, -r * 0.04, r * 0.8]} scale={[1, 1.05, 0.38]}><sphereGeometry args={[r * 0.64, 32, 32]} /><meshPhysicalMaterial color={iris} roughness={0.2} clearcoat={1} /></mesh>
      <mesh position={[0, -r * 0.04, r * 0.98]} scale={[1, 1.05, 0.3]}><sphereGeometry args={[r * 0.34, 24, 24]} /><meshPhysicalMaterial color="#0b0b0d" roughness={0.1} clearcoat={1} /></mesh>
      <mesh position={[r * 0.24, r * 0.26, r * 1.06]}><sphereGeometry args={[r * 0.17, 16, 16]} /><meshBasicMaterial color="#ffffff" /></mesh>
      <mesh position={[-r * 0.2, -r * 0.26, r * 1.06]}><sphereGeometry args={[r * 0.08, 12, 12]} /><meshBasicMaterial color="#ffffff" /></mesh>
      <mesh ref={lidRef}><sphereGeometry args={[r * 1.07, 32, 16, 0, PI * 2, 0, PI / 2]} /><Skin c={lid} /></mesh>
    </group>
  )
}

function Smile({ w = 0.1, tongue = true }) {
  return (
    <group scale={[1, 0.8, 1]}>
      <mesh><circleGeometry args={[w, 32, PI, PI]} /><meshStandardMaterial color="#5b1a24" roughness={0.6} /></mesh>
      <mesh position={[0, w * 0.86, 0.002]} scale={[1, 0.18, 1]}><circleGeometry args={[w * 0.92, 32, PI, PI]} /><meshStandardMaterial color="#ffffff" roughness={0.3} /></mesh>
      {tongue && <mesh position={[0, -w * 0.62, 0.003]} scale={[1, 0.55, 1]}><circleGeometry args={[w * 0.55, 24]} /><meshStandardMaterial color="#ff7d8c" roughness={0.5} /></mesh>}
    </group>
  )
}
const Cheek = ({ c = '#ff7f95' }) => <mesh><circleGeometry args={[0.075, 24]} /><meshBasicMaterial color={c} transparent opacity={0.38} depthWrite={false} /></mesh>
const Brow = ({ c, tilt = 0 }) => <mesh rotation={[0, 0, PI / 2 + tilt]}><capsuleGeometry args={[0.022, 0.1, 6, 12]} /><meshStandardMaterial color={c} roughness={0.6} /></mesh>

// ── Riya (girl, pink dress, pigtails), waves non-stop
const DRESS = v2([[0.001, 0], [0.6, 0], [0.63, 0.05], [0.53, 0.3], [0.39, 0.64], [0.3, 0.84], [0.2, 0.95], [0.001, 0.97]])
function Riya({ body, head, blink }) {
  const wave = useRef()
  useFrame((s) => { wave.current.rotation.z = 2.05 + Math.sin(s.clock.elapsedTime * 7) * 0.32 })
  const skin = '#c68a5f', hair = '#2a1a12'
  return (
    <group ref={body}>
      {[-1, 1].map((k) => (
        <group key={k} position={[k * 0.14, 0, 0]}>
          <mesh position={[0, 0.3, 0]}><capsuleGeometry args={[0.085, 0.3, 8, 16]} /><Skin c={skin} /></mesh>
          <mesh position={[0, 0.07, 0.06]} scale={[0.9, 0.55, 1.4]}><sphereGeometry args={[0.13, 24, 24]} /><Gloss c="#8f6bf2" /></mesh>
        </group>
      ))}
      <mesh position={[0, 0.45, 0]}><latheGeometry args={[DRESS, 48]} /><Cloth c="#f46e97" /></mesh>
      <mesh position={[0, 0.98, 0]} rotation={[PI / 2, 0, 0]}><torusGeometry args={[0.395, 0.035, 12, 48]} /><Gloss c="#fdc412" /></mesh>
      {[[0.22, 0.65, 0.48], [-0.3, 0.6, 0.45], [0.05, 0.78, 0.5], [-0.12, 1.12, 0.33], [0.16, 1.2, 0.3], [0.42, 0.55, 0.22]].map(([x, y, z], i) => (
        <mesh key={i} position={[x, y, z]} scale={[1, 1, 0.4]}><sphereGeometry args={[0.045, 12, 12]} /><meshStandardMaterial color="#fff" roughness={0.7} /></mesh>
      ))}
      <mesh position={[0, 1.39, 0]} rotation={[PI / 2, 0, 0]}><torusGeometry args={[0.13, 0.04, 12, 32]} /><Cloth c="#ffffff" /></mesh>
      <mesh position={[0, 1.46, 0]}><cylinderGeometry args={[0.085, 0.09, 0.14, 20]} /><Skin c={skin} /></mesh>
      {/* arms */}
      {[-1, 1].map((k) => <mesh key={k} position={[k * 0.3, 1.3, 0]}><sphereGeometry args={[0.15, 24, 24]} /><Cloth c="#f46e97" /></mesh>)}
      <group position={[-0.3, 1.3, 0]} rotation={[0, 0, -0.32]}>
        <mesh position={[0, -0.28, 0]}><capsuleGeometry args={[0.072, 0.38, 8, 16]} /><Skin c={skin} /></mesh>
        <mesh position={[0, -0.54, 0]}><sphereGeometry args={[0.1, 20, 20]} /><Skin c={skin} /></mesh>
      </group>
      <group ref={wave} position={[0.3, 1.3, 0]}>
        <mesh position={[0, -0.28, 0]}><capsuleGeometry args={[0.072, 0.38, 8, 16]} /><Skin c={skin} /></mesh>
        <mesh position={[0, -0.55, 0]} scale={[1, 1.1, 0.7]}><sphereGeometry args={[0.11, 20, 20]} /><Skin c={skin} /></mesh>
      </group>
      {/* head */}
      <group ref={head} position={[0, 1.98, 0]}>
        <mesh scale={[1, 0.96, 0.96]}><sphereGeometry args={[0.55, 64, 64]} /><Skin c={skin} /></mesh>
        {[-1, 1].map((k) => <mesh key={k} position={[k * 0.54, -0.04, 0]} scale={[0.6, 1, 0.8]}><sphereGeometry args={[0.12, 20, 20]} /><Skin c={skin} /></mesh>)}
        <mesh rotation={[-0.5, 0, 0]}><sphereGeometry args={[0.585, 64, 32, 0, PI * 2, 0, 1.72]} /><Hair c={hair} /></mesh>
        <mesh position={[0, -0.04, -0.14]} scale={[0.96, 1, 0.9]}><sphereGeometry args={[0.57, 48, 48]} /><Hair c={hair} /></mesh>
        {[-0.24, 0, 0.24].map((x, i) => (
          <OnHead key={i} r={0.55} x={x} y={0.3 + (i === 1 ? 0.02 : 0)} out={-0.06}>
            <mesh rotation={[0, 0, (i - 1) * -0.4]} scale={[1.35, 0.62, 0.7]}><sphereGeometry args={[0.16, 24, 24]} /><Hair c={hair} /></mesh>
          </OnHead>
        ))}
        {[-1, 1].map((k) => (
          <group key={k}>
            <mesh position={[k * 0.66, 0.2, -0.12]}><sphereGeometry args={[0.24, 32, 32]} /><Hair c={hair} /></mesh>
            <mesh position={[k * 0.5, 0.17, -0.1]} rotation={[0, PI / 2, 0]}><torusGeometry args={[0.1, 0.04, 12, 24]} /><Gloss c="#f67499" /></mesh>
          </group>
        ))}
        {[-1, 1].map((k) => <OnHead key={k} r={0.55} x={k * 0.2} y={0.02} out={-0.035}><Eye r={0.125} blink={blink} lid={skin} /></OnHead>)}
        {[-1, 1].map((k) => <OnHead key={k} r={0.55} x={k * 0.21} y={0.21} out={0.005}><Brow c={hair} tilt={k * 0.15} /></OnHead>)}
        <OnHead r={0.55} y={-0.1} out={0}><mesh scale={[1.2, 0.9, 0.8]}><sphereGeometry args={[0.045, 16, 16]} /><Skin c="#b67a50" /></mesh></OnHead>
        <OnHead r={0.55} y={-0.22} out={0.012}><Smile w={0.1} /></OnHead>
        {[-1, 1].map((k) => <OnHead key={k} r={0.55} x={k * 0.33} y={-0.12} out={0.01}><Cheek /></OnHead>)}
      </group>
    </group>
  )
}

// ── Tom (boy, cap, t-shirt and shorts)
const SHIRT = v2([[0.001, 0], [0.43, 0], [0.45, 0.06], [0.43, 0.44], [0.36, 0.6], [0.2, 0.68], [0.001, 0.69]])
const SHORTS = v2([[0.001, 0], [0.41, 0], [0.43, 0.3], [0.41, 0.36], [0.001, 0.37]])
function Tom({ body, head, blink }) {
  const armL = useRef(), armR = useRef()
  useFrame((s) => {
    const t = s.clock.elapsedTime
    armL.current.rotation.z = -0.25 - Math.sin(t * 1.8) * 0.08
    armR.current.rotation.z = 0.25 + Math.sin(t * 1.8) * 0.08
  })
  const skin = '#f0c09a', hair = '#d9742b'
  return (
    <group ref={body}>
      {[-1, 1].map((k) => (
        <group key={k} position={[k * 0.15, 0, 0]}>
          <mesh position={[0, 0.34, 0]}><capsuleGeometry args={[0.09, 0.3, 8, 16]} /><Skin c={skin} /></mesh>
          <mesh position={[0, 0.17, 0]}><cylinderGeometry args={[0.098, 0.098, 0.1, 20]} /><Cloth c="#ffffff" /></mesh>
          <mesh position={[0, 0.08, 0.06]} scale={[1, 0.62, 1.45]}><sphereGeometry args={[0.14, 24, 24]} /><Gloss c="#f76e48" /></mesh>
          <mesh position={[0, 0.03, 0.06]} scale={[1.02, 0.25, 1.47]}><sphereGeometry args={[0.14, 24, 24]} /><Gloss c="#ffffff" r={0.5} /></mesh>
        </group>
      ))}
      <mesh position={[0, 0.5, 0]}><latheGeometry args={[SHORTS, 40]} /><Cloth c="#2f4b8f" /></mesh>
      <mesh position={[0, 0.76, 0]}><latheGeometry args={[SHIRT, 48]} /><Cloth c="#3d9be9" /></mesh>
      <mesh position={[0, 1.08, 0.42]} rotation={[0, 0, PI / 4]} scale={[1, 1, 0.3]}><boxGeometry args={[0.18, 0.18, 0.1]} /><Gloss c="#fdc412" /></mesh>
      <mesh position={[0, 1.47, 0]}><cylinderGeometry args={[0.09, 0.095, 0.14, 20]} /><Skin c={skin} /></mesh>
      {[-1, 1].map((k) => <mesh key={k} position={[k * 0.34, 1.32, 0]}><sphereGeometry args={[0.15, 24, 24]} /><Cloth c="#3d9be9" /></mesh>)}
      {[[-1, armL], [1, armR]].map(([k, ref]) => (
        <group key={k} ref={ref} position={[k * 0.35, 1.32, 0]}>
          <mesh position={[0, -0.28, 0]}><capsuleGeometry args={[0.075, 0.38, 8, 16]} /><Skin c={skin} /></mesh>
          <mesh position={[0, -0.55, 0]}><sphereGeometry args={[0.1, 20, 20]} /><Skin c={skin} /></mesh>
        </group>
      ))}
      <group ref={head} position={[0, 2.0, 0]}>
        <mesh scale={[1, 0.96, 0.96]}><sphereGeometry args={[0.55, 64, 64]} /><Skin c={skin} /></mesh>
        {[-1, 1].map((k) => <mesh key={k} position={[k * 0.55, -0.04, 0]} scale={[0.6, 1, 0.8]}><sphereGeometry args={[0.13, 20, 20]} /><Skin c={skin} /></mesh>)}
        {[[-0.42, 0.1, -0.22, 0.17], [0.42, 0.1, -0.22, 0.17], [-0.25, 0.05, -0.42, 0.2], [0.25, 0.05, -0.42, 0.2], [0, 0, -0.5, 0.2], [-0.5, -0.05, 0.05, 0.1], [0.5, -0.05, 0.05, 0.1]].map(([x, y, z, r], i) => (
          <mesh key={i} position={[x, y, z]}><sphereGeometry args={[r, 24, 24]} /><Hair c={hair} /></mesh>
        ))}
        {/* cap */}
        <mesh rotation={[-0.28, 0, 0]}><sphereGeometry args={[0.59, 64, 32, 0, PI * 2, 0, 1.35]} /><Gloss c="#f76e48" r={0.45} /></mesh>
        <mesh position={[0, 0.27, 0.12]} rotation={[0.2, 0, 0]}><cylinderGeometry args={[0.55, 0.55, 0.035, 48, 1, false, -PI / 2, PI]} /><Gloss c="#f76e48" r={0.45} /></mesh>
        <mesh position={[0, 0.6, -0.12]}><sphereGeometry args={[0.06, 16, 16]} /><Gloss c="#f76e48" /></mesh>
        <mesh position={[0, 0.38, 0.45]} rotation={[-0.35, 0, 0]} scale={[1, 1, 0.3]}><circleGeometry args={[0.1, 32]} /><meshStandardMaterial color="#fff" /></mesh>
        {[-1, 1].map((k) => <OnHead key={k} r={0.55} x={k * 0.2} y={0.0} out={-0.035}><Eye r={0.12} iris="#2d6db3" blink={blink} lid={skin} /></OnHead>)}
        {[-1, 1].map((k) => <OnHead key={k} r={0.55} x={k * 0.21} y={0.18} out={0.005}><Brow c="#b85c1e" tilt={k * -0.1} /></OnHead>)}
        <OnHead r={0.55} y={-0.11} out={0}><mesh scale={[1.2, 0.9, 0.8]}><sphereGeometry args={[0.05, 16, 16]} /><Skin c="#e2a880" /></mesh></OnHead>
        <OnHead r={0.55} y={-0.24} out={0.012}><Smile w={0.11} /></OnHead>
        {[-1, 1].map((k) => <OnHead key={k} r={0.55} x={k * 0.32} y={-0.12} out={0.01}><Cheek /></OnHead>)}
        {[[-0.3, -0.07], [-0.36, -0.1], [-0.29, -0.13], [0.3, -0.07], [0.36, -0.1], [0.29, -0.13]].map(([x, y], i) => (
          <OnHead key={i} r={0.55} x={x} y={y} out={0.012}><mesh><circleGeometry args={[0.014, 10]} /><meshBasicMaterial color="#b4693a" /></mesh></OnHead>
        ))}
      </group>
    </group>
  )
}

// ── Bolt (golden puppy, sitting, wagging)
function Pup({ body, head, blink }) {
  const tail = useRef(), ears = useRef([])
  useFrame((s) => {
    const t = s.clock.elapsedTime
    tail.current.rotation.y = Math.sin(t * 14) * 0.55
    ears.current.forEach((e, i) => e && (e.rotation.z = (i ? -1 : 1) * (0.32 + Math.sin(t * 3 + i) * 0.06)))
  })
  const fur = '#e8a64a', cream = '#f8e0b8', dark = '#b26a26'
  return (
    <group ref={body}>
      <mesh position={[0, 0.5, -0.05]} scale={[1, 1.15, 1]}><sphereGeometry args={[0.42, 48, 48]} /><Fur c={fur} /></mesh>
      <mesh position={[0, 0.62, 0.2]} scale={[1, 1.2, 0.8]}><sphereGeometry args={[0.28, 32, 32]} /><Fur c={cream} /></mesh>
      {[-1, 1].map((k) => (
        <group key={k}>
          <mesh position={[k * 0.33, 0.18, 0]} scale={[0.85, 0.7, 1.35]}><sphereGeometry args={[0.22, 32, 32]} /><Fur c={fur} /></mesh>
          <mesh position={[k * 0.33, 0.06, 0.22]} scale={[1, 0.6, 1.3]}><sphereGeometry args={[0.1, 20, 20]} /><Fur c={cream} /></mesh>
          <mesh position={[k * 0.15, 0.26, 0.28]}><capsuleGeometry args={[0.085, 0.3, 8, 16]} /><Fur c={fur} /></mesh>
          <mesh position={[k * 0.15, 0.07, 0.34]} scale={[1, 0.7, 1.25]}><sphereGeometry args={[0.1, 20, 20]} /><Fur c={cream} /></mesh>
        </group>
      ))}
      <group ref={tail} position={[0, 0.3, -0.42]}>
        <mesh position={[0, 0.18, -0.12]} rotation={[-0.6, 0, 0]}><capsuleGeometry args={[0.07, 0.34, 8, 16]} /><Fur c={fur} /></mesh>
      </group>
      <mesh position={[0, 0.9, 0.04]} rotation={[PI / 2 - 0.15, 0, 0]}><torusGeometry args={[0.24, 0.045, 12, 40]} /><Gloss c="#f76e48" /></mesh>
      <mesh position={[0, 0.8, 0.27]} scale={[1, 1, 0.45]}><sphereGeometry args={[0.07, 20, 20]} /><meshPhysicalMaterial color="#fdc412" metalness={0.8} roughness={0.25} clearcoat={1} /></mesh>
      <group ref={head} position={[0, 1.18, 0.08]}>
        <mesh><sphereGeometry args={[0.4, 48, 48]} /><Fur c={fur} /></mesh>
        <mesh position={[0, 0.18, 0.2]} scale={[1, 0.6, 0.8]}><sphereGeometry args={[0.18, 24, 24]} /><Fur c={cream} /></mesh>
        <mesh position={[0, -0.13, 0.3]} scale={[1.25, 0.85, 1]}><sphereGeometry args={[0.19, 32, 32]} /><Fur c={cream} /></mesh>
        <mesh position={[0, -0.06, 0.48]} scale={[1.35, 0.95, 1]}><sphereGeometry args={[0.065, 24, 24]} /><Gloss c="#1a1210" r={0.15} /></mesh>
        <group position={[0, -0.24, 0.42]} rotation={[0.4, 0, 0]}>
          <mesh position={[0, -0.04, 0]} scale={[1, 1.3, 0.45]}><sphereGeometry args={[0.06, 16, 16]} /><Gloss c="#ff7d8c" r={0.4} /></mesh>
        </group>
        {[-1, 1].map((k, i) => (
          <group key={k} ref={(r) => (ears.current[i] = r)} position={[k * 0.33, 0.12, -0.02]}>
            <mesh position={[k * 0.06, -0.2, 0]} scale={[1, 1, 0.45]}><capsuleGeometry args={[0.13, 0.26, 8, 16]} /><Fur c={dark} /></mesh>
          </group>
        ))}
        {[-1, 1].map((k) => <OnHead key={k} r={0.4} x={k * 0.15} y={0.07} out={-0.03}><Eye r={0.095} iris="#3b2212" blink={blink} lid={fur} /></OnHead>)}
        {[-1, 1].map((k) => <OnHead key={k} r={0.4} x={k * 0.16} y={0.22} out={0.005}><mesh scale={[1, 0.6, 1]}><circleGeometry args={[0.04, 16]} /><meshBasicMaterial color={dark} /></mesh></OnHead>)}
      </group>
    </group>
  )
}

// ── Mimi (grey kitten, sitting, tail swishing)
function Kitten({ body, head, blink }) {
  const tail = useRef()
  const curve = useMemo(() => new THREE.CatmullRomCurve3([new THREE.Vector3(0, 0.12, -0.3), new THREE.Vector3(0.3, 0.1, -0.45), new THREE.Vector3(0.48, 0.4, -0.35), new THREE.Vector3(0.42, 0.78, -0.25), new THREE.Vector3(0.55, 0.92, -0.2)]), [])
  useFrame((s) => { tail.current.rotation.y = Math.sin(s.clock.elapsedTime * 2.2) * 0.35 })
  const fur = '#a9b2c3', white = '#fbfbfd', pink = '#f6a2b6'
  return (
    <group ref={body}>
      <mesh position={[0, 0.48, -0.03]} scale={[1, 1.2, 0.95]}><sphereGeometry args={[0.38, 48, 48]} /><Fur c={fur} /></mesh>
      <mesh position={[0, 0.52, 0.18]} scale={[0.9, 1.25, 0.75]}><sphereGeometry args={[0.26, 32, 32]} /><Fur c={white} /></mesh>
      {[-1, 1].map((k) => (
        <group key={k}>
          <mesh position={[k * 0.28, 0.14, 0.02]} scale={[0.85, 0.65, 1.3]}><sphereGeometry args={[0.2, 32, 32]} /><Fur c={fur} /></mesh>
          <mesh position={[k * 0.13, 0.22, 0.26]}><capsuleGeometry args={[0.075, 0.26, 8, 16]} /><Fur c={fur} /></mesh>
          <mesh position={[k * 0.13, 0.06, 0.31]} scale={[1, 0.7, 1.2]}><sphereGeometry args={[0.09, 20, 20]} /><Fur c={white} /></mesh>
        </group>
      ))}
      <group ref={tail}><mesh><tubeGeometry args={[curve, 40, 0.065, 12, false]} /><Fur c={fur} /></mesh>
        <mesh position={[0.55, 0.92, -0.2]}><sphereGeometry args={[0.065, 16, 16]} /><Fur c="#7c8597" /></mesh></group>
      <mesh position={[0, 0.86, 0.04]} rotation={[PI / 2 - 0.1, 0, 0]}><torusGeometry args={[0.2, 0.04, 12, 40]} /><Gloss c="#8f6bf2" /></mesh>
      <mesh position={[0, 0.77, 0.23]}><sphereGeometry args={[0.055, 20, 20]} /><meshPhysicalMaterial color="#fdc412" metalness={0.8} roughness={0.25} clearcoat={1} /></mesh>
      <group ref={head} position={[0, 1.13, 0.05]}>
        <mesh scale={[1.12, 0.95, 1]}><sphereGeometry args={[0.38, 48, 48]} /><Fur c={fur} /></mesh>
        {/* tabby stripes */}
        {[-0.1, 0, 0.1].map((x, i) => <OnHead key={i} r={0.38} x={x} y={0.27} out={0.004}><mesh scale={[0.35, 1, 1]}><circleGeometry args={[0.07, 16]} /><meshBasicMaterial color="#7c8597" /></mesh></OnHead>)}
        {[-1, 1].map((k) => (
          <group key={k} position={[k * 0.25, 0.28, -0.02]} rotation={[0, 0, -k * 0.38]}>
            <mesh><coneGeometry args={[0.14, 0.28, 24]} /><Fur c={fur} /></mesh>
            <mesh position={[0, -0.02, 0.05]} scale={[1, 1, 0.5]}><coneGeometry args={[0.085, 0.2, 20]} /><Fur c={pink} /></mesh>
          </group>
        ))}
        {[-1, 1].map((k) => <mesh key={k} position={[k * 0.08, -0.12, 0.31]} scale={[1, 0.8, 0.8]}><sphereGeometry args={[0.1, 24, 24]} /><Fur c={white} /></mesh>)}
        <mesh position={[0, -0.05, 0.39]} rotation={[PI, 0, 0]} scale={[1, 0.75, 0.6]}><coneGeometry args={[0.04, 0.05, 3]} /><Gloss c="#ff8aa5" /></mesh>
        {[-1, 1].map((k) => [-0.03, 0.01, 0.05].map((dy, j) => (
          <mesh key={`${k}${j}`} position={[k * 0.3, -0.1 + dy, 0.3]} rotation={[0, 0, PI / 2 + k * dy * 2.2]}><cylinderGeometry args={[0.004, 0.004, 0.24, 6]} /><meshBasicMaterial color="#ffffff" /></mesh>
        )))}
        {[-1, 1].map((k) => <OnHead key={k} r={0.38} x={k * 0.15} y={0.06} out={-0.03}><Eye r={0.1} iris="#4fae5b" blink={blink} lid={fur} /></OnHead>)}
      </group>
    </group>
  )
}

const crew = [
  { id: 'riya', name: 'Riya', hi: "hi! I'm Riya, your guide", Art: Riya, fx: -0.8, s: 1, face: 0.32, top: 2.85 },
  { id: 'pup', name: 'Bolt', hi: 'woof! I love clean air', Art: Pup, fx: -0.53, s: 0.95, face: 0.45, top: 1.9 },
  { id: 'kitten', name: 'Mimi', hi: 'meow! save water, please', Art: Kitten, fx: 0.55, s: 0.95, face: -0.45, top: 1.9 },
  { id: 'tom', name: 'Tom', hi: "hey! I'm Tom, let's play", Art: Tom, fx: 0.8, s: 1, face: -0.32, top: 2.85 },
]

function Pal({ c, x, scale, phase }) {
  const root = useRef(), body = useRef(), head = useRef()
  const blink = useRef({ v: 0, start: -9, next: 1.5 + phase * 1.3 })
  const jump = useRef({ y: 0, vy: 0, land: -9, twirl: 0 })
  const timer = useRef(), bubble = useRef(), tip = useMemo(() => new THREE.Vector3(), [])
  const { viewport, camera, size } = useThree()
  useEffect(() => () => clearTimeout(timer.current), [])

  useFrame((s, d) => {
    const t = s.clock.elapsedTime, dt = Math.min(d, 0.05)
    const b = blink.current
    if (t > b.next) { b.start = t; b.next = t + 2.2 + Math.random() * 3.2 }
    const k = (t - b.start) / 0.17
    b.v = k >= 0 && k < 1 ? Math.sin(k * PI) : 0
    const j = jump.current
    if (j.y > 0 || j.vy > 0) {
      j.vy -= dt * 30; j.y += j.vy * dt; j.twirl = Math.min(1, j.twirl + dt / 0.55)
      if (j.y <= 0) { j.y = 0; j.vy = 0; j.land = t }
    }
    const land = clamp((t - j.land) / 0.28, 0, 1)
    const squash = land < 1 ? Math.sin(land * PI) * 0.14 : 0
    root.current.position.set(x, j.y * scale, 0)
    root.current.rotation.y = c.face + (j.twirl < 1 && j.twirl > 0 ? j.twirl * PI * 2 : 0)
    const breath = Math.sin(t * 2.1 + phase) * 0.012
    body.current.scale.set(1 + squash * 0.6, 1 + breath - squash, 1 + squash * 0.6)
    // look at the pointer
    const px = journey.px * viewport.width / 2, py = -journey.py * viewport.height / 2
    const ty = clamp((px - x) / (viewport.width / 2) * 1.1 - c.face, -0.75, 0.75)
    const tx = clamp(-(py - 1.6 * scale) / viewport.height * 0.9, -0.35, 0.3)
    head.current.rotation.y += (ty - head.current.rotation.y) * 0.08
    head.current.rotation.x += (tx - head.current.rotation.x) * 0.08
    head.current.rotation.z = Math.sin(t * 0.9 + phase) * 0.06
    // keep the DOM speech bubble pinned above the head
    const el = bubble.current || (bubble.current = document.getElementById(`crew-bubble-${c.id}`))
    if (el) {
      tip.set(0, c.top + 0.2, 0); root.current.localToWorld(tip); tip.project(camera)
      el.style.transform = `translate(${(tip.x + 1) / 2 * size.width}px, ${(1 - tip.y) / 2 * size.height}px) translate(-50%, -100%)`
    }
  })

  const hit = useRef()
  const tap = () => {
    const j = jump.current
    if (j.y === 0) { j.vy = 8.2; j.twirl = 0.0001 }
    sfx.boop()
    const el = bubble.current; el?.classList.add('is-on')
    clearTimeout(timer.current); timer.current = setTimeout(() => el?.classList.remove('is-on'), 2300)
  }
  const tapRef = useRef(tap)
  useEffect(() => { tapRef.current = tap })
  useEffect(() => { const m = hit.current, f = () => tapRef.current(); hits.set(m, f); return () => hits.delete(m) }, [])

  return (
    <group ref={root} scale={scale}>
      <group>
        <c.Art body={body} head={head} blink={blink} />
        {/* generous invisible hit area */}
        <mesh ref={hit} position={[0, c.top / 2, 0]} visible={false}><boxGeometry args={[1.3, c.top, 1]} /></mesh>
      </group>
    </group>
  )
}

function Stage() {
  const { viewport, camera, gl } = useThree()
  useEffect(() => {
    const ray = new THREE.Raycaster(), v = new THREE.Vector2()
    const pick = (e) => {
      if (e.target.closest?.('a, button, input, .nav, .vm')) return null
      const r = gl.domElement.getBoundingClientRect()
      if (e.clientY < r.top || e.clientY > r.bottom) return null
      v.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1)
      ray.setFromCamera(v, camera)
      const h = ray.intersectObjects([...hits.keys()], false)[0]
      return h ? hits.get(h.object) : null
    }
    const onClick = (e) => { const f = pick(e); if (f) f() }
    const onMove = (e) => document.body.classList.toggle('crew-hover', !!pick(e))
    addEventListener('click', onClick); addEventListener('pointermove', onMove)
    return () => { removeEventListener('click', onClick); removeEventListener('pointermove', onMove); document.body.classList.remove('crew-hover') }
  }, [camera, gl])
  const w = viewport.width
  const scale = clamp(w / 9.5, 0.66, 1)
  const ground = -1.05
  return (
    <group position={[0, ground, 0]}>
      {crew.map((c, i) => <Pal key={c.id} c={c} x={c.fx * w / 2 + (c.fx < 0 ? 0.15 : -0.15) * scale} scale={scale * c.s} phase={i * 1.7} />)}
      <ContactShadows position={[0, 0.005, 0]} width={w + 2} height={4} resolution={1024} blur={2.4} opacity={0.42} far={2.5} color="#2c5a10" />
    </group>
  )
}

export default function HeroCrew() {
  const [run, setRun] = useState(true)
  useEffect(() => {
    const id = setInterval(() => setRun(journey.p < 0.24), 250)
    return () => { clearInterval(id); document.body.classList.remove('crew-hover') }
  }, [])
  return (
    <div className="crew" aria-label="Meet the CliDemy crew: Riya, Bolt the puppy, Mimi the kitten and Tom. Tap them to say hi.">
      <Canvas frameloop={run ? 'always' : 'never'} dpr={[1, 2]}
        camera={{ position: [0, 1.3, 10], fov: 30 }} onCreated={({ camera }) => camera.lookAt(0, 1.3, 0)}
        gl={{ antialias: true, alpha: true, toneMapping: THREE.ACESFilmicToneMapping }} style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
        <ambientLight intensity={0.35} />
        <hemisphereLight args={['#ffffff', '#8cc04a', 0.9]} />
        <directionalLight position={[3, 6, 7]} intensity={2.6} color="#fff3e2" />
        <directionalLight position={[-5, 3, -6]} intensity={2.2} color="#dff1ff" />
        <directionalLight position={[0, -2, 5]} intensity={0.35} color="#b8e07a" />
        <Environment resolution={256}>
          <Lightformer form="rect" intensity={2.5} position={[0, 5, 5]} scale={[10, 3, 1]} />
          <Lightformer form="circle" intensity={2} position={[-6, 2, 3]} scale={3} />
          <Lightformer form="rect" intensity={1.2} color="#bfe4ff" position={[6, 1, -2]} scale={[3, 6, 1]} />
        </Environment>
        <Stage />
      </Canvas>
      {crew.map((c) => <div key={c.id} className="crew3d__pin" id={`crew-bubble-${c.id}`}><div className="crew3d__bubble" role="status">{c.hi}</div></div>)}
    </div>
  )
}
