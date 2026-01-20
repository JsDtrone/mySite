import * as THREE from "three";
import React, { useEffect, useRef, useState } from "react";
import { useGLTF, useAnimations, PerspectiveCamera } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";

export default function Model({ scroll, ...props }) {
  const group = useRef();
  const { nodes, materials, animations } = useGLTF("/models/model.glb");

  const { actions } = useAnimations(animations, group);
  const [hovered, set] = useState();
  const extras = {
    receiveShadow: true,
    castShadow: true,
    "material-envMapIntensity": 0.2,
  };
  useEffect(() => void (actions["CameraAction.005"].play().paused = true), []);

  useFrame((state) => {
    actions["CameraAction.005"].time = THREE.MathUtils.lerp(
      actions["CameraAction.005"].time,
      actions["CameraAction.005"].getClip().duration * scroll.current,
      0.05
    );
    group.current.children[0].children.forEach((child, index) => {
      const et = state.clock.elapsedTime;
      //child.position.y = Math.sin((et + index * 2000) / 2) * 1
      // child.rotation.x = Math.sin((et + index * 2000) / 3) / 10
      // child.rotation.y = Math.cos((et + index * 2000) / 2) / 10
      // child.rotation.z = Math.sin((et + index * 2000) / 3) / 10
    });
  });

  return (
    <group ref={group} {...props} dispose={null}>
      <group
        onPointerOver={(e) => (e.stopPropagation(), set(e.object.name))}
        onPointerOut={(e) => (e.stopPropagation(), set(null))}
        position={[0.06, 4.04, 0.35]}
        scale={[0.25, 0.25, 0.25]}
      >
        <group position={[-20, -15, 25]} rotation={[Math.PI / 2, 0, 0]}>
          <mesh
            geometry={nodes.fs.children[0].geometry}
            material={nodes.fs.children[0].material}
            {...extras}
          ></mesh>
          <mesh
            geometry={nodes.fs.children[1].geometry}
            material={nodes.fs.children[1].material}
            {...extras}
          ></mesh>
          <mesh
            geometry={nodes.fs.children[2].geometry}
            material={nodes.fs.children[2].material}
            {...extras}
          ></mesh>
          <mesh
            geometry={nodes.fs.children[3].geometry}
            material={nodes.fs.children[3].material}
            {...extras}
          ></mesh>
          <mesh
            geometry={nodes.fs.children[4].geometry}
            material={nodes.fs.children[4].material}
            {...extras}
          ></mesh>
        </group>
        <group
          position={[45, -12, 16]}
          rotation={[Math.PI / 2.6, 0, Math.PI / 1.3]}
          scale={0.7}
        >
          <mesh
            geometry={nodes.sec.children[0].geometry}
            material={nodes.sec.children[0].material}
            {...extras}
          ></mesh>
          <mesh
            geometry={nodes.sec.children[1].geometry}
            material={nodes.sec.children[1].material}
            {...extras}
          ></mesh>
        </group>
        <group
          position={[45, 1, -7]}
          rotation={[Math.PI / 2, Math.PI / 6, Math.PI / 0.285]}
        >
          <mesh
            geometry={nodes.third.children[0].geometry}
            material={nodes.third.children[0].material}
            {...extras}
          ></mesh>
          <mesh
            geometry={nodes.third.children[1].geometry}
            material={nodes.third.children[1].material}
            {...extras}
          ></mesh>
          <mesh
            geometry={nodes.third.children[2].geometry}
            material={nodes.third.children[2].material}
            {...extras}
          ></mesh>
        </group>

        <group
          position={[34, 16, -24]}
          rotation={[Math.PI / 1.5, Math.PI / 6.9, Math.PI / 0.31]}
        >
          <mesh
            geometry={nodes.for.children[0].geometry}
            material={nodes.for.children[0].material}
            {...extras}
          ></mesh>
          <mesh
            geometry={nodes.for.children[1].geometry}
            material={nodes.for.children[1].material}
            {...extras}
          ></mesh>
        </group>

        <mesh
          position={[16, 20, -38]}
          rotation={[Math.PI / 1.6, 0, Math.PI / 1]}
          geometry={nodes.five.geometry}
          material={nodes.five.material}
          {...extras}
        ></mesh>
        <mesh
          position={[8, 20, -20]}
          rotation={[Math.PI / 1.6, 0, Math.PI / 1]}
          geometry={nodes.six.geometry}
          material={nodes.six.material}
          {...extras}
        ></mesh>
        <group
          scale={0.6}
          position={[-25, 52, 12]}
          rotation={[Math.PI / 2, 0, 1.5]}
        >
          <mesh
            geometry={nodes.seven.children[0].geometry}
            material={nodes.seven.children[0].material}
            {...extras}
          ></mesh>
          <mesh
            geometry={nodes.seven.children[1].geometry}
            material={nodes.seven.children[1].material}
            {...extras}
          ></mesh>
        </group>
      </group>
      <group
        name="Camera"
        position={[-1.78, 2.04, 23.58]}
        rotation={[1.62, 0.01, 0.11]}
      >
        <PerspectiveCamera
          makeDefault
          far={100}
          near={0.1}
          fov={28}
          rotation={[-Math.PI / 2, 0, 0]}
        >
          <directionalLight
            castShadow
            position={[10, 20, 15]}
            shadow-camera-right={8}
            shadow-camera-top={8}
            shadow-camera-left={-8}
            shadow-camera-bottom={-8}
            shadow-mapSize-width={1024}
            shadow-mapSize-height={1024}
            intensity={2}
            shadow-bias={-0.0001}
          />
        </PerspectiveCamera>
      </group>
    </group>
  );
}

useGLTF.preload("/models/model.glb");
