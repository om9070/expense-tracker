import React, { Suspense, lazy } from "react";
import "./App.css";
const Home = lazy(() => import("./page/Home"));


function App() {
  return (
    <>
    <Suspense fallback={<div>Loading...</div>}>
      <Home />
    </Suspense>
    </>
  );
}

export default App;
