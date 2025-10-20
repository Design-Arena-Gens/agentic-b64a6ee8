import Pony from './Pony'

interface PettingZooProps {
  onPetPony: (id: number) => void
  pettedPonies: Set<number>
}

const ponies = [
  { id: 1, position: [0, 0, 0] as [number, number, number], color: '#ff69b4' },
  { id: 2, position: [3, 0, 2] as [number, number, number], color: '#87ceeb' },
  { id: 3, position: [-3, 0, 2] as [number, number, number], color: '#98fb98' },
  { id: 4, position: [3, 0, -2] as [number, number, number], color: '#dda0dd' },
  { id: 5, position: [-3, 0, -2] as [number, number, number], color: '#f0e68c' },
  { id: 6, position: [0, 0, 4] as [number, number, number], color: '#ffa07a' },
  { id: 7, position: [0, 0, -4] as [number, number, number], color: '#e0b0ff' },
]

function PettingZoo({ onPetPony, pettedPonies }: PettingZooProps) {
  return (
    <>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[50, 50]} />
        <meshStandardMaterial color="#90ee90" />
      </mesh>

      <mesh position={[0, 0.05, 0]}>
        <cylinderGeometry args={[8, 8, 0.1, 32]} />
        <meshStandardMaterial color="#d2b48c" />
      </mesh>

      {Array.from({ length: 32 }).map((_, i) => {
        const angle = (i / 32) * Math.PI * 2
        const x = Math.cos(angle) * 8
        const z = Math.sin(angle) * 8
        return (
          <mesh key={i} position={[x, 0.5, z]} castShadow>
            <cylinderGeometry args={[0.1, 0.1, 1, 8]} />
            <meshStandardMaterial color="#8b4513" />
          </mesh>
        )
      })}

      {ponies.map((pony) => (
        <Pony
          key={pony.id}
          id={pony.id}
          position={pony.position}
          color={pony.color}
          onPet={onPetPony}
          isPetted={pettedPonies.has(pony.id)}
        />
      ))}
    </>
  )
}

export default PettingZoo
