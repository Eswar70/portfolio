import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaGraduationCap, FaCertificate, FaChevronLeft, FaChevronRight } from 'react-icons/fa';

// Import certification images
import certHtmlCss from '../assets/HTML,CSS,BS.jpeg';
import certNode from '../assets/Node.jpeg';
import certReact from '../assets/React.jpeg';
import certPython from '../assets/Python.jpeg';

const Education = () => {
  const [currentCert, setCurrentCert] = useState(0);

  const certifications = [
    {
      title: "Frontend Development (HTML, CSS, Bootstrap)",
      issuer: "NxtWave Disruptive Technologies Pvt Ltd",
      image: certHtmlCss,
      desc: "Comprehensive certification covering modern responsive design and web basics sing AI."
    },
    {
      title: "React JS Advanced",
      issuer: "NxtWave Disruptive Technologies Pvt Ltd",
      image: certReact,
      desc: "Using AI, Deep dive into React hooks, state management, and component architecture."
    },
    {
      title: "Node JS Backend Development",
      issuer: "NxtWave Disruptive Technologies Pvt Ltd",
      image: certNode,
      desc: "Using AI, Building scalable server-side applications and REST APIs with Node.js."
    },
    {
      title: "Python for Data Science & Web",
      issuer: "NxtWave Disruptive Technologies Pvt Ltd",
      image: certPython,
      desc: "Intermediate Python logic for both data processing and web backend integration using AI."
    }
  ];

  const nextCert = () => {
    setCurrentCert((prev) => (prev + 1) % certifications.length);
  };

  const prevCert = () => {
    setCurrentCert((prev) => (prev - 1 + certifications.length) % certifications.length);
  };

  return (
    <section id="education">
      <div className="grid lg:grid-cols-2 gap-20 items-start">
        {/* Education Section */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center md:items-start"
        >
          <div className="flex items-center gap-6 mb-12">
            <div className="p-4 glass rounded-3xl text-3xl text-primary shadow-lg shadow-primary/20">
              <FaGraduationCap />
            </div>
            <h2 className="text-4xl font-black italic tracking-tight">Education</h2>
          </div>

          <div className="relative group w-full max-w-2xl md:max-w-none">
            <div className="glass p-10 rounded-[3rem] border-l-8 border-primary relative overflow-hidden transition-all duration-500 hover:shadow-primary/10 text-center md:text-left">
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-[80px] -mr-32 -mt-32 group-hover:bg-primary/10 transition-colors"></div>

              <div className="relative z-10">
                <span className="inline-block px-4 py-1 bg-primary/10 text-primary rounded-full text-sm font-bold tracking-widest uppercase mb-6 border border-primary/20">
                  2021 – 2024
                </span>
                <h3 className="text-3xl md:text-4xl font-black mb-3 tracking-tighter">B.Tech in Electrical & Electronics Engineering</h3>
                <p className="text-primary font-bold uppercase tracking-[0.2em] text-sm mb-8">Sai Rajeswari Institute of Technology</p>

                <div className="space-y-4 text-gray-400 text-lg leading-relaxed italic">
                  <p>
                    Specialized in power systems and electronics while concurrently mastering modern software stacks.
                  </p>
                  <p>
                    Graduated with a focus on integrating hardware-level logic with cloud-scale AI applications.
                  </p>
                </div>
              </div>
            </div>
            {/* Decorative background element */}
            <div className="absolute -z-10 -bottom-6 -right-6 w-full h-full bg-primary/5 rounded-[3rem] blur-xl group-hover:bg-primary/10 transition-all"></div>
          </div>
        </motion.div>

        {/* Certifications Carousel Section */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="flex items-center gap-6 mb-12">
            <div className="p-4 glass rounded-3xl text-3xl text-secondary shadow-lg shadow-secondary/20">
              <FaCertificate />
            </div>
            <h2 className="text-4xl font-black italic tracking-tight">Certifications</h2>
          </div>

          <div className="glass p-8 md:p-12 rounded-[3rem] relative overflow-hidden group border border-white/5">
            <div className="relative h-[450px] md:h-[500px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentCert}
                  initial={{ opacity: 0, y: 30, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -30, scale: 0.95 }}
                  transition={{ duration: 0.5 }}
                  className="absolute inset-0 flex flex-col items-center"
                >
                  <div className="w-full h-64 md:h-80 rounded-3xl overflow-hidden mb-8 border border-white/10 shadow-2xl relative group/img">
                    <img
                      src={certifications[currentCert].image}
                      alt={certifications[currentCert].title}
                      className="w-full h-full object-cover group-hover/img:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                  </div>

                  <div className="text-center w-full px-4">
                    <h4 className="text-2xl md:text-3xl font-black mb-2 tracking-tight group-hover:text-secondary transition-colors italic">
                      {certifications[currentCert].title}
                    </h4>
                    <p className="text-secondary font-bold text-sm tracking-widest uppercase mb-4">
                      {certifications[currentCert].issuer}
                    </p>
                    <p className="text-gray-400 text-base md:text-lg leading-relaxed italic line-clamp-2 md:line-clamp-none">
                      {certifications[currentCert].desc}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Navigation Controls */}
            <div className="mt-8 flex justify-center items-center gap-8 relative z-10">
              <button
                onClick={prevCert}
                className="p-5 glass rounded-2xl hover:text-secondary hover:neon-border transition-all active:scale-90 text-xl"
              >
                <FaChevronLeft />
              </button>

              <div className="flex gap-3">
                {certifications.map((_, idx) => (
                  <div
                    key={idx}
                    className={`h-2 transition-all duration-300 rounded-full ${idx === currentCert ? 'w-8 bg-secondary' : 'w-2 bg-white/20'}`}
                  ></div>
                ))}
              </div>

              <button
                onClick={nextCert}
                className="p-5 glass rounded-2xl hover:text-secondary hover:neon-border transition-all active:scale-90 text-xl"
              >
                <FaChevronRight />
              </button>
            </div>
          </div>

          {/* Subtle background glow for certifications */}
          <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-secondary/5 rounded-full blur-[100px] pointer-events-none"></div>
        </motion.div>
      </div>
    </section>
  );
};

export default Education;
