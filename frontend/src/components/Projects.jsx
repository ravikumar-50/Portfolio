import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Github, ExternalLink, Filter } from 'lucide-react';

const Projects = ({ projectsData }) => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [projects, setProjects] = useState([]);

  // Use pre-seeded data if API fails to load projectsData
  const defaultProjects = [
    {
      _id: "p1",
      title: "SafeLink.AI",
      description: "An AI-inspired scam and malicious link detection web tool. Detects suspicious URLs, phishing attempts, and improves web safety via deep heuristic analysis and API integration.",
      tags: ["HTML5", "CSS3", "JavaScript", "API Integration", "AI Detection"],
      githubLink: "https://github.com/krkts",
      liveLink: "https://safelink-ai.vercel.app",
      image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=600",
      category: "AI & Security",
      order: 1
    },
    {
      _id: "p2",
      title: "Food Ordering Application",
      description: "A comprehensive full-stack MERN food ordering platform developed during internship at Web Stack Academy. Features complete dynamic menu management, cart system, user authentication, and responsive visual layout.",
      tags: ["React.js", "Node.js", "Express.js", "MongoDB", "Redux", "Tailwind CSS"],
      githubLink: "https://github.com/krkts",
      liveLink: "https://wsa-foodapp.vercel.app",
      image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=600",
      category: "Full Stack",
      order: 2
    },
    {
      _id: "p3",
      title: "Order Management System",
      description: "A React-based dynamic administrative application for handling, updating, and filtering high volumes of customer order records with optimized performance and clean responsive UI dashboard.",
      tags: ["React.js", "Context API", "Tailwind CSS", "CSS Grid", "Responsive Design"],
      githubLink: "https://github.com/krkts",
      liveLink: "https://orders-manage.vercel.app",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=600",
      category: "React Apps",
      order: 3
    },
    {
      _id: "p4",
      title: "Rock Paper Scissors Game",
      description: "An interactive and engaging browser-based game using rich JavaScript logical calculations, smooth animations, persistent win/loss scoreboards, and delightful sound effects.",
      tags: ["HTML5", "CSS3", "Vanilla JavaScript", "Local Storage", "Animations"],
      githubLink: "https://github.com/krkts",
      liveLink: "https://krkts.github.io/rock-paper-scissors",
      image: "https://images.unsplash.com/photo-1606167668584-78701c57f13d?q=80&w=600",
      category: "Vanilla JS",
      order: 4
    },
    {
      _id: "p5",
      title: "Calculator Application",
      description: "A sleek, neumorphic and responsive calculator application supporting full mathematical operator precedence, clean visual states, and complete touchscreen support.",
      tags: ["HTML5", "CSS3", "JavaScript", "Neumorphism", "Responsive UI"],
      githubLink: "https://github.com/krkts",
      liveLink: "https://krkts.github.io/calculator",
      image: "https://images.unsplash.com/photo-1587145820266-a5951ee6f620?q=80&w=600",
      category: "Vanilla JS",
      order: 5
    }
  ];

  useEffect(() => {
    if (projectsData && projectsData.length > 0) {
      setProjects(projectsData);
    } else {
      setProjects(defaultProjects);
    }
  }, [projectsData]);

  const categories = ['All', 'Full Stack', 'AI & Security', 'React Apps', 'Vanilla JS'];

  const filteredProjects = selectedCategory === 'All'
    ? projects
    : projects.filter(proj => proj.category === selectedCategory);

  return (
    <section id="projects" className="py-20 relative grid-overlay">
      {/* Glow Blur */}
      <div className="absolute top-[20%] left-[5%] w-[350px] h-[350px] rounded-full bg-cyber-primary/5 blur-[120px] -z-10 animate-pulse" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="font-mono text-xs text-cyber-secondary uppercase tracking-widest mb-2"
          >
            My Creations
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display text-3xl md:text-5xl font-bold tracking-tight text-white dark:text-white light-mode:text-gray-900"
          >
            Featured Projects
          </motion.h2>
          <div className="w-16 h-1 bg-gradient-to-r from-cyber-primary to-cyber-secondary mx-auto mt-4 rounded-full" />
        </div>

        {/* Categories Tab Selector */}
        <div className="flex flex-wrap gap-2 justify-center mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-2.5 rounded-full font-display text-xs md:text-sm tracking-wide cursor-pointer transition-all border ${
                selectedCategory === cat
                  ? 'bg-gradient-to-r from-cyber-primary to-cyber-secondary border-transparent text-white shadow-md'
                  : 'bg-white/5 border-white/5 hover:border-cyber-primary/30 text-gray-400 hover:text-white dark:text-gray-400 dark:hover:text-white light-mode:text-gray-600 light-mode:hover:text-gray-900 light-mode:bg-gray-100 light-mode:border-gray-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <motion.div
          layout
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((proj, idx) => (
              <motion.div
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                key={proj._id || proj.title || idx}
                className="glass-card flex flex-col h-full overflow-hidden group border border-white/5"
              >
                {/* Project Image Banner */}
                <div className="relative h-48 overflow-hidden shrink-0">
                  <img
                    src={proj.image || 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=600'}
                    alt={proj.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {/* Category indicator tag */}
                  <span className="absolute top-4 left-4 font-mono text-[9px] uppercase tracking-widest px-2.5 py-1 rounded bg-[#0a0b12]/90 backdrop-blur-md text-cyber-primary border border-cyber-primary/20">
                    {proj.category}
                  </span>
                </div>

                {/* Project Content Body */}
                <div className="p-6 flex flex-col justify-between flex-grow">
                  <div>
                    <h3 className="font-display font-bold text-gray-100 dark:text-gray-100 light-mode:text-gray-800 text-lg md:text-xl mb-3 group-hover:text-cyber-secondary transition-colors">
                      {proj.title}
                    </h3>
                    <p className="text-sm text-gray-400 dark:text-gray-400 light-mode:text-gray-600 leading-relaxed mb-6 line-clamp-4">
                      {proj.description}
                    </p>
                  </div>

                  <div>
                    {/* Tech Badges */}
                    <div className="flex flex-wrap gap-1.5 mb-6">
                      {proj.tags.map((tag, tIdx) => (
                        <span
                          key={tIdx}
                          className="text-[10px] font-mono font-medium px-2 py-0.5 rounded bg-white/5 dark:bg-white/5 light-mode:bg-gray-100 text-gray-400 dark:text-gray-300 light-mode:text-gray-600 border border-white/5"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* CTA Links Buttons */}
                    <div className="flex items-center gap-4 border-t border-white/5 pt-4">
                      {proj.githubLink && (
                        <a
                          href={proj.githubLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1.5 text-xs font-display text-gray-400 hover:text-white dark:text-gray-400 dark:hover:text-white light-mode:text-gray-600 light-mode:hover:text-gray-900 transition-colors clickable"
                        >
                          <Github size={14} />
                          Repository
                        </a>
                      )}
                      
                      {proj.liveLink && (
                        <a
                          href={proj.liveLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1.5 text-xs font-display text-cyber-primary hover:text-cyber-secondary transition-colors ml-auto clickable"
                        >
                          <ExternalLink size={14} />
                          Live Demo
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
