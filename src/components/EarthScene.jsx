import { useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useTexture, RoundedBox, Environment, Lightformer, Sparkles } from '@react-three/drei'
import * as THREE from 'three'

// Scroll progress (0..1) is written into `journey.p` by Hero's ScrollTrigger and read every frame here.
import { journey } from '../journey.js'

const clamp01 = (v) => Math.min(1, Math.max(0, v))
const smooth = (a, b, v) => { const t = clamp01((v - a) / (b - a)); return t * t * (3 - 2 * t) }
// 0 → 1 → 0 bump centred on c
const bump = (v, c, w) => smooth(c - w, c - w * 0.35, v) * (1 - smooth(c + w * 0.35, c + w, v))
const lerp = (a, b, t) => a + (b - a) * t

// Glossy "toy" material like a real rendered vinyl figure
const Glossy = ({ color, ...p }) => <meshPhysicalMaterial color={color} roughness={0.28} clearcoat={1} clearcoatRoughness={0.15} {...p} />

function Atmosphere() {
  const mat = useMemo(() => new THREE.ShaderMaterial({
    transparent: true, side: THREE.BackSide, blending: THREE.AdditiveBlending, depthWrite: false,
    uniforms: { c: { value: new THREE.Color('#8fd0ff') } },
    vertexShader: 'varying vec3 vN; void main(){ vN = normalize(normalMatrix * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
    fragmentShader: 'uniform vec3 c; varying vec3 vN; void main(){ float i = pow(max(0.0, 0.62 - dot(vN, vec3(0,0,1.0))), 2.5); gl_FragColor = vec4(c, 1.0) * i * 1.1; }',
  }), [])
  return <mesh scale={1.07}><sphereGeometry args={[1.6, 64, 64]} /><primitive object={mat} attach="material" /></mesh>
}

// Sphere UVs put lon -90° at +z when rotation.y = 0, so this angle brings India (≈78°E) to face the camera.
const INDIA = -3.25
const onGlobe = (lat, lon, r) => {
  const phi = ((lon + 180) / 360) * Math.PI * 2, th = ((90 - lat) / 180) * Math.PI
  return [-Math.cos(phi) * Math.sin(th) * r, Math.cos(th) * r, Math.sin(phi) * Math.sin(th) * r]
}

// Little glowing pin on India (Chennai-ish), pulsing
function IndiaPin() {
  const ring = useRef()
  const pos = useMemo(() => onGlobe(13, 80, 1.6), [])
  const q = useMemo(() => new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(...pos).normalize()), [pos])
  useFrame((s) => { const k = (s.clock.elapsedTime * 0.8) % 1; ring.current.scale.setScalar(0.6 + k * 1.6); ring.current.material.opacity = 0.9 * (1 - k) })
  return (
    <group position={pos} quaternion={q}>
      <mesh position={[0, 0.09, 0]}><sphereGeometry args={[0.05, 24, 24]} /><meshStandardMaterial color="#f76e48" emissive="#f76e48" emissiveIntensity={0.8} /></mesh>
      <mesh position={[0, 0.04, 0]}><cylinderGeometry args={[0.012, 0.004, 0.09, 10]} /><meshStandardMaterial color="#f76e48" /></mesh>
      <mesh ref={ring} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.005, 0]}><ringGeometry args={[0.05, 0.07, 40]} /><meshBasicMaterial color="#fdc412" transparent depthWrite={false} side={THREE.DoubleSide} /></mesh>
    </group>
  )
}

function Earth() {
  const [map, normal, spec, clouds] = useTexture(['/tex/earth_atmos_2048.jpg', '/tex/earth_normal_2048.jpg', '/tex/earth_specular_2048.jpg', '/tex/earth_clouds_1024.png'])
  map.colorSpace = THREE.SRGBColorSpace
  const g = useRef(), e = useRef(), c = useRef()
  useFrame((_, dt) => {
    const p = journey.p
    // India faces us first; scrolling spins the planet one full turn and lands back on India
    const spin = INDIA + smooth(0.02, 0.96, p) * Math.PI * 2 + Math.sin(_.clock.elapsedTime * 0.3) * 0.06
    e.current.rotation.y += (spin - e.current.rotation.y) * Math.min(1, dt * 4)
    c.current.rotation.y += dt * 0.02
    // rise from behind the hills, then settle centre-left while worlds are shown, then zoom out
    const focus = smooth(0.28, 0.4, p) * (1 - smooth(0.9, 1, p))
    const m = journey.portrait
    const y = m ? lerp(lerp(-1.7, 0.2, smooth(0, 0.22, p)), 1.45, focus) : lerp(-1.3, 0, smooth(0, 0.22, p))
    const x = m ? 0 : lerp(0, -1.25, focus)
    const s = lerp(1, 1.12, smooth(0, 0.22, p)) * lerp(1, m ? 0.7 : 0.82, focus) * lerp(1, 0.9, smooth(0.92, 1, p))
    g.current.position.x += (x - g.current.position.x) * 0.12
    g.current.position.y += (y - g.current.position.y) * 0.12
    g.current.scale.setScalar(g.current.scale.x + (s - g.current.scale.x) * 0.12)
    g.current.rotation.x = 0.18 + journey.py * 0.08
    g.current.rotation.z = -0.25 + journey.px * 0.06
  })
  return (
    <group ref={g} position={[0, -1.55, 0]}>
      <group ref={e} rotation={[0, INDIA, 0]}>
      <mesh>
        <sphereGeometry args={[1.6, 128, 128]} />
        <meshPhongMaterial map={map} normalMap={normal} normalScale={new THREE.Vector2(0.85, 0.85)} specularMap={spec} specular={new THREE.Color('#5a7aa0')} shininess={18} />
      </mesh>
      <IndiaPin />
      </group>
      <mesh ref={c} scale={1.012} rotation={[0, INDIA, 0]}>
        <sphereGeometry args={[1.6, 96, 96]} />
        <meshPhongMaterial map={clouds} transparent opacity={0.85} depthWrite={false} />
      </mesh>
      <Atmosphere />
    </group>
  )
}

function Microbe() {
  const nubs = useMemo(() => Array.from({ length: 14 }).map((_, i) => {
    const phi = Math.acos(1 - (2 * (i + 0.5)) / 14), th = Math.PI * (1 + Math.sqrt(5)) * i
    return [Math.cos(th) * Math.sin(phi), Math.cos(phi), Math.sin(th) * Math.sin(phi)]
  }), [])
  return (
    <group>
      <mesh><sphereGeometry args={[0.5, 64, 64]} /><Glossy color="#8fd14a" /></mesh>
      {nubs.map((n, i) => (
        <group key={i} position={n.map((v) => v * 0.5)} quaternion={new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(...n))}>
          <mesh position={[0, 0.07, 0]}><cylinderGeometry args={[0.025, 0.03, 0.14, 12]} /><Glossy color="#6cb52e" /></mesh>
          <mesh position={[0, 0.16, 0]}><sphereGeometry args={[0.055, 20, 20]} /><Glossy color="#f67499" /></mesh>
        </group>
      ))}
      <Face z={0.47} />
    </group>
  )
}

function Face({ z = 0.5, y = 0.05, s = 1 }) {
  return (
    <group position={[0, y, z]} scale={s}>
      {[-0.13, 0.13].map((x) => (
        <group key={x} position={[x, 0.04, 0]}>
          <mesh><sphereGeometry args={[0.085, 24, 24]} /><meshPhysicalMaterial color="#fff" roughness={0.2} clearcoat={1} /></mesh>
          <mesh position={[0, 0, 0.05]}><sphereGeometry args={[0.05, 20, 20]} /><meshPhysicalMaterial color="#111114" roughness={0.1} clearcoat={1} /></mesh>
          <mesh position={[0.018, 0.02, 0.095]}><sphereGeometry args={[0.014, 10, 10]} /><meshBasicMaterial color="#fff" /></mesh>
        </group>
      ))}
      <mesh position={[0, -0.1, 0.0]} rotation={[0, 0, Math.PI]}><torusGeometry args={[0.08, 0.02, 12, 24, Math.PI]} /><meshStandardMaterial color="#111114" /></mesh>
    </group>
  )
}

function SolarToy() {
  const sun = useRef()
  useFrame((s) => { if (sun.current) sun.current.rotation.z = s.clock.elapsedTime * 0.6 })
  return (
    <group rotation={[0.35, -0.4, 0]}>
      <mesh position={[0, -0.42, 0]}><cylinderGeometry args={[0.05, 0.07, 0.5, 20]} /><Glossy color="#d9dde6" metalness={0.6} /></mesh>
      <group rotation={[-0.7, 0, 0]} position={[0, -0.12, 0]}>
        <RoundedBox args={[1.1, 0.06, 0.75]} radius={0.03} smoothness={4}><Glossy color="#e8ecf2" metalness={0.5} /></RoundedBox>
        {Array.from({ length: 12 }).map((_, i) => (
          <mesh key={i} position={[-0.39 + (i % 4) * 0.26, 0.035, -0.22 + Math.floor(i / 4) * 0.22]}>
            <boxGeometry args={[0.24, 0.02, 0.2]} />
            <meshPhysicalMaterial color="#1f4fd1" roughness={0.12} metalness={0.4} clearcoat={1} />
          </mesh>
        ))}
      </group>
      <group ref={sun} position={[0.55, 0.62, -0.2]}>
        <mesh><sphereGeometry args={[0.22, 40, 40]} /><meshStandardMaterial color="#ffc21a" emissive="#ffb000" emissiveIntensity={0.9} /></mesh>
        {Array.from({ length: 8 }).map((_, i) => (
          <mesh key={i} rotation={[0, 0, (i / 8) * Math.PI * 2]} position={[Math.cos((i / 8) * Math.PI * 2) * 0.33, Math.sin((i / 8) * Math.PI * 2) * 0.33, 0]}>
            <capsuleGeometry args={[0.025, 0.08, 6, 12]} /><meshStandardMaterial color="#ffc21a" emissive="#ffb000" emissiveIntensity={0.6} />
          </mesh>
        ))}
      </group>
    </group>
  )
}

function CarToy() {
  const wheels = useRef([])
  // wheels are cylinders turned onto the z axle, so they roll around z
  useFrame((_, dt) => wheels.current.forEach((w) => w && (w.rotation.z -= dt * 6)))
  return (
    <group rotation={[0.15, -0.6, 0]}>
      <RoundedBox args={[1.25, 0.34, 0.66]} radius={0.15} smoothness={6} position={[0, 0, 0]}><Glossy color="#f76e48" /></RoundedBox>
      <RoundedBox args={[0.7, 0.32, 0.6]} radius={0.14} smoothness={6} position={[-0.06, 0.27, 0]}><Glossy color="#f76e48" /></RoundedBox>
      <RoundedBox args={[0.72, 0.22, 0.62]} radius={0.08} smoothness={4} position={[-0.06, 0.3, 0]}>
        <meshPhysicalMaterial color="#bfe4ff" roughness={0.05} metalness={0.1} clearcoat={1} transparent opacity={0.85} />
      </RoundedBox>
      {[[0.38, 0.33], [-0.38, 0.33], [0.38, -0.33], [-0.38, -0.33]].map(([x, z], i) => (
        <group key={i} position={[x, -0.17, z]} ref={(r) => (wheels.current[i] = r)}>
          <mesh rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.15, 0.15, 0.1, 32]} /><meshStandardMaterial color="#1d1d22" roughness={0.6} /></mesh>
          {/* spokes so the roll is visible */}
          {[0, 1, 2].map((s) => <mesh key={s} position={[0, 0, z > 0 ? 0.056 : -0.056]} rotation={[0, 0, (s * Math.PI) / 3]}><boxGeometry args={[0.2, 0.025, 0.006]} /><meshStandardMaterial color="#9aa0ab" metalness={0.6} roughness={0.35} /></mesh>)}
          <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, z > 0 ? 0.052 : -0.052]}><cylinderGeometry args={[0.07, 0.07, 0.01, 24]} /><Glossy color="#d9dde6" metalness={0.8} /></mesh>
        </group>
      ))}
      {/* charge bolt badge */}
      <mesh position={[0.1, 0.05, 0.335]}><circleGeometry args={[0.09, 32]} /><meshStandardMaterial color="#fdc412" emissive="#fdc412" emissiveIntensity={0.4} /></mesh>
      <mesh position={[0.64, 0.02, 0.2]}><sphereGeometry args={[0.05, 16, 16]} /><meshStandardMaterial color="#fff6c0" emissive="#fff6c0" emissiveIntensity={1.5} /></mesh>
      <mesh position={[0.64, 0.02, -0.2]}><sphereGeometry args={[0.05, 16, 16]} /><meshStandardMaterial color="#fff6c0" emissive="#fff6c0" emissiveIntensity={1.5} /></mesh>
    </group>
  )
}

function Orbiter({ index, children }) {
  const g = useRef(), inner = useRef()
  const centre = [0.45, 0.62, 0.8][index]
  useFrame((s, dt) => {
    const p = journey.p, t = s.clock.elapsedTime
    const appear = smooth(0.2, 0.32, p) * (1 - smooth(0.96, 1, p))
    const focus = bump(p, centre, 0.13)
    const a = t * 0.35 + (index * Math.PI * 2) / 3
    // orbit around the earth (earth sits at x≈-1.25 during the worlds part)
    const m = journey.portrait
    const ef = smooth(0.28, 0.4, p) * (1 - smooth(0.9, 1, p))
    const ex = m ? 0 : lerp(0, -1.25, ef), ey = m ? lerp(0, 1.45, ef) : 0
    const ox = ex + Math.cos(a) * (m ? 1.6 : 2.35), oz = Math.sin(a) * 1.2, oy = ey + Math.sin(a * 1.3) * 0.5
    const x = lerp(ox, m ? 0.35 : -0.35, focus), y = lerp(oy, m ? 0.55 : -0.75, focus), z = lerp(oz, 2.4, focus)
    g.current.position.set(x, y, z)
    const sc = appear * lerp(0.38, 1.05, focus)
    g.current.scale.setScalar(Math.max(0.0001, sc))
    inner.current.rotation.y = lerp(t * 0.8, Math.sin(t * 0.8) * 0.5, focus)
    inner.current.position.y = Math.sin(t * 2 + index) * 0.06
  })
  return <group ref={g}><group ref={inner}>{children}</group></group>
}

function Rig() {
  const { camera, size } = useThree()
  useFrame(() => {
    journey.portrait = size.width < size.height * 0.9
    const tx = journey.px * 0.35, ty = 0.25 - journey.py * 0.25
    const tz = journey.portrait ? 10.5 : 6.4
    camera.position.x += (tx - camera.position.x) * 0.05
    camera.position.y += (ty - camera.position.y) * 0.05
    camera.position.z += (tz - camera.position.z) * 0.1
    camera.lookAt(0, 0, 0)
  })
  return null
}

export default function EarthScene() {
  return (
    <Canvas dpr={[1, 1.75]} camera={{ position: [0, 0.25, 6.4], fov: 42 }} gl={{ antialias: true, alpha: true, toneMapping: THREE.ACESFilmicToneMapping }}
      style={{ position: 'absolute', inset: 0 }}>
      <ambientLight intensity={1.1} />
      <hemisphereLight args={['#ffffff', '#9cd152', 0.9]} />
      <directionalLight position={[-3, 3, 6]} intensity={3.4} color="#fff6e8" />
      <directionalLight position={[5, -1, -3]} intensity={0.6} color="#a8d4ff" />
      <Environment resolution={256}>
        <Lightformer form="rect" intensity={3} position={[0, 4, 4]} scale={[8, 2, 1]} />
        <Lightformer form="circle" intensity={2} position={[-5, 1, 3]} scale={3} />
        <Lightformer form="rect" intensity={1.5} color="#ffd6a0" position={[5, 0, 2]} scale={[2, 6, 1]} />
      </Environment>
      <Rig />
      <Earth />
      <Orbiter index={0}><Microbe /></Orbiter>
      <Orbiter index={1}><SolarToy /></Orbiter>
      <Orbiter index={2}><CarToy /></Orbiter>
      <Sparkles count={40} scale={[9, 5, 3]} size={3} speed={0.3} color="#fff" opacity={0.7} />
    </Canvas>
  )
}
