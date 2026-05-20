import React, { useState, useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';

export default function CustomCursor() {
  const [isHovered, setIsHovered] = useState<boolean>(false);
  const [isVisible, setIsVisible] = useState<boolean>(false);

  // Raw mouse coordinates
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  // Springs for smooth movement
  const springConfig = { damping: 30, stiffness: 350, mass: 0.6 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  const cursorXDotSpring = useSpring(cursorX, { damping: 50, stiffness: 800 });
  const cursorYDotSpring = useSpring(cursorY, { damping: 50, stiffness: 800 });

  // Offset calculations so elements are perfectly centered
  const cursorXMain = useTransform(cursorXSpring, (x) => x - 16);
  const cursorYMain = useTransform(cursorYSpring, (y) => y - 16);
  const cursorXDot = useTransform(cursorXDotSpring, (x) => x - 3);
  const cursorYDot = useTransform(cursorYDotSpring, (y) => y - 3);

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    const handleMouseEnter = () => {
      setIsVisible(true);
    };

    window.addEventListener('mousemove', moveCursor);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    const onHoverStart = () => setIsHovered(true);
    const onHoverEnd = () => setIsHovered(false);

    // Apply custom interactions on interactive elements
    const updateListeners = () => {
      const interactives = document.querySelectorAll('button, a, [role="button"], .diamond-interactive');
      interactives.forEach(el => {
        el.addEventListener('mouseenter', onHoverStart);
        el.addEventListener('mouseleave', onHoverEnd);
      });
    };

    updateListeners();

    // Re-bind when DOM changes
    const observer = new MutationObserver(updateListeners);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
      observer.disconnect();
    };
  }, [isVisible, cursorX, cursorY]);

  if (!isVisible) return null;

  return (
    <>
      <motion.div
        id="custom-cursor-main"
        className="fixed top-0 left-0 w-8 h-8 rounded-full border border-neutral-800/25 pointer-events-none z-50 hidden md:block"
        style={{
          x: cursorXMain,
          y: cursorYMain,
          scale: isHovered ? 1.4 : 1,
          borderColor: isHovered ? '#F37021' : 'rgba(17, 17, 21, 0.25)',
          backgroundColor: isHovered ? 'rgba(243, 112, 33, 0.08)' : 'rgba(0, 0, 0, 0)',
        }}
        transition={{ type: 'spring', stiffness: 400, damping: 28 }}
      />
      <motion.div
        id="custom-cursor-dot"
        className="fixed top-0 left-0 w-1.5 h-1.5 rounded-full bg-[#F37021] pointer-events-none z-50 hidden md:block shadow-[0_0_8px_rgba(243,112,33,0.4)]"
        style={{
          x: cursorXDot,
          y: cursorYDot,
        }}
      />
    </>
  );
}
