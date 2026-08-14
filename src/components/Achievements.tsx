import { motion } from 'motion/react';
import { Cpu, Compass, Terminal, Zap, Smartphone, Activity, Play } from 'lucide-react';

const CERTIFICATIONS = [
  { title: "Automation Phase 1 & Phase 2", icon: Cpu },
  { title: "Autonomous System", icon: Compass },
  { title: "ROS 2 & Gazebo", icon: Terminal },
  { title: "NPTEL – IC Engine & Gas Turbines", icon: Zap },
  { title: "Android & iOS App Development", icon: Smartphone },
  { title: "Fundamentals of MATLAB", icon: Activity },
  { title: "MATLAB Onramp", icon: Play }
];

export default function Achievements() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
    }
  };

  return (
    <section id="recognition" className="relative py-28 md:py-36 bg-[#151515] overflow-hidden border-t border-white/5">
      {/* Background radial spotlights */}
      <div className="absolute top-[20%] left-[-5%] w-[400px] h-[400px] rounded-full bg-[#F0DC6A]/4 blur-[130px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[-5%] w-[350px] h-[350px] rounded-full bg-white/2 blur-[110px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Title Block */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-6">
          <div>
            <span className="font-mono text-xs text-[#F0DC6A] tracking-[0.2em] uppercase block mb-3 font-semibold">
              CHAPTER 05 | TECHNICAL CREDIBILITY
            </span>
            <h2 className="font-display text-5xl sm:text-6xl md:text-7xl text-white tracking-tight uppercase leading-none select-none italic font-normal">
              CREDIBILITY & <br />
              <span className="text-[#F0DC6A] block mt-1 font-normal">
                CERTIFICATIONS
              </span>
            </h2>
          </div>
          <p className="text-sm text-[#B8B8B8] max-w-sm leading-relaxed font-light font-sans">
            An official ledger of professional accreditations and validated system competencies.
          </p>
        </div>

        {/* Minimal elegant certifications grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {CERTIFICATIONS.map((cert, idx) => {
            const Icon = cert.icon;
            return (
              <motion.div
                key={idx}
                variants={itemVariants}
                whileHover={{ y: -5 }}
                className="group relative bg-[#18181A] border border-white/5 hover:border-[#F0DC6A]/30 rounded-[24px] p-6 flex items-center gap-5 transition-all duration-300 shadow-md hover:shadow-[0_12px_30px_rgba(240,220,106,0.06)] cursor-pointer overflow-hidden"
              >
                {/* Background faint light trace inside card */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#F0DC6A]/1 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 ease-out pointer-events-none" />

                {/* Left side: Icon */}
                <div className="relative w-12 h-12 rounded-full bg-white/3 border border-white/5 group-hover:border-[#F0DC6A]/25 flex items-center justify-center shrink-0 text-[#F0DC6A] transition-all duration-300">
                  <Icon className="w-5 h-5 text-[#F0DC6A] group-hover:rotate-12 transition-transform duration-500 ease-out" />
                  {/* Glow Behind Icon */}
                  <div className="absolute inset-0 rounded-full bg-[#F0DC6A]/0 group-hover:bg-[#F0DC6A]/5 blur-md transition-all duration-300" />
                </div>

                {/* Right side: Title */}
                <h4 className="text-sm md:text-base font-display font-medium text-[#F8F7F4] group-hover:text-white uppercase tracking-wider transition-colors duration-300 leading-snug">
                  {cert.title}
                </h4>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
