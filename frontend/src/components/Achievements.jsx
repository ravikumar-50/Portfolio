import React from 'react';
import { motion } from 'framer-motion';
import { Award, Zap, Code2, Trophy, Sparkles } from 'lucide-react';

const Achievements = () => {
  const stats = [
    {
      icon: <Code2 className="text-cyber-primary" size={24} />,
      metric: '200+',
      label: 'LeetCode Problems Solved',
      desc: 'Focused on arrays, trees, dynamic programming, and graphs.'
    },
    {
      icon: <Award className="text-cyber-secondary" size={24} />,
      metric: '3★ Coder',
      label: 'CodeChef Rating',
      desc: 'Ranked in the competitive coding arena (username: ravikumar_2005).'
    },
    {
      icon: <Zap className="text-cyber-primary" size={24} />,
      metric: '250+',
      label: 'Day Coding Streak',
      desc: 'Consistent daily problem-solving dedication across platforms.'
    },
    {
      icon: <Sparkles className="text-cyber-secondary" size={24} />,
      metric: 'Winner',
      label: 'Blind Coding (Anveshana)',
      desc: 'First place winner of the blind coding challenge event at Anveshana Fest.'
    }
  ];

  const badges = [
    { name: 'LeetCode 50-Day Streak', issuer: 'LeetCode', year: '2025' },
    { name: 'LeetCode 100-Day Streak', issuer: 'LeetCode', year: '2025' },
    { name: 'CodeChef Long Challenge', issuer: 'CodeChef Division 3', year: '2024' }
  ];

  return (
    <section id="achievements" className="py-20 relative overflow-hidden">
      {/* Glow Blur */}
      <div className="absolute bottom-[10%] right-[10%] w-[350px] h-[350px] rounded-full bg-cyber-secondary/5 blur-[120px] -z-10 animate-pulse" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="font-mono text-xs text-cyber-secondary uppercase tracking-widest mb-2"
          >
            Proof of Excellence
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display text-3xl md:text-5xl font-bold tracking-tight text-white dark:text-white light-mode:text-gray-900"
          >
            Coding Achievements
          </motion.h2>
          <div className="w-16 h-1 bg-gradient-to-r from-cyber-primary to-cyber-secondary mx-auto mt-4 rounded-full" />
        </div>

        {/* Counter Stats Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, idx) => (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              key={idx}
              className="glass-card p-6 flex flex-col justify-between h-[220px] relative overflow-hidden group hover:border-cyber-primary/45 hover:shadow-[0_0_20px_rgba(59,130,246,0.1)] transition-all"
            >
              {/* Backglow element */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-cyber-primary/5 to-cyber-secondary/5 rounded-full blur-xl group-hover:scale-125 transition-transform" />
              
              <div className="p-3 rounded-xl bg-white/5 dark:bg-white/5 light-mode:bg-gray-100 border border-white/5 w-fit">
                {stat.icon}
              </div>

              <div className="mt-4">
                <h3 className="font-display font-extrabold text-3xl md:text-4xl text-white dark:text-white light-mode:text-gray-900 tracking-tight mb-1">
                  {stat.metric}
                </h3>
                <h4 className="font-display font-semibold text-sm text-gray-200 dark:text-gray-200 light-mode:text-gray-800 mb-1.5">
                  {stat.label}
                </h4>
                <p className="text-[11px] leading-relaxed text-gray-400 dark:text-gray-400 light-mode:text-gray-500">
                  {stat.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Badges and Streaks list */}
        <div className="glass-panel p-6 md:p-8 rounded-2xl">
          <h3 className="font-display font-bold text-lg md:text-xl text-gray-200 dark:text-gray-100 light-mode:text-gray-800 mb-6 flex items-center gap-2">
            <Zap className="text-cyber-secondary animate-bounce" size={20} />
            Streak Badges & Extra Accolades
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            {badges.map((badge, bIdx) => (
              <div
                key={bIdx}
                className="flex items-center gap-4 p-4 rounded-xl bg-[#0a0b12] border border-white/5 dark:border-white/5 light-mode:bg-gray-50 light-mode:border-gray-200 relative overflow-hidden group hover:border-cyber-secondary/30 transition-all"
              >
                <div className="w-12 h-12 rounded-lg bg-cyber-secondary/10 flex items-center justify-center text-cyber-secondary border border-cyber-secondary/20">
                  <Award size={22} className="group-hover:rotate-12 transition-transform" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-sm text-gray-200 dark:text-gray-200 light-mode:text-gray-850">
                    {badge.name}
                  </h4>
                  <p className="text-[10px] text-gray-500 font-mono">
                    Issued by {badge.issuer} • {badge.year}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Achievements;
