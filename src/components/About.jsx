import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about" className="section-shell">
      <div className="container-shell">
      <div className="grid items-start gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="section-card rounded-[2rem] p-6 sm:p-8 md:p-10"
        >
          <span className="section-kicker">About Me</span>
          <h2 className="section-heading mt-5 max-w-2xl">I bridge strong interface design with practical AI product delivery.</h2>
          <div className="section-copy mt-6 space-y-5">
            <p>
              I&apos;m <span className="font-semibold text-slate-900">Eswar Reddy N</span>, a frontend developer based in Andhra Pradesh, India, focused on turning technical product ideas into interfaces that feel structured, fast, and trustworthy.
            </p>
            <p>
              My background in <span className="font-semibold text-slate-900">Electrical and Electronics Engineering</span> gives me a systems mindset, and I apply that to modern frontend architecture, backend integration, and quality-driven delivery.
            </p>
            <p>
              I&apos;m especially interested in AI-powered applications where usability matters as much as the model or backend, because product quality is decided at the user interaction layer.
            </p>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="balanced-grid"
        >
          <div className="section-card rounded-[2rem] p-6 sm:p-8">
            <h3 className="font-['Sora'] text-2xl font-bold text-slate-950">What I optimize for</h3>
            <div className="mt-6 space-y-4 text-sm leading-7 text-slate-600 sm:text-base">
              <div className="flex items-start gap-4">
                <div className="mt-2 h-2.5 w-2.5 rounded-full bg-primary"></div>
                <p>Build scalable AI-powered web applications.</p>
              </div>
              <div className="flex items-start gap-4">
                <div className="mt-2 h-2.5 w-2.5 rounded-full bg-secondary"></div>
                <p>Create seamless, intuitive user experiences.</p>
              </div>
              <div className="flex items-start gap-4">
                <div className="mt-2 h-2.5 w-2.5 rounded-full bg-accent"></div>
                <p>Master the full stack and AI integration.</p>
              </div>
            </div>
          </div>
          <div className="section-card rounded-[2rem] p-6 sm:p-8">
            <p className="text-sm font-extrabold uppercase tracking-[0.18em] text-primary">Current direction</p>
            <p className="mt-4 font-['Sora'] text-3xl font-bold tracking-[-0.04em] text-slate-950">Clean systems. Sharp details. Reliable UX.</p>
            <p className="mt-4 text-base leading-7 text-slate-600">
              The goal is not just to make interfaces look modern, but to make them feel intentional, readable, and dependable on every screen size.
            </p>
          </div>
        </motion.div>
      </div>
      </div>
    </section>
  );
};

export default About;
