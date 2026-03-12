import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt, FaLock } from 'react-icons/fa';

// Import images from assets
import codeReviewImg from '../assets/AI-code-review.png';
import testCaseGenImg from '../assets/AI-TestCase-Gen.png';
import bankAgentImg from '../assets/bank-agent.png';
import bellcorpImg from '../assets/bellcorp.png';

const Projects = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const projects = [
    {
      title: "AI Code Reviewer",
      description: "Automated code analysis tool providing intelligent feedback and structured improvements.",
      image: codeReviewImg,
      tags: ["React JS", "Python", "FastAPI", "MongoDB", "Gemini API"],
      github: "https://github.com/Eswar70/AI-Code-Reviewer.git",
      live: "https://aicodereview-v1.netlify.app/"
    },
    {
      title: "AI Test Case Generator",
      description: "Smart tool to generate manual and automation test cases from software requirements.",
      image: testCaseGenImg,
      tags: ["React JS", "Python", "FastAPI", "MongoDB", "Gemini API"],
      github: "https://github.com/Eswar70/AI-Testcase-Gen.git",
      live: "https://aiautomata.netlify.app/"
    },
    {
      title: "AI Bank Agent",
      description: "A secure AI-powered banking interface for loan management and account queries.",
      image: bankAgentImg,
      tags: ["React JS", "TypeScript", "Gemini API"],
      github: "https://github.com/Eswar70/bankAgent.git",
      live: "https://yellowagent.netlify.app/"
    },
    {
      title: "Bellcorp Events",
      description: "Comprehensive event management platform with an integrated AI chatbot.",
      image: bellcorpImg,
      tags: ["React JS", "Node JS", "MongoDB", "Chatbot"],
      github: "https://github.com/Eswar70/bellcorp-events.git",
      live: "https://bellcorpevents.netlify.app/",
      credentials: "Email: john@example.com | Pass: 123456"
    }
  ];

  const handleCardClick = (idx) => {
    // Toggle active index on mobile/touch
    if (window.innerWidth < 768) {
      setActiveIndex(activeIndex === idx ? null : idx);
    }
  };

  return (
    <section id="projects" className="px-4 md:px-6">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-black italic mb-4 tracking-tight">Featured <span className="text-accent underline decoration-primary/30 underline-offset-8">Projects</span></h2>
        <div className="w-20 h-1 bg-gradient-to-r from-accent to-primary mx-auto rounded-full mt-4"></div>
      </div>

      <div className="grid md:grid-cols-2 gap-8 md:gap-12">
        {projects.map((project, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1, duration: 0.6 }}
            onClick={() => handleCardClick(idx)}
            className={`group relative glass rounded-3xl overflow-hidden transition-all duration-500 shadow-2xl ${activeIndex === idx ? 'neon-border' : 'hover:neon-border'}`}
          >
            <div className="h-64 md:h-72 overflow-hidden relative">
              <img 
                src={project.image} 
                alt={project.title} 
                className="w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-700 ease-in-out"
              />
              <div className={`absolute inset-0 bg-black/70 backdrop-blur-sm transition-opacity duration-500 flex items-center justify-center gap-6 md:gap-8 ${activeIndex === idx ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}>
                <a 
                  href={project.github} 
                  target="_blank" 
                  rel="noreferrer" 
                  onClick={(e) => e.stopPropagation()}
                  className="p-4 bg-white/10 rounded-2xl hover:bg-primary hover:text-black transition-all text-2xl md:text-3xl shadow-xl border border-white/10" 
                  title="View Source"
                >
                  <FaGithub />
                </a>
                <a 
                  href={project.live} 
                  target="_blank" 
                  rel="noreferrer" 
                  onClick={(e) => e.stopPropagation()}
                  className="p-4 bg-white/10 rounded-2xl hover:bg-primary hover:text-black transition-all text-2xl md:text-3xl shadow-xl border border-white/10" 
                  title="Live Demo"
                >
                  <FaExternalLinkAlt />
                </a>
              </div>
            </div>

            <div className="p-6 md:p-10">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-2xl md:text-3xl font-black group-hover:text-primary transition-colors tracking-tight text-center md:text-left w-full">{project.title}</h3>
              </div>
              <p className="text-gray-400 mb-6 leading-relaxed text-base md:text-lg text-center md:text-left">{project.description}</p>
              
              {project.credentials && (
                <div className="mb-8 flex items-center justify-center md:justify-start gap-3 text-xs md:text-sm font-mono text-accent bg-accent/5 p-3 md:p-4 rounded-xl border border-accent/20">
                  <FaLock className="animate-pulse" /> <span className="break-all">{project.credentials}</span>
                </div>
              )}

              <div className="flex flex-wrap justify-center md:justify-start gap-2 md:gap-3">
                {project.tags.map((tag, tIdx) => (
                  <span key={tIdx} className="text-[9px] md:text-[11px] font-black px-3 md:px-4 py-1.5 md:py-2 bg-primary/5 rounded-full border border-primary/20 text-primary uppercase tracking-widest hover:bg-primary hover:text-black transition-colors">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
