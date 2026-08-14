import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, AnimatePresence } from 'motion/react';
import { Sparkles, Target, Compass, Cpu, Maximize2 } from 'lucide-react';
import { PORTFOLIO_OWNER } from '../data';

export default function Values() {
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      // Calculate mouse position relative to center of section
      const x = (e.clientX - (rect.left + rect.width / 2)) / 30;
      const y = (e.clientY - (rect.top + rect.height / 2)) / 30;
      mouseX.set(x);
      mouseY.set(y);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  const smoothX = useSpring(mouseX, { damping: 25, stiffness: 100 });
  const smoothY = useSpring(mouseY, { damping: 25, stiffness: 100 });

  // Floating particles state for minimal elegant gold animations
  const [particles, setParticles] = useState<{ id: number; x: number; y: number; size: number; delay: number }[]>([]);

  useEffect(() => {
    // Generate 6 minimal subtle gold drifting particles
    const list = Array.from({ length: 6 }).map((_, i) => ({
      id: i,
      x: Math.random() * 80 + 10, // percent
      y: Math.random() * 80 + 10, // percent
      size: Math.random() * 2 + 1.5, // px
      delay: Math.random() * 5,
    }));
    setParticles(list);
  }, []);

  const coreValues = [
    {
      number: "01",
      title: "PURPOSE-DRIVEN CREATIVITY",
      icon: Sparkles,
    },
    {
      number: "02",
      title: "STRATEGIC THINKING",
      icon: Target,
    },
    {
      number: "03",
      title: "LEADERSHIP",
      icon: Compass,
    },
    {
      number: "04",
      title: "TECHNOLOGY WITH PURPOSE",
      icon: Cpu,
    },
    {
      number: "05",
      title: "ATTENTION TO DETAIL",
      icon: Maximize2,
    },
  ];

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const lineVariants = {
    hidden: { scaleX: 0 },
    visible: {
      scaleX: 1,
      transition: { duration: 1.5, ease: [0.16, 1, 0.3, 1] },
    },
  };

  const verticalLineVariants = {
    hidden: { scaleY: 0 },
    visible: {
      scaleY: 1,
      transition: { duration: 1.5, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section
      id="core-values"
      ref={containerRef}
      className="relative py-28 md:py-36 bg-[#111113] overflow-hidden border-t border-white/5"
    >
      {/* Background Soft Gold Spotlight */}
      <div className="absolute top-[30%] left-[10%] w-[450px] h-[450px] rounded-full bg-[#F0DC6A]/3 blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-20 items-center"
        >
          {/* Left Column: Editorial Magazine Cover (40-45% width) */}
          <div className="lg:col-span-5 relative flex flex-col justify-center items-center lg:items-start min-h-[500px]">
            {/* 1. Faint blueprint/grid overlay */}
            <div className="absolute inset-0 border border-white/5 rounded-[24px] overflow-hidden pointer-events-none bg-[radial-gradient(#ffffff03_1px,transparent_1px)] [background-size:16px_16px]">
              {/* Thin Editorial vertical & horizontal grid lines */}
              <motion.div
                variants={lineVariants}
                className="absolute top-1/4 left-0 right-0 h-[1px] bg-white/5 origin-left"
              />
              <motion.div
                variants={lineVariants}
                className="absolute bottom-1/4 left-0 right-0 h-[1px] bg-[#F0DC6A]/5 origin-left"
              />
              <motion.div
                variants={verticalLineVariants}
                className="absolute left-1/3 top-0 bottom-0 w-[1px] bg-white/5 origin-top"
              />
            </div>

            {/* 2. Giant Chapter Number "02" behind the portrait */}
            <motion.div
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              whileInView={{ opacity: 0.08, y: 0, scale: 1 }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              viewport={{ once: true }}
              className="absolute text-[12rem] md:text-[18rem] font-display font-black text-[#F0DC6A] select-none pointer-events-none -top-10 left-4 z-0"
            >
              02
            </motion.div>

            {/* 3. Subtle Animated drifting Gold Particles */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-[24px] z-10">
              {particles.map((p) => (
                <motion.div
                  key={p.id}
                  className="absolute rounded-full bg-[#F0DC6A]/40"
                  style={{
                    left: `${p.x}%`,
                    top: `${p.y}%`,
                    width: p.size,
                    height: p.size,
                    boxShadow: '0 0 8px rgba(240,220,106,0.5)',
                  }}
                  animate={{
                    y: [0, -35, 0],
                    opacity: [0.2, 0.8, 0.2],
                  }}
                  transition={{
                    duration: 8 + p.id * 2,
                    repeat: Infinity,
                    delay: p.delay,
                    ease: 'easeInOut',
                  }}
                />
              ))}
            </div>

            {/* 4. Mouse Reactive Parallax Portrait Wrapper */}
            <motion.div
              style={{ x: smoothX, y: smoothY }}
              className="relative w-[280px] sm:w-[320px] md:w-[360px] aspect-[3/4] z-10 shadow-[0_30px_60px_rgba(0,0,0,0.6)] group rounded-[24px] overflow-hidden border border-white/5 p-2 bg-[#1B1B1B]"
            >
              {/* Soft gold rim lighting effect */}
              <div className="absolute -inset-1 rounded-[24px] bg-gradient-to-tr from-[#F0DC6A]/10 via-transparent to-white/5 opacity-50 z-20 pointer-events-none group-hover:opacity-100 transition-opacity duration-700" />
              
              {/* Elegant glow inside */}
              <div className="absolute inset-0 rounded-[22px] border border-white/10 z-20 pointer-events-none" />

              {/* Portrait itself, B&W high-contrast */}
              <div className="w-full h-full rounded-[18px] overflow-hidden bg-[#151515]">
                <img
                  src="/src/assets/images/regenerated_image_1786276893837.webp"
                  alt="Kushal B Creative Vision"
                  className="w-full h-full object-cover filter grayscale contrast-125 saturate-0 brightness-95 group-hover:scale-105 transition-transform duration-1000 ease-out"
                  referrerPolicy="no-referrer"
                />
                {/* Visual Vignette */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#111113] via-transparent to-transparent opacity-60 z-10" />
              </div>

              {/* Grid guides & metadata on the portrait */}
              <div className="absolute bottom-6 left-6 right-6 z-20 flex justify-between items-end">
                <div>
                  <span className="block text-[8px] font-mono text-[#F0DC6A] tracking-[0.2em] font-bold">CHAPTER 02</span>
                  <span className="block text-xs font-display font-medium text-white tracking-wide mt-0.5">CORE DIRECTIVES</span>
                </div>
                <div className="w-5 h-5 rounded-full border border-white/10 flex items-center justify-center">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#F0DC6A] animate-pulse" />
                </div>
              </div>
            </motion.div>

            {/* 5. Small Vertical Tagline (Editorial Style) */}
            <div className="hidden lg:flex flex-col items-center gap-4 absolute right-[-40px] top-1/2 -translate-y-1/2 z-20">
              <div className="w-[1px] h-12 bg-white/10" />
              <div className="text-[10px] font-mono tracking-[0.4em] uppercase text-[#B8B8B8]/60 [writing-mode:vertical-lr] flex items-center gap-2 font-semibold">
                DESIGN <span className="text-[#F0DC6A] font-bold">•</span> DIRECT <span className="text-[#F0DC6A] font-bold">•</span> BUILD
              </div>
              <div className="w-[1px] h-12 bg-[#F0DC6A]/20" />
            </div>

            {/* Minimal Geometric Crosshair Accents */}
            <div className="absolute top-4 right-4 text-[10px] font-mono text-white/5 select-none pointer-events-none">
              [45° 23' N / 12° 20' E]
            </div>
          </div>

          {/* Right Column: Premium Core Value Cards (55-60% width) */}
          <div className="lg:col-span-7 flex flex-col gap-5 w-full">
            {/* Header label */}
            <div className="mb-6">
              <span className="font-mono text-xs text-[#F0DC6A] tracking-[0.25em] uppercase block mb-2 font-semibold">
                CHAPTER 02 | ACTION PROTOCOLS
              </span>
              <h3 className="text-4xl md:text-5xl font-display font-light text-white uppercase tracking-tight leading-none">
                CORE <span className="text-[#F0DC6A] font-normal italic">VALUES</span>
              </h3>
            </div>

            {/* 5 Luxury Cards */}
            <div className="flex flex-col gap-5">
              {coreValues.map((val, idx) => {
                const IconComponent = val.icon;
                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-50px' }}
                    transition={{ duration: 0.8, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
                    whileHover={{ y: -5 }}
                    className="group relative h-[100px] min-h-[100px] bg-[#18181A] border border-[#F0DC6A]/10 hover:border-[#F0DC6A]/30 rounded-[24px] px-8 py-5 flex items-center justify-between transition-all duration-300 shadow-md hover:shadow-[0_12px_30px_rgba(240,220,106,0.06)] cursor-pointer overflow-hidden"
                  >
                    {/* Background faint light trace inside card */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#F0DC6A]/1 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 ease-out pointer-events-none" />

                    <div className="flex items-center gap-6">
                      {/* Gold Number with custom monospace styling */}
                      <span className="font-mono text-sm text-[#F0DC6A]/50 group-hover:text-[#F0DC6A] font-semibold transition-colors duration-300">
                        {val.number}
                      </span>

                      {/* Heading */}
                      <h4 className="text-base md:text-lg font-display font-medium text-[#F8F7F4] group-hover:text-white uppercase tracking-wider transition-colors duration-300">
                        {val.title}
                      </h4>
                    </div>

                    {/* Icon with rotation & glow effect */}
                    <div className="relative w-12 h-12 rounded-full bg-white/3 border border-white/5 group-hover:border-[#F0DC6A]/25 flex items-center justify-center shrink-0 text-[#F0DC6A] transition-all duration-300">
                      <IconComponent className="w-5 h-5 text-[#F0DC6A] group-hover:rotate-12 transition-transform duration-500 ease-out" />
                      {/* Glow Behind Icon */}
                      <div className="absolute inset-0 rounded-full bg-[#F0DC6A]/0 group-hover:bg-[#F0DC6A]/5 blur-md transition-all duration-300" />
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
