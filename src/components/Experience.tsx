import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, Briefcase, ChevronRight, ShieldCheck } from 'lucide-react';
import { PROFESSIONAL_JOURNEY, LEADERSHIP_DEVELOPMENT } from '../data';

export default function Experience() {
  const [activeTab, setActiveTab] = useState<'professional' | 'leadership'>('professional');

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
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] }
    }
  };

  return (
    <section id="journey" className="relative py-28 md:py-36 bg-[#09090B] overflow-hidden border-t border-white/5">
      {/* Visual Accents - Premium Ambient Spotlights */}
      <div className="absolute top-[30%] right-[10%] w-[500px] h-[500px] rounded-full bg-[#F0DC6A]/3 blur-[140px] pointer-events-none" />
      <div className="absolute bottom-[20%] left-[5%] w-[300px] h-[300px] rounded-full bg-white/1 blur-[110px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Title Block */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <span className="font-mono text-xs text-[#F0DC6A] tracking-[0.2em] uppercase block mb-3 font-semibold">
              PROGRESSION
            </span>
            <h2 className="font-display text-5xl sm:text-6xl md:text-7xl text-white tracking-tight uppercase leading-none select-none italic font-normal">
              PROFESSIONAL <br />
              <span className="text-[#F0DC6A] block mt-1 font-normal">
                JOURNEY
              </span>
            </h2>
          </div>
          <div className="max-w-sm">
            <p className="text-sm text-[#B8B8B8] leading-relaxed font-light font-sans tracking-wide">
              A chronological map of leadership experiences, execution milestones, and engineering contributions.
            </p>
          </div>
        </div>

        {/* Tab Switcher Controls */}
        <div className="flex justify-center mb-16">
          <div className="relative p-1 bg-[#121214] border border-white/5 rounded-full flex gap-1 shadow-lg">
            {/* Professional Journey Tab Button */}
            <button
              onClick={() => setActiveTab('professional')}
              className={`relative px-6 py-2.5 rounded-full text-xs font-mono tracking-wider uppercase transition-colors duration-300 cursor-pointer select-none z-10
                ${activeTab === 'professional' ? 'text-black font-semibold' : 'text-[#B8B8B8] hover:text-white'}`}
            >
              {activeTab === 'professional' && (
                <motion.div
                  layoutId="active-journey-pill"
                  className="absolute inset-0 bg-[#F0DC6A] rounded-full z-[-1]"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
              Professional Journey
            </button>

            {/* Leadership Development Tab Button */}
            <button
              onClick={() => setActiveTab('leadership')}
              className={`relative px-6 py-2.5 rounded-full text-xs font-mono tracking-wider uppercase transition-colors duration-300 cursor-pointer select-none z-10
                ${activeTab === 'leadership' ? 'text-black font-semibold' : 'text-[#B8B8B8] hover:text-white'}`}
            >
              {activeTab === 'leadership' && (
                <motion.div
                  layoutId="active-journey-pill"
                  className="absolute inset-0 bg-[#F0DC6A] rounded-full z-[-1]"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
              Leadership Development
            </button>
          </div>
        </div>

        {/* Timeline Showcase Area */}
        <div className="relative max-w-4xl mx-auto">
          <AnimatePresence mode="wait">
            {activeTab === 'professional' ? (
              <motion.div
                key="professional"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                exit="hidden"
                className="relative border-l border-white/5 ml-4 md:ml-8 pl-8 md:pl-12 flex flex-col gap-12 w-full"
              >
                {/* Vertical Glowing Indicator */}
                <div className="absolute top-0 bottom-0 left-[-1px] w-[2px] bg-gradient-to-b from-[#F0DC6A] via-[#F0DC6A]/30 to-transparent" />

                {PROFESSIONAL_JOURNEY.map((exp) => (
                  <motion.div
                    key={exp.id}
                    variants={itemVariants}
                    className="relative group"
                  >
                    {/* Custom node marker on timeline */}
                    <div className="absolute left-[-41px] md:left-[-57px] top-6 w-5 h-5 rounded-full bg-[#09090B] border border-[#F0DC6A] flex items-center justify-center group-hover:scale-110 group-hover:bg-[#F0DC6A] transition-all duration-300 shadow-[0_0_12px_rgba(240,220,106,0.3)] z-10">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#F0DC6A] group-hover:bg-black" />
                    </div>

                    {/* Card Container */}
                    <div className="glass-card p-8 hover:border-[#F0DC6A]/25 transition-all duration-500 ease-out bg-[#151518]/90 rounded-[24px] border border-white/5 shadow-xl">
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                        <div>
                          <div className="flex items-center gap-2 mb-2">
                            <Briefcase className="w-4 h-4 text-[#F0DC6A]" />
                            <span className="font-mono text-xs text-[#F0DC6A] tracking-wider uppercase font-semibold">
                              {exp.company}
                            </span>
                          </div>
                          <h3 className="text-xl md:text-2xl font-bold text-white tracking-wide uppercase font-sans">
                            {exp.role}
                          </h3>
                        </div>

                        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/3 border border-white/5 font-mono text-xs text-[#B8B8B8] w-fit">
                          <Calendar className="w-3.5 h-3.5 text-[#F0DC6A]" />
                          {exp.year}
                        </div>
                      </div>

                      {/* Achievements Bullets */}
                      <ul className="flex flex-col gap-3.5">
                        {exp.achievements.map((bullet, bIdx) => (
                          <li key={bIdx} className="flex items-start gap-3 group/item">
                            <ChevronRight className="w-4 h-4 text-[#F0DC6A] mt-1 shrink-0 group-hover/item:translate-x-1 transition-transform duration-200" />
                            <p className="text-sm md:text-base text-[#D9D9D9] font-light leading-relaxed font-sans">
                              {bullet}
                            </p>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            ) : (
              <motion.div
                key="leadership"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                exit="hidden"
                className="relative border-l border-white/5 ml-4 md:ml-8 pl-8 md:pl-12 flex flex-col gap-12 w-full"
              >
                {/* Vertical Glowing Indicator */}
                <div className="absolute top-0 bottom-0 left-[-1px] w-[2px] bg-gradient-to-b from-[#F0DC6A] via-[#F0DC6A]/30 to-transparent" />

                {LEADERSHIP_DEVELOPMENT.map((lead) => (
                  <motion.div
                    key={lead.id}
                    variants={itemVariants}
                    className="relative group"
                  >
                    {/* Custom node marker on timeline */}
                    <div className="absolute left-[-41px] md:left-[-57px] top-6 w-5 h-5 rounded-full bg-[#09090B] border border-[#F0DC6A] flex items-center justify-center group-hover:scale-110 group-hover:bg-[#F0DC6A] transition-all duration-300 shadow-[0_0_12px_rgba(240,220,106,0.3)] z-10">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#F0DC6A] group-hover:bg-black" />
                    </div>

                    {/* Card Container */}
                    <div className="glass-card p-8 hover:border-[#F0DC6A]/25 transition-all duration-500 ease-out bg-[#151518]/90 rounded-[24px] border border-white/5 shadow-xl">
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                        <div>
                          <div className="flex items-center gap-2 mb-2">
                            <ShieldCheck className="w-4 h-4 text-[#F0DC6A]" />
                            <span className="font-mono text-xs text-[#F0DC6A] tracking-wider uppercase font-semibold">
                              {lead.organization}
                            </span>
                          </div>
                          <h3 className="text-xl md:text-2xl font-bold text-white tracking-wide uppercase font-sans">
                            {lead.role}
                          </h3>
                        </div>
                      </div>

                      {/* Brief description */}
                      <p className="text-sm text-[#CCCCCC] italic font-light mb-6">
                        {lead.description}
                      </p>

                      {/* Highlights Bullets */}
                      <ul className="flex flex-col gap-3.5">
                        {lead.highlights.map((bullet, bIdx) => (
                          <li key={bIdx} className="flex items-start gap-3 group/item">
                            <ChevronRight className="w-4 h-4 text-[#F0DC6A] mt-1 shrink-0 group-hover/item:translate-x-1 transition-transform duration-200" />
                            <p className="text-sm md:text-base text-[#D9D9D9] font-light leading-relaxed font-sans">
                              {bullet}
                            </p>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
