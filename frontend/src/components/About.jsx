import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Award, Target, Brain, Heart, GraduationCap } from 'lucide-react';

const About = () => {
  const highlights = [
    {
      icon: <GraduationCap className="text-cyber-primary" size={24} />,
      title: 'Education',
      description: 'B.Tech in Information Technology'
    },
    {
      icon: <Award className="text-cyber-secondary" size={24} />,
      title: 'Academic Score',
      description: 'CGPA: 9.0 (Top Tier)'
    },
    {
      icon: <Brain className="text-cyber-primary" size={24} />,
      title: 'Problem Solving',
      description: 'Strong interest in DSA & competitive coding'
    },
    {
      icon: <Target className="text-cyber-secondary" size={24} />,
      title: 'Career Focus',
      description: 'Aspiring professional Full Stack Engineer'
    }
  ];

  return (
    <section id="about" className="py-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="font-mono text-xs text-cyber-secondary uppercase tracking-widest mb-2"
          >
            Get To Know Me
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display text-3xl md:text-5xl font-bold tracking-tight text-white dark:text-white light-mode:text-gray-900"
          >
            About Me
          </motion.h2>
          <div className="w-16 h-1 bg-gradient-to-r from-cyber-primary to-cyber-secondary mx-auto mt-4 rounded-full" />
        </div>

        {/* Layout Grid */}
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Detailed summary panel */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-6"
          >
            <h3 className="font-display text-2xl font-semibold bg-gradient-to-r from-cyber-primary to-cyber-secondary bg-clip-text text-transparent">
              B.Tech IT Student & Passionate Developer
            </h3>
            
            <p className="text-gray-400 dark:text-gray-400 light-mode:text-gray-600 leading-relaxed">
              I am currently pursuing my **B.Tech in Information Technology** at the **Sasi Institute of Technology and Engineering (SITE)** in Andhra Pradesh, India. With an outstanding academic score of **9.0 CGPA**, I merge strong fundamental theoretical knowledge with passionate hands-on coding.
            </p>

            <p className="text-gray-400 dark:text-gray-400 light-mode:text-gray-600 leading-relaxed">
              My core engineering strength lies in **Data Structures and Algorithms (DSA)** and competitive programming. I love breaking down complex, messy problems into clean, scalable, and optimized code solutions.
            </p>

            <p className="text-gray-400 dark:text-gray-400 light-mode:text-gray-600 leading-relaxed">
              As an aspiring **Full Stack Engineer**, I specialize in building end-to-end web applications using modern, robust stacks. I have practical experience building responsive web interfaces, handling state management in React, and integrating REST API architectures in Express/Node.js.
            </p>

            {/* Micro Details Row */}
            <div className="p-4 rounded-xl border border-white/5 bg-white/5 dark:bg-white/5 light-mode:bg-gray-100 flex items-center gap-3 text-sm text-gray-400 dark:text-gray-300 light-mode:text-gray-700">
              <Heart className="text-[#ef4444] animate-pulse shrink-0" size={18} />
              <span>
                Driven by clean code, beautiful responsive layouts, and solving real-world challenges through technology.
              </span>
            </div>
          </motion.div>

          {/* Quick Metrics Grid */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {highlights.map((item, idx) => (
              <div
                key={idx}
                className="glass-card p-6 flex flex-col justify-between h-[180px] group cursor-default"
              >
                <div className="p-3 rounded-lg bg-white/5 group-hover:bg-white/10 w-fit transition-colors">
                  {item.icon}
                </div>
                <div>
                  <h4 className="font-display font-bold text-base text-gray-200 dark:text-gray-200 light-mode:text-gray-800 mb-1 group-hover:text-cyber-secondary transition-colors">
                    {item.title}
                  </h4>
                  <p className="text-xs text-gray-400 dark:text-gray-400 light-mode:text-gray-500 leading-normal">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
