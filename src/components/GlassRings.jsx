
import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Environment } from '@react-three/drei'

function GlassRing({ position, scale, rotation, speed = 1 }) {
  const ringRef = useRef(null)

  useFrame((state, delta) => {
    if (!ringRef.current) return

    ringRef.current.rotation.x += delta * 0.18 * speed
    ringRef.current.rotation.y += delta * 0.12 * speed

    ringRef.current.position.y =
      position[1] +
      Math.sin(state.clock.elapsedTime * speed) * 0.12
  })

  return (
    <Float
      speed={1.2 * speed}
      rotationIntensity={0.15}
      floatIntensity={0.25}
    >
      <mesh
        ref={ringRef}
        position={position}
        rotation={rotation}
        scale={scale}
      >
        <torusGeometry args={[1, 0.105, 32, 100]} />

        <meshPhysicalMaterial
          color="#c5e4b5"
          metalness={0.18}
          roughness={0.12}
          transmission={0.45}
          thickness={1.5}
          ior={1.35}
          clearcoat={1}
          clearcoatRoughness={0.08}
          envMapIntensity={1.5}
        />
      </mesh>
    </Float>
  )
}

function RingScene() {
  const groupRef = useRef(null)

  useFrame((state) => {
    if (!groupRef.current) return

    const targetX = state.pointer.y * 0.12
    const targetY = state.pointer.x * 0.16

    groupRef.current.rotation.x +=
      (targetX - groupRef.current.rotation.x) * 0.025

    groupRef.current.rotation.y +=
      (targetY - groupRef.current.rotation.y) * 0.025
  })

  return (
    <>
      <ambientLight intensity={1.5} />

      <directionalLight
        position={[3, 4, 5]}
        intensity={3}
      />

      <pointLight
        position={[-3, 2, 3]}
        intensity={20}
        color="#e3f4cf"
      />

      <pointLight
        position={[3, -2, 2]}
        intensity={15}
        color="#8ebc80"
      />

      <Environment preset="studio" />

      <group ref={groupRef}>
        <GlassRing
          position={[-1.25, 1.05, -0.5]}
          scale={0.9}
          rotation={[0.8, 0.4, 0.5]}
          speed={0.7}
        />

        <GlassRing
          position={[1.45, -0.25, 0.1]}
          scale={1.1}
          rotation={[0.5, 0.8, -0.6]}
          speed={0.9}
        />

        <GlassRing
          position={[-1.5, -1.35, -0.3]}
          scale={0.72}
          rotation={[1.1, 0.3, 0.8]}
          speed={0.6}
        />
      </group>
    </>
  )
}

export default function GlassRings() {
  return (
    <div className="glass-rings-scene" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 45 }}
        dpr={[1, 1.5]}
        gl={{
          alpha: true,
          antialias: true,
          powerPreference: 'high-performance',
        }}
      >
        <RingScene />
      </Canvas>
    </div>
  )
}
