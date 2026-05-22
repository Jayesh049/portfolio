import React ,{ Suspense , useEffect , useState } from 'react'
import { Canvas } from '@react-three/fiber';
import { OrbitControls , Preload , useGLTF } from '@react-three/drei';


import CanvasLoader from '../Loader';

const Computers = ({ isMobile }) => {
  const computer = useGLTF("./desktop_pc/scene.gltf");
  return (
    <group>
      <hemisphereLight intensity={0.2} groundColor="#0a0a12" />
      <spotLight
        position={[-24, 52, 12]}
        angle={0.14}
        penumbra={1}
        intensity={1.15}
        castShadow
        shadow-mapSize={1024}
      />
      <pointLight position={[10, 10, 10]} intensity={0.85} color="#c4b5fd" />
      <pointLight position={[-10, -10, -10]} intensity={0.35} />
      <primitive
        object={computer.scene}
        scale={isMobile ? 0.95 : 1.22}
        position={isMobile ? [0, -3.05, -2.05] : [0, -3.35, -1.15]}
        rotation={[-0.01, -0.2, -0.1]}
      />
    </group>
  );
};

const ComputersCanvas = () => {

    const [isMobile, setIsMobile] = useState(false);

    // useEffect mediaQuery
    useEffect(() => {

      const mediaQuery = window.matchMedia("(max-width: 500px)");

      // set the initial value of the 'isMobile' state variable
      setIsMobile(mediaQuery.matches);

      /* define a callback function to handle
      changes to the media query */
      const handleMediaQueryChange= (event) => {
        setIsMobile(event.matches);
      }
      /* add the callback function as a listener 
      for changes to the media query */
      mediaQuery.addEventListener('change',
        handleMediaQueryChange);
      // remove the listener when the component is unmounted
        return () => {
          mediaQuery.removeEventListener('change',handleMediaQueryChange);
        };
  },[]);
    



  return (
    <Canvas
      className="h-full w-full !min-h-[280px]"
      frameloop="always"
      shadows
      dpr={[1, 1.5]}
      camera={{ position: [15, 3.2, 5.2], fov: 30, near: 0.1, far: 200 }}
      gl={{
        preserveDrawingBuffer: false,
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      }}
    >
      <Suspense fallback={<CanvasLoader />}>
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate
          autoRotateSpeed={0.45}
          maxPolarAngle={Math.PI / 2}
          minPolarAngle={Math.PI / 2}
        />
        <Computers isMobile={isMobile} />
      </Suspense>

      <Preload all />
    </Canvas>
  );
};
export default ComputersCanvas;