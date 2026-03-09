import React, { useEffect } from 'react';
import ParticleNetwork from './ParticleNetwork';
import { motion, useScroll, useTransform } from 'framer-motion';
import { FiArrowUpRight, FiGithub, FiLinkedin, FiTwitter } from 'react-icons/fi';
import { portfolioData } from './portfolioData';

const Navbar = () => (
  <nav className="fixed top-0 w-full z-50 px-6 py-4 flex justify-between items-center bg-dark/80 backdrop-blur-md border-b border-white/5">
    <div className="text-2xl font-bold tracking-tighter cursor-pointer" onClick={() => window.scrollTo(0, 0)}>
      <span className={portfolioData.navbar.brandFirstColor}>{portfolioData.navbar.brandFirst}</span>
      <span className={portfolioData.navbar.brandSecondColor}>.{portfolioData.navbar.brandSecond}</span>
    </div>
    <div className="hidden md:flex space-x-8 text-sm font-medium uppercase tracking-widest">
      <a className="hover:text-primary transition-colors" href="#about">About</a>
      <a className="hover:text-primary transition-colors" href="#projects">Work</a>
      <a className="hover:text-primary transition-colors" href="#skills">Skills</a>
      <a className="hover:text-primary transition-colors" href="#contact">Contact</a>
    </div>
    <a href="#contact" className="bg-primary hover:bg-blue-600 text-white px-6 py-2 rounded-custom transition-all text-sm font-bold">
      HIRE ME
    </a>
  </nav>
);

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex flex-col justify-center items-center pt-32 pb-20 px-6 overflow-hidden" id="hero">
      <ParticleNetwork />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="relative z-10 text-center max-w-4xl mx-auto mb-20"
      >
        <h1 className="text-6xl md:text-8xl font-bold mb-6 tracking-tight leading-none drop-shadow-lg">
          {portfolioData.hero.titleLine1} <span className={`text-primary ${portfolioData.hero.titleLine2Italic ? 'italic' : ''}`}>{portfolioData.hero.titleLine2}</span> {portfolioData.hero.titleLine3}
        </h1>
        <p className="text-xl text-gray-400 max-w-2xl mx-auto">
          {portfolioData.hero.subtitle}
        </p>
      </motion.div>

      <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-6xl px-4">
        {portfolioData.hero.cards.map((item, i) => (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 + item.delay }}
            key={i}
            className="glass-card p-6 rounded-custom animate-float cursor-pointer hover:bg-white/5"
            style={{ animationDelay: `${item.delay * 2}s`, transform: `translateY(${item.yOffset || 0}px)` }}
            onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
          >
            <div className="text-xs text-primary mb-2 font-mono">{item.id} // {(item.title).toUpperCase().split(' ')[0]}</div>
            <h3 className="text-xl font-bold mb-4">{item.title}</h3>
            <p className="text-sm text-gray-400">{item.desc}</p>
            <div className="mt-6 flex justify-end">
              <div className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center hover:bg-primary transition-colors cursor-pointer group">
                <FiArrowUpRight className="w-4 h-4 group-hover:text-white transition-colors" />
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

const AboutSection = () => (
  <section className="py-32 px-6 bg-surface relative overflow-hidden" id="about">
    <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="relative"
      >
        <div className="w-full aspect-square bg-primary/20 rounded-custom absolute -top-4 -left-4"></div>
        <img alt="Profile" className="relative z-10 w-full rounded-custom border border-white/10 grayscale hover:grayscale-0 transition-all duration-500 object-cover" src={portfolioData.about.profileImage} />
        <h3 className="relative z-10 text-3xl font-bold text-center mt-6 tracking-wide drop-shadow-md text-white/90">{portfolioData.about.name}</h3>
        <div className="absolute -bottom-10 -right-10 bg-primary p-8 rounded-custom z-20 hidden md:block shadow-2xl">
          <span className="text-4xl font-bold">{portfolioData.about.yearsExperience}</span>
          <p className="text-xs uppercase tracking-widest font-bold">Years of Code</p>
        </div>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, x: 30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="space-y-8"
      >
        <h2 className="text-5xl font-bold leading-tight">
          {portfolioData.about.headingPrefix} <span className="text-primary">{portfolioData.about.headingHighlight}</span> {portfolioData.about.headingSuffix}
        </h2>
        <p className="text-lg text-gray-400">
          {portfolioData.about.description}
        </p>
        <div className="grid grid-cols-2 gap-4">
          {portfolioData.about.highlights.map((hlt, idx) => (
            <div key={idx} className="p-4 border-l-2 border-primary bg-dark/30 rounded-r-custom">
              <h4 className="font-bold">{hlt.title}</h4>
              <p className="text-sm text-gray-500">{hlt.desc}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  </section>
);

const SkillsSection = () => {
  return (
    <section className="py-32 px-6 bg-dark relative overflow-hidden" id="skills">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 bg-primary/5 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20 text-center"
        >
          <h2 className="text-4xl font-bold mb-4 uppercase tracking-tighter">SKILLS</h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {portfolioData.skills.map((skill, index) => {
            return (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                key={skill.name}
                className="glass-card p-8 rounded-custom group relative overflow-hidden"
              >
                <div className="absolute -top-12 -right-12 w-32 h-32 bg-primary/10 rounded-full blur-2xl group-hover:bg-primary/20 group-hover:scale-150 transition-all duration-700"></div>
                <h3 className="font-bold text-2xl mb-6 text-white group-hover:text-primary transition-colors tracking-wide">{skill.name}</h3>
                <div className="flex flex-wrap gap-3">
                  {skill.items.map(tag => (
                    <span key={tag} className="text-sm font-medium px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-gray-300 group-hover:border-primary/30 group-hover:text-white transition-all hover:-translate-y-1 hover:bg-primary/10">
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

const ProjectsSection = () => {
  return (
    <section className="py-32 bg-surface" id="projects">
      <div className="px-6 mb-12 flex justify-between items-end max-w-7xl mx-auto">
        <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
          <h2 className="text-5xl font-bold">SELECTED <br /><span className="text-primary">WORKS</span></h2>
        </motion.div>
        <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-gray-500 max-w-xs text-right hidden md:block">
          Scroll horizontally to explore some of my favorite commercial and personal experiments.
        </motion.p>
      </div>
      <div className="flex overflow-x-auto custom-scrollbar pb-12 gap-8 px-6 md:px-20 snap-x">
        {portfolioData.projects.map((proj, i) => (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: i * 0.1 }}
            key={i}
            className="min-w-[300px] md:min-w-[500px] group relative overflow-hidden rounded-custom aspect-video snap-center cursor-pointer"
            onClick={() => proj.link ? window.open(proj.link, '_blank') : null}
          >
            <img alt={proj.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" src={proj.img} />
            <div className="absolute inset-0 bg-gradient-to-t from-dark/90 via-dark/40 to-transparent opacity-90 p-8 flex flex-col justify-end group-hover:opacity-100 transition-opacity">
              <h4 className="text-2xl font-bold translate-y-2 group-hover:translate-y-0 transition-transform">{proj.title}</h4>
              <p className="text-sm text-gray-300 mt-2 opacity-0 group-hover:opacity-100 transition-opacity delay-100">{proj.desc}</p>
              {proj.tech && (
                <div className="flex flex-wrap gap-2 mt-4 opacity-0 group-hover:opacity-100 transition-opacity delay-150">
                  {proj.tech.map(t => (
                    <span key={t} className="text-xs font-mono px-2 py-1 bg-primary/20 text-primary border border-primary/30 rounded">
                      {t}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

const ExperienceSection = () => {
  return (
    <section className="py-32 px-6 bg-dark" id="experience">
      <div className="max-w-4xl mx-auto">
        <motion.h2
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
          className="text-4xl font-bold mb-16 text-center italic tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-500"
        >
          EXPERIENCES
        </motion.h2>
        <div className="space-y-12 relative">
          <div className="absolute left-[3px] top-0 bottom-0 w-[2px] bg-white/5"></div>
          {portfolioData.experiences.map((exp, i) => (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              key={i}
              className="relative pl-12 pb-2 group"
            >
              <div className={`absolute -left-[3px] top-1.5 w-3.5 h-3.5 rounded-full ${exp.dim ? 'bg-primary/50' : 'bg-primary'} group-hover:scale-150 group-hover:bg-primary transition-all shadow-[0_0_10px_rgba(6,87,249,0.5)]`}></div>
              <span className={`text-xs font-mono tracking-widest ${exp.dim ? 'text-gray-500' : 'text-primary'}`}>{exp.period}</span>
              <h3 className="text-2xl font-bold mt-2 text-gray-100">{exp.role}</h3>
              <p className="text-gray-400 mt-4 leading-relaxed">{exp.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Footer = () => (
  <footer className="bg-surface py-32 px-6 border-t border-white/5 relative overflow-hidden" id="contact">
    <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[100px] pointer-events-none"></div>
    <div className="max-w-7xl mx-auto text-center relative z-10">
      <motion.h2
        whileHover={{ scale: 1.02 }}
        className="text-7xl md:text-9xl font-bold tracking-tighter mb-12 hover:text-primary transition-colors cursor-default drop-shadow-xl"
      >
        LET'S TALK<span className="text-primary animate-pulse">.</span>
      </motion.h2>
      <div className="flex flex-col md:flex-row justify-center items-center gap-12 mt-20">
        <a className="text-xl md:text-3xl font-medium border-b-2 border-primary/50 hover:border-primary pb-2 transition-all" href={`mailto:${portfolioData.contact.email}`}>
          {portfolioData.contact.email}
        </a>
        <div className="flex gap-8 text-xl">
          <a className="hover:text-primary hover:-translate-y-1 transition-all p-3 bg-dark rounded-full border border-white/5" href={portfolioData.contact.linkedin} target="_blank" rel="noreferrer"><FiLinkedin /></a>
          <a className="hover:text-primary hover:-translate-y-1 transition-all p-3 bg-dark rounded-full border border-white/5" href={portfolioData.contact.github} target="_blank" rel="noreferrer"><FiGithub /></a>

        </div>
      </div>
      <div className="mt-32 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500 uppercase tracking-widest gap-4">
        <p>© {portfolioData.contact.copyrightYear} {portfolioData.contact.studioName}</p>
        <p className="flex items-center gap-2">Built with <span className="text-primary animate-pulse w-2 h-2 rounded-full bg-primary inline-block"></span> Passion & Code</p>
      </div>
    </div>
  </footer>
);

function App() {
  return (
    <div className="bg-dark min-h-screen text-white font-sans selection:bg-primary/30">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <ExperienceSection />
      <Footer />
    </div>
  );
}

export default App;
