import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, FileText, ArrowRight } from 'lucide-react';

const Hero = ({ onNavigateContact, onNavigateProjects }) => {
  const [typedText, setTypedText] = useState('');
  const [wordIndex, setWordIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const words = [
    'Full Stack Developer',
    'React Developer',
    'DSA Enthusiast',
    'Competitive Programmer'
  ];

  useEffect(() => {
    let timer;
    const currentWord = words[wordIndex];
    
    const typeSpeed = isDeleting ? 40 : 100;
    
    if (!isDeleting && typedText === currentWord) {
      // Pause at full word
      timer = setTimeout(() => setIsDeleting(true), 1500);
    } else if (isDeleting && typedText === '') {
      setIsDeleting(false);
      setWordIndex((prev) => (prev + 1) % words.length);
    } else {
      timer = setTimeout(() => {
        setTypedText(
          isDeleting
            ? currentWord.substring(0, typedText.length - 1)
            : currentWord.substring(0, typedText.length + 1)
        );
      }, typeSpeed);
    }

    return () => clearTimeout(timer);
  }, [typedText, isDeleting, wordIndex]);

  // CodeChef Custom SVG Icon
  const CodeChefIcon = () => (
    <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <path d="M21 11.23v-.93c0-.36-.07-.71-.21-1.04-.14-.33-.35-.63-.61-.87L14.73 3.6c-.6-.56-1.39-.87-2.21-.87s-1.61.31-2.21.87L4.82 8.39c-.26.24-.47.54-.61.87-.14.33-.21.68-.21 1.04v.93c0 .36.07.71.21 1.04.14.33.35.63.61.87l5.49 4.79c.6.56 1.39.87 2.21.87s1.61-.31 2.21-.87l5.49-4.79c.26-.24.47-.54.61-.87.14-.33.21-.68.21-1.04zM12.52 14c-.14.07-.3.1-.47.1s-.33-.03-.47-.1l-4.14-3.6c-.14-.12-.23-.29-.25-.47s.03-.36.14-.5l.47-.53c.12-.14.29-.23.47-.25s.36.03.5.14l3.28 2.85 3.28-2.85c.14-.11.32-.16.5-.14s.35.11.47.25l.47.53c.11.14.16.32.14.5s-.11.35-.25.47l-4.14 3.6z"/>
    </svg>
  );

  // LeetCode Custom SVG Icon
  const LeetCodeIcon = () => (
    <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <path d="M16.102 17.93l-2.69 2.6c-.79.77-1.84 1.2-2.92 1.2-1.08 0-2.13-.43-2.92-1.2l-5.33-5.18c-.83-.81-1.24-1.92-1.24-3.03 0-1.11.41-2.22 1.24-3.03l2.69-2.6 1.63 1.58-2.69 2.62c-.42.4-.62.96-.62 1.51s.2 1.11.62 1.51l5.33 5.18c.42.4.97.6 1.52.6s1.1-.2 1.52-.6l2.69-2.6 1.62 1.58zm1.09-1.61l-1.63-1.58 2.69-2.62c.42-.4.62-.96.62-1.51s-.2-1.11-.62-1.51l-5.33-5.18c-.42-.4-.97-.6-1.52-.6s-1.1.2-1.52.6l-2.69 2.6-1.62-1.58 2.69-2.6c.79-.77 1.84-1.2 2.92-1.2 1.08 0 2.13.43 2.92 1.2l5.33 5.18c.83.81 1.24 1.92 1.24 3.03 0 1.11-.41 2.22-1.24 3.03l-2.69 2.6zM12 9.75c-.69 0-1.25.56-1.25 1.25s.56 1.25 1.25 1.25 1.25-.56 1.25-1.25-.56-1.25-1.25-1.25z"/>
    </svg>
  );

  return (
    <section
      id="home"
      className="relative min-h-[95vh] flex items-center justify-center pt-24 pb-12 overflow-hidden grid-overlay"
    >
      {/* Background Glowing Blurs */}
      <div className="absolute top-[20%] left-[10%] w-[350px] h-[350px] rounded-full bg-cyber-primary/10 blur-[120px] -z-10 animate-pulse-glow" />
      <div className="absolute bottom-[20%] right-[10%] w-[350px] h-[350px] rounded-full bg-cyber-secondary/15 blur-[120px] -z-10 animate-pulse-glow" style={{ animationDelay: '-3s' }} />

      <div className="max-w-7xl mx-auto px-6 w-full text-center flex flex-col items-center">
        {/* Recruitment Availability Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-cyber-primary/20 bg-cyber-primary/5 mb-8 clickable"
        >
          <span className="w-2 h-2 rounded-full bg-[#10b981] animate-ping" />
          <span className="font-display font-medium text-xs text-cyber-primary tracking-wider uppercase">
            Open For Internships & Work Opportunities
          </span>
        </motion.div>

        {/* Hello Text */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="font-mono text-sm md:text-base text-cyber-secondary tracking-widest uppercase mb-4"
        >
          Hi, my name is
        </motion.p>

        {/* Name Title */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.7 }}
          className="font-display text-4xl sm:text-6xl md:text-8xl font-extrabold tracking-tight mb-4"
        >
          <span className="bg-gradient-to-r from-white via-gray-100 to-gray-400 bg-clip-text text-transparent dark:from-white dark:to-gray-400 light-mode:from-[#0f172a] light-mode:to-[#475569]">
            Kocherla Ravi Kumar
          </span>
        </motion.h1>

        {/* Dynamically Typing Subtitles */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="h-10 md:h-12 flex items-center justify-center mb-6"
        >
          <p className="font-display text-xl md:text-3xl font-semibold text-gray-300 dark:text-gray-300 light-mode:text-gray-700">
            I am a{' '}
            <span className="bg-gradient-to-r from-cyber-primary to-cyber-secondary bg-clip-text text-transparent font-bold typing-cursor">
              {typedText}
            </span>
          </p>
        </motion.div>

        {/* Short Recruiter Summary */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="max-w-2xl text-base md:text-lg text-gray-400 dark:text-gray-400 light-mode:text-gray-600 line-height-relaxed mb-10 text-center"
        >
          Passionate B.Tech Information Technology student focused on building scalable web applications and solving complex algorithmic challenges. 
          <span className="text-white dark:text-white light-mode:text-gray-900 font-medium"> 3★ CodeChef Coder</span> and dedicated full-stack developer.
        </motion.p>

        {/* Call to Actions Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12 w-full max-w-md sm:max-w-none"
        >
          <button
            onClick={onNavigateProjects}
            className="w-full sm:w-auto px-8 py-4 rounded-xl font-display font-semibold text-sm bg-gradient-to-r from-cyber-primary to-cyber-secondary text-white shadow-[0_4px_20px_rgba(168,85,247,0.35)] hover:shadow-[0_4px_30px_rgba(59,130,246,0.5)] transition-all cursor-pointer flex items-center justify-center gap-2 group"
          >
            View Projects
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </button>
          
          <button
            onClick={onNavigateContact}
            className="w-full sm:w-auto px-8 py-4 rounded-xl font-display font-semibold text-sm glass-panel hover:bg-white/5 dark:text-white light-mode:text-gray-900 cursor-pointer flex items-center justify-center gap-2"
          >
            Contact Me
          </button>

          <a
            href="#resume"
            onClick={(e) => {
              e.preventDefault();
              alert('Resume download triggered: Fetching Ravi Kumar_BTech_Resume.pdf');
            }}
            className="w-full sm:w-auto px-8 py-4 rounded-xl font-display font-semibold text-sm border border-cyber-primary/20 bg-cyber-primary/5 hover:bg-cyber-primary/10 text-cyber-primary transition-all cursor-pointer flex items-center justify-center gap-2"
          >
            <FileText size={16} />
            Download Resume
          </a>
        </motion.div>

        {/* Social Profile Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="flex gap-5 justify-center items-center"
        >
          <a
            href="https://github.com/krkts"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-xl bg-white/5 hover:bg-cyber-primary/25 border border-white/5 text-gray-400 hover:text-white hover:border-cyber-primary/50 transition-all cursor-pointer hover:-translate-y-1 shadow-md"
            title="GitHub Profile"
          >
            <Github size={20} />
          </a>
          <a
            href="https://www.linkedin.com/in/kocherla-ravi-kumar-8a1924294/"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-xl bg-white/5 hover:bg-cyber-primary/25 border border-white/5 text-gray-400 hover:text-white hover:border-cyber-primary/50 transition-all cursor-pointer hover:-translate-y-1 shadow-md"
            title="LinkedIn Profile"
          >
            <Linkedin size={20} />
          </a>
          <a
            href="mailto:kocherlaravikumar2005@gmail.com"
            className="p-3 rounded-xl bg-white/5 hover:bg-cyber-primary/25 border border-white/5 text-gray-400 hover:text-white hover:border-cyber-primary/50 transition-all cursor-pointer hover:-translate-y-1 shadow-md"
            title="Send Email"
          >
            <Mail size={20} />
          </a>
          <a
            href="https://www.codechef.com/users/ravikumar_2005"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-xl bg-white/5 hover:bg-cyber-secondary/25 border border-white/5 text-gray-400 hover:text-white hover:border-cyber-secondary/50 transition-all cursor-pointer hover:-translate-y-1 shadow-md"
            title="CodeChef Profile (3★)"
          >
            <CodeChefIcon />
          </a>
          <a
            href="https://leetcode.com/u/Ravikumar_2005/"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-xl bg-white/5 hover:bg-cyber-secondary/25 border border-white/5 text-gray-400 hover:text-white hover:border-cyber-secondary/50 transition-all cursor-pointer hover:-translate-y-1 shadow-md"
            title="LeetCode Profile"
          >
            <LeetCodeIcon />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
