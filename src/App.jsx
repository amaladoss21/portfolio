import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-darkBg text-gray-200 font-sans selection:bg-accentViolet/30 selection:text-white overflow-x-hidden">
      {/* Dynamic Background Accents */}
      <div className="absolute top-0 left-0 right-0 h-[800px] pointer-events-none overflow-hidden z-0">
        <div className="absolute top-[-200px] left-[10%] w-[600px] h-[600px] rounded-full glow-spot-violet opacity-40"></div>
        <div className="absolute top-[100px] right-[5%] w-[500px] h-[500px] rounded-full glow-spot-emerald opacity-30"></div>
      </div>
      
      {/* Page Header */}
      <Navbar />

      {/* Main Sections */}
      <main className="relative z-10">
        <Hero />
        <About />
        <Projects />
        <Experience />
        <Certifications />
        <Contact />
      </main>

      {/* Page Footer */}
      <Footer />
    </div>
  );
}

export default App;
