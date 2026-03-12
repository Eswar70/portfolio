import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl font-bold mb-8 italic text-center md:text-left">About <span className="text-secondary">Me</span></h2>
          <div className="space-y-6 text-gray-400 text-lg text-center md:text-left">
            <p>
              Hey there! I'm <span className="text-white font-semibold">Eswar Reddy N</span>, a passionate frontend developer based in Andhra Pradesh, India. 
              My journey into the world of web development started with a curiosity for how things work on the internet, which quickly evolved into a deep-seated passion for creating visually stunning and highly functional user interfaces.
            </p>
            <p>
              I recently completed my <span className="text-white font-semibold">B.Tech in Electrical and Electronics Engineering</span>, but my heart always leaned towards software and technology. I've spent my time mastering modern frontend tools and exploring the fascinating world of AI-powered applications.
            </p>
            <p>
              My goal is to bridge the gap between complex AI functionalities and intuitive user experiences. When I'm not coding, you'll likely find me exploring new UI trends or learning about latest advancements in full-stack development.
            </p>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative"
        >
          <div className="glass p-8 rounded-2xl relative z-10 text-center md:text-left">
            <h3 className="text-2xl font-bold mb-6 text-primary">My Vision</h3>
            <div className="space-y-4 inline-block md:block text-left">
              <div className="flex items-start gap-4">
                <div className="w-2 h-2 rounded-full bg-primary mt-2"></div>
                <p>Build scalable AI-powered web applications.</p>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-2 h-2 rounded-full bg-secondary mt-2"></div>
                <p>Create seamless, intuitive user experiences.</p>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-2 h-2 rounded-full bg-accent mt-2"></div>
                <p>Master the full stack and AI integration.</p>
              </div>
            </div>
          </div>
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary/10 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-secondary/10 rounded-full blur-3xl"></div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
