import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Interests from './components/Interests';
import Projects from './components/Projects';
import Contact from './components/Contact';
import BackgroundEffect from './components/BackgroundEffect';

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'interests', 'projects', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element && scrollPosition >= element.offsetTop && scrollPosition < element.offsetTop + element.offsetHeight) {
          setActiveSection(section);
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="relative min-h-screen bg-[#0a0a0c] selection:bg-purple-500/30 selection:text-purple-200">
      <BackgroundEffect />
      <Navbar activeSection={activeSection} />
      
      <main className="relative z-10">
        <section id="home">
          <Hero />
        </section>
        
        <section id="about" className="py-24">
          <About />
        </section>

        <section id="interests" className="py-24 bg-black/20">
          <Interests />
        </section>
        
        <section id="projects" className="py-24">
          <Projects />
        </section>
        
        <section id="contact" className="py-24">
          <Contact />
        </section>
      </main>

      <footer className="py-12 border-t border-purple-900/30 text-center text-slate-500 text-sm">
        <p>© {new Date().getFullYear()} Marcial Jiménez. Built with React & Tailwind.</p>
        <p className="mt-2 mono opacity-50">01100101 01101110 01100101 01110010 01100111 01111001</p>
      </footer>
    </div>
  );
};

export default App;