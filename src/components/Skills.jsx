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
    <section id="skills">
      <div className="text-center md:text-left flex flex-col items-center md:items-start mb-16">
        <h2 className="text-2xl font-bold neon-text mb-4 tracking-tighter">ERN</h2>
        <p className="text-gray-500 max-w-sm italic text-center md:text-left">
          Merging Electrical Engineering logic with Modern AI Web Solutions. Let's engineer the future together.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8 w-full">
        {skills.map((skillGroup, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className="glass p-8 rounded-2xl border-t-2 border-primary/20 hover:border-primary/50 transition-all flex flex-col items-center"
          >
            <h3 className="text-2xl font-black mb-8 text-center tracking-tight">{skillGroup.category}</h3>
            <div className="grid grid-cols-2 gap-8 w-full justify-items-center">
              {skillGroup.items.map((skill, sIdx) => (
                <div key={sIdx} className="flex flex-col items-center gap-3 group">
                  <div className="text-4xl transition-transform group-hover:scale-125 duration-300 text-center">
                    {skill.icon}
                  </div>
                  <span className="text-xs font-bold text-gray-400 group-hover:text-white transition-colors uppercase tracking-widest">{skill.name}</span>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
