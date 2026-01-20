import React from "react";
import ReactDOM from "react-dom/client";
import "../src/styles/App.css";
import "../src/styles/index.css";

import App from "./App";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import { lazy, Suspense, useState } from "react";
const Card = lazy(() => import("./components/Porgfolio/Card.jsx"));
const Scroll = lazy(() => import("./components/scroll/Scroll.jsx"));
const Test34 = lazy(() => import("./components/scroll/test.jsx"));

const Page404 = lazy(() => import("./components/Page404.jsx"));
ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Router>
      <Routes>
        <Route exact path="/" element={<App />} />
        <Route
          exact
          path="/process"
          element={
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
              <Scroll />
            </Suspense>
          }
        />
        <Route
          path="/portfolio"
          element={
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
              <Card />
            </Suspense>
          }
        />
        <Route
          path="/test34"
          element={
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
              <Test34 />
            </Suspense>
          }
        />
        <Route
          path="*"
          element={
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
              <Page404 />
            </Suspense>
          }
        />
      </Routes>
    </Router>
  </React.StrictMode>
);
