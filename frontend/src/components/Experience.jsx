import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Briefcase, ChevronRight, GraduationCap } from 'lucide-react';

const Experience = () => {
  const experiences = [
    {
      role: 'Full Stack Development Intern',
      company: 'Web Stack Academy',
      period: 'Internship Duration',
      icon: <Briefcase className="text-cyber-secondary" size={20} />,
      highlights: [
        'Engaged in end-to-end full-stack web application development cycles.',
        'Designed and built a robust Food Ordering Web Application utilizing the MERN stack.',
        'Engineered fully responsive, grid-based frontend user interfaces with optimized render pathways.',
        'Wired dynamic API integration, authentication handshakes, and stateful cart systems.',
        'Acquired substantial knowledge of industry deployment workflows, CORS handling, and environment security.'
      ]
    }
  ];

  return (
    <section id="experience" className="py-20 relative">
      {/* Background Glowing Blurs */}
      <div className="absolute top-[30%] right-[5%] w-[300px] h-[300px] rounded-full bg-cyber-secondary/5 blur-[120px] -z-10" />

      <div className="max-w-4xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="font-mono text-xs text-cyber-secondary uppercase tracking-widest mb-2"
          >
            My Career Path
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display text-3xl md:text-5xl font-bold tracking-tight text-white dark:text-white light-mode:text-gray-900"
          >
            Internship Experience
          </motion.h2>
          <div className="w-16 h-1 bg-gradient-to-r from-cyber-primary to-cyber-secondary mx-auto mt-4 rounded-full" />
        </div>

        {/* Timeline Layout */}
        <div className="relative border-l-2 border-white/5 dark:border-white/5 light-mode:border-gray-200 pl-8 ml-4 md:ml-12 space-y-12">
          {experiences.map((exp, idx) => (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              key={idx}
              className="relative"
            >
              {/* Floating Timeline Icon Node */}
              <div className="absolute -left-[53px] top-1.5 w-10 h-10 rounded-xl bg-[#0e1017] dark:bg-[#0e1017] light-mode:bg-white border border-cyber-secondary shadow-[0_0_15px_rgba(168,85,247,0.3)] flex items-center justify-center">
                {exp.icon}
              </div>

              {/* Experience Card */}
              <div className="glass-panel p-6 md:p-8 rounded-2xl relative overflow-hidden group">
                {/* Neon card boundary glow overlay */}
                <div className="absolute top-0 left-0 w-1.5 h-full bg-gradient-to-b from-cyber-primary to-cyber-secondary" />

                {/* Subtitle details */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-6">
                  <div>
                    <h3 className="font-display text-xl md:text-2xl font-bold text-gray-100 dark:text-gray-100 light-mode:text-gray-900 group-hover:text-cyber-primary transition-colors">
                      {exp.role}
                    </h3>
                    <span className="font-display font-medium text-cyber-secondary text-sm">
                      {exp.company}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 px-3 py-1 rounded bg-white/5 dark:bg-white/5 light-mode:bg-gray-100 border border-white/5 text-xs font-mono text-gray-400 dark:text-gray-300 light-mode:text-gray-600 w-fit">
                    <Calendar size={12} className="text-cyber-primary" />
                    {exp.period}
                  </div>
                </div>

                {/* Bullets lists */}
                <ul className="space-y-3">
                  {exp.highlights.map((bullet, bIdx) => (
                    <li
                      key={bIdx}
                      className="flex items-start gap-2.5 text-sm md:text-base text-gray-400 dark:text-gray-400 light-mode:text-gray-600 leading-relaxed"
                    >
                      <ChevronRight size={18} className="text-cyber-primary mt-1 shrink-0" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
