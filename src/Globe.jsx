import { useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, Line, OrbitControls, Sphere, Stars, Torus } from "@react-three/drei";
import * as THREE from "three";

const NODE_COUNT = 18;
const TAU = Math.PI * 2;

function NetworkOrb() {
  const group = useRef();
  const pulse = useRef();

  useFrame((state, delta) => {
    if (!group.current) return;
    group.current.rotation.y += delta * 0.075;
    group.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.25) * 0.08 + 0.35;
    if (pulse.current) {
      const scale = 1 + Math.sin(state.clock.elapsedTime * 2.2) * 0.035;
      pulse.current.scale.setScalar(scale);
      pulse.current.material.opacity = 0.1 + (Math.sin(state.clock.elapsedTime * 2.2) + 1) * 0.035;
    }
  });

  const nodePositions = useMemo(() => Array.from({ length: 12 }, (_, i) => {
    const a = i * TAU / 12;
    return [Math.cos(a) * 1.2, Math.sin(a * 2) * 0.72, Math.sin(a) * 1.2];
  }), []);

  return (
    <Float speed={1.15} rotationIntensity={0.28} floatIntensity={0.5}>
      <group ref={group} rotation={[0.35, 0.2, 0]}>
        <Sphere args={[1.18, 64, 64]}>
          <meshStandardMaterial color="#0b3025" roughness={0.28} metalness={0.55} wireframe />
        </Sphere>
        <Sphere args={[1.12, 48, 48]}>
          <meshStandardMaterial color="#0b6b4c" roughness={0.32} metalness={0.7} transparent opacity={0.16} />
        </Sphere>
        <Sphere ref={pulse} args={[1.26, 32, 32]} scale={1.04}>
          <meshBasicMaterial color="#66ffd0" transparent opacity={0.13} wireframe />
        </Sphere>
        {[0, 1, 2, 3].map(n => (
          <Torus key={n} args={[1.34 + n * 0.12, n === 3 ? 0.003 : 0.006, 8, 120]} rotation={[n * 0.8, n * 0.55, n * 0.4]}>
            <meshBasicMaterial color={n % 2 ? "#b6ffe0" : "#20d99a"} transparent opacity={n === 3 ? 0.25 : 0.68} />
          </Torus>
        ))}
        {nodePositions.map((position, i) => (
          <group key={i} position={position}>
            <Sphere args={[i % 3 === 0 ? 0.055 : 0.035, 12, 12]}>
              <meshBasicMaterial color={i % 3 === 0 ? "#d6fff0" : "#8affce"} />
            </Sphere>
            <pointLight color="#45f8b0" intensity={i % 3 === 0 ? 0.7 : 0.18} distance={0.35} />
          </group>
        ))}
      </group>
    </Float>
  );
}

function NetworkLines() {
  const lines = useMemo(() => {
    const points = Array.from({ length: NODE_COUNT }, (_, i) => {
      const a = i * TAU / NODE_COUNT;
      const y = Math.sin(a * 2.4) * 1.1;
      const radius = 1.65 + Math.cos(a * 3) * 0.14;
      return new THREE.Vector3(Math.cos(a) * radius, y, Math.sin(a) * radius);
    });
    return points.map((point, i) => [point, points[(i + 1) % points.length]]);
  }, []);

  return (
    <group rotation={[0.2, 0.1, -0.1]}>
      {lines.map((points, i) => <Line key={i} points={points} color="#3ce5a4" transparent opacity={0.22} lineWidth={0.7} />)}
    </group>
  );
}

function OrbitingNodes() {
  const group = useRef();
  const nodes = useMemo(() => Array.from({ length: 18 }, (_, i) => ({
    angle: i * TAU / 18,
    radius: 1.72 + (i % 3) * 0.1,
    height: 0.35 + (i % 4) * 0.16,
    speed: 0.18 + (i % 5) * 0.025,
  })), []);

  useFrame((state) => {
    if (!group.current) return;
    const time = state.clock.elapsedTime;
    group.current.children.forEach((node, i) => {
      const item = nodes[i];
      const angle = item.angle + time * item.speed;
      node.position.set(
        Math.cos(angle) * item.radius,
        Math.sin(angle * 1.8) * item.height,
        Math.sin(angle) * item.radius,
      );
      const pulse = 0.75 + Math.sin(time * 3 + i) * 0.22;
      node.scale.setScalar(pulse);
    });
  });

  return (
    <group ref={group}>
      {nodes.map((_, i) => (
        <group key={i}>
          <Sphere args={[i % 4 === 0 ? 0.045 : 0.025, 8, 8]}>
            <meshBasicMaterial color={i % 4 === 0 ? "#d8fff1" : "#42edaa"} />
          </Sphere>
          {i % 4 === 0 && <pointLight color="#40eaaa" intensity={0.35} distance={0.6} />}
        </group>
      ))}
    </group>
  );
}

function DataPackets() {
  const group = useRef();
  const packets = useMemo(() => Array.from({ length: 4 }, (_, i) => ({ offset: i * TAU / 4, radius: 1.62 + i * 0.07 })), []);

  useFrame((state) => {
    const time = state.clock.elapsedTime;
    group.current?.children.forEach((packet, i) => {
      const data = packets[i];
      const angle = data.offset + time * (0.42 + i * 0.05);
      packet.position.set(Math.cos(angle) * data.radius, Math.sin(angle * 2) * 0.55, Math.sin(angle) * data.radius);
      packet.rotation.y = -angle;
    });
  });

  return (
    <group ref={group} rotation={[0.18, 0.12, 0]}>
      {packets.map((_, i) => (
        <mesh key={i}>
          <sphereGeometry args={[i === 0 ? 0.045 : 0.03, 10, 10]} />
          <meshBasicMaterial color="#f0fff9" />
        </mesh>
      ))}
    </group>
  );
}

function HoloPanel({ position, rotation, scale = 1, delay = 0 }) {
  const ref = useRef();
  useFrame((state) => {
    if (!ref.current) return;
    const time = state.clock.elapsedTime + delay;
    ref.current.position.y = position[1] + Math.sin(time * 0.8) * 0.08;
    ref.current.rotation.z = rotation[2] + Math.sin(time * 0.6) * 0.025;
  });

  const width = 0.72 * scale;
  const height = 0.48 * scale;
  const outline = [[-width / 2, -height / 2, 0.012], [width / 2, -height / 2, 0.012], [width / 2, height / 2, 0.012], [-width / 2, height / 2, 0.012], [-width / 2, -height / 2, 0.012]];

  return (
    <group ref={ref} position={position} rotation={rotation}>
      <mesh>
        <planeGeometry args={[width, height]} />
        <meshBasicMaterial color="#63d9bd" transparent opacity={0.075} side={THREE.DoubleSide} />
      </mesh>
      <Line points={outline} color="#b0ffe7" transparent opacity={0.52} lineWidth={0.7} />
      <Line points={[[0, 0, 0.014], [width * 0.34, 0, 0.014]]} color="#57efb5" transparent opacity={0.65} lineWidth={2} />
      <Line points={[[-width * 0.34, height * 0.2, 0.014], [width * 0.24, height * 0.2, 0.014]]} color="#d6fff1" transparent opacity={0.45} lineWidth={1} />
      <Line points={[[-width * 0.34, -height * 0.2, 0.014], [width * 0.05, -height * 0.2, 0.014]]} color="#57efb5" transparent opacity={0.45} lineWidth={1} />
    </group>
  );
}

function InteractiveParticleField() {
  const group = useRef();
  const points = useRef();
  const { pointer } = useThree();
  const particleData = useMemo(() => {
    const positions = new Float32Array(180 * 3);
    const phases = new Float32Array(180);
    for (let i = 0; i < 180; i += 1) {
      const radius = 2.2 + Math.random() * 1.65;
      const angle = Math.random() * TAU;
      positions[i * 3] = Math.cos(angle) * radius;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 3.3;
      positions[i * 3 + 2] = Math.sin(angle) * radius - 0.5;
      phases[i] = Math.random() * TAU;
    }
    return { positions, phases };
  }, []);

  useFrame((state, delta) => {
    if (!group.current || !points.current) return;
    const time = state.clock.elapsedTime;
    group.current.rotation.y += delta * 0.018;
    group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, pointer.y * 0.08, 0.035);
    group.current.position.x = THREE.MathUtils.lerp(group.current.position.x, pointer.x * 0.18, 0.035);
    group.current.position.y = THREE.MathUtils.lerp(group.current.position.y, pointer.y * 0.12, 0.035);
    const array = points.current.geometry.attributes.position.array;
    for (let i = 0; i < particleData.phases.length; i += 1) {
      array[i * 3 + 1] += Math.sin(time * 0.45 + particleData.phases[i]) * 0.0007;
      if (array[i * 3 + 1] > 1.7) array[i * 3 + 1] = -1.7;
    }
    points.current.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <group ref={group}>
      <points ref={points}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" count={particleData.positions.length / 3} array={particleData.positions} itemSize={3} />
        </bufferGeometry>
        <pointsMaterial color="#8affce" size={0.025} sizeAttenuation transparent opacity={0.72} depthWrite={false} />
      </points>
    </group>
  );
}

function Scene() {
  return (
    <>
      <ambientLight intensity={1.2} />
      <pointLight position={[3, 3, 3]} intensity={28} color="#4cffb4" />
      <pointLight position={[-3, -2, 2]} intensity={12} color="#167a58" />
      <Stars radius={70} depth={35} count={900} factor={2.2} saturation={0} fade speed={0.45} />
      <InteractiveParticleField />
      <NetworkLines />
      <OrbitingNodes />
      <DataPackets />
      <NetworkOrb />
      <HoloPanel position={[-1.48, 0.72, -0.15]} rotation={[0.1, 0.25, -0.18]} scale={1.05} delay={0.4} />
      <HoloPanel position={[1.42, 0.62, -0.25]} rotation={[-0.08, -0.22, 0.2]} scale={0.9} delay={1.3} />
      <HoloPanel position={[1.35, -0.78, -0.12]} rotation={[0.12, -0.25, -0.12]} scale={0.82} delay={2.1} />
      <HoloPanel position={[-1.35, -0.86, -0.1]} rotation={[-0.12, 0.2, 0.15]} scale={0.75} delay={2.8} />
    </>
  );
}

export default function Globe() {
  return (
    <div className="globe-canvas">
      <Canvas camera={{ position: [0, 0, 4.7], fov: 42 }} dpr={[1, 1.6]}>
        <Scene />
        <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.45} enableDamping dampingFactor={0.04} />
      </Canvas>
    </div>
  );
}
