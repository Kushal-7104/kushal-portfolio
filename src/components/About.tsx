import { motion } from 'motion/react';
import { Target, Sparkles, BookOpen, Heart, Cpu } from 'lucide-react';
import { PORTFOLIO_OWNER } from '../data';

export default function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
    },
  };



  return (
    <section id="philosophy" className="relative py-28 md:py-36 bg-[#151515] overflow-hidden border-t border-white/5">
      {/* Absolute Decorative Premium Spotlights */}
      <div className="absolute top-[20%] right-[-10%] w-[500px] h-[500px] rounded-full bg-[#F0DC6A]/3 blur-[140px] pointer-events-none" />
      <div className="absolute bottom-[10%] left-[-10%] w-[400px] h-[400px] rounded-full bg-white/3 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-12 items-start"
        >
          {/* Left Column: Chapter Title & Editorial Picture Graphic */}
          <div className="lg:col-span-5 flex flex-col gap-10">
            <motion.div variants={itemVariants}>
              <span className="font-mono text-xs text-[#F0DC6A] tracking-[0.2em] uppercase block mb-3 font-semibold">
                CHAPTER 01 | DIRECTIVE VALUES
              </span>
              <h2 className="font-display text-5xl sm:text-6xl md:text-7xl text-white tracking-tight leading-none uppercase italic">
                CREATIVE <br />
                <span className="text-[#F0DC6A] block mt-1 font-normal">
                  Philosophy
                </span>
              </h2>
            </motion.div>

            {/* Cinematic Picture - Vibrant and detailed */}
            <motion.div
              variants={itemVariants}
              className="relative aspect-[4/3] w-full rounded-[24px] overflow-hidden glass-card p-2.5 group shadow-[0_20px_50px_rgba(0,0,0,0.5)] border border-white/5 bg-[#1B1B1B]"
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-[#111111]/30 opacity-40 z-10 pointer-events-none" />
              <img
                src="https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=800"
                alt="Studio focus and precision"
                className="w-full h-full object-cover rounded-[16px] brightness-100 group-hover:scale-105 transition-all duration-700 ease-out"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-5 left-5 z-20 bg-[#1B1B1B]/95 px-3 py-1.5 border border-white/5 rounded-full font-mono text-[9px] text-[#F0DC6A] tracking-wider uppercase">
                STUDIO CAMERA REGISTRY
              </div>
            </motion.div>

            {/* Quick credentials stat plate (Rounded 24px Depth) */}
            <motion.div variants={itemVariants} className="grid grid-cols-2 gap-4">
              <div className="glass-card p-6 flex flex-col justify-center border-l-2 border-l-[#F0DC6A] bg-[#1B1B1B] rounded-[24px] shadow-lg">
                <span className="text-4xl md:text-5xl font-display font-light text-white tracking-tight">
                  {PORTFOLIO_OWNER.stats.experienceYears}
                </span>
                <span className="text-[10px] font-mono text-[#B8B8B8] uppercase tracking-widest mt-2">
                  Years of Leadership
                </span>
              </div>
              <div className="glass-card p-6 flex flex-col justify-center border-l-2 border-l-[#F0DC6A] bg-[#1B1B1B] rounded-[24px] shadow-lg">
                <span className="text-4xl md:text-5xl font-display font-light text-white tracking-tight">
                  {PORTFOLIO_OWNER.stats.projectsCompleted}
                </span>
                <span className="text-[10px] font-mono text-[#B8B8B8] uppercase tracking-widest mt-2">
                  Brand Content
                </span>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Narrative Chapters (Philosophy elements) */}
          <div className="lg:col-span-7 flex flex-col gap-12">
            <motion.div variants={itemVariants} className="flex flex-col gap-8">
              {/* Creativity section */}
              <div className="flex gap-5 items-start">
                <div className="w-11 h-11 rounded-full bg-white/5 border border-[#F0DC6A]/20 flex items-center justify-center text-[#F0DC6A] shrink-0">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white uppercase tracking-wider mb-2 font-sans">Why Creativity Matters</h3>
                  <p className="text-[#D9D9D9] font-light leading-relaxed text-sm md:text-base">
                    {PORTFOLIO_OWNER.philosophy.creativity}
                  </p>
                </div>
              </div>

              {/* Storytelling section */}
              <div className="flex gap-5 items-start">
                <div className="w-11 h-11 rounded-full bg-white/5 border border-[#F0DC6A]/20 flex items-center justify-center text-[#F0DC6A] shrink-0">
                  <BookOpen className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white uppercase tracking-wider mb-2 font-sans">Why Storytelling Matters</h3>
                  <p className="text-[#D9D9D9] font-light leading-relaxed text-sm md:text-base">
                    {PORTFOLIO_OWNER.philosophy.storytelling}
                  </p>
                </div>
              </div>

              {/* Emotion section */}
              <div className="flex gap-5 items-start">
                <div className="w-11 h-11 rounded-full bg-white/5 border border-[#F0DC6A]/20 flex items-center justify-center text-[#F0DC6A] shrink-0">
                  <Heart className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white uppercase tracking-wider mb-2 font-sans">Why Brands Must Evoke Emotion</h3>
                  <p className="text-[#D9D9D9] font-light leading-relaxed text-sm md:text-base">
                    {PORTFOLIO_OWNER.philosophy.emotion}
                  </p>
                </div>
              </div>

              {/* Technology section */}
              <div className="flex gap-5 items-start border-t border-white/5 pt-8 mt-4">
                <div className="w-11 h-11 rounded-full bg-[#F0DC6A]/10 border border-[#F0DC6A]/30 flex items-center justify-center text-[#F0DC6A] shrink-0">
                  <Cpu className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-[#F0DC6A] uppercase tracking-wider mb-2 font-sans">How Technology Strengthens Creativity</h3>
                  <p className="text-[#D9D9D9] font-light leading-relaxed text-sm md:text-base">
                    {PORTFOLIO_OWNER.philosophy.technology}
                  </p>
                  <p className="text-[#B8B8B8] font-mono text-xs mt-3 leading-relaxed border-l-2 border-[#F0DC6A]/40 pl-4 py-1.5 bg-white/3 rounded-r-lg">
                    {PORTFOLIO_OWNER.philosophy.backgroundNote}
                  </p>
                </div>
              </div>
            </motion.div>


          </div>
        </motion.div>
      </div>
    </section>
  );
}
