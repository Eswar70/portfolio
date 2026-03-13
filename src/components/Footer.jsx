import React from 'react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { SiGmail } from 'react-icons/si';

const Footer = () => {
  return (
    <footer className="pb-8 pt-10 footer">
      <div className="container-shell">
        <div className="section-card rounded-[2rem] px-6 py-8 sm:px-8 sm:py-10">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="text-center lg:text-left">
              <h2 className="font-['Sora'] text-2xl font-bold tracking-[-0.06em] text-slate-950">Eswar<span className="text-primary">.</span></h2>
              <p className="mt-3 max-w-md text-sm leading-7 text-slate-600">
                Frontend development for modern AI products, responsive interfaces, and user flows that hold up across devices.
              </p>
            </div>
            <div className="flex flex-col items-center gap-5 lg:items-end">
              <div className="flex gap-3">
                <a href="https://github.com/Eswar70" target="_blank" rel="noreferrer" className="social-button"><FaGithub /></a>
                <a href="https://www.linkedin.com/in/eswar-reddy-narreddy" target="_blank" rel="noreferrer" className="social-button"><FaLinkedin /></a>
                <a href="mailto:neswar7013@gmail.com" className="social-button"><SiGmail /></a>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-5 text-xs font-extrabold uppercase tracking-[0.18em] text-slate-500 lg:justify-end">
                <a href="#about" className="transition-colors hover:text-primary">About</a>
                <a href="#projects" className="transition-colors hover:text-primary">Projects</a>
                <a href="#contact" className="transition-colors hover:text-primary">Contact</a>
              </div>
            </div>
          </div>
          <div className="mt-8 border-t border-slate-200 pt-6 text-center text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
            &copy; {new Date().getFullYear()} Eswar Reddy Narreddy. Built for responsive, modern product presentation.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
