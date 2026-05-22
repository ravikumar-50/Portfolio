import React from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, ExternalLink, Flame, Trophy, GitCommit, Users } from 'lucide-react';

const Profiles = () => {
  // Simple mock helper to generate a month of contribution squares (30 days)
  const renderMockHeatmap = (baseColorClass, count = 28) => {
    const densities = ['bg-white/5', 'opacity-30', 'opacity-65', 'opacity-90'];
    const squares = [];
    for (let i = 0; i < count; i++) {
      // Pick random density for natural look
      const density = densities[Math.floor(Math.random() * densities.length)];
      const cellColor = density === 'bg-white/5' ? 'bg-white/5 border border-white/5' : `${baseColorClass} ${density}`;
      squares.push(<div key={i} className={`w-3.5 h-3.5 rounded-sm ${cellColor}`} />);
    }
    return <div className="grid grid-flow-col grid-rows-4 gap-1">{squares}</div>;
  };

  return (
    <section id="profiles" className="py-20 relative overflow-hidden">
      {/* Blurs */}
      <div className="absolute top-[20%] left-[10%] w-[300px] h-[300px] rounded-full bg-cyber-primary/5 blur-[120px] -z-10" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="font-mono text-xs text-cyber-secondary uppercase tracking-widest mb-2"
          >
            Digital Footprint
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display text-3xl md:text-5xl font-bold tracking-tight text-white dark:text-white light-mode:text-gray-900"
          >
            Coding Profiles
          </motion.h2>
          <div className="w-16 h-1 bg-gradient-to-r from-cyber-primary to-cyber-secondary mx-auto mt-4 rounded-full" />
        </div>

        {/* Profiles Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* GitHub Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="glass-panel p-6 md:p-8 rounded-2xl flex flex-col justify-between hover:border-cyber-primary/20 transition-all border border-white/5"
          >
            <div>
              <div className="flex justify-between items-center mb-6">
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-xl bg-white/5 dark:bg-white/5 light-mode:bg-gray-100 border border-white/5 text-white dark:text-white light-mode:text-black">
                    <Github size={24} />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-lg text-gray-200 dark:text-gray-100 light-mode:text-gray-900">
                      GitHub
                    </h3>
                    <span className="text-xs text-gray-500 font-mono">@krkts</span>
                  </div>
                </div>
                
                <a
                  href="https://github.com/krkts"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-all cursor-pointer"
                >
                  <ExternalLink size={16} />
                </a>
              </div>

              {/* GitHub Stats Row */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="p-4 rounded-xl bg-[#0a0b12] border border-white/5 dark:border-white/5 light-mode:bg-gray-50 light-mode:border-gray-200">
                  <span className="text-[10px] uppercase font-mono tracking-widest text-gray-500">Total Repositories</span>
                  <p className="font-display font-extrabold text-xl text-gray-200 dark:text-gray-200 light-mode:text-gray-800 mt-1">15+</p>
                </div>
                <div className="p-4 rounded-xl bg-[#0a0b12] border border-white/5 dark:border-white/5 light-mode:bg-gray-50 light-mode:border-gray-200">
                  <span className="text-[10px] uppercase font-mono tracking-widest text-gray-500">Yearly Commits</span>
                  <p className="font-display font-extrabold text-xl text-gray-200 dark:text-gray-200 light-mode:text-gray-800 mt-1">200+</p>
                </div>
              </div>
            </div>

            {/* Contribution heat grid mock */}
            <div>
              <span className="text-[10px] uppercase font-mono tracking-widest text-gray-500 block mb-3">Activity Heatmap</span>
              <div className="p-4 rounded-xl bg-[#0a0b12] dark:bg-[#0a0b12] light-mode:bg-gray-150 border border-white/5 flex items-center justify-between gap-4">
                <div className="flex items-center gap-1">
                  <GitCommit size={14} className="text-[#22c55e]" />
                  <span className="text-[10px] text-gray-400 font-mono">Recent Contributions</span>
                </div>
                {renderMockHeatmap('bg-[#22c55e]')}
              </div>
            </div>
          </motion.div>

          {/* LeetCode Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="glass-panel p-6 md:p-8 rounded-2xl flex flex-col justify-between hover:border-cyber-primary/20 transition-all border border-white/5"
          >
            <div>
              <div className="flex justify-between items-center mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-orange-500">
                    {/* LeetCode SVG */}
                    <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path d="M16.102 17.93l-2.69 2.6c-.79.77-1.84 1.2-2.92 1.2-1.08 0-2.13-.43-2.92-1.2l-5.33-5.18c-.83-.81-1.24-1.92-1.24-3.03 0-1.11.41-2.22 1.24-3.03l2.69-2.6 1.63 1.58-2.69 2.62c-.42.4-.62.96-.62 1.51s.2 1.11.62 1.51l5.33 5.18c.42.4.97.6 1.52.6s1.1-.2 1.52-.6l2.69-2.6 1.62 1.58zm1.09-1.61l-1.63-1.58 2.69-2.62c.42-.4.62-.96.62-1.51s-.2-1.11-.62-1.51l-5.33-5.18c-.42-.4-.97-.6-1.52-.6s-1.1.2-1.52.6l-2.69 2.6-1.62-1.58 2.69-2.6c.79-.77 1.84-1.2 2.92-1.2 1.08 0 2.13.43 2.92 1.2l5.33 5.18c.83.81 1.24 1.92 1.24 3.03 0 1.11-.41 2.22-1.24 3.03l-2.69 2.6z"/>
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-lg text-gray-200 dark:text-gray-100 light-mode:text-gray-900">
                      LeetCode
                    </h3>
                    <span className="text-xs text-gray-500 font-mono">@Ravikumar_2005</span>
                  </div>
                </div>
                
                <a
                  href="https://leetcode.com/u/Ravikumar_2005/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-all cursor-pointer"
                >
                  <ExternalLink size={16} />
                </a>
              </div>

              {/* Stats Row */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="p-4 rounded-xl bg-[#0a0b12] border border-white/5 dark:border-white/5 light-mode:bg-gray-50 light-mode:border-gray-200">
                  <span className="text-[10px] uppercase font-mono tracking-widest text-gray-500">Problems Solved</span>
                  <p className="font-display font-extrabold text-xl text-gray-200 dark:text-gray-200 light-mode:text-gray-800 mt-1">200+</p>
                </div>
                <div className="p-4 rounded-xl bg-[#0a0b12] border border-white/5 dark:border-white/5 light-mode:bg-gray-50 light-mode:border-gray-200">
                  <span className="text-[10px] uppercase font-mono tracking-widest text-gray-500">Coding Streak</span>
                  <p className="font-display font-extrabold text-xl text-gray-200 dark:text-gray-200 light-mode:text-gray-800 mt-1 flex items-center gap-1">
                    <Flame size={18} className="text-[#f97316] animate-pulse" />
                    250+ Days
                  </p>
                </div>
              </div>
            </div>

            {/* Heat grid mock */}
            <div>
              <span className="text-[10px] uppercase font-mono tracking-widest text-gray-500 block mb-3">Daily Streak Heatmap</span>
              <div className="p-4 rounded-xl bg-[#0a0b12] dark:bg-[#0a0b12] light-mode:bg-gray-150 border border-white/5 flex items-center justify-between gap-4">
                <div className="flex items-center gap-1">
                  <Flame size={14} className="text-[#f97316]" />
                  <span className="text-[10px] text-gray-400 font-mono">Solved Streak</span>
                </div>
                {renderMockHeatmap('bg-orange-500')}
              </div>
            </div>
          </motion.div>

          {/* CodeChef Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="glass-panel p-6 md:p-8 rounded-2xl flex flex-col justify-between hover:border-cyber-primary/20 transition-all border border-white/5"
          >
            <div>
              <div className="flex justify-between items-center mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-500">
                    <Trophy size={24} />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-lg text-gray-200 dark:text-gray-100 light-mode:text-gray-900">
                      CodeChef
                    </h3>
                    <span className="text-xs text-gray-500 font-mono">@ravikumar_2005</span>
                  </div>
                </div>
                
                <a
                  href="https://www.codechef.com/users/ravikumar_2005"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-all cursor-pointer"
                >
                  <ExternalLink size={16} />
                </a>
              </div>

              {/* Statistics lists */}
              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-[#0a0b12] border border-white/5 dark:border-white/5 light-mode:bg-gray-50 light-mode:border-gray-200 flex items-center justify-between">
                  <span className="text-xs font-display text-gray-400">Division Rank Rating</span>
                  <span className="font-display font-bold text-lg text-white dark:text-white light-mode:text-gray-900">
                    3★ Coder
                  </span>
                </div>
                <div className="p-4 rounded-xl bg-[#0a0b12] border border-white/5 dark:border-white/5 light-mode:bg-gray-50 light-mode:border-gray-200 flex items-center justify-between">
                  <span className="text-xs font-display text-gray-400">Highest Rating</span>
                  <span className="font-mono text-base font-semibold text-cyber-secondary">
                    1600+ Division 3
                  </span>
                </div>
              </div>
            </div>

            <p className="text-xs text-gray-500 font-mono mt-6 leading-relaxed">
              Actively participating in monthly rated challenges and Division contests.
            </p>
          </motion.div>

          {/* LinkedIn Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="glass-panel p-6 md:p-8 rounded-2xl flex flex-col justify-between hover:border-cyber-primary/20 transition-all border border-white/5"
          >
            <div>
              <div className="flex justify-between items-center mb-6">
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-xl bg-white/5 dark:bg-white/5 light-mode:bg-gray-100 border border-white/5 text-white dark:text-white light-mode:text-blue-600">
                    <Linkedin size={24} />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-lg text-gray-200 dark:text-gray-100 light-mode:text-gray-900">
                      LinkedIn
                    </h3>
                    <span className="text-xs text-gray-500 font-mono">Kocherla Ravi Kumar</span>
                  </div>
                </div>
                
                <a
                  href="https://www.linkedin.com/in/kocherla-ravi-kumar-8a1924294/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-all cursor-pointer"
                >
                  <ExternalLink size={16} />
                </a>
              </div>

              {/* Statistics listings */}
              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-[#0a0b12] border border-white/5 dark:border-white/5 light-mode:bg-gray-50 light-mode:border-gray-200 flex items-center justify-between">
                  <span className="text-xs font-display text-gray-400 flex items-center gap-1">
                    <Users size={14} className="text-cyber-primary" />
                    Connections count
                  </span>
                  <span className="font-display font-bold text-base text-white dark:text-white light-mode:text-gray-900">
                    300+ professionals
                  </span>
                </div>
                <div className="p-4 rounded-xl bg-[#0a0b12] border border-white/5 dark:border-white/5 light-mode:bg-gray-50 light-mode:border-gray-200 flex items-center justify-between">
                  <span className="text-xs font-display text-gray-400">Profile Engagement</span>
                  <span className="font-mono text-xs font-semibold text-cyber-secondary">
                    Recruiter Direct-Inquiries Active
                  </span>
                </div>
              </div>
            </div>

            <p className="text-xs text-gray-500 font-mono mt-6 leading-relaxed">
              Open to sharing insights, career updates, and connecting with tech pioneers.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Profiles;
