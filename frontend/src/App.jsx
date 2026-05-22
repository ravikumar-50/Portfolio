import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Achievements from './components/Achievements';
import Certifications from './components/Certifications';
import Profiles from './components/Profiles';
import Contact from './components/Contact';
import ParticlesBg from './components/ParticlesBg';
import CustomCursor from './components/CustomCursor';
import LoadingScreen from './components/LoadingScreen';
import AdminDashboard from './components/AdminDashboard';

const BACKEND_URL = 'http://localhost:5000';

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [isLightMode, setIsLightMode] = useState(
    localStorage.getItem('theme') === 'light'
  );
  
  const [projects, setProjects] = useState([]);
  const [skills, setSkills] = useState([]);
  const [activeSection, setActiveSection] = useState('home');

  // Sync theme selection to document.body
  useEffect(() => {
    if (isLightMode) {
      document.body.classList.add('light-mode');
      localStorage.setItem('theme', 'light');
    } else {
      document.body.classList.remove('light-mode');
      localStorage.setItem('theme', 'dark');
    }
  }, [isLightMode]);

  // Fetch portfolio data from database
  const refreshAllData = async () => {
    try {
      const projRes = await fetch(`${BACKEND_URL}/api/projects`);
      const projData = await projRes.json();
      if (projRes.ok && projData.success) {
        setProjects(projData.data);
      }

      const skillRes = await fetch(`${BACKEND_URL}/api/skills`);
      const skillData = await skillRes.json();
      if (skillRes.ok && skillData.success) {
        setSkills(skillData.data);
      }
    } catch (err) {
      console.warn('API Server not responding. Loading offline mock portfolio assets.');
    }
  };

  useEffect(() => {
    refreshAllData();
  }, []);

  // Scrollspy to update active navbar section
  useEffect(() => {
    const handleScrollSpy = () => {
      const sections = ['home', 'about', 'skills', 'experience', 'projects', 'achievements', 'certifications', 'contact'];
      const scrollPosition = window.scrollY + 200; // offset

      for (const sectionId of sections) {
        const element = document.getElementById(sectionId);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScrollSpy);
    return () => window.removeEventListener('scroll', handleScrollSpy);
  }, []);

  const toggleTheme = () => {
    setIsLightMode(!isLightMode);
  };

  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToProjects = () => {
    const element = document.getElementById('projects');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* 1. Interactive Background Particles */}
      <ParticlesBg isLightMode={isLightMode} />

      {/* 2. Magnetic cursor element */}
      <CustomCursor />

      {/* 3. Cyber Loading Screen */}
      {isLoading && (
        <LoadingScreen onFinished={() => setIsLoading(false)} />
      )}

      {/* 4. CRUD Admin Dashboard Gate */}
      {isAdminOpen && (
        <AdminDashboard
          backendUrl={BACKEND_URL}
          onClose={() => setIsAdminOpen(false)}
          onRefreshData={refreshAllData}
        />
      )}

      {/* 5. Sticky Navigation Header */}
      <Navbar
        isLightMode={isLightMode}
        toggleTheme={toggleTheme}
        currentSection={activeSection}
        onNavigateAdmin={() => setIsAdminOpen(true)}
      />

      {/* 6. Primary Portfolio Content Blocks */}
      <div className="relative pt-6">
        {/* Sections Wrapper */}
        <main className="w-full">
          <Hero
            onNavigateContact={scrollToContact}
            onNavigateProjects={scrollToProjects}
          />
          
          <div className="max-w-7xl mx-auto px-4 md:px-8 space-y-16">
            <About />
            <Skills skillsData={skills} />
            <Experience />
            <Projects projectsData={projects} />
            <Achievements />
            <Certifications />
            <Profiles />
            <Contact backendUrl={BACKEND_URL} />
          </div>
        </main>

        {/* Dynamic Recruiter Footer */}
        <footer className="w-full py-12 mt-20 border-t border-white/5 bg-[#07080d]/80 backdrop-blur-md relative z-10 text-center">
          <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-left">
              <span className="font-display font-bold text-lg bg-gradient-to-r from-cyber-primary to-cyber-secondary bg-clip-text text-transparent">
                Kocherla Ravi Kumar
              </span>
              <p className="text-xs text-gray-500 font-mono mt-1">
                Aspiring Full Stack Engineer • Portfolio V1
              </p>
            </div>
            
            <div className="text-xs text-gray-400 font-mono">
              Designed with 💜 and React + Tailwind CSS v4 + Mongoose
            </div>

            <div className="text-[10px] text-gray-600 font-mono">
              © {new Date().getFullYear()} Kocherla Ravi Kumar. All Rights Reserved.
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}

export default App;
