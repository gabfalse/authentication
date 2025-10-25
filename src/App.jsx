import React from "react";
import HomePage from "./Pages/HomePages";
import { Route, Routes } from "react-router-dom";
import LandingPage from "./Pages/LandingPages";
import LoginPage from "./Pages/LoginPages";
import RegisterPage from "./Pages/RegisterPages";

function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/home" element={<HomePage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
    </Routes>
  );
}

export default App;
