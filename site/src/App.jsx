import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import FamilyDetail from './pages/FamilyDetail';
import './index.css';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/familia/:id" element={<FamilyDetail />} />
      </Routes>
    </Router>
  );
}

export default App;
