import './App.css';
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Helmet } from "react-helmet";

import Contact from './components/ContactUs';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Packages from './components/Packages';
import About from './components/About';
import FAQ from './components/FAQ';

function App() {
  return (
    <>
      <Helmet>
        {/* Basic SEO */}
        <title>Cheap Bhutan Tour Packages 2026 | Govt Verified Travel – DrukQuest</title>
        <meta 
          name="description" 
          content="Government-verified Bhutan travel packages with DrukQuest. Affordable, trusted and curated Bhutan tours from India and worldwide. Book your Bhutan adventure today." 
        />
        <meta name="robots" content="index, follow" />

        {/* Canonical */}
        <link rel="canonical" href="https://drukquest.com/" />

        {/* Open Graph */}
        <meta property="og:title" content="Cheap Bhutan Tour Packages 2026 | DrukQuest" />
        <meta property="og:description" content="Explore Bhutan with trusted, affordable and government-verified tour packages." />
        <meta property="og:image" content="https://drukquest.com/og-image.jpg" />
        <meta property="og:url" content="https://drukquest.com/" />
        <meta property="og:type" content="website" />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Cheap Bhutan Tour Packages 2026 | DrukQuest" />
        <meta name="twitter:description" content="Affordable and official Bhutan travel packages with DrukQuest." />
        <meta name="twitter:image" content="https://drukquest.com/twitter-image.jpg" />

        {/* Google AdSense (correct placement) */}
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-6221994646684060"
          crossOrigin="anonymous"
        />
      </Helmet>

      <Router>
        <Navbar />
        <Routes>
          <Route path="/" element={<Hero />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/about" element={<About />} />
          <Route path="/packages" element={<Packages />} />
          <Route path="/faq" element={<FAQ />} />
        </Routes>
      </Router>
    </>
  );
}

export default App;