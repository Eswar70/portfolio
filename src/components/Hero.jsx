import React from 'react';
import { motion } from 'framer-motion';
import { FaDownload, FaGithub, FaLinkedin } from 'react-icons/fa';
import { SiGmail } from 'react-icons/si';
import resumePdf from '../assets/Eswar_Reddy_Resume.pdf';

const Hero = () => {
  const bioText = "I am an aspiring frontend developer with experience building AI powered web applications using React and FastAPI. I enjoy creating modern web interfaces and working with backend technologies. I also have knowledge in manual and automation testing.";

  // High-quality online profile image of a male developer coding on a laptop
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
    <section id="home" className="min-h-screen flex flex-col justify-center items-center text-center pt-20 overflow-hidden relative">
      {/* Background Glow */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[120px] -z-10 animate-pulse"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/10 rounded-full blur-[120px] -z-10 animate-pulse delay-700"></div>

      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="relative mb-8 group"
      >
        <div className="w-32 h-32 md:w-56 md:h-56 rounded-full overflow-hidden border-2 border-primary neon-border group-hover:scale-105 transition-transform duration-500 relative z-10">
          <img
            src={profileImg}
            alt="Eswar Reddy N"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute -inset-4 bg-primary rounded-full blur-2xl opacity-20 group-hover:opacity-40 transition-opacity animate-pulse"></div>
      </motion.div>

      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="text-primary font-bold tracking-[0.3em] uppercase mb-4 text-sm md:text-base"
      >
        Frontend Developer
      </motion.h2>

      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="text-5xl md:text-8xl font-black mb-6 tracking-tighter"
      >
        Hi, I'm <span className="neon-text italic">Eswar Reddy N</span>
      </motion.h1>

      <motion.p
        variants={sentenceVariants}
        initial="hidden"
        animate="visible"
        className="max-w-3xl text-gray-400 text-lg md:text-xl leading-relaxed mb-10 px-4"
      >
        {bioText.split(" ").map((word, idx) => (
          <motion.span key={idx} variants={wordVariants} className="inline-block mr-1">
            {word}
          </motion.span>
        ))}
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5 }}
        className="flex flex-wrap justify-center gap-6"
      >
        <a
          href={resumePdf}
          download="Eswar_Reddy_Resume.pdf"
          className="px-10 py-4 bg-gradient-to-r from-primary via-secondary to-accent rounded-full font-bold text-black hover:scale-110 transition-all shadow-2xl shadow-primary/30 active:scale-95 flex items-center"
        >
          Download Resume <FaDownload className="ml-3" />
        </a>
        <div className="flex gap-4">
          <a href="https://github.com/Eswar70" target="_blank" rel="noreferrer" className="p-4 glass rounded-full hover:text-primary transition-all hover:neon-border hover:scale-110"><FaGithub className="text-xl" /></a>
          <a href="https://www.linkedin.com/in/eswar-reddy-narreddy" target="_blank" rel="noreferrer" className="p-4 glass rounded-full hover:text-primary transition-all hover:neon-border hover:scale-110"><FaLinkedin className="text-xl" /></a>
          <a href="mailto:neswar7013@gmail.com" className="p-4 glass rounded-full hover:text-primary transition-all hover:neon-border hover:scale-110"><SiGmail className="text-xl" /></a>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
