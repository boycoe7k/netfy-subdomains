import { Canvas } from "@react-three/fiber";
import { Float, OrbitControls, Sphere, Stars, Torus } from "@react-three/drei";

function NetworkOrb() {
  return <Float speed={1.15} rotationIntensity={0.28} floatIntensity={0.5}>
    <group rotation={[0.35, 0.2, 0]}>
      <Sphere args={[1.18, 64, 64]}>
        <meshStandardMaterial color="#0b3025" roughness={0.28} metalness={0.55} wireframe />
      </Sphere>
      <Sphere args={[1.12, 48, 48]}>
        <meshStandardMaterial color="#0b6b4c" roughness={0.32} metalness={0.7} transparent opacity={0.16} />
      </Sphere>
      {[0, 1, 2].map(n => <Torus key={n} args={[1.34 + n * 0.12, 0.006, 8, 120]} rotation={[n * 0.8, n * 0.55, n * 0.4]}>
        <meshBasicMaterial color={n === 1 ? "#b6ffe0" : "#20d99a"} transparent opacity={0.68} />
      </Torus>)}
      {Array.from({length:12}).map((_,i) => {
        const a = i * Math.PI / 6;
        return <mesh key={i} position={[Math.cos(a)*1.2, Math.sin(a*2)*0.72, Math.sin(a)*1.2]}>
          <sphereGeometry args={[0.035,16,16]} /><meshBasicMaterial color="#8affce" />
        </mesh>;
      })}
    </group>
  </Float>;
}
export default function Globe() {
  return <div className="globe-canvas"><Canvas camera={{position:[0,0,4.5],fov:42}} dpr={[1,1.6]}>
    <ambientLight intensity={1.2} />
    <pointLight position={[3,3,3]} intensity={28} color="#4cffb4" />
    <pointLight position={[-3,-2,2]} intensity={12} color="#167a58" />
    <Stars radius={70} depth={35} count={900} factor={2.2} saturation={0} fade speed={0.45} />
    <NetworkOrb />
    <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.45} />
  </Canvas></div>;
}
