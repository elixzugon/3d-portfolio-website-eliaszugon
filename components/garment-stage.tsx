'use client'

import { Component, Suspense, useEffect, useMemo, useRef, type ReactNode, type RefObject } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Environment, Lightformer, useGLTF } from '@react-three/drei'
import { Box3, Group, MathUtils, Mesh, MeshPhysicalMaterial, Vector3 } from 'three'

export interface Spin {
  /** rotation added by dragging, in radians */
  drag: number
  velocity: number
  held: boolean
}

interface StageProps {
  model: string
  facing: number
  spin: RefObject<Spin>
  active: boolean
  reducedMotion: boolean
  onReady: (model: string) => void
}

function Garment({ model, facing, spin, reducedMotion, onReady }: Omit<StageProps, 'active'>) {
  const { scene } = useGLTF(model)
  const group = useRef<Group>(null)
  const age = useRef(0)

  const { scale, offset } = useMemo(() => {
    const box = new Box3().setFromObject(scene)
    const size = box.getSize(new Vector3())
    const center = box.getCenter(new Vector3())
    // Transmission renders the scene twice per frame; plain translucency looks the same here.
    scene.traverse(object => {
      if (!(object instanceof Mesh)) return
      for (const material of [object.material].flat()) {
        if (material instanceof MeshPhysicalMaterial && material.transmission > 0) {
          material.transmission = 0
          material.transparent = true
          material.opacity = 0.45
        }
      }
    })
    return { scale: 2.6 / Math.max(size.y, size.x), offset: center.multiplyScalar(-1) }
  }, [scene])

  useEffect(() => onReady(model), [model, onReady])

  useFrame(({ clock }, delta) => {
    const node = group.current
    const s = spin.current
    if (!node || !s) return
    const dt = Math.min(delta, 0.05)

    if (!s.held) {
      s.drag += s.velocity * dt
      s.velocity = MathUtils.damp(s.velocity, 0, 2.2, dt)
    }

    age.current = Math.min(age.current + dt / 1.1, 1)
    const enter = reducedMotion ? 0 : Math.pow(1 - age.current, 3)
    const sway = reducedMotion ? 0 : Math.sin(clock.elapsedTime * 0.7) * 0.32
    const scroll = reducedMotion ? 0 : window.scrollY * 0.004

    node.rotation.y = facing + s.drag + sway + scroll - enter * Math.PI * 1.5
    node.position.y = reducedMotion ? 0 : Math.sin(clock.elapsedTime * 1.1) * 0.03 - enter * 0.5
  })

  return (
    <group ref={group}>
      <group scale={scale}>
        <primitive object={scene} position={offset} />
      </group>
    </group>
  )
}

class Fallback extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  render() {
    // The still image behind the canvas stays visible.
    return this.state.failed ? null : this.props.children
  }
}

export default function GarmentStage({ active, ...garment }: StageProps) {
  return (
    <Fallback>
      <Canvas
        dpr={[1, 1.75]}
        camera={{ fov: 28, position: [0, 0, 6] }}
        gl={{ alpha: true, antialias: true }}
        frameloop={active ? 'always' : 'never'}
        style={{ pointerEvents: 'none' }}
      >
        <ambientLight intensity={0.6} />
        <directionalLight position={[3, 5, 4]} intensity={2} />
        <Environment resolution={128}>
          <Lightformer intensity={2} position={[0, 4, 2]} scale={[8, 3, 1]} />
          <Lightformer intensity={1.4} position={[-4, 1, 3]} scale={[3, 6, 1]} />
        </Environment>
        <Suspense fallback={null}>
          <Garment key={garment.model} {...garment} />
        </Suspense>
      </Canvas>
    </Fallback>
  )
}
