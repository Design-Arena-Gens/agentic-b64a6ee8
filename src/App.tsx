import { Canvas } from '@react-three/fiber'
import { OrbitControls, Sky, Environment } from '@react-three/drei'
import { Suspense, useState } from 'react'
import PettingZoo from './components/PettingZoo'
import UI from './components/UI'

function App() {
  const [pettedPonies, setPettedPonies] = useState<Set<number>>(new Set())

  const handlePetPony = (id: number) => {
    setPettedPonies(prev => new Set(prev).add(id))
  }

  return (
    <div style={{ width: '100vw', height: '100vh', position: 'relative' }}>
      <Canvas
        camera={{ position: [0, 5, 15], fov: 60 }}
        shadows
      >
        <Suspense fallback={null}>
          <Sky sunPosition={[100, 20, 100]} />
          <Environment preset="sunset" />
          <ambientLight intensity={0.5} />
          <directionalLight
            position={[10, 10, 5]}
            intensity={1}
            castShadow
            shadow-mapSize={[1024, 1024]}
          />
          <PettingZoo onPetPony={handlePetPony} pettedPonies={pettedPonies} />
          <OrbitControls
            enablePan={true}
            enableZoom={true}
            enableRotate={true}
            minDistance={5}
            maxDistance={30}
            maxPolarAngle={Math.PI / 2}
          />
        </Suspense>
      </Canvas>
      <UI pettedCount={pettedPonies.size} />
    </div>
  )
}

export default App
