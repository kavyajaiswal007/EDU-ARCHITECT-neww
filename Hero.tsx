import React, { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Canvas } from '@react-three/fiber';
import { ArrowDownRight } from 'lucide-react';
import { Shishimanu } from './ShishimanuOrb';
import { BrandLogo } from './BrandLogo';

type HeroProps = {
  onNavigate?: (path: '/features' | '/courses' | '/community') => void;
};

const heroLinks = [
  { label: 'Features', path: '/features' as const },
  { label: 'Community', path: '/community' as const }
];

export const Hero = ({ onNavigate }: HeroProps) => {
  const mouse = useRef<[number, number]>([0, 0]);
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouse.current = [
        (e.clientX / window.innerWidth) * 2 - 1,
        -(e.clientY / window.innerHeight) * 2 + 1,
      ];
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section ref={containerRef} className="relative h-screen w-full flex flex-col items-center justify-center overflow-hidden bg-[#050505]">
      {/* Background Particles */}
      <div className="absolute inset-0 z-0 opacity-30">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-yellow-500/18 blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-amber-400/16 blur-[120px]" />
      </div>

      {/* 3D Scene */}
      <div className="absolute inset-0 z-10 pointer-events-none">
        <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
          <Shishimanu mouse={mouse} />
        </Canvas>
      </div>

      {/* Content */}
      <motion.div 
        style={{ y: y1, opacity }}
        className="relative z-20 mx-auto flex max-w-4xl flex-col items-center px-4 text-center"
      >
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: 'easeOut' }}
          className="mb-8 flex flex-wrap items-center justify-center gap-4"
        >
          {heroLinks.map((item) => (
            <button
              key={item.path}
              type="button"
              onClick={() => onNavigate?.(item.path)}
              className="rounded-full border border-yellow-200/20 bg-yellow-400/8 px-6 py-3 text-sm font-semibold text-amber-50/90 backdrop-blur-md transition-all hover:border-yellow-100/35 hover:bg-yellow-400/14 hover:text-white"
            >
              {item.label}
            </button>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-md mb-8"
        >
          <BrandLogo
            className="w-6 h-6 rounded-full overflow-hidden bg-yellow-500/10 border border-white/10 flex items-center justify-center shrink-0"
            imageClassName="w-full h-full object-contain"
            fallbackClassName="w-full h-full rounded-full bg-yellow-500 flex items-center justify-center"
            labelClassName="text-white text-[9px] font-bold"
          />
          <span className="text-xs font-medium text-amber-100 tracking-wider uppercase">Next-Gen Learning Platform</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="text-6xl md:text-8xl font-bold tracking-tighter text-white mb-6 leading-[0.9]"
        >
          Build Your <br />
          <span className="animate-gradient-x bg-gradient-to-r from-yellow-200 via-amber-400 to-yellow-300 bg-clip-text text-transparent">
            Future with Education
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          className="mx-auto mb-12 max-w-2xl text-lg leading-relaxed text-amber-50/72 md:text-xl"
        >
          Powered by AI Architect - <span className="font-semibold text-yellow-300">Shishimanu</span>.
          Discover smarter learning paths, expert-guided courses, and a personalized educational experience built to
          help every student grow with confidence.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 34 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.55, ease: 'easeOut' }}
          className="flex justify-center"
        >
          <button
            type="button"
            onClick={() => onNavigate?.('/courses')}
            className="group inline-flex items-center gap-3 rounded-full border border-yellow-200/30 bg-gradient-to-b from-[#f6d463] via-[#eebc39] to-[#b7770d] px-7 py-4 text-base font-semibold text-[#2a1800] shadow-[0_20px_60px_rgba(234,179,8,0.28)] transition-all duration-300 hover:-translate-y-1 hover:border-yellow-100/45 hover:from-[#f9de7c] hover:via-[#f3ca58] hover:to-[#ca8615] hover:shadow-[0_24px_80px_rgba(245,199,74,0.36)] focus:outline-none focus:ring-2 focus:ring-yellow-200/45 focus:ring-offset-2 focus:ring-offset-[#050505]"
          >
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-black/10 bg-white/25 text-[#2a1800] transition-all duration-300 group-hover:bg-white/35">
              <ArrowDownRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </span>
            <span className="text-left">
              <span className="block text-[11px] uppercase tracking-[0.3em] text-[#5f3a00]/60">Start Learning</span>
              <span className="block text-lg leading-none">Let's Study</span>
            </span>
          </button>
        </motion.div>

      </motion.div>

    </section>
  );
};
