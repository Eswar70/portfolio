import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FaCertificate, FaChevronLeft, FaChevronRight, FaGraduationCap } from 'react-icons/fa';
import certHtmlCss from '../assets/HTML,CSS,BS.jpeg';
import certNode from '../assets/Node.jpeg';
import certReact from '../assets/React.jpeg';
import certPython from '../assets/Python.jpeg';

const Education = () => {
  const [currentCert, setCurrentCert] = useState(0);

  const certifications = [
    {
      title: 'Frontend Development (HTML, CSS, Bootstrap)',
      issuer: 'NxtWave Disruptive Technologies Pvt Ltd',
      image: certHtmlCss,
      desc: 'Comprehensive certification covering modern responsive design and web basics using AI-assisted workflows.',
    },
    {
      title: 'React JS Advanced',
      issuer: 'NxtWave Disruptive Technologies Pvt Ltd',
      image: certReact,
      desc: 'Advanced React fundamentals including hooks, state handling, and maintainable component architecture.',
    },
    {
      title: 'Node JS Backend Development',
      issuer: 'NxtWave Disruptive Technologies Pvt Ltd',
      image: certNode,
      desc: 'Building server-side applications and REST APIs with a focus on practical integration and scalability.',
    },
    {
      title: 'Python for Data Science and Web',
      issuer: 'NxtWave Disruptive Technologies Pvt Ltd',
      image: certPython,
      desc: 'Python foundations for data processing, backend logic, and AI-oriented development workflows.',
    },
  ];

  const nextCert = () => setCurrentCert((prev) => (prev + 1) % certifications.length);
  const prevCert = () => setCurrentCert((prev) => (prev - 1 + certifications.length) % certifications.length);

  return (
    <section id="education" className="section-shell">
      <div className="container-shell">
        <div className="grid items-start gap-6 xl:grid-cols-2">
          <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="section-card rounded-[2rem] p-6 sm:p-8 md:p-10">
            <div className="mb-8 flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-2xl text-primary">
                <FaGraduationCap />
              </div>
              <h2 className="font-['Sora'] text-3xl font-bold tracking-[-0.04em] text-slate-950">Education</h2>
            </div>

            <div className="rounded-[1.75rem] border border-slate-200/80 bg-white/72 p-6 sm:p-8">
              <span className="inline-flex rounded-full bg-blue-50 px-4 py-2 text-xs font-extrabold uppercase tracking-[0.18em] text-primary">2021 - 2024</span>
              <h3 className="mt-5 font-['Sora'] text-3xl font-bold tracking-[-0.04em] text-slate-950">B.Tech in Electrical and Electronics Engineering</h3>
              <p className="mt-3 text-sm font-bold uppercase tracking-[0.18em] text-slate-500">Sai Rajeswari Institute of Technology</p>
              <div className="mt-6 space-y-4 text-base leading-7 text-slate-600">
                <p>Specialized in power systems and electronics while simultaneously building practical software skills across frontend, backend, and AI-enabled applications.</p>
                <p>That mix of engineering fundamentals and software execution shapes how I approach system design, debugging, and UI reliability.</p>
                <div className="grid gap-4 pt-3 sm:grid-cols-2">
                  <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                    <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-slate-500">Strength</p>
                    <p className="mt-2 text-sm font-semibold text-slate-900">Structured problem solving</p>
                  </div>
                  <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                    <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-slate-500">Focus</p>
                    <p className="mt-2 text-sm font-semibold text-slate-900">AI-led product implementation</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="section-card rounded-[2rem] p-6 sm:p-8 md:p-10">
            <div className="mb-8 flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-2xl text-secondary">
                <FaCertificate />
              </div>
              <h2 className="font-['Sora'] text-3xl font-bold tracking-[-0.04em] text-slate-950">Certifications</h2>
            </div>

            <div className="rounded-[1.75rem] border border-slate-200/80 bg-white/72 p-4 sm:p-6">
              <div className="relative min-h-[28rem] sm:min-h-[30rem]">
                <AnimatePresence mode="wait">
                  <motion.div key={currentCert} initial={{ opacity: 0, y: 30, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -30, scale: 0.95 }} transition={{ duration: 0.5 }} className="absolute inset-0 flex flex-col">
                    <div className="relative mb-6 h-56 overflow-hidden rounded-[1.5rem] border border-slate-200 shadow-sm sm:h-72">
                      <img src={certifications[currentCert].image} alt={certifications[currentCert].title} className="h-full w-full object-cover transition-transform duration-700 hover:scale-105" />
                    </div>

                    <div className="w-full text-center sm:text-left">
                      <h4 className="font-['Sora'] text-2xl font-bold tracking-[-0.04em] text-slate-950 sm:text-3xl">{certifications[currentCert].title}</h4>
                      <p className="mt-3 text-sm font-bold uppercase tracking-[0.18em] text-secondary">{certifications[currentCert].issuer}</p>
                      <p className="mt-4 text-base leading-7 text-slate-600">{certifications[currentCert].desc}</p>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="relative z-10 mt-6 flex items-center justify-center gap-4 sm:gap-8">
                <button onClick={prevCert} className="social-button" aria-label="Previous certification">
                  <FaChevronLeft />
                </button>
                <div className="flex gap-3">
                  {certifications.map((_, idx) => (
                    <div key={idx} className={`h-2 rounded-full transition-all duration-300 ${idx === currentCert ? 'w-8 bg-secondary' : 'w-2 bg-slate-300'}`}></div>
                  ))}
                </div>
                <button onClick={nextCert} className="social-button" aria-label="Next certification">
                  <FaChevronRight />
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Education;
