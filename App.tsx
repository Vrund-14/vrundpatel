import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import ViaRailCaseStudy from './pages/ViaRailCaseStudy';

const App: React.FC = () => {
  return (
    <Router>
      <div className="flex flex-col min-h-screen bg-neutral-50 text-neutral-900 font-sans">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/work/via-rail" element={<ViaRailCaseStudy />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
};

export default App;