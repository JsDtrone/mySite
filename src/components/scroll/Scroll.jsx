import React, { Suspense, useRef } from "react";
import { Canvas } from "@react-three/fiber";
import { Environment } from "@react-three/drei";
import Model from "./Model";
import Overlay from "./Overlay";

export default function Scroll() {
  const overlay = useRef();
  const caption = useRef();
  const scroll = useRef(0);
  return (
    <>
      <Canvas
        shadows
        eventSource={document.getElementById("root")}
        eventPrefix="client"
        className="wh100"
      >
        <ambientLight intensity={1} />
        <Suspense fallback={null}>
          <Model className="wh100" scroll={scroll} />
          <Environment preset="city" />
        </Suspense>
      </Canvas>
      <Overlay ref={overlay} caption={caption} scroll={scroll} />
    </>
  );
}
