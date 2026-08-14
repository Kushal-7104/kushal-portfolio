import { useEffect } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';
import { ArrowDown, ArrowUpRight, Award, Cpu } from 'lucide-react';
import { PORTFOLIO_OWNER } from '../data';

interface HeroProps {
  onHireClick: () => void;
  onProjectsClick: () => void;
}

export default function Hero({ onHireClick, onProjectsClick }: HeroProps) {
  // Mouse Parallax Effect Coordination (Apple/Cuberto style)
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 30, stiffness: 100 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      // Map to center offsets (-1 to 1 range)
      const x = (e.clientX - innerWidth / 2) / (innerWidth / 2);
      const y = (e.clientY - innerHeight / 2) / (innerHeight / 2);
      mouseX.set(x * 15); // Subtle luxury parallax
      mouseY.set(y * 15);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <section
      id="hero"
      className="relative min-h-screen w-full flex items-center justify-center pt-28 md:pt-36 pb-16 overflow-hidden bg-[#111111]"
    >
      {/* Soft lighting gradients - Cinema luxury glow */}
      <div className="absolute top-[10%] left-[20%] w-[400px] md:w-[600px] h-[400px] md:h-[600px] rounded-full bg-[#F0DC6A]/5 blur-[140px] pointer-events-none" />
      <div className="absolute bottom-[10%] right-[15%] w-[350px] md:w-[500px] h-[350px] md:h-[500px] rounded-full bg-white/3 blur-[120px] pointer-events-none" />

      {/* Hero Content Container */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-12 items-center relative z-10">
        {/* Left Side: Editorial Typography & Copy */}
        <motion.div
          className="lg:col-span-7 flex flex-col items-start text-left"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >


          {/* Huge Main Headline - DESIGN. DIRECT. BUILD. */}
          <h1 className="font-display text-6xl sm:text-7xl md:text-[8rem] leading-[0.9] tracking-tight italic text-white mb-8 select-none font-normal">
            Design. <br />
            <span className="text-[#F0DC6A] block my-1">
              Direct.
            </span>
            Build.
          </h1>

          {/* Core Subtitle / Pitch - Highly readable, accessible colors */}
          <p className="text-lg md:text-xl font-sans font-light tracking-wide text-[#D9D9D9] mb-8 max-w-xl leading-relaxed">
            {PORTFOLIO_OWNER.brandStatement}
          </p>

          {/* Roles sub-line */}
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2 mb-10 font-mono text-xs text-[#B8B8B8]">
            {PORTFOLIO_OWNER.roles.map((role, idx) => (
              <span key={idx} className="flex items-center gap-1.5">
                {idx > 0 && <span className="text-white/20 mx-1.5 font-light">|</span>}
                <span className="text-[#F0DC6A]">•</span> {role}
              </span>
            ))}
          </div>

          {/* Dual Action Buttons (Rounded, premium luxury agency styles) */}
          <div className="flex flex-wrap items-center gap-5">
            <button
              onClick={onProjectsClick}
              className="group flex items-center gap-2 px-8 py-4 border border-[#F0DC6A] bg-[#F0DC6A] text-sm font-semibold tracking-wider text-[#111111] hover:bg-transparent hover:text-white hover:border-white/30 transition-all duration-300 cursor-pointer rounded-full shadow-[0_8px_25px_rgba(240,220,106,0.18)]"
            >
              EXPLORE WORKS
              <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
            <button
              onClick={onHireClick}
              className="group flex items-center gap-2 px-8 py-4 border border-white/10 bg-white/3 text-sm font-semibold tracking-wider text-white hover:border-[#F0DC6A] hover:text-[#F0DC6A] hover:bg-[#F0DC6A]/5 transition-all duration-300 cursor-pointer rounded-full"
            >
              CONTACT
            </button>
          </div>


        </motion.div>

        {/* Right Side: Portrait Image with Mouse-Parallax Depth */}
        <motion.div
          className="lg:col-span-5 relative w-full aspect-[4/5] md:max-w-[420px] lg:max-w-none mx-auto flex items-center justify-center"
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
        >
          {/* Static geometric glass rings behind */}
          <div className="absolute -inset-4 rounded-full border border-white/5 animate-[spin_60s_linear_infinite]" />
          <div className="absolute -inset-10 rounded-full border border-[#F0DC6A]/5 animate-[spin_100s_linear_infinite_reverse]" />

          {/* Mouse Reactive Outer Floating Frame - Rounded 24px Premium */}
          <motion.div
            style={{ x: smoothX, y: smoothY }}
            className="relative w-full h-full glass-card p-3 flex items-center justify-center select-none overflow-hidden group shadow-[0_20px_50px_rgba(0,0,0,0.6)] border border-white/5 rounded-[24px] bg-[#1B1B1B]"
          >
            {/* Glossy Reflection Highlight */}
            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out z-10 pointer-events-none" />

            {/* Main Portrait Image - Vivid & Vibrant as requested */}
            <div className="relative w-full h-full overflow-hidden rounded-[16px] border border-white/5 bg-[#1E1E1E]">
              <img
                src="/src/assets/images/regenerated_image_1786276891269.jpg"
                alt="Kushal B Portrait"
                className="w-full h-full object-cover brightness-100 contrast-100 group-hover:scale-105 transition-all duration-700 ease-out"
                referrerPolicy="no-referrer"
              />
              {/* Soft, beautiful linear overlay - not overly dark */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/40 via-transparent to-transparent opacity-50" />
            </div>

            {/* Floating Info Plate - Premium Rounded glass */}
            <div className="absolute bottom-6 left-6 right-6 bg-[#1B1B1B]/95 backdrop-blur-md border border-white/5 rounded-2xl p-4 flex items-center justify-between z-10 shadow-2xl font-mono">
              <div>
                <span className="block text-[9px] text-[#F0DC6A] uppercase tracking-widest font-bold">STUDIO ARCHIVE</span>
                <span className="block text-xs text-white font-bold">{PORTFOLIO_OWNER.name}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#F0DC6A] animate-pulse" />
                <span className="text-[9px] text-[#F0DC6A] font-bold uppercase tracking-wider">AVAILABLE</span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom Scroll Indicator Arrow */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 select-none pointer-events-none opacity-80">
        <span className="font-mono text-[9px] tracking-widest text-[#B8B8B8] font-semibold">DISCOVER DIRECTIVES</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown className="w-4 h-4 text-[#F0DC6A]" />
        </motion.div>
      </div>
    </section>
  );
}
