import React from 'react';
import { FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa';
import { SiGmail } from 'react-icons/si';

const Footer = () => {
  return (
    <footer className="border-t border-white/5 pt-20 pb-10 bg-black/30 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-10">
          <div className="text-center md:text-left flex flex-col items-center md:items-start">
            <h2 className="text-2xl font-bold neon-text mb-4 tracking-tighter text-center md:text-left">ERN</h2>
            <p className="text-gray-500 max-w-sm italic text-center md:text-left">
              Merging Electrical Engineering logic with Modern AI Web Solutions. Let's engineer the future together.
            </p>
          </div>

          <div className="flex flex-col items-center md:items-end gap-6">
            <div className="flex gap-6 text-2xl">
              <a href="https://github.com/Eswar70" target="_blank" rel="noreferrer" className="hover:text-primary transition-colors"><FaGithub /></a>
              <a href="https://www.linkedin.com/in/eswar-reddy-narreddy" target="_blank" rel="noreferrer" className="hover:text-primary transition-colors"><FaLinkedin /></a>
              <a href="mailto:neswar7013@gmail.com" className="hover:text-primary transition-colors"><SiGmail /></a>
            </div>
            <div className="flex gap-6 text-sm text-gray-400 uppercase tracking-widest font-bold">
              <a href="#about" className="hover:text-white transition-colors">About</a>
              <a href="#projects" className="hover:text-white transition-colors">Projects</a>
              <a href="#contact" className="hover:text-white transition-colors">Contact</a>
            </div>
          </div>
        </div>

        <div className="mt-20 border-t border-white/5 pt-8 text-center text-gray-600 text-xs font-medium tracking-widest uppercase">
          &copy; {new Date().getFullYear()} Eswar Reddy Narreddy. Built with Neon & Glass.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
