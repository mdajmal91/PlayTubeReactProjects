// src/App.jsx

import React from "react";

import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import Home from "./pages/Home";
import Video from "./pages/Video";

import MobileBottomNav from "./components/MobileBottomNav";

function App() {

  return (

    <BrowserRouter>

      <Routes>

        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/video/:id"
          element={<Video />}
        />

      </Routes>



      <MobileBottomNav />

    </BrowserRouter>

  );
}

export default App;