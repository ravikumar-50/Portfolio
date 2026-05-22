import React, { useEffect, useState, useRef } from 'react';

const CustomCursor = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [trailPosition, setTrailPosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [isHidden, setIsHidden] = useState(true);
  
  const trailRef = useRef(null);
  const requestRef = useRef();
  const previousTimeRef = useRef();

  useEffect(() => {
    const handleMouseMove = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });
      setIsHidden(false);
    };

    const handleMouseLeave = () => {
      setIsHidden(true);
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', () => setIsHidden(false));

    // Handle interactive hovers
    const addHoverListeners = () => {
      const clickables = document.querySelectorAll('a, button, select, input, textarea, [role="button"], .clickable');
      clickables.forEach((el) => {
        el.addEventListener('mouseenter', () => setIsHovering(true));
        el.addEventListener('mouseleave', () => setIsHovering(false));
      });
    };

    addHoverListeners();

    // Set up a MutationObserver to listen for dynamically added items (e.g. project cards changing)
    const observer = new MutationObserver(addHoverListeners);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      observer.disconnect();
    };
  }, []);

  // Liquid trail animation using requestAnimationFrame
  useEffect(() => {
    const animateTrail = (time) => {
      if (previousTimeRef.current !== undefined) {
        // Linear interpolation for smooth trailing lag
        setTrailPosition((prev) => ({
          x: prev.x + (position.x - prev.x) * 0.15,
          y: prev.y + (position.y - prev.y) * 0.15,
        }));
      }
      previousTimeRef.current = time;
      requestRef.current = requestAnimationFrame(animateTrail);
    };

    requestRef.current = requestAnimationFrame(animateTrail);
    return () => cancelAnimationFrame(requestRef.current);
  }, [position]);

  if (isHidden) return null;

  return (
    <>
      {/* Outer Glow Ring */}
      <div
        ref={trailRef}
        className={`custom-cursor fixed pointer-events-none rounded-full border border-cyber-secondary/50 -translate-x-1/2 -translate-y-1/2 z-50 transition-all duration-300 ${
          isHovering 
            ? 'w-12 h-12 bg-cyber-secondary/15 border-cyber-primary shadow-[0_0_20px_rgba(59,130,246,0.5)]' 
            : 'w-8 h-8 bg-transparent'
        }`}
        style={{
          left: `${trailPosition.x}px`,
          top: `${trailPosition.y}px`,
        }}
      />
      {/* Inner Solid Dot */}
      <div
        className="custom-cursor fixed w-2 h-2 bg-gradient-to-r from-cyber-primary to-cyber-secondary pointer-events-none rounded-full -translate-x-1/2 -translate-y-1/2 z-50 transition-transform duration-100"
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`,
          transform: `translate3d(-50%, -50%, 0) scale(${isHovering ? 1.5 : 1})`,
        }}
      />
    </>
  );
};

export default CustomCursor;
