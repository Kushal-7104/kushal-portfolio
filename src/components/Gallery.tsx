import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Maximize2, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { GALLERY_IMAGES, PROCESS_PHASES } from '../data';

export default function Gallery() {
  const [activeImageIndex, setActiveImageIndex] = useState<number | null>(null);

  const openLightbox = (index: number) => {
    setActiveImageIndex(index);
  };

  const closeLightbox = () => {
    setActiveImageIndex(null);
  };

  const showNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activeImageIndex !== null) {
      setActiveImageIndex((activeImageIndex + 1) % GALLERY_IMAGES.length);
    }
  };

  const showPrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activeImageIndex !== null) {
      setActiveImageIndex((activeImageIndex - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.95, y: 20 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
    }
  };

  return (
    <section id="creative-process" className="relative py-28 md:py-36 bg-[#151515] overflow-hidden border-t border-white/5">
      {/* Background accents */}
      <div className="absolute top-[10%] left-[-10%] w-[400px] h-[400px] rounded-full bg-[#F0DC6A]/4 blur-[140px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[-5%] w-[300px] h-[300px] rounded-full bg-white/2 blur-[110px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* CHAPTER 06 // CREATIVE PROCESS SECTION */}
        <div className="mb-32">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-6">
            <div>
              <span className="font-mono text-xs text-[#F0DC6A] tracking-[0.2em] uppercase block mb-3 font-semibold">
                CHAPTER 04 | METHODOLOGY
              </span>
              <h2 className="font-display text-5xl sm:text-6xl md:text-7xl text-white tracking-tight uppercase leading-none select-none italic font-normal">
                CREATIVE <br />
                <span className="text-[#F0DC6A] block mt-1 font-normal">
                  PROCESS
                </span>
              </h2>
            </div>
            <p className="text-sm text-[#B8B8B8] max-w-sm leading-relaxed font-light font-sans">
              Deconstructing massive conceptual challenges into 8 meticulous structural phases to guarantee uncompromising output caliber.
            </p>
          </div>

          {/* 8 Process Cards Grid - Rounded 24px and depth background */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PROCESS_PHASES.map((phase, idx) => (
              <motion.div
                key={phase.id}
                whileHover={{ y: -4, borderColor: 'rgba(240, 220, 106, 0.3)' }}
                className="glass-card p-6 flex flex-col justify-between h-72 border border-white/5 bg-[#1B1B1B] transition-all duration-300 rounded-[24px] shadow-xl"
              >
                <div className="flex flex-col gap-4">
                  <div className="flex items-center justify-between">
                    <span className="font-display text-4xl font-extrabold text-white/10 select-none">
                      {phase.phase}
                    </span>
                    <span className="font-mono text-[9px] text-[#F0DC6A] bg-[#F0DC6A]/10 border border-[#F0DC6A]/20 px-2.5 py-1 rounded-full uppercase font-semibold">
                      PHASE 0{idx + 1}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-white uppercase tracking-wider font-sans">
                    {phase.title}
                  </h3>

                  <p className="text-xs text-[#D9D9D9] leading-relaxed font-light font-sans">
                    {phase.description}
                  </p>
                </div>

                <div className="border-t border-white/5 pt-4 flex items-center justify-between text-[9px] font-mono text-[#B8B8B8]">
                  <span>OUTFLOW METRIC</span>
                  <span className="text-[#F0DC6A] font-bold">100% COMPLETE</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* VISUAL PERSPECTIVES GALLERY */}
        <div>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <span className="font-mono text-xs text-[#F0DC6A] tracking-[0.2em] uppercase block mb-3 font-semibold">
                SENSORY CAPTURES
              </span>
              <h3 className="font-display text-4xl md:text-5xl text-white uppercase tracking-tight font-normal italic">
                Visual Perspectives
              </h3>
            </div>
          </div>

          {/* Masonry / Bento Grid Layout */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6"
          >
            {GALLERY_IMAGES.map((img, index) => (
              <motion.div
                key={img.id}
                variants={itemVariants}
                onClick={() => openLightbox(index)}
                className="break-inside-avoid relative rounded-[24px] overflow-hidden glass-card p-2.5 group cursor-pointer border border-white/5 hover:border-[#F0DC6A]/30 transition-all duration-500 bg-[#1B1B1B] shadow-2xl"
              >
                {/* Inner wrapper */}
                <div className="relative overflow-hidden rounded-2xl aspect-[4/5] sm:aspect-auto">
                  <img
                    src={img.url}
                    alt={img.title}
                    className="w-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out brightness-100 contrast-100"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                  />

                  {/* Hover Editorial Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-[#111111]/10 to-transparent opacity-0 group-hover:opacity-90 transition-opacity duration-400 flex flex-col justify-end p-6 z-10 pointer-events-none" />

                  <div className="absolute bottom-6 left-6 right-6 z-20 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 ease-out flex items-end justify-between">
                    <div>
                      <span className="font-mono text-[10px] text-[#F0DC6A] tracking-wider uppercase font-semibold">
                        {img.category}
                      </span>
                      <h3 className="text-base font-bold text-white tracking-wide mt-1 uppercase font-sans">
                        {img.title}
                      </h3>
                    </div>

                    <div className="w-10 h-10 rounded-full bg-[#F0DC6A] flex items-center justify-center text-[#111111] shadow-lg shrink-0">
                      <Maximize2 className="w-4.5 h-4.5" />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Lightbox Overlay */}
      <AnimatePresence>
        {activeImageIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-[1000] bg-[#111111]/95 backdrop-blur-md flex items-center justify-center p-4 md:p-8"
          >
            {/* Close Button - rounded full */}
            <button
              onClick={closeLightbox}
              className="absolute top-6 right-6 z-50 p-3 rounded-full bg-[#1B1B1B]/80 border border-white/10 text-white hover:text-[#F0DC6A] hover:border-[#F0DC6A] transition-all duration-300 cursor-pointer shadow-xl"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Left Button - rounded full */}
            <button
              onClick={showPrev}
              className="absolute left-6 top-1/2 -translate-y-1/2 p-3.5 rounded-full bg-[#1B1B1B]/80 border border-white/10 hover:border-[#F0DC6A] text-white hover:text-[#F0DC6A] transition-all duration-300 z-10 cursor-pointer shadow-xl"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            {/* Right Button - rounded full */}
            <button
              onClick={showNext}
              className="absolute right-6 top-1/2 -translate-y-1/2 p-3.5 rounded-full bg-[#1B1B1B]/80 border border-white/10 hover:border-[#F0DC6A] text-white hover:text-[#F0DC6A] transition-all duration-300 z-10 cursor-pointer shadow-xl"
            >
              <ChevronRight className="w-5 h-5" />
            </button>

            {/* Active Content wrapper */}
            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-4xl max-h-[85vh] flex flex-col gap-4 relative"
            >
              <img
                src={GALLERY_IMAGES[activeImageIndex].url}
                alt={GALLERY_IMAGES[activeImageIndex].title}
                className="max-h-[75vh] object-contain rounded-2xl border border-white/5 shadow-2xl"
                referrerPolicy="no-referrer"
              />

              <div className="flex items-center justify-between px-4">
                <div>
                  <span className="font-mono text-xs text-[#F0DC6A] uppercase tracking-wider block font-semibold">
                    {GALLERY_IMAGES[activeImageIndex].category}
                  </span>
                  <h4 className="text-lg font-bold text-white mt-1 uppercase font-sans">
                    {GALLERY_IMAGES[activeImageIndex].title}
                  </h4>
                </div>
                <div className="font-mono text-xs text-[#B8B8B8]">
                  {activeImageIndex + 1} / {GALLERY_IMAGES.length}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
