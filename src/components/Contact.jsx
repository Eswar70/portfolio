import React from 'react';
import { motion } from 'framer-motion';
import { FaPaperPlane, FaLinkedin, FaGithub } from 'react-icons/fa';
import { SiGmail } from 'react-icons/si';

const Contact = () => {
  return (
    <section id="contact" className="relative">
      <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 blur-[100px]"></div>
      
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold italic mb-4">Get In <span className="text-secondary">Touch</span></h2>
        <div className="w-20 h-1 bg-secondary mx-auto rounded-full"></div>
      </div>

      <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
        {/* Info */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="space-y-8 flex flex-col items-center md:items-start"
        >
          <h3 className="text-3xl font-bold mb-6 italic text-center md:text-left">Let's build something <span className="text-primary tracking-tighter">amazing</span> together.</h3>
          <p className="text-gray-400 text-lg leading-relaxed italic text-center md:text-left">
            I'm currently looking for new opportunities in AI & Web Development. Feel free to reach out for collaborations or just a friendly chat!
          </p>
          
          <div className="space-y-6 w-full max-w-sm md:max-w-none">
            <a href="mailto:neswar7013@gmail.com" className="flex flex-col md:flex-row items-center gap-4 md:gap-6 group">
              <div className="w-14 h-14 glass rounded-2xl flex items-center justify-center text-2xl group-hover:text-primary transition-all group-hover:neon-border">
                <SiGmail />
              </div>
              <div className="text-center md:text-left">
                <p className="text-xs text-gray-500 uppercase font-bold tracking-widest">Gmail Me</p>
                <p className="text-lg md:text-xl font-medium">neswar7013@gmail.com</p>
              </div>
            </a>
            <a href="https://www.linkedin.com/in/eswar-reddy-narreddy" target="_blank" rel="noreferrer" className="flex flex-col md:flex-row items-center gap-4 md:gap-6 group">
              <div className="w-14 h-14 glass rounded-2xl flex items-center justify-center text-2xl group-hover:text-primary transition-all group-hover:neon-border">
                <FaLinkedin />
              </div>
              <div className="text-center md:text-left">
                <p className="text-xs text-gray-500 uppercase font-bold tracking-widest">LinkedIn</p>
                <p className="text-lg md:text-xl font-medium">Eswar Reddy Narreddy</p>
              </div>
            </a>
            <a href="https://github.com/Eswar70" target="_blank" rel="noreferrer" className="flex flex-col md:flex-row items-center gap-4 md:gap-6 group">
              <div className="w-14 h-14 glass rounded-2xl flex items-center justify-center text-2xl group-hover:text-primary transition-all group-hover:neon-border">
                <FaGithub />
              </div>
              <div className="text-center md:text-left">
                <p className="text-xs text-gray-500 uppercase font-bold tracking-widest">GitHub</p>
                <p className="text-lg md:text-xl font-medium">@Eswar70</p>
              </div>
            </a>
          </div>
        </motion.div>

        {/* Form - Powered by FormSubmit.co */}
        <motion.form
          action="https://formsubmit.co/neswar7013@gmail.com"
          method="POST"
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="glass p-10 rounded-3xl space-y-6 border border-white/5"
        >
          {/* FormSubmit Configs */}
          <input type="hidden" name="_subject" value="New Portfolio Message - ERN" />
          <input type="hidden" name="_template" value="table" />
          
          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-400">Your Name</label>
            <input 
              name="name"
              type="text" 
              placeholder="John Doe"
              required
              className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 focus:outline-none focus:border-primary transition-colors hover:bg-white/10 text-center md:text-left"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-400">Email Address</label>
            <input 
              name="email"
              type="email" 
              placeholder="john@example.com"
              required
              className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 focus:outline-none focus:border-secondary transition-colors hover:bg-white/10 text-center md:text-left"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-400">Message</label>
            <textarea 
              name="message"
              rows="4" 
              placeholder="How can I help you?"
              required
              className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 focus:outline-none focus:border-accent transition-colors resize-none hover:bg-white/10 text-center md:text-left"
            ></textarea>
          </div>
          <button type="submit" className="w-full py-4 bg-gradient-to-r from-primary to-secondary text-black font-bold rounded-xl hover:scale-[1.02] transition-transform active:scale-95 flex items-center justify-center gap-3 shadow-lg shadow-primary/20">
             Send Message <FaPaperPlane />
          </button>
        </motion.form>
      </div>
    </section>
  );
};

export default Contact;
