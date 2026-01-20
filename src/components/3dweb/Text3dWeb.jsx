import { Canvas } from "@react-three/fiber";
import { Center, Text3D, OrbitControls } from "@react-three/drei";

function Text({
  children,
  config,
  font = "/Inter_Medium_Regular.json",
  ...props
}) {
  return (
    <>
      <group>
        <Center scale={[0.8, 1, 1]} front top {...props}>
          <Text3D
            bevelEnabled
            font={font}
            curveSegments={32}
            scale={5}
            height={0.2}
            letterSpacing={0.03}
            bevelSize={0.045}
            bevelThickness={0.02}
          >
            {children}
            <meshNormalMaterial />
          </Text3D>
        </Center>
      </group>
    </>
  );
}

export default function Text3dWeb() {
  const displayWidth = window.innerWidth;
  let wd = 55;
  if (displayWidth < 1200) {
    wd = 50;
  }
  if (displayWidth < 1000) {
    wd = displayWidth / 21;
  }

  return (
    <Canvas
      className=" hgtext bg-white-me"
      shadows
      orthographic
      camera={{ position: [10, 20, 20], zoom: wd }}
      gl={{ preserveDrawingBuffer: true }}
    >
      <color attach="background" args={["#18181B"]} />

      <Text rotation={[-Math.PI / 2, 0, 0.25]} position={[0.7, -1, 2.25]}>
        3dweb
      </Text>

      <OrbitControls
        autoRotate={true}
        autoRotateSpeed={-0.1}
        zoomSpeed={0.25}
        minZoom={wd}
        maxZoom={100}
        enablePan={false}
        dampingFactor={0.05}
        minPolarAngle={Math.PI / 3.5}
        maxPolarAngle={Math.PI / 4}
      />
    </Canvas>
  );
}
