import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './components/Home';
import About from './components/About';
import Todos from './components/Todos';
import NotFound from './components/NotFound';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      {/* Navbar should remain visible across all pages */}
      <Navbar />
      
      <Routes>
        {/* Route Definitions */}
        <Route path="/home" element={<Home />} />
        <Route path="/aboutus" element={<About />} />
        <Route path="/todos" element={<Todos />} />
        
        {/* Optional: Redirect root "/" to "/home" for better UX */}
        <Route path="/" element={<Navigate to="/home" />} />

        {/* 404 Route - Matches any URL not defined above */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;