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
    <section id="projects" className="section-shell">
      <div className="container-shell">
      <div className="mb-12 space-y-4 text-center lg:text-left">
        <span className="section-kicker mx-auto lg:mx-0">Selected Work</span>
        <h2 className="section-heading max-w-3xl">Product builds shaped around clarity, usability, and applied AI.</h2>
      </div>

      <div className="grid gap-5 xl:grid-cols-2">
        {projects.map((project, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1, duration: 0.6 }}
            onClick={() => handleCardClick(idx)}
            className={`group section-card relative overflow-hidden rounded-[2rem] transition-all duration-500 ${activeIndex === idx ? 'border-primary/40 shadow-[0_22px_60px_rgba(37,99,235,0.16)]' : 'hover:-translate-y-1'}`}
          >
            <div className="relative h-60 overflow-hidden sm:h-72">
              <img 
                src={project.image} 
                alt={project.title} 
                className="w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-700 ease-in-out"
              />
              <div className={`absolute inset-0 flex items-center justify-center gap-4 bg-slate-950/62 p-4 backdrop-blur-sm transition-opacity duration-500 sm:gap-6 ${activeIndex === idx ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}>
                <a 
                  href={project.github} 
                  target="_blank" 
                  rel="noreferrer" 
                  onClick={(e) => e.stopPropagation()}
                  className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/10 text-xl text-white transition-all hover:bg-white hover:text-slate-950 sm:h-16 sm:w-16 sm:text-2xl" 
                  title="View Source"
                >
                  <FaGithub />
                </a>
                <a 
                  href={project.live} 
                  target="_blank" 
                  rel="noreferrer" 
                  onClick={(e) => e.stopPropagation()}
                  className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/10 text-xl text-white transition-all hover:bg-white hover:text-slate-950 sm:h-16 sm:w-16 sm:text-2xl" 
                  title="Live Demo"
                >
                  <FaExternalLinkAlt />
                </a>
              </div>
            </div>

            <div className="p-6 sm:p-8">
              <h3 className="font-['Sora'] text-2xl font-bold tracking-[-0.04em] text-slate-950 sm:text-3xl">{project.title}</h3>
              <p className="mb-6 mt-4 text-base leading-7 text-slate-600">{project.description}</p>
              
              {project.credentials && (
                <div className="mb-6 flex items-center gap-3 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs font-medium text-amber-700 sm:text-sm">
                  <FaLock /> <span className="break-all">{project.credentials}</span>
                </div>
              )}

              <div className="flex flex-wrap gap-2.5">
                {project.tags.map((tag, tIdx) => (
                  <span key={tIdx} className="rounded-full border border-blue-100 bg-blue-50 px-3 py-2 text-[10px] font-extrabold uppercase tracking-[0.16em] text-primary sm:text-xs">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
      </div>
    </section>
  );
};

export default Projects;
