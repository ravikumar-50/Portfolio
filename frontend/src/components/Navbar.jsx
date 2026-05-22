import React, { useState, useEffect } from 'react';
import { Menu, X, Sun, Moon, Lock } from 'lucide-react';

const Navbar = ({ isLightMode, toggleTheme, currentSection, onNavigateAdmin }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const navItems = [
    { label: 'Home', id: 'home' },
    { label: 'About', id: 'about' },
    { label: 'Skills', id: 'skills' },
    { label: 'Experience', id: 'experience' },
    { label: 'Projects', id: 'projects' },
    { label: 'Achievements', id: 'achievements' },
    { label: 'Certifications', id: 'certifications' },
    { label: 'Contact', id: 'contact' }
  ];

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // offset for sticky navbar
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${
        isScrolled
          ? 'glass-panel py-3 shadow-lg'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <button
          onClick={() => scrollToSection('home')}
          className="font-display font-bold text-xl tracking-wider bg-gradient-to-r from-cyber-primary to-cyber-secondary bg-clip-text text-transparent cursor-pointer flex items-center gap-1.5"
        >
          <span className="text-cyber-primary">&lt;</span>
          Ravi Kumar
          <span className="text-cyber-secondary">/&gt;</span>
        </button>

        {/* Desktop Navigation Links */}
        <div className="hidden lg:flex items-center gap-8">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className={`font-display text-sm tracking-wide transition-colors cursor-pointer relative py-1 ${
                currentSection === item.id
                  ? 'text-cyber-secondary font-semibold'
                  : 'text-gray-400 hover:text-white dark:hover:text-white light-mode:text-gray-600 light-mode:hover:text-gray-900'
              }`}
            >
              {item.label}
              {currentSection === item.id && (
                <span className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-cyber-primary to-cyber-secondary rounded-full" />
              )}
            </button>
          ))}
        </div>

        {/* Actions (Admin portal, Theme Toggle, Mobile Burger Menu) */}
        <div className="flex items-center gap-4">
          {/* Admin portal shortcut */}
          <button
            onClick={onNavigateAdmin}
            className="p-2 rounded-lg bg-white/5 hover:bg-white/10 dark:text-gray-300 light-mode:text-gray-600 hover:text-cyber-secondary transition-colors cursor-pointer"
            title="Admin Dashboard"
          >
            <Lock size={18} />
          </button>

          {/* Theme Toggler */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg bg-white/5 hover:bg-white/10 dark:text-gray-300 light-mode:text-gray-600 hover:text-cyber-primary transition-colors cursor-pointer"
            title={isLightMode ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
          >
            {isLightMode ? <Moon size={18} /> : <Sun size={18} />}
          </button>

          {/* Mobile menu trigger */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 rounded-lg bg-white/5 hover:bg-white/10 dark:text-gray-300 light-mode:text-gray-600 transition-colors cursor-pointer"
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Panel */}
      <div
        className={`lg:hidden fixed top-[60px] left-0 w-full bg-[#0a0b10]/95 backdrop-blur-lg border-b border-white/5 transition-all duration-300 ease-in-out overflow-hidden ${
          isOpen ? 'max-h-[400px] opacity-100 py-6' : 'max-h-0 opacity-0 pointer-events-none'
        }`}
      >
        <div className="flex flex-col items-center gap-4 px-6">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className={`w-full py-2 font-display text-base text-center transition-colors cursor-pointer ${
                currentSection === item.id
                  ? 'text-cyber-secondary font-bold'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
