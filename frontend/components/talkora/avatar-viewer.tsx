'use client'

import { Canvas, useFrame, useLoader } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import { VRMLoaderPlugin } from '@pixiv/three-vrm'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { useRef } from 'react'
import type { Group } from 'three'
import type { Avatar, AvatarAnimation, AvatarExpression } from '@/lib/talkora/types'

function FallbackAvatar({ avatar }: { avatar: Avatar }) {
  const group = useRef<Group>(null)
  useFrame((_, delta) => {
    if (!group.current) return
    const target = avatar.animation === 'talking' ? 0.08 : 0.025
    group.current.rotation.y += delta * target
    group.current.position.y = Math.sin(Date.now() / 850) * 0.035
  })
  return <group ref={group} position={[0, -0.3, 0]}>
    <mesh position={[0, 0.85, 0]}><sphereGeometry args={[0.62, 32, 24]} /><meshStandardMaterial color={avatar.skin} /></mesh>
    <mesh position={[0, 1.38, 0]} rotation={[0, 0, -0.2]}><torusGeometry args={[0.46, 0.14, 12, 24, Math.PI * 1.45]} /><meshStandardMaterial color={avatar.hair} /></mesh>
    <mesh position={[0, -0.05, 0]}><capsuleGeometry args={[0.68, 0.8, 8, 20]} /><meshStandardMaterial color={avatar.outfit} /></mesh>
    <mesh position={[0, 0.9, 0.57]}><sphereGeometry args={[0.055, 16, 16]} /><meshStandardMaterial color="#26233e" /></mesh>
    <mesh position={[0, 0.9, 0.57]}><sphereGeometry args={[0.055, 16, 16]} /><meshStandardMaterial color="#26233e" /></mesh>
  </group>
}

function VRMAvatar({ modelUrl, animation }: { modelUrl: string; animation: AvatarAnimation }) {
  const gltf = useLoader(GLTFLoader, modelUrl, (loader) => loader.register((parser) => new VRMLoaderPlugin(parser)))
  const group = useRef<Group>(null)
  useFrame((_, delta) => { if (group.current) group.current.rotation.y += delta * (animation === 'talking' ? 0.08 : 0.02) })
  return <primitive ref={group} object={gltf.scene} dispose={null} />
}

export function AvatarViewer({ avatar, modelUrl, className = '' }: { avatar: Avatar; modelUrl?: string; className?: string }) {
  return <div className={`avatar-viewer ${className}`} role="img" aria-label={`3D avatar with ${avatar.expression} expression`}>
    <Canvas camera={{ position: [0, 0.6, 4.2], fov: 35 }} dpr={[1, 1.5]}>
      <ambientLight intensity={2.1} />
      <directionalLight position={[2, 3, 4]} intensity={2.5} />
      {modelUrl ? <VRMAvatar modelUrl={modelUrl} animation={avatar.animation} /> : <FallbackAvatar avatar={avatar} />}
      <OrbitControls enablePan={false} enableZoom={false} minPolarAngle={1.1} maxPolarAngle={1.8} />
    </Canvas>
  </div>
}

export function AvatarPreview({ avatar, modelUrl }: { avatar: Avatar; modelUrl?: string }) { return <AvatarViewer avatar={avatar} modelUrl={modelUrl} className="avatar-preview" /> }
export function AvatarControls({ animation, expression, onAnimationChange, onExpressionChange }: { animation: AvatarAnimation; expression: AvatarExpression; onAnimationChange: (value: AvatarAnimation) => void; onExpressionChange: (value: AvatarExpression) => void }) {
  return <div className="avatar-controls" aria-label="Avatar animation controls"><label>Animation<select value={animation} onChange={(event) => onAnimationChange(event.target.value as AvatarAnimation)}><option value="idle">Idle</option><option value="talking">Talking</option><option value="happy">Happy</option><option value="sad">Sad</option></select></label><label>Expression<select value={expression} onChange={(event) => onExpressionChange(event.target.value as AvatarExpression)}><option value="neutral">Neutral</option><option value="joy">Joy</option><option value="surprised">Surprised</option><option value="thinking">Thinking</option></select></label></div>
}
