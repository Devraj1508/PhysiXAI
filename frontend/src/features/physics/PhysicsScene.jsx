
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Grid } from "@react-three/drei";
import { Physics, RigidBody } from "@react-three/rapier";

function FallingSphere() {
  return (
    <RigidBody
      position={[0, 4, 0]}
      colliders="ball"
      restitution={0.65}
      friction={0.5}
    >
      <mesh castShadow>
        <sphereGeometry args={[0.5, 32, 32]} />
        <meshStandardMaterial
          color="#54d6c5"
          metalness={0.2}
          roughness={0.3}
        />
      </mesh>
    </RigidBody>
  );
}

function Ground() {
  return (
    <RigidBody type="fixed" colliders="cuboid">
      <mesh position={[0, -0.1, 0]} receiveShadow>
        <boxGeometry args={[12, 0.2, 12]} />
        <meshStandardMaterial color="#26384c" />
      </mesh>
    </RigidBody>
  );
}

export default function PhysicsScene({ running, resetKey }) {
  return (
    <div className="physics-canvas">
      <Canvas shadows camera={{ position: [5, 5, 7], fov: 45 }}>
        <color attach="background" args={["#080d18"]} />

        <ambientLight intensity={0.7} />

        <directionalLight
          position={[5, 8, 5]}
          intensity={2}
          castShadow
        />

        <Grid
          infiniteGrid
          cellSize={1}
          sectionSize={5}
          fadeDistance={30}
          sectionColor="#244052"
          cellColor="#16283a"
        />

        <Physics
          key={resetKey}
          gravity={[0, -9.81, 0]}
          paused={!running}
        >
          <FallingSphere />
          <Ground />
        </Physics>

        <OrbitControls makeDefault />
      </Canvas>
    </div>
  );
}
