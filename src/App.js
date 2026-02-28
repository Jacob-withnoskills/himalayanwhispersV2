import './App.css';
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Helmet } from 'react-helmet';

import Contact from './components/ContactUs';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Packages from './components/Packages';
import About from './components/About';
import FAQ from './components/FAQ';
import NotFound from './components/NotFound';

function App() {
  return (
    <>
      {/* Global fallback SEO — overridden by per-page Helmet blocks */}
      <Helmet>
        <title>Bhutan Tour Packages 2026 | Government-Verified Travel – DrukQuest</title>
        <meta name="description" content="Book curated, government-verified Bhutan tour packages with DrukQuest. Packages from ₹50,000 for Indians and $1,000 for international travelers." />
        <meta name="robots" content="index, follow" />
        <meta property="og:site_name" content="DrukQuest" />
        <meta property="og:type" content="website" />
      </Helmet>

      <Router>
        <Navbar />
        <Routes>
          <Route path="/" element={<Hero />} />
          <Route path="/about" element={<About />} />
          <Route path="/packages" element={<Packages />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Router>
    </>
  );
}

export default App;