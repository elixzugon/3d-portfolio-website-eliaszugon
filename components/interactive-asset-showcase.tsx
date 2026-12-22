'use client'

import { Suspense, useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import {
  Bounds,
  Center,
  ContactShadows,
  Float,
  Html,
  OrbitControls,
  useGLTF,
} from '@react-three/drei'
import { Group, MathUtils, Mesh, PointLight } from 'three'

type Asset3D = {
  name: string
  path: string
  accent: string
}

const HERO_ASSET: Asset3D = {
  name: 'Sony FX3',
  path: '/models/web/fx3-textured.glb',
  accent: '#00d4ff',
}

function useTexturedGLB(asset: Asset3D) {
  const gltf = useGLTF(asset.path)

  return useMemo(() => {
    const root = gltf.scene.clone(true)

    root.traverse(object => {
      if (!(object instanceof Mesh)) return

      if (!object.geometry.attributes.normal) {
        object.geometry.computeVertexNormals()
      }

      object.castShadow = true
      object.receiveShadow = true
    })

    return root
  }, [gltf.scene])
}

function HeroAsset({ asset }: { asset: Asset3D }) {
  const groupRef = useRef<Group>(null)
  const model = useTexturedGLB(asset)
  const isMobile = useThree(state => state.size.width < 640)
  const basePosition: [number, number, number] = isMobile ? [0.08, 1.02, 0] : [0.96, 0.08, 0]

  useFrame(({ pointer, clock }) => {
    const group = groupRef.current
    if (!group) return

    group.rotation.y = MathUtils.lerp(group.rotation.y, pointer.x * 0.38 + Math.sin(clock.elapsedTime * 0.32) * 0.08, 0.06)
    group.rotation.x = MathUtils.lerp(group.rotation.x, pointer.y * -0.14, 0.06)
    group.position.x = MathUtils.lerp(group.position.x, basePosition[0] + pointer.x * 0.16, 0.05)
    group.position.y = MathUtils.lerp(group.position.y, basePosition[1] + pointer.y * 0.08, 0.05)
  })

  return (
    <group ref={groupRef} position={basePosition} rotation={[0.1, -0.52, -0.02]}>
      <Float floatIntensity={0.12} rotationIntensity={0.035} speed={1.1}>
        <Bounds fit clip observe margin={isMobile ? 2.25 : 1.58}>
          <Center>
            <primitive object={model} />
          </Center>
        </Bounds>
      </Float>
    </group>
  )
}

function CursorLight({ accent }: { accent: string }) {
  const lightRef = useRef<PointLight>(null)

  useFrame(({ pointer }) => {
    const light = lightRef.current
    if (!light) return

    light.position.x = MathUtils.lerp(light.position.x, pointer.x * 3.6, 0.08)
    light.position.y = MathUtils.lerp(light.position.y, 1.8 + pointer.y * 1.4, 0.08)
  })

  return <pointLight ref={lightRef} position={[0, 1.8, 2.2]} intensity={22} color={accent} distance={8} />
}

function HeroScene({ active }: { active: boolean }) {
  return (
    <Canvas
      frameloop={active ? 'always' : 'never'}
      shadows
      dpr={[1, 1.75]}
      camera={{ position: [0.1, 0.95, 5.4], fov: 34 }}
      className="h-full w-full"
    >
      <color attach="background" args={['#040707']} />
      <fog attach="fog" args={['#040707', 5.5, 12]} />

      <ambientLight intensity={0.82} />
      <hemisphereLight intensity={0.58} color="#ecffff" groundColor="#171111" />
      <directionalLight position={[3.2, 4.4, 2.8]} intensity={3.1} castShadow shadow-mapSize={[1024, 1024]} />
      <directionalLight position={[-3.4, 2.5, 4.2]} intensity={1.25} color="#9beeff" />
      <spotLight position={[-2.2, 3.8, 3.6]} angle={0.38} penumbra={0.8} intensity={2} castShadow />
      <CursorLight accent={HERO_ASSET.accent} />

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0.85, -1.22, 0]} receiveShadow>
        <circleGeometry args={[3.25, 128]} />
        <meshStandardMaterial color="#101414" metalness={0.35} roughness={0.72} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0.85, -1.18, 0]}>
        <torusGeometry args={[2.42, 0.012, 12, 180]} />
        <meshBasicMaterial color={HERO_ASSET.accent} transparent opacity={0.74} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0.85, -1.17, 0]}>
        <torusGeometry args={[1.55, 0.008, 12, 160]} />
        <meshBasicMaterial color="#d7ff52" transparent opacity={0.24} />
      </mesh>

      <Suspense
        fallback={
          <Html center>
            <div className="rounded-md border border-white/10 bg-black/50 px-4 py-2 text-sm font-medium text-white/80 backdrop-blur">
              Loading asset
            </div>
          </Html>
        }
      >
        <HeroAsset asset={HERO_ASSET} />
        <ContactShadows position={[0.85, -1.18, 0]} opacity={0.5} scale={7.5} blur={3} far={3.8} />
      </Suspense>

      <OrbitControls
        enableDamping
        enablePan={false}
        enableZoom={false}
        dampingFactor={0.08}
        minDistance={3.4}
        maxDistance={7}
        minPolarAngle={Math.PI * 0.18}
        maxPolarAngle={Math.PI * 0.78}
      />
    </Canvas>
  )
}

export default function InteractiveAssetShowcase() {
  const section = useRef<HTMLElement>(null)
  const [near, setNear] = useState(false)
  const [visible, setVisible] = useState(false)

  // Load the model just before it is needed, and stop rendering once it is off screen.
  useEffect(() => {
    const node = section.current
    if (!node) return
    const load = new IntersectionObserver(([entry]) => entry.isIntersecting && setNear(true), { rootMargin: '800px' })
    const play = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting))
    load.observe(node)
    play.observe(node)
    return () => {
      load.disconnect()
      play.disconnect()
    }
  }, [])

  return (
    <section ref={section} id="interactive-assets" className="relative h-[90svh] min-h-[560px] overflow-hidden bg-[#040707] text-white">
      {/* pan-y keeps the page scrollable when a finger lands on the camera */}
      <div className="absolute inset-0 cursor-grab active:cursor-grabbing [&_canvas]:!touch-pan-y">
        {near && <HeroScene active={visible} />}
      </div>

      <div className="page-gutter pointer-events-none relative z-10 flex h-full flex-col justify-end pb-12 sm:justify-center">
        <h2 className="section-title max-w-[11ch]">Sony FX3, in real time</h2>
        <p className="mt-5 max-w-[26rem] text-lg leading-relaxed text-white/80">
          A fully textured 3D model running in your browser. Drag to look around it.
        </p>
      </div>
    </section>
  )
}
