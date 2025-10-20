import { useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

interface PonyProps {
  position: [number, number, number]
  color: string
  id: number
  onPet: (id: number) => void
  isPetted: boolean
}

function Pony({ position, color, id, onPet, isPetted }: PonyProps) {
  const groupRef = useRef<THREE.Group>(null)
  const [hovered, setHovered] = useState(false)
  const [isHappy, setIsHappy] = useState(false)
  const bobOffset = useRef(Math.random() * Math.PI * 2)

  useFrame((state) => {
    if (groupRef.current) {
      const time = state.clock.getElapsedTime()
      groupRef.current.position.y = position[1] + Math.sin(time * 2 + bobOffset.current) * 0.1
      
      if (isHappy) {
        groupRef.current.rotation.y = Math.sin(time * 3) * 0.3
      }
    }
  })

  const handleClick = () => {
    onPet(id)
    setIsHappy(true)
    setTimeout(() => setIsHappy(false), 2000)
  }

  return (
    <group
      ref={groupRef}
      position={position}
      onClick={handleClick}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
    >
      <mesh castShadow position={[0, 0.8, 0]}>
        <boxGeometry args={[1, 1, 1.5]} />
        <meshStandardMaterial
          color={hovered ? '#ffffff' : color}
          emissive={isPetted ? color : '#000000'}
          emissiveIntensity={isPetted ? 0.3 : 0}
        />
      </mesh>

      <mesh castShadow position={[0, 1.6, 0.3]}>
        <boxGeometry args={[0.8, 0.8, 0.8]} />
        <meshStandardMaterial
          color={hovered ? '#ffffff' : color}
          emissive={isPetted ? color : '#000000'}
          emissiveIntensity={isPetted ? 0.3 : 0}
        />
      </mesh>

      <mesh castShadow position={[-0.2, 1.8, 0.6]}>
        <coneGeometry args={[0.15, 0.4, 8]} />
        <meshStandardMaterial color="#ffb6c1" />
      </mesh>
      <mesh castShadow position={[0.2, 1.8, 0.6]}>
        <coneGeometry args={[0.15, 0.4, 8]} />
        <meshStandardMaterial color="#ffb6c1" />
      </mesh>

      <mesh castShadow position={[-0.25, 1.6, 0.8]}>
        <sphereGeometry args={[0.1, 16, 16]} />
        <meshStandardMaterial color="#000000" />
      </mesh>
      <mesh castShadow position={[0.25, 1.6, 0.8]}>
        <sphereGeometry args={[0.1, 16, 16]} />
        <meshStandardMaterial color="#000000" />
      </mesh>

      <mesh castShadow position={[0, 1.4, 0.8]}>
        <sphereGeometry args={[0.08, 16, 16]} />
        <meshStandardMaterial color="#ff69b4" />
      </mesh>

      <mesh castShadow position={[-0.35, 0.2, 0.4]}>
        <cylinderGeometry args={[0.12, 0.12, 0.8, 16]} />
        <meshStandardMaterial color={color} />
      </mesh>
      <mesh castShadow position={[0.35, 0.2, 0.4]}>
        <cylinderGeometry args={[0.12, 0.12, 0.8, 16]} />
        <meshStandardMaterial color={color} />
      </mesh>
      <mesh castShadow position={[-0.35, 0.2, -0.4]}>
        <cylinderGeometry args={[0.12, 0.12, 0.8, 16]} />
        <meshStandardMaterial color={color} />
      </mesh>
      <mesh castShadow position={[0.35, 0.2, -0.4]}>
        <cylinderGeometry args={[0.12, 0.12, 0.8, 16]} />
        <meshStandardMaterial color={color} />
      </mesh>

      <mesh castShadow position={[0, 1.2, -0.7]}>
        <cylinderGeometry args={[0.15, 0.08, 0.6, 16]} />
        <meshStandardMaterial color={color} />
      </mesh>

      <mesh castShadow position={[0, 0.8, -0.8]}>
        <sphereGeometry args={[0.3, 16, 16]} />
        <meshStandardMaterial color="#9370db" />
      </mesh>

      {hovered && (
        <mesh position={[0, 2.5, 0]}>
          <sphereGeometry args={[0.3, 16, 16]} />
          <meshBasicMaterial color="#ffff00" transparent opacity={0.6} />
        </mesh>
      )}
    </group>
  )
}

export default Pony
