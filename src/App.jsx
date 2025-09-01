import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import FloatingHearts from './components/FloatingHearts';
import Home from './pages/Home';
import Gallery from './pages/Gallery';
import Memories from './pages/Memories';
import Wishes from './pages/Wishes';
import Surprise from './pages/Surprise';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-pink-100 via-purple-50 to-indigo-100">
        <FloatingHearts />
        <Navbar />
        <main className="relative z-20">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/memories" element={<Memories />} />
            <Route path="/wishes" element={<Wishes />} />
            <Route path="/surprise" element={<Surprise />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;