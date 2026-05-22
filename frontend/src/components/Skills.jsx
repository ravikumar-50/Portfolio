import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Skills = ({ skillsData }) => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [skills, setSkills] = useState([]);

  // Use pre-seeded data if API fails to load skillsData
  const defaultSkills = [
    // Programming
    { name: 'C', category: 'Programming', proficiency: 85 },
    { name: 'Python', category: 'Programming', proficiency: 90 },
    { name: 'Java', category: 'Programming', proficiency: 80 },
    { name: 'JavaScript', category: 'Programming', proficiency: 92 },
    
    // Frontend
    { name: 'HTML', category: 'Frontend', proficiency: 95 },
    { name: 'CSS', category: 'Frontend', proficiency: 90 },
    { name: 'React.js', category: 'Frontend', proficiency: 88 },
    { name: 'Responsive Design', category: 'Frontend', proficiency: 93 },
    
    // Backend
    { name: 'Node.js', category: 'Backend', proficiency: 85 },
    { name: 'Express.js', category: 'Backend', proficiency: 85 },
    
    // Databases
    { name: 'MongoDB', category: 'Databases', proficiency: 88 },
    { name: 'MySQL', category: 'Databases', proficiency: 80 },
    
    // Tools
    { name: 'VS Code', category: 'Tools', proficiency: 95 },
    { name: 'GitHub', category: 'Tools', proficiency: 90 },
    
    // Core Strengths
    { name: 'Data Structures & Algorithms', category: 'Core Strengths', proficiency: 90 },
    { name: 'Problem Solving', category: 'Core Strengths', proficiency: 92 },
    { name: 'API Integration', category: 'Core Strengths', proficiency: 87 },
    { name: 'Responsive UI Development', category: 'Core Strengths', proficiency: 95 }
  ];

  useEffect(() => {
    if (skillsData && skillsData.length > 0) {
      setSkills(skillsData);
    } else {
      setSkills(defaultSkills);
    }
  }, [skillsData]);

  const categories = ['All', 'Programming', 'Frontend', 'Backend', 'Databases', 'Tools', 'Core Strengths'];

  const filteredSkills = selectedCategory === 'All'
    ? skills
    : skills.filter(skill => skill.category === selectedCategory);

  return (
    <section id="skills" className="py-20 relative grid-overlay">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="font-mono text-xs text-cyber-secondary uppercase tracking-widest mb-2"
          >
            Technical Capabilities
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display text-3xl md:text-5xl font-bold tracking-tight text-white dark:text-white light-mode:text-gray-900"
          >
            Technical Skills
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

        {/* Skills Grid */}
        <motion.div
          layout
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill, idx) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.25 }}
                key={skill._id || skill.name || idx}
                className="glass-card p-6 flex flex-col justify-between group cursor-default"
              >
                <div>
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="font-display font-bold text-gray-200 dark:text-gray-200 light-mode:text-gray-800 text-base md:text-lg group-hover:text-cyber-primary transition-colors">
                      {skill.name}
                    </h3>
                    <span className="font-mono text-xs font-semibold text-cyber-secondary">
                      {skill.proficiency}%
                    </span>
                  </div>

                  <span className="text-[10px] uppercase font-mono tracking-widest px-2.5 py-1 rounded bg-white/5 dark:bg-white/5 light-mode:bg-gray-100 text-gray-500 dark:text-gray-400 light-mode:text-gray-600 border border-white/5">
                    {skill.category}
                  </span>
                </div>

                {/* Progress bar */}
                <div className="w-full h-1.5 bg-white/5 dark:bg-white/5 light-mode:bg-gray-200 rounded-full overflow-hidden mt-6 relative border border-white/5">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.proficiency}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.1 }}
                    className="h-full bg-gradient-to-r from-cyber-primary to-cyber-secondary rounded-full shadow-[0_0_8px_rgba(168,85,247,0.5)]"
                  />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
