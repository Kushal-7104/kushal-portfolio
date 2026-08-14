import { motion } from 'motion/react';
import * as LucideIcons from 'lucide-react';
import { EXPERTISE_CARDS } from '../data';

export default function Skills() {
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
      transition: { staggerChildren: 0.05 }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20, scale: 0.98 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] }
    }
  };

  return (
    <section id="expertise" className="relative py-28 md:py-36 bg-[#151515] overflow-hidden border-t border-white/5">
      {/* Background ambient lighting */}
      <div className="absolute top-[-10%] left-[5%] w-[300px] h-[300px] rounded-full bg-[#F0DC6A]/3 blur-[130px] pointer-events-none" />
      <div className="absolute bottom-10% right-[5%] w-[400px] h-[400px] rounded-full bg-white/2 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Editorial Title Block */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-6">
          <div>
            <span className="font-mono text-xs text-[#F0DC6A] tracking-[0.2em] uppercase block mb-3 font-semibold">
              CHAPTER 09 // CORE COMPETENCIES
            </span>
            <h2 className="font-display text-5xl sm:text-6xl md:text-7xl text-white tracking-tight uppercase leading-none select-none italic font-normal">
              THE CORE <br />
              <span className="text-[#F0DC6A] block mt-1 font-normal">
                EXPERTISE
              </span>
            </h2>
          </div>
          <p className="text-sm text-[#B8B8B8] max-w-sm leading-relaxed font-light font-sans">
            An extensive array of creative, design, technological, and leadership disciplines brought to bear on every corporate undertaking.
          </p>
        </div>

        {/* Interactive Expertise Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          {EXPERTISE_CARDS.map((exp) => (
            <motion.div
              key={exp.id}
              variants={cardVariants}
              whileHover={{ y: -4, borderColor: 'rgba(240, 220, 106, 0.3)' }}
              className="glass-card p-6 flex flex-col justify-between gap-6 bg-[#1B1B1B] border border-white/5 transition-all duration-300 rounded-[24px] shadow-xl"
            >
              <div className="flex flex-col gap-4">
                {/* Header: Icon & Title */}
                <div className="flex items-center gap-3">
                  {/* Beautiful rounded icon container */}
                  <div className="w-10 h-10 rounded-full bg-white/3 border border-white/5 flex items-center justify-center text-[#F0DC6A]">
                    {renderIcon(exp.iconName)}
                  </div>
                  <h3 className="text-base font-bold text-white tracking-wide uppercase font-sans">
                    {exp.title}
                  </h3>
                </div>

                {/* Description */}
                <p className="text-xs text-[#D9D9D9] leading-relaxed font-light">
                  {exp.description}
                </p>
              </div>

              {/* Status footer for subtle design touch */}
              <div className="flex items-center justify-between pt-4 border-t border-white/5 font-mono text-[9px] text-[#B8B8B8]">
                <span>SPECIALIZED CORE</span>
                <span className="text-[#F0DC6A] font-bold">ACTIVE PROTOCOL</span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
