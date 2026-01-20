import React from "react";

function Test34() {
  return (
    <div className="flex ">
      <div className="absolute h-screen w-screen bg-green-600 opacity-50 "></div>
      <div className="absolute  w-screen  opacity-50  h-screen overflow-y-scroll ">
        <div className="h-screen bg-red-100"></div>
        <div className="h-screen bg-red-200"></div>
        <div className="h-screen bg-red-300"></div>
        <div className="h-screen bg-red-600"></div>
      </div>
    </div>
  );
}

export default Test34;
