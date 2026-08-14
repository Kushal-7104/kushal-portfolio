import { motion } from 'motion/react';
import * as LucideIcons from 'lucide-react';
import { CAPABILITIES } from '../data';

export default function Services() {
  const renderIcon = (name: string) => {
    const IconComponent = (LucideIcons as any)[name];
    if (IconComponent) {
      return <IconComponent className="w-5 h-5 text-[#F0DC6A]" />;
    }
    return <LucideIcons.Sparkles className="w-5 h-5 text-[#F0DC6A]" />;
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.98 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
    }
  };

  return (
    <section id="capabilities" className="relative py-28 md:py-36 bg-[#151515] overflow-hidden border-t border-white/5">
      {/* Background spotlights */}
      <div className="absolute top-[20%] right-[-10%] w-[500px] h-[500px] rounded-full bg-[#F0DC6A]/4 blur-[140px] pointer-events-none" />
      <div className="absolute bottom-[20%] left-[-10%] w-[400px] h-[400px] rounded-full bg-[#F0DC6A]/2 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Title Block */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-6">
          <div>
            <span className="font-mono text-xs text-[#F0DC6A] tracking-[0.2em] uppercase block mb-3 font-semibold">
              CHAPTER 03 | ELITE CAPABILITIES
            </span>
            <h2 className="font-display text-5xl sm:text-6xl md:text-7xl text-white tracking-tight uppercase leading-none select-none italic font-normal">
              STUDIO <br />
              <span className="text-[#F0DC6A] block mt-1 font-normal">
                CAPABILITIES
              </span>
            </h2>
          </div>
          <p className="text-sm text-[#B8B8B8] max-w-sm leading-relaxed font-light font-sans">
            Bringing elite, multidisciplinary execution across corporate branding, high-end food cinematography, proposal automation systems, and vehicle diagnostic dashboards.
          </p>
        </div>

        {/* Capabilities Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {CAPABILITIES.map((srv) => (
            <motion.div
              key={srv.id}
              variants={cardVariants}
              className="glass-card p-6 md:p-8 hover:border-[#F0DC6A]/30 transition-all duration-500 ease-out flex items-center gap-5 group bg-[#1B1B1B] rounded-[24px] border border-white/5 shadow-xl"
            >
              {/* Icon Container - beautifully rounded */}
              <div className="w-12 h-12 rounded-full bg-white/3 border border-white/5 flex items-center justify-center text-[#F0DC6A] shrink-0 group-hover:bg-[#F0DC6A]/10 group-hover:scale-105 group-hover:border-[#F0DC6A]/30 transition-all duration-300">
                {renderIcon(srv.iconName)}
              </div>

              {/* Capability Details */}
              <h3 className="text-base sm:text-lg font-bold text-white tracking-wide group-hover:text-[#F0DC6A] transition-colors duration-300 uppercase font-sans leading-snug">
                {srv.title}
              </h3>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
