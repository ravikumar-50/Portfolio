import React, { useEffect, useState } from 'react';

const LoadingScreen = ({ onFinished }) => {
  const [progress, setProgress] = useState(0);
  const [currentText, setCurrentText] = useState('Initializing portfolio resources...');
  const [isFading, setIsFading] = useState(false);

  const logs = [
    'System: Bootstrapping Kocherla Ravi Kumar Portfolio V1...',
    'Module: Setting up React components & Framer engine...',
    'Database: Simulating secure MongoDB handshake...',
    'Security: Verifying JWT admin middleware parameters...',
    'Render: Injecting glassmorphism design variables...',
    'Status: Operational! Enjoy the premium experience...'
  ];

  useEffect(() => {
    // Progress counter interval
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        // Random step values for realistic loading feeling
        const step = Math.floor(Math.random() * 8) + 4;
        return Math.min(prev + step, 100);
      });
    }, 120);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    // Map progress range to status log strings
    const index = Math.min(
      Math.floor((progress / 100) * logs.length),
      logs.length - 1
    );
    setCurrentText(logs[index]);

    if (progress === 100) {
      // Trigger fade out
      const fadeTimeout = setTimeout(() => {
        setIsFading(true);
        const finishTimeout = setTimeout(() => {
          onFinished();
        }, 600); // fade out length
        return () => clearTimeout(finishTimeout);
      }, 500);
      return () => clearTimeout(fadeTimeout);
    }
  }, [progress, onFinished]);

  return (
    <div
      className={`fixed inset-0 w-full h-full z-50 flex flex-col justify-center items-center bg-[#05060b] transition-all duration-700 ease-in-out ${
        isFading ? 'opacity-0 pointer-events-none translate-y-[-100%]' : 'opacity-100'
      }`}
    >
      <div className="max-w-md w-full px-6 flex flex-col items-center">
        {/* Futuristic Cyber Logo */}
        <div className="relative mb-8">
          <div className="w-16 h-16 rounded-lg border-2 border-cyber-secondary flex items-center justify-center text-cyber-secondary font-display font-bold text-2xl shadow-[0_0_20px_rgba(168,85,247,0.3)] animate-pulse">
            KR
          </div>
          <div className="absolute inset-0 w-16 h-16 rounded-lg bg-cyber-primary/20 blur-md -z-10 animate-ping opacity-75" />
        </div>

        {/* Binary Terminal Simulation */}
        <div className="w-full bg-[#0a0b12] border border-white/5 rounded-lg p-4 mb-6 font-mono text-[11px] text-gray-500 shadow-inner h-24 overflow-hidden flex flex-col justify-end">
          <p className="text-cyber-primary/75">&gt; node server.js --status=ready</p>
          <p className="text-cyber-secondary/75">&gt; vite --host --port 3000</p>
          <p className="text-green-500/80 animate-pulse">&gt; {currentText}</p>
        </div>

        {/* Progress Bar & Numeric Percentage */}
        <div className="w-full flex items-center justify-between mb-2 text-sm">
          <span className="font-display tracking-widest text-cyber-primary font-medium text-xs">BOOTING CORE</span>
          <span className="font-mono text-cyber-secondary font-bold">{progress}%</span>
        </div>
        
        {/* Glow Bar Container */}
        <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden relative border border-white/5">
          <div
            className="h-full bg-gradient-to-r from-cyber-primary via-[#6366f1] to-cyber-secondary rounded-full transition-all duration-150 shadow-[0_0_8px_rgba(168,85,247,0.6)]"
            style={{ width: `${progress}%` }}
          />
        </div>

        <p className="text-[10px] text-gray-600 font-mono mt-8 tracking-wider">
          KOCHERLA RAVI KUMAR © 2026
        </p>
      </div>
    </div>
  );
};

export default LoadingScreen;
