import { motion } from 'motion/react';
import { X, Printer, Mail, Phone, MapPin, Award, BookOpen, Layers } from 'lucide-react';
import { PORTFOLIO_OWNER, PROFESSIONAL_JOURNEY, EXPERTISE_CARDS } from '../data';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-[1000] bg-[#111111]/95 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto print:p-0 print:bg-white print:relative print:inset-auto">
      {/* Container - rounded-[24px] */}
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        className="w-full max-w-4xl bg-[#1B1B1B] border border-white/5 rounded-[24px] overflow-hidden shadow-2xl relative max-h-[90vh] flex flex-col print:max-h-none print:h-auto print:border-none print:shadow-none print:rounded-none print:bg-white print:text-black"
      >
        {/* Header toolbar (Hidden during print) */}
        <div className="p-6 bg-[#111111]/60 border-b border-white/5 flex items-center justify-between z-10 print:hidden">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#F0DC6A] animate-pulse" />
            <span className="font-mono text-xs text-[#F0DC6A] tracking-wider uppercase font-semibold">
              KUSHAL B | DISPATCH CREDENTIALS
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 bg-white/3 border border-white/5 hover:border-[#F0DC6A] rounded-full text-xs font-semibold text-white hover:text-[#F0DC6A] transition-all duration-300 cursor-pointer shadow-md"
            >
              <Printer className="w-4 h-4" />
              PRINT / SAVE PDF
            </button>
            <button
              onClick={onClose}
              className="p-2.5 rounded-full bg-[#111111]/85 border border-white/10 hover:border-white text-white hover:text-white transition-all duration-300 cursor-pointer shadow-md"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Document Area */}
        <div className="overflow-y-auto p-8 md:p-12 flex flex-col gap-10 bg-[#1B1B1B] print:overflow-visible print:p-0 print:bg-white print:text-black">
          {/* Header row */}
          <div className="border-b border-white/5 pb-8 flex flex-col md:flex-row justify-between items-start gap-6 print:border-black/10 print:pb-6 print:text-black">
            <div className="flex flex-col gap-2">
              <h1 className="font-display text-4xl md:text-5xl font-black text-white uppercase tracking-tight leading-none print:text-black">
                {PORTFOLIO_OWNER.name}
              </h1>
              <span className="font-mono text-xs text-[#F0DC6A] tracking-widest uppercase font-semibold print:text-neutral-700">
                {PORTFOLIO_OWNER.roles.join(' | ')}
              </span>
              <p className="text-sm text-[#D9D9D9] max-w-xl font-light leading-relaxed mt-2 print:text-neutral-600 font-sans">
                {PORTFOLIO_OWNER.brandStatement}
              </p>
            </div>

            {/* Contacts info */}
            <div className="flex flex-col gap-2.5 font-mono text-xs text-[#B8B8B8] shrink-0 print:text-neutral-600">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#F0DC6A] print:text-neutral-700" />
                <span>{PORTFOLIO_OWNER.socials.email}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#F0DC6A] print:text-neutral-700" />
                <span>{PORTFOLIO_OWNER.socials.phone}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#F0DC6A] print:text-neutral-700" />
                <span>{PORTFOLIO_OWNER.socials.location}</span>
              </div>
            </div>
          </div>

          {/* Two column grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 print:grid-cols-12 print:gap-8">
            {/* Left column: Experience Timeline */}
            <div className="md:col-span-8 flex flex-col gap-8 print:col-span-8">
              <h2 className="font-display text-2xl font-bold text-white tracking-wide uppercase border-b border-white/5 pb-2 flex items-center gap-2 print:text-black print:border-black/5">
                <Layers className="w-5 h-5 text-[#F0DC6A] print:text-neutral-700" />
                PROFESSIONAL EXPERIENCE
              </h2>

              <div className="flex flex-col gap-8">
                {PROFESSIONAL_JOURNEY.map((exp) => {
                  return (
                    <div key={exp.id} className="flex flex-col gap-3">
                      <div className="flex justify-between items-start gap-4 font-sans">
                        <div>
                          <h3 className="text-base font-bold text-white print:text-black font-sans">
                            {exp.role}
                          </h3>
                          <span className="font-mono text-xs text-[#F0DC6A] tracking-wider uppercase font-semibold print:text-neutral-700">
                            {exp.company}
                          </span>
                        </div>
                        <span className="font-mono text-xs text-[#B8B8B8] bg-white/3 border border-white/5 px-2.5 py-1 rounded-full shrink-0 print:text-neutral-500 print:bg-neutral-100 print:border-neutral-200">
                          {exp.year}
                        </span>
                      </div>

                      <ul className="flex flex-col gap-2 list-disc pl-4 text-sm text-[#D9D9D9] font-light leading-relaxed print:text-neutral-600 font-sans">
                        {exp.achievements.map((ach, idx) => {
                          return <li key={idx}>{ach}</li>;
                        })}
                      </ul>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right column: Expertise, Academics & Certs */}
            <div className="md:col-span-4 flex flex-col gap-8 print:col-span-4">
              {/* Core Expertise */}
              <div className="flex flex-col gap-4">
                <h2 className="font-display text-2xl font-bold text-white tracking-wide uppercase border-b border-white/5 pb-2 flex items-center gap-2 print:text-black print:border-black/5">
                  <Award className="w-5 h-5 text-[#F0DC6A] print:text-neutral-700" />
                  CORE EXPERTISE
                </h2>

                <div className="flex flex-wrap gap-2 pt-2">
                  {EXPERTISE_CARDS.map((exp) => {
                    return (
                      <span
                        key={exp.id}
                        className="text-xs font-mono text-white bg-white/3 border border-white/5 px-3 py-1.5 rounded-full print:bg-neutral-100 print:text-neutral-800 print:border-neutral-200"
                      >
                        {exp.title}
                      </span>
                    );
                  })}
                </div>
              </div>

              {/* Education section */}
              <div className="flex flex-col gap-4 pt-4">
                <h2 className="font-display text-2xl font-bold text-white tracking-wide uppercase border-b border-white/5 pb-2 flex items-center gap-2 print:text-black print:border-black/5">
                  <BookOpen className="w-5 h-5 text-[#F0DC6A] print:text-neutral-700" />
                  ACADEMICS
                </h2>

                <div className="flex flex-col gap-4 font-sans text-sm text-[#D9D9D9] font-light leading-relaxed print:text-neutral-600">
                  <div>
                    <h4 className="font-bold text-white print:text-black">
                      Bachelor of Engineering
                    </h4>
                    <span className="text-[#F0DC6A] font-semibold text-xs font-mono block mt-1 print:text-neutral-700">
                      Digital Systems & Technology Engineering
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
