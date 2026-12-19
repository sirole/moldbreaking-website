import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

const CustomCursor = () => {
  const [isHovering, setIsHovering] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  // Main dot: track the mouse 1:1, no spring — zero perceived lag
  const dotX = useMotionValue(-100);
  const dotY = useMotionValue(-100);

  // Outer ring + glow: soft spring for a trailing follow feel
  const ringX = useSpring(dotX, { stiffness: 250, damping: 25, mass: 0.5 });
  const ringY = useSpring(dotY, { stiffness: 250, damping: 25, mass: 0.5 });

  useEffect(() => {
    // Only show custom cursor on desktop
    const isMobile = window.matchMedia('(pointer: coarse)').matches;
    if (isMobile) return;

    setIsVisible(true);

    let raf = 0;
    let pendingX = -100;
    let pendingY = -100;

    const handleMouseMove = (e: MouseEvent) => {
      pendingX = e.clientX;
      pendingY = e.clientY;
      // Write to motion values inside rAF to avoid duplicate updates per frame
      if (!raf) {
        raf = requestAnimationFrame(() => {
          raf = 0;
          dotX.set(pendingX);
          dotY.set(pendingY);
        });
      }
    };

    // Delegated hover tracking — one listener for the whole document,
    // works for elements added dynamically (route changes, etc.)
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      setIsHovering(!!target?.closest('a, button, [data-cursor-hover], input, textarea, select, [role="button"]'));
    };
    const handleMouseOut = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest('a, button, [data-cursor-hover], input, textarea, select, [role="button"]')) {
        setIsHovering(false);
      }
    };

    const handleMouseEnter = () => setIsVisible(true);
    const handleMouseLeave = () => setIsVisible(false);

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseover', handleMouseOver, { passive: true });
    document.addEventListener('mouseout', handleMouseOut, { passive: true });
    document.addEventListener('mouseenter', handleMouseEnter);
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseout', handleMouseOut);
      document.removeEventListener('mouseenter', handleMouseEnter);
      document.removeEventListener('mouseleave', handleMouseLeave);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [dotX, dotY]);

  if (!isVisible) return null;

  return (
    <>
      {/* Main cursor dot — instant tracking */}
      <motion.div
        className="fixed top-0 left-0 w-3 h-3 bg-brand-yellow rounded-full pointer-events-none z-[9999] ring-1 ring-black/25 will-change-transform"
        style={{
          x: dotX,
          y: dotY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          scale: isHovering ? 2.5 : 1,
        }}
        transition={{ duration: 0.15 }}
      />

      {/* Outer ring — soft trailing follow */}
      <motion.div
        className="fixed top-0 left-0 w-8 h-8 border rounded-full pointer-events-none z-[9998] will-change-transform"
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
          borderColor: 'rgba(199, 161, 0, 0.35)',
        }}
        animate={{
          scale: isHovering ? 1.6 : 1,
          borderColor: isHovering ? 'rgba(199, 161, 0, 0.8)' : 'rgba(199, 161, 0, 0.35)',
        }}
        transition={{ duration: 0.2 }}
      />

      {/* Glow effect */}
      <motion.div
        className="fixed top-0 left-0 w-20 h-20 rounded-full pointer-events-none z-[9997] will-change-transform"
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
          background: 'radial-gradient(circle, rgba(255, 226, 37, 0.12) 0%, transparent 70%)',
        }}
      />
    </>
  );
};

export default CustomCursor;
