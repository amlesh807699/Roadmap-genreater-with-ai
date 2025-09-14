import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Register from './pages/Register'; 
import Otp from './pages/Otp';
import Login from './pages/Login';
import Roadmap from './pages/Roadmap';
import All from './pages/All';
import Navbar from './components/Navbar';
import Home from './pages/home';
import "./App.css"
const App = () => {
  return (
    <Router>
      <Navbar />  {/* ✅ Navbar always visible */}
      <Routes>
        <Route path="/" element={<Home></Home>} /> 
        <Route path="/register" element={<Register />} />
        <Route path="/otp" element={<Otp />} />
        <Route path="/login" element={<Login />} />  
        <Route path="/road" element={<Roadmap />} />
        <Route path="/all" element={<All />} />
      </Routes>
    </Router>
  );
};

export default App;
