import React from 'react';
import { motion } from 'framer-motion';
import { FaPaperPlane, FaLinkedin, FaGithub } from 'react-icons/fa';
import { SiGmail } from 'react-icons/si';

const Contact = () => {
  return (
    <section id="contact" className="section-shell">
      <div className="container-shell">
      <div className="mb-12 space-y-4 text-center lg:text-left">
        <span className="section-kicker mx-auto lg:mx-0">Contact</span>
        <h2 className="section-heading max-w-3xl">Open to product roles, collaboration, and frontend engineering work.</h2>
      </div>

      <div className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="section-card space-y-8 rounded-[2rem] p-6 sm:p-8 md:p-10"
        >
          <h3 className="font-['Sora'] text-3xl font-bold tracking-[-0.04em] text-slate-950">Let&apos;s build something useful and well-shaped.</h3>
          <p className="text-base leading-7 text-slate-600">
            I&apos;m currently looking for new opportunities in AI and web development. Reach out for collaborations, product discussions, or frontend roles.
          </p>
          
          <div className="space-y-4">
            <a href="mailto:neswar7013@gmail.com" className="flex flex-col items-center gap-4 rounded-[1.4rem] border border-slate-200/80 bg-white/70 p-5 text-center transition-transform hover:-translate-y-1 sm:flex-row sm:text-left">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-2xl text-primary">
                <SiGmail />
              </div>
              <div>
                <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-slate-500">Email</p>
                <p className="text-lg font-semibold text-slate-900">neswar7013@gmail.com</p>
              </div>
            </a>
            <a href="https://www.linkedin.com/in/eswar-reddy-narreddy" target="_blank" rel="noreferrer" className="flex flex-col items-center gap-4 rounded-[1.4rem] border border-slate-200/80 bg-white/70 p-5 text-center transition-transform hover:-translate-y-1 sm:flex-row sm:text-left">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-2xl text-secondary">
                <FaLinkedin />
              </div>
              <div>
                <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-slate-500">LinkedIn</p>
                <p className="text-lg font-semibold text-slate-900">Eswar Reddy Narreddy</p>
              </div>
            </a>
            <a href="https://github.com/Eswar70" target="_blank" rel="noreferrer" className="flex flex-col items-center gap-4 rounded-[1.4rem] border border-slate-200/80 bg-white/70 p-5 text-center transition-transform hover:-translate-y-1 sm:flex-row sm:text-left">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-50 text-2xl text-accent">
                <FaGithub />
              </div>
              <div>
                <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-slate-500">GitHub</p>
                <p className="text-lg font-semibold text-slate-900">@Eswar70</p>
              </div>
            </a>
          </div>
        </motion.div>

        <motion.form
          action="https://formsubmit.co/neswar7013@gmail.com"
          method="POST"
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="section-card space-y-6 rounded-[2rem] p-6 sm:p-8 md:p-10"
        >
          <input type="hidden" name="_subject" value="New Portfolio Message - ERN" />
          <input type="hidden" name="_template" value="table" />
          
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-600">Your Name</label>
            <input 
              name="name"
              type="text" 
              placeholder="John Doe"
              required
              className="field-input"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-600">Email Address</label>
            <input 
              name="email"
              type="email" 
              placeholder="john@example.com"
              required
              className="field-input"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-600">Message</label>
            <textarea 
              name="message"
              rows="5" 
              placeholder="How can I help you?"
              required
              className="field-input resize-none"
            ></textarea>
          </div>
          <button type="submit" className="primary-button w-full rounded-2xl">
             Send Message <FaPaperPlane />
          </button>
        </motion.form>
      </div>
      </div>
    </section>
  );
};

export default Contact;
