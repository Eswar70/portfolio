import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FaBars, FaGithub, FaLinkedin, FaTimes } from 'react-icons/fa';
import { SiGmail } from 'react-icons/si';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className="fixed inset-x-0 top-0 z-50 px-3 py-3 md:px-6">
      <div className={`container-shell rounded-[28px] border transition-all duration-300 ${scrolled ? 'border-slate-200/80 bg-white/86 shadow-[0_18px_50px_rgba(15,23,42,0.08)] backdrop-blur-xl' : 'border-transparent bg-white/60 backdrop-blur-md'}`}>
      <div className="flex items-center justify-between px-4 py-3 md:px-6">
        <motion.a initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} href="#home" className="font-['Sora'] text-lg font-extrabold tracking-[-0.08em] text-slate-950 md:text-xl">
          Eswar<span className="text-primary">.</span>
        </motion.a>

        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-semibold text-slate-600 transition-colors duration-300 hover:text-primary"
            >
              {link.name}
            </a>
          ))}
          <div className="flex items-center gap-3 border-l border-slate-200 pl-6">
            <a href="https://github.com/Eswar70" target="_blank" rel="noreferrer" className="social-button" title="GitHub"><FaGithub /></a>
            <a href="https://www.linkedin.com/in/eswar-reddy-narreddy" target="_blank" rel="noreferrer" className="social-button" title="LinkedIn"><FaLinkedin /></a>
            <a href="mailto:neswar7013@gmail.com" className="social-button" title="Gmail"><SiGmail /></a>
          </div>
        </div>

        <button type="button" aria-label="Toggle navigation" className="inline-flex md:!hidden social-button" onClick={() => setIsOpen((open) => !open)}>
          {isOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="container-shell mt-2 overflow-hidden rounded-[28px] border border-slate-200/80 bg-white/92 shadow-[0_18px_50px_rgba(15,23,42,0.08)] backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col gap-2 px-4 py-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="rounded-2xl px-4 py-3 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 hover:text-primary"
                >
                  {link.name}
                </a>
              ))}
              <div className="mt-2 flex items-center justify-center gap-3 border-t border-slate-200 pt-4">
                <a href="https://github.com/Eswar70" target="_blank" rel="noreferrer" className="social-button"><FaGithub /></a>
                <a href="https://www.linkedin.com/in/eswar-reddy-narreddy" target="_blank" rel="noreferrer" className="social-button"><FaLinkedin /></a>
                <a href="mailto:neswar7013@gmail.com" className="social-button"><SiGmail /></a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
