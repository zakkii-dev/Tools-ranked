'use client';
// components/ui/ReadingProgress.tsx
import { useEffect, useState } from 'react';
import { motion, useSpring } from 'framer-motion';

export function ReadingProgress() {
  const [progress, setProgress] = useState(0);
  const spring = useSpring(0, { stiffness: 200, damping: 40 });

  useEffect(() => {
    const update = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      setProgress(pct);
      spring.set(pct);
    };
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, [spring]);

  return (
    <div className="fixed top-0 left-0 right-0 z-[60] h-[2px] bg-transparent">
      <motion.div
        className="h-full origin-left"
        style={{
          scaleX: spring.get() / 100,
          background: 'linear-gradient(to right, #00f5ff, #bf00ff)',
        }}
        // use direct style binding
      >
        {/* use a child to bind the spring */}
      </motion.div>
      <ProgressBar spring={spring} />
    </div>
  );
}

function ProgressBar({ spring }: { spring: ReturnType<typeof useSpring> }) {
  return (
    <motion.div
      className="absolute top-0 left-0 h-full"
      style={{
        width: '100%',
        scaleX: spring,
        transformOrigin: 'left',
        background: 'linear-gradient(to right, #00f5ff, #bf00ff, #00ff88)',
        boxShadow: '0 0 10px rgba(0,245,255,0.5)',
      }}
    />
  );
}
