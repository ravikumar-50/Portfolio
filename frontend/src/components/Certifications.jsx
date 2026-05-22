import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, FileCheck2, ExternalLink } from 'lucide-react';

const Certifications = () => {
  const certs = [
    {
      title: 'Data Structures and Algorithms using Python',
      issuer: 'CodeChef',
      date: 'Earned 2024',
      link: '#',
      skills: ['Algorithms', 'Python', 'Complexity Analysis', 'Problem Solving']
    },
    {
      title: 'Frontend Development',
      issuer: 'CodeChef',
      date: 'Earned 2024',
      link: '#',
      skills: ['HTML5', 'CSS3', 'JavaScript', 'Responsive UI', 'DOM Manipulation']
    },
    {
      title: 'SQL Certification',
      issuer: 'GeeksforGeeks SkillUp',
      date: 'Earned 2024',
      link: '#',
      skills: ['Database Queries', 'MySQL', 'Joins & Subqueries', 'Database Design']
    },
    {
      title: 'Java Certification',
      issuer: 'HackerRank',
      date: 'Earned 2024',
      link: '#',
      skills: ['Object Oriented Programming', 'Java Core', 'Exception Handling', 'Collections']
    }
  ];

  return (
    <section id="certifications" className="py-20 relative grid-overlay">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="font-mono text-xs text-cyber-secondary uppercase tracking-widest mb-2"
          >
            Verified Credentials
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display text-3xl md:text-5xl font-bold tracking-tight text-white dark:text-white light-mode:text-gray-900"
          >
            Certifications
          </motion.h2>
          <div className="w-16 h-1 bg-gradient-to-r from-cyber-primary to-cyber-secondary mx-auto mt-4 rounded-full" />
        </div>

        {/* Certifications Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {certs.map((cert, idx) => (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              key={idx}
              className="glass-card p-6 md:p-8 flex flex-col md:flex-row gap-6 relative overflow-hidden group hover:border-cyber-primary/30 transition-all border border-white/5"
            >
              {/* Credentials Icon Emblem */}
              <div className="w-16 h-16 rounded-xl bg-cyber-primary/10 border border-cyber-primary/20 flex items-center justify-center text-cyber-primary shrink-0 group-hover:scale-105 transition-transform">
                <FileCheck2 size={28} />
              </div>

              {/* Certification Details */}
              <div className="flex-grow flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start gap-4 mb-2">
                    <h3 className="font-display font-bold text-lg text-gray-100 dark:text-gray-100 light-mode:text-gray-900 leading-snug group-hover:text-cyber-secondary transition-colors">
                      {cert.title}
                    </h3>
                  </div>
                  
                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-xs font-display font-semibold text-cyber-primary uppercase tracking-wider">
                      {cert.issuer}
                    </span>
                    <span className="text-gray-600 dark:text-gray-500">•</span>
                    <span className="text-xs text-gray-400 dark:text-gray-400 light-mode:text-gray-500 font-mono">
                      {cert.date}
                    </span>
                  </div>
                </div>

                <div>
                  {/* Skills badges */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {cert.skills.map((skill, sIdx) => (
                      <span
                        key={sIdx}
                        className="text-[9px] font-mono font-medium px-2 py-0.5 rounded bg-white/5 dark:bg-white/5 light-mode:bg-gray-100 text-gray-400 dark:text-gray-300 light-mode:text-gray-600 border border-white/5"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>

                  {/* Verification link */}
                  <a
                    href={cert.link}
                    onClick={(e) => {
                      e.preventDefault();
                      alert(`Verification link triggered: Querying database record for ${cert.title}`);
                    }}
                    className="inline-flex items-center gap-1.5 text-xs font-display font-semibold text-cyber-secondary hover:text-cyber-primary transition-colors cursor-pointer group/link"
                  >
                    <ShieldCheck size={14} className="text-[#10b981]" />
                    Verify Certificate
                    <ExternalLink size={12} className="group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
