import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import DetailScreen from "./components/DetailScreen";
import HomeScreen from "./components/HomeScreen";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomeScreen />} />
        <Route path="/product/:id" element={<DetailScreen />} />
      </Routes>
    </Router>
  );
}

export default App;
