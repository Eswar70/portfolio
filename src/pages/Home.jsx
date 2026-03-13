import React from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import About from '../components/About';
import Skills from '../components/Skills';
import Projects from '../components/Projects';
import Education from '../components/Education';
import Contact from '../components/Contact';
import Footer from '../components/Footer';

const Home = () => {
  return (
    <div className="app-shell">
      <div className="decor-orb left-[-7rem] top-[8rem] h-56 w-56 bg-primary/20" />
      <div className="decor-orb right-[-5rem] top-[24rem] h-64 w-64 bg-secondary/15" />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default Home;
