import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';
import * as random from 'maath/random/dist/maath-random.cjs';

function Stars(props: any) {
  const ref = useRef<any>();
  const [sphere] = useMemo(() => {
    const f32 = random.inSphere(new Float32Array(5000), { radius: 1.5 });
    // Verify we have valid numbers
    for (let i = 0; i < f32.length; i++) {
      if (isNaN(f32[i])) f32[i] = 0;
    }
    return [f32];
  }, []);

  useFrame((state, delta) => {
    if (ref.current) {
      ref.current.rotation.x -= delta / 10;
      ref.current.rotation.y -= delta / 15;
    }
  });

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={sphere} stride={3} frustumCulled={false} {...props}>
        <PointMaterial
          transparent
          color="#64ffda"
          size={0.002}
          sizeAttenuation={true}
          depthWrite={false}
        />
      </Points>
    </group>
  );
}

export function ParticleBackground() {
  return (
    <div className="fixed inset-0 z-0 bg-[#0a192f]">
      <Canvas camera={{ position: [0, 0, 1] }}>
        <Stars />
      </Canvas>
    </div>
  );
}
