import React from 'react';
import { motion } from 'framer-motion';
import { FaDownload, FaGithub, FaLinkedin } from 'react-icons/fa';
import { SiGmail } from 'react-icons/si';
import resumePdf from '../assets/Eswar-Reddy-Resume.pdf';

const Hero = () => {
  const bioText = "I am an aspiring frontend developer with experience building AI powered web applications using AI, React and FastAPI. I enjoy creating modern web interfaces and working with backend technologies. I also have knowledge in manual and automation testing.";

  const profileImg = "https://media.nature.com/lw767/magazine-assets/d41586-022-04383-z/d41586-022-04383-z_23802778.jpg";

  const sentenceVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.03,
      },
    },
  };

  const wordVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
    },
  };

  return (
    <section id="home" className="section-shell overflow-hidden pt-28 md:pt-36">
      <div className="container-shell">
        <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(18rem,0.85fr)] lg:gap-12 xl:gap-14">
          <div className="space-y-8 text-center lg:text-left">
            <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
              <span className="section-kicker">Frontend Developer</span>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.5 }} className="space-y-5">
              <h1 className="section-heading max-w-3xl">Building polished AI products with a clean, conversion-focused interface.</h1>
              <p className="section-copy mx-auto max-w-2xl lg:mx-0">
                I design responsive web experiences that make complex AI workflows feel simple, credible, and easy to use across mobile, tablet, and desktop.
              </p>
            </motion.div>

            <motion.p variants={sentenceVariants} initial="hidden" animate="visible" className="mx-auto max-w-2xl text-sm leading-7 text-slate-500 sm:text-base lg:mx-0">
              {bioText.split(" ").map((word, idx) => (
                <motion.span key={idx} variants={wordVariants} className="mr-1 inline-block">
                  {word}
                </motion.span>
              ))}
            </motion.p>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }} className="flex flex-col items-center gap-4 sm:flex-row sm:flex-wrap sm:justify-center lg:justify-start">
              <a href={resumePdf} download="Eswar_Reddy_Resume.pdf" className="primary-button w-full sm:w-auto">
                Download Resume <FaDownload />
              </a>
              <a href="#projects" className="secondary-button w-full sm:w-auto">
                View Projects
              </a>
              <div className="flex items-center gap-3">
                <a href="https://github.com/Eswar70" target="_blank" rel="noreferrer" className="social-button"><FaGithub /></a>
                <a href="https://www.linkedin.com/in/eswar-reddy-narreddy" target="_blank" rel="noreferrer" className="social-button"><FaLinkedin /></a>
                <a href="mailto:neswar7013@gmail.com" className="social-button"><SiGmail /></a>
              </div>
            </motion.div>
          </div>

          <motion.div initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2, duration: 0.6 }} className="relative mx-auto w-full max-w-none lg:max-w-[34rem]">
            <div className="section-card rounded-[2rem] p-4 sm:p-5 lg:p-6">
              <div className="rounded-[1.6rem] border border-white/60 bg-slate-950 p-3 text-white shadow-[0_18px_60px_rgba(15,23,42,0.16)] sm:p-4">
                <div className="mb-4 flex flex-col gap-2 rounded-2xl bg-white/8 px-4 py-3 text-sm text-slate-200 sm:flex-row sm:items-center sm:justify-between">
                  <span>Product Design Snapshot</span>
                  <span className="rounded-full bg-emerald-400/20 px-3 py-1 text-xs font-semibold text-emerald-300">Responsive Ready</span>
                </div>
                <div className="grid gap-4 md:grid-cols-[2fr] md:items-stretch">
                  <div className="overflow-hidden rounded-[1.4rem] border border-white/10">
                    <img src={profileImg} alt="Eswar Reddy N" className="h-64 w-full object-cover object-center md:h-full md:min-h-[4rem]" />
                  </div>
                  <div className="space-y-4 rounded-[1.4rem] bg-white/6 p-4">
                    <div className="rounded-2xl bg-white px-4 py-3 text-left text-slate-900">
                      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-500">Focus</p>
                      <p className="mt-2 text-2xl font-bold">Modern SaaS UX</p>
                    </div>
                    <div className="grid gap-3 xl:grid-cols-2 text-cont">
                      <div className="rounded-2xl bg-blue-500/14 p-2 text-left">
                        <p className="text-xs uppercase tracking-[0.2em] text-blue-200 text-stack">Stack</p>
                        <p className="mt-2 text-sm font-semibold text-white text-stack">React, FastAPI, Testing</p>
                      </div>
                      <div className="rounded-2xl bg-emerald-500/14 p-2 text-left">
                        <p className="text-xs uppercase tracking-[0.2em] text-emerald-200 text-stack">Outcome</p>
                        <p className="mt-2 text-sm font-semibold text-white text-stack">Fast, clean, scalable flows</p>
                      </div>
                    </div>
                    <div className="rounded-2xl border border-white/10 p-4 text-left">
                      <p className="text-xs uppercase tracking-[0.2em] text-slate-400">What I bring</p>
                      <p className="mt-2 text-sm leading-6 text-slate-200">Product-minded frontend development with full-stack understanding and QA discipline.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
