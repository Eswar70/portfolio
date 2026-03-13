import React from 'react';
import { motion } from 'framer-motion';
import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaNodeJs, FaPython } from 'react-icons/fa';
import { SiFastapi, SiSelenium, SiTestinglibrary } from 'react-icons/si';

const Skills = () => {
  const skills = [
    {
      category: "Frontend",
      items: [
        { name: "HTML", icon: <FaHtml5 className="text-orange-500" /> },
        { name: "CSS", icon: <FaCss3Alt className="text-blue-500" /> },
        { name: "JavaScript", icon: <FaJs className="text-yellow-500" /> },
        { name: "React", icon: <FaReact className="text-primary" /> },
      ]
    },
    {
      category: "Backend",
      items: [
        { name: "Node JS", icon: <FaNodeJs className="text-green-500" /> },
        { name: "Python", icon: <FaPython className="text-blue-400" /> },
        { name: "FastAPI", icon: <SiFastapi className="text-emerald-500" /> },
      ]
    },
    {
      category: "Testing",
      items: [
        { name: "Manual", icon: <SiTestinglibrary className="text-pink-500" /> },
        { name: "Automation", icon: <SiSelenium className="text-green-400" /> },
      ]
    }
  ];

  return (
    <section id="skills" className="section-shell">
      <div className="container-shell">
      <div className="mb-12 flex flex-col gap-4 text-center lg:text-left">
        <span className="section-kicker mx-auto lg:mx-0">Capabilities</span>
        <h2 className="section-heading max-w-3xl">A practical stack for shipping polished product experiences.</h2>
        <p className="section-copy mx-auto max-w-2xl lg:mx-0">
          I work across frontend delivery, backend integration, and QA workflows so the interface, data flow, and product quality stay aligned.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {skills.map((skillGroup, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className="section-card flex flex-col rounded-[2rem] p-6 sm:p-8"
          >
            <h3 className="font-['Sora'] text-2xl font-bold tracking-[-0.04em] text-slate-950">{skillGroup.category}</h3>
            <div className="mt-8 grid grid-cols-2 gap-4">
              {skillGroup.items.map((skill, sIdx) => (
                <div key={sIdx} className="rounded-[1.4rem] border border-slate-200/80 bg-white/70 p-4 text-center transition-transform duration-300 hover:-translate-y-1">
                  <div className="text-4xl">
                    {skill.icon}
                  </div>
                  <span className="mt-3 block text-xs font-extrabold uppercase tracking-[0.18em] text-slate-500">{skill.name}</span>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
      </div>
    </section>
  );
};

export default Skills;
