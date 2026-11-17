
import { useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

function ParticleNetwork() {
  const groupRef = useRef()
  const pointer = useRef({ x: 0, y: 0 })

  const { points, lines } = useMemo(() => {
    const positions = []
    const connections = []
    const count = window.innerWidth < 768 ? 45 : 85

    let seed = 12345

    const random = () => {
      seed = (seed * 16807) % 2147483647
      return (seed - 1) / 2147483646
    }

    for (let i = 0; i < count; i++) {
      positions.push(
        (random() - 0.5) * 15,
        (random() - 0.5) * 9,
        (random() - 0.5) * 5
      )
    }

    for (let i = 0; i < count; i++) {
      for (let j = i + 1; j < count; j++) {
        const a = new THREE.Vector3(...positions.slice(i * 3, i * 3 + 3))
        const b = new THREE.Vector3(...positions.slice(j * 3, j * 3 + 3))

        if (a.distanceTo(b) < 1.7) {
          connections.push(...a.toArray(), ...b.toArray())
        }
      }
    }

    return {
      points: new Float32Array(positions),
      lines: new Float32Array(connections),
    }
  }, [])

  useEffect(() => {
    const handlePointerMove = (event) => {
      pointer.current.x = (event.clientX / window.innerWidth) * 2 - 1
      pointer.current.y = -(event.clientY / window.innerHeight) * 2 + 1
    }

    window.addEventListener('pointermove', handlePointerMove)

    return () => {
      window.removeEventListener('pointermove', handlePointerMove)
    }
  }, [])

  useFrame((state, delta) => {
    if (!groupRef.current) return

    groupRef.current.rotation.y += delta * 0.018
    groupRef.current.rotation.x += delta * 0.006

    groupRef.current.position.x = THREE.MathUtils.damp(
      groupRef.current.position.x,
      pointer.current.x * 0.2,
      2,
      delta
    )

    groupRef.current.position.y = THREE.MathUtils.damp(
      groupRef.current.position.y,
      pointer.current.y * 0.14,
      2,
      delta
    )
  })

  return (
    <group ref={groupRef}>
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[lines, 3]}
          />
        </bufferGeometry>
        <lineBasicMaterial
          color="#91b99a"
          transparent
          opacity={0.2}
        />
      </lineSegments>

      <points>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[points, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          color="#548d66"
          size={0.04}
          transparent
          opacity={0.65}
          sizeAttenuation
          depthWrite={false}
        />
      </points>
    </group>
  )
}

function FloatingRing({ position, scale, speed }) {
  const ringRef = useRef()

  useFrame((state, delta) => {
    if (!ringRef.current) return

    ringRef.current.rotation.x += delta * speed
    ringRef.current.rotation.y += delta * speed * 0.7
    ringRef.current.position.y =
      position[1] + Math.sin(state.clock.elapsedTime * 0.5 + position[0]) * 0.12
  })

  return (
    <mesh ref={ringRef} position={position} scale={scale}>
      <torusGeometry args={[0.65, 0.035, 16, 80]} />
      <meshStandardMaterial
        color="#91b99a"
        metalness={0.65}
        roughness={0.22}
        transparent
        opacity={0.65}
      />
    </mesh>
  )
}

function Scene() {
  const isMobile = window.innerWidth < 768

  return (
    <>
      <ambientLight intensity={1.4} />
      <directionalLight position={[3, 5, 5]} intensity={1.8} />

      <ParticleNetwork />

      <FloatingRing
        position={[3.8, 1.5, -1.5]}
        scale={isMobile ? 0.65 : 1.15}
        speed={0.12}
      />

      <FloatingRing
        position={[-3.7, -1.8, -2]}
        scale={isMobile ? 0.45 : 0.8}
        speed={-0.09}
      />

      <FloatingRing
        position={[0.5, 3.3, -2.5]}
        scale={isMobile ? 0.35 : 0.55}
        speed={0.07}
      />
    </>
  )
}

function ParticleBackground() {
  return (
    <div className="particle-background" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 55 }}
        dpr={[1, 1.25]}
        gl={{
          alpha: true,
          antialias: false,
          powerPreference: 'low-power',
        }}
      >
        <Scene />
      </Canvas>
    </div>
  )
}

export default ParticleBackground
