import { useRef, useState, useEffect } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Points, PointMaterial } from '@react-three/drei'
import * as THREE from 'three'

interface Beam {
  x: number;
  y: number;
  width: number;
  length: number;
  angle: number;
  speed: number;
  opacity: number;
  pulse: number;
  pulseSpeed: number;
  layer: number;
}

function createBeam(width: number, height: number, layer: number): Beam {
  const angle = -35 + Math.random() * 10;
  const baseSpeed = 0.2 + layer * 0.2;
  const baseOpacity = 0.08 + layer * 0.05;
  const baseWidth = 10 + layer * 5;
  return {
    x: Math.random() * width,
    y: Math.random() * height,
    width: baseWidth,
    length: height * 2.5,
    angle,
    speed: baseSpeed + Math.random() * 0.2,
    opacity: baseOpacity + Math.random() * 0.1,
    pulse: Math.random() * Math.PI * 2,
    pulseSpeed: 0.01 + Math.random() * 0.015,
    layer,
  };
}

// Particles component that responds to mouse and scroll
function Particles({ isLight }: { isLight: boolean }) {
  const ref = useRef<THREE.Points>(null)
  const [sphere] = useState(() => {
    const coords = new Float32Array(1500 * 3)
    for (let i = 0; i < 1500; i++) {
      // Create random points in a sphere shell
      const r = 10 + Math.random() * 40
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(Math.random() * 2 - 1)
      
      coords[i * 3] = r * Math.sin(phi) * Math.cos(theta)
      coords[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
      coords[i * 3 + 2] = r * Math.cos(phi)
    }
    return coords
  })

  // Slow rotation and mouse drift
  useFrame((state, delta) => {
    if (ref.current) {
      ref.current.rotation.x -= delta * 0.05
      ref.current.rotation.y -= delta * 0.03
      
      // Gentle drift on mouse position
      const targetX = state.pointer.x * 2
      const targetY = state.pointer.y * 2
      ref.current.position.x += (targetX - ref.current.position.x) * 0.05
      ref.current.position.y += (targetY - ref.current.position.y) * 0.05
    }
  })

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={sphere} stride={3} frustumCulled={false}>
        <PointMaterial
          transparent
          color={isLight ? "#b45309" : "#6366f1"}
          size={0.06}
          sizeAttenuation={true}
          depthWrite={false}
          opacity={isLight ? 0.35 : 0.6}
        />
      </Points>
    </group>
  )
}

// 3D Glass Objects Component
function FloatingShapes({ isLight }: { isLight: boolean }) {
  const groupRef = useRef<THREE.Group>(null)
  
  // Rotate and float elements
  useFrame((state) => {
    if (groupRef.current) {
      const time = state.clock.getElapsedTime()
      groupRef.current.children.forEach((mesh, index) => {
        // Different rotation and float speed for each mesh
        const offset = index * 2
        mesh.rotation.x = time * 0.15 + offset
        mesh.rotation.y = time * 0.1 + offset
        mesh.position.y = Math.sin(time * 0.5 + offset) * 0.4
      })

      // Global subtle mouse parallax
      const targetX = state.pointer.x * 1.5
      const targetY = state.pointer.y * 1.5
      groupRef.current.position.x += (targetX - groupRef.current.position.x) * 0.03
      groupRef.current.position.y += (targetY - groupRef.current.position.y) * 0.03
    }
  })

  return (
    <group ref={groupRef}>
      {/* Torus Knot Shape */}
      <mesh position={[-6, 2, -10]} scale={1.2}>
        <torusKnotGeometry args={[1, 0.3, 100, 16]} />
        <meshPhysicalMaterial
          color={isLight ? "#d97706" : "#a855f7"}
          roughness={0.1}
          metalness={0.1}
          transmission={0.8}
          thickness={1.5}
          ior={1.5}
          transparent
          opacity={0.4}
        />
      </mesh>

      {/* Sphere Shape */}
      <mesh position={[6, -3, -8]} scale={1.4}>
        <sphereGeometry args={[1, 32, 32]} />
        <meshPhysicalMaterial
          color={isLight ? "#b45309" : "#6366f1"}
          roughness={0.15}
          metalness={0.1}
          transmission={0.9}
          thickness={2.0}
          ior={1.5}
          transparent
          opacity={0.3}
        />
      </mesh>

      {/* Octahedron Shape */}
      <mesh position={[4, 3, -12]} scale={1.0}>
        <octahedronGeometry args={[1.5, 0]} />
        <meshPhysicalMaterial
          color={isLight ? "#f59e0b" : "#ec4899"}
          roughness={0.05}
          transmission={0.9}
          thickness={1.0}
          transparent
          opacity={0.5}
        />
      </mesh>
    </group>
  )
}

export default function InteractiveBackground() {
  const [webGLSupported, setWebGLSupported] = useState(true)
  const [mouse, setMouse] = useState({ x: 0, y: 0 })
  const [isLight, setIsLight] = useState(() => {
    if (typeof window !== 'undefined') {
      return document.documentElement.classList.contains('light')
    }
    return false
  })

  // References and configuration for the 2D canvas light beams animation
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const noiseRef = useRef<HTMLCanvasElement>(null);
  const beamsRef = useRef<Beam[]>([]);
  const animationFrameRef = useRef<number>(0);

  const LAYERS = 3;
  const BEAMS_PER_LAYER = 8;

  useEffect(() => {
    // Detect WebGL support
    try {
      const canvas = document.createElement('canvas')
      const support = !!(window.WebGLRenderingContext && (canvas.getContext('webgl') || canvas.getContext('experimental-webgl')))
      setWebGLSupported(support)
    } catch {
      setWebGLSupported(false)
    }

    // Capture mouse coordinate for the CSS Spotlight / gradient blur parallax
    const handleMouseMove = (e: MouseEvent) => {
      setMouse({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100,
      })
    }

    window.addEventListener('mousemove', handleMouseMove)

    // Mutation observer for theme class changes
    const observer = new MutationObserver(() => {
      setIsLight(document.documentElement.classList.contains('light'))
    })
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    })

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      observer.disconnect()
    }
  }, [])

  // Canvas green light beams loop
  useEffect(() => {
    const canvas = canvasRef.current;
    const noiseCanvas = noiseRef.current;
    if (!canvas || !noiseCanvas) return;
    const ctx = canvas.getContext("2d");
    const nCtx = noiseCanvas.getContext("2d");
    if (!ctx || !nCtx) return;

    const resizeCanvas = () => {
      const dpr = window.devicePixelRatio || 1;
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.scale(dpr, dpr);

      noiseCanvas.width = window.innerWidth * dpr;
      noiseCanvas.height = window.innerHeight * dpr;
      noiseCanvas.style.width = `${window.innerWidth}px`;
      noiseCanvas.style.height = `${window.innerHeight}px`;
      nCtx.setTransform(1, 0, 0, 1, 0, 0);
      nCtx.scale(dpr, dpr);

      beamsRef.current = [];
      for (let layer = 1; layer <= LAYERS; layer++) {
        for (let i = 0; i < BEAMS_PER_LAYER; i++) {
          beamsRef.current.push(createBeam(window.innerWidth, window.innerHeight, layer));
        }
      }
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    const generateNoise = () => {
      const imgData = nCtx.createImageData(noiseCanvas.width, noiseCanvas.height);
      for (let i = 0; i < imgData.data.length; i += 4) {
        const v = Math.random() * 255;
        imgData.data[i] = v;
        imgData.data[i + 1] = v;
        imgData.data[i + 2] = v;
        imgData.data[i + 3] = 12;
      }
      nCtx.putImageData(imgData, 0, 0);
    };

    const drawBeam = (beam: Beam) => {
      ctx.save();
      ctx.translate(beam.x, beam.y);
      ctx.rotate((beam.angle * Math.PI) / 180);

      const isLightMode = document.documentElement.classList.contains('light');
      const r1 = isLightMode ? 180 : 99;   // Warm sepia/bronze vs Indigo
      const g1 = isLightMode ? 83 : 102;
      const b1 = isLightMode ? 9 : 241;

      const r2 = isLightMode ? 217 : 139;  // Gold/Yellow vs Purple
      const g2 = isLightMode ? 119 : 92;
      const b2 = isLightMode ? 6 : 246;

      const pulsingOpacity = Math.min(1, beam.opacity * (0.8 + Math.sin(beam.pulse) * 0.4));
      const gradient = ctx.createLinearGradient(0, 0, 0, beam.length);
      gradient.addColorStop(0, `rgba(${r1},${g1},${b1},0)`);
      gradient.addColorStop(0.2, `rgba(${r1},${g1},${b1},${pulsingOpacity * 0.5})`);
      gradient.addColorStop(0.5, `rgba(${r2},${g2},${b2},${pulsingOpacity})`);
      gradient.addColorStop(0.8, `rgba(${r1},${g1},${b1},${pulsingOpacity * 0.5})`);
      gradient.addColorStop(1, `rgba(${r1},${g1},${b1},0)`);

      ctx.fillStyle = gradient;
      ctx.filter = `blur(${2 + beam.layer * 2}px)`;
      ctx.fillRect(-beam.width / 2, 0, beam.width, beam.length);
      ctx.restore();
    };

    const animate = () => {
      if (!canvas || !ctx) return;

      // We clear the canvas so the background elements/CSS highlights are visible
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      beamsRef.current.forEach((beam) => {
        beam.y -= beam.speed * (beam.layer / LAYERS + 0.5);
        beam.pulse += beam.pulseSpeed;
        if (beam.y + beam.length < -50) {
          beam.y = window.innerHeight + 50;
          beam.x = Math.random() * window.innerWidth;
        }
        drawBeam(beam);
      });

      generateNoise();
      animationFrameRef.current = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      cancelAnimationFrame(animationFrameRef.current);
    };
  }, []);

  return (
    <div className="fixed inset-0 w-full h-full -z-50 bg-bg-primary overflow-hidden pointer-events-none">
      {/* 2D Canvas for Green Light Beams Backdrop */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full z-0 opacity-60" />
      {/* 2D Canvas for Noise Backdrop */}
      <canvas ref={noiseRef} className="absolute inset-0 w-full h-full z-1 opacity-[0.06]" />

      {/* Background Interactive Glow Blobs (Always Visible for rich gradient backdrops) */}
      <div 
        className={`absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full blur-[120px] transition-all duration-1000 ease-out z-2
          ${isLight ? 'bg-amber-200/20 mix-blend-multiply' : 'bg-indigo-950/20 mix-blend-screen'}
        `}
        style={{
          transform: `translate3d(${(mouse.x - 50) * 0.2}px, ${(mouse.y - 50) * 0.2}px, 0)`
        }}
      />
      <div 
        className={`absolute bottom-[-10%] right-[-10%] w-[60vw] h-[60vw] rounded-full blur-[150px] transition-all duration-1000 ease-out z-2
          ${isLight ? 'bg-orange-200/10 mix-blend-multiply' : 'bg-purple-950/10 mix-blend-screen'}
        `}
        style={{
          transform: `translate3d(${(50 - mouse.x) * 0.25}px, ${(50 - mouse.y) * 0.25}px, 0)`
        }}
      />
      
      {/* Hover Spotlight follows mouse */}
      <div
        className="absolute inset-0 transition-opacity duration-300 opacity-40 z-3"
        style={{
          background: `radial-gradient(circle 400px at ${mouse.x}% ${mouse.y}%, rgba(${isLight ? '180,83,9' : '99,102,241'}, 0.04), transparent 80%)`
        }}
      />

      {/* Grid Pattern overlay for tech aesthetic */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--grid-color)_1px,transparent_1px),linear-gradient(to_bottom,var(--grid-color)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-80 z-4" />
 
       {/* WebGL Canvas */}
       {webGLSupported && (
         <div className="absolute inset-0 w-full h-full hidden lg:block opacity-60 z-5">
           <Canvas camera={{ position: [0, 0, 15], fov: 60 }} gl={{ antialias: true, alpha: true }}>
             <ambientLight intensity={1.5} />
             <pointLight position={[10, 10, 10]} intensity={2.0} color={isLight ? "#b45309" : "#6366f1"} />
             <pointLight position={[-10, -10, -10]} intensity={1.5} color={isLight ? "#f59e0b" : "#ec4899"} />
             <directionalLight position={[0, 5, 5]} intensity={1.0} />
             
             <Particles isLight={isLight} />
             <FloatingShapes isLight={isLight} />
           </Canvas>
         </div>
       )}
     </div>
   )
 }
