import { lazy, Suspense, useState } from "react";

import "../src/styles/App.css";

const Business = lazy(() => import("./components/Buisness"));
const VolumSite = lazy(() => import("./components/VolumSite"));
const Services = lazy(() => import("./components/Services"));
const Benefits = lazy(() => import("./components/Benefits"));
const Text3dWeb = lazy(() => import("./components/3dweb/Text3dWeb"));

const Process = lazy(() => import("./components/Process"));
const Foter = lazy(() => import("./components/Foter"));

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <Suspense
        fallback={
          <div className=" bod flex justify-center items-center">
            <div className="containerr">
              <div className="blockk" />
              <div className="blockk" />
              <div className="blockk" />
              <div className="blockk" />
              <div className="blockk" />
              <div className="blockk" />
              <div className="blockk" />
              <div className="blockk" />
              <div className="blockk" />
              <div className="blockk" />
              <div className="blockk" />
              <div className="blockk" />
              <div className="blockk" />
              <div className="blockk" />
              <div className="blockk" />
              <div className="blockk" />
            </div>
          </div>
        }
      >
        <Business />
      </Suspense>

      <Suspense
        fallback={
          <div className=" bod flex justify-center items-center">
            <div className="containerr">
              <div className="blockk" />
              <div className="blockk" />
              <div className="blockk" />
              <div className="blockk" />
              <div className="blockk" />
              <div className="blockk" />
              <div className="blockk" />
              <div className="blockk" />
              <div className="blockk" />
              <div className="blockk" />
              <div className="blockk" />
              <div className="blockk" />
              <div className="blockk" />
              <div className="blockk" />
              <div className="blockk" />
              <div className="blockk" />
            </div>
          </div>
        }
      >
        <Text3dWeb />
      </Suspense>
      <Suspense
        fallback={
          <div className=" bod flex justify-center items-center">
            <div className="containerr">
              <div className="blockk" />
              <div className="blockk" />
              <div className="blockk" />
              <div className="blockk" />
              <div className="blockk" />
              <div className="blockk" />
              <div className="blockk" />
              <div className="blockk" />
              <div className="blockk" />
              <div className="blockk" />
              <div className="blockk" />
              <div className="blockk" />
              <div className="blockk" />
              <div className="blockk" />
              <div className="blockk" />
              <div className="blockk" />
            </div>
          </div>
        }
      ></Suspense>
      <Suspense
        fallback={
          <div className=" bod flex justify-center items-center">
            <div className="containerr">
              <div className="blockk" />
              <div className="blockk" />
              <div className="blockk" />
              <div className="blockk" />
              <div className="blockk" />
              <div className="blockk" />
              <div className="blockk" />
              <div className="blockk" />
              <div className="blockk" />
              <div className="blockk" />
              <div className="blockk" />
              <div className="blockk" />
              <div className="blockk" />
              <div className="blockk" />
              <div className="blockk" />
              <div className="blockk" />
            </div>
          </div>
        }
      >
        <Process />
      </Suspense>
      <Suspense
        fallback={
          <div className=" bod flex justify-center items-center">
            <div className="containerr">
              <div className="blockk" />
              <div className="blockk" />
              <div className="blockk" />
              <div className="blockk" />
              <div className="blockk" />
              <div className="blockk" />
              <div className="blockk" />
              <div className="blockk" />
              <div className="blockk" />
              <div className="blockk" />
              <div className="blockk" />
              <div className="blockk" />
              <div className="blockk" />
              <div className="blockk" />
              <div className="blockk" />
              <div className="blockk" />
            </div>
          </div>
        }
      >
        <Services />
      </Suspense>
      <Suspense
        fallback={
          <div className=" bod flex justify-center items-center">
            <div className="containerr">
              <div className="blockk" />
              <div className="blockk" />
              <div className="blockk" />
              <div className="blockk" />
              <div className="blockk" />
              <div className="blockk" />
              <div className="blockk" />
              <div className="blockk" />
              <div className="blockk" />
              <div className="blockk" />
              <div className="blockk" />
              <div className="blockk" />
              <div className="blockk" />
              <div className="blockk" />
              <div className="blockk" />
              <div className="blockk" />
            </div>
          </div>
        }
      >
        <VolumSite />
      </Suspense>
      <Suspense
        fallback={
          <div className=" bod flex justify-center items-center">
            <div className="containerr">
              <div className="blockk" />
              <div className="blockk" />
              <div className="blockk" />
              <div className="blockk" />
              <div className="blockk" />
              <div className="blockk" />
              <div className="blockk" />
              <div className="blockk" />
              <div className="blockk" />
              <div className="blockk" />
              <div className="blockk" />
              <div className="blockk" />
              <div className="blockk" />
              <div className="blockk" />
              <div className="blockk" />
              <div className="blockk" />
            </div>
          </div>
        }
      >
        <Foter />
      </Suspense>
    </>
  );
}

export default App;
