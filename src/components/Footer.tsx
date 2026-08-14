import { useEffect, useState } from 'react';
import { ArrowUp, Linkedin, Mail } from 'lucide-react';
import { PORTFOLIO_OWNER } from '../data';

export default function Footer() {
  const [scrollPercentage, setScrollPercentage] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        setScrollPercentage((window.scrollY / totalScroll) * 100);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  const socialLinks = [
    { icon: <Linkedin className="w-4 h-4" />, href: PORTFOLIO_OWNER.socials.linkedin, label: 'LinkedIn' },
    { icon: <Mail className="w-4 h-4" />, href: (PORTFOLIO_OWNER.socials as any).emailLink || `mailto:${PORTFOLIO_OWNER.socials.email}`, label: 'Email' },
  ];

  return (
    <footer className="relative bg-[#151515] border-t border-white/5 py-12 md:py-20 overflow-hidden">
      {/* Background soft blurs */}
      <div className="absolute bottom-0 right-[15%] w-[300px] h-[300px] rounded-full bg-[#F0DC6A]/4 blur-[130px] pointer-events-none animate-pulse" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 flex flex-col gap-12 md:gap-16">
        {/* Massive Brand Watermark */}
        <div className="border-b border-white/5 pb-10 flex flex-col md:flex-row items-start md:items-end justify-between gap-8">
          <div className="flex flex-col gap-4">
            <h2 className="font-display text-5xl sm:text-6xl md:text-8xl tracking-tight leading-none text-white/5 uppercase select-none font-normal italic">
              {PORTFOLIO_OWNER.name}
            </h2>
            <p className="text-xs font-mono text-[#B8B8B8]/50 tracking-widest uppercase font-semibold">
              CREATIVE DIRECTOR | ROBOTICS AND MECHATRONICS ENGINEER | SINCE 2004
            </p>
          </div>

          {/* Social icons row */}
          <div className="flex items-center gap-3">
            {socialLinks.map((item, idx) => (
              <a
                key={idx}
                href={item.href}
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-[#B8B8B8] hover:text-[#F0DC6A] hover:border-[#F0DC6A] hover:bg-white/5 transition-all duration-300"
                aria-label={item.label}
              >
                {item.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Bottom grid and copyright */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 font-mono text-xs text-[#B8B8B8]/60">
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-x-6 gap-y-2">
            <span>{PORTFOLIO_OWNER.name} Studios ©2026</span>
            <span className="hidden sm:inline w-1 h-1 rounded-full bg-white/10" />
            <span>All Rights Reserved</span>
            <span className="hidden sm:inline w-1 h-1 rounded-full bg-white/10" />
            <a href="#" className="hover:text-[#F0DC6A] transition-colors duration-300">Privacy Policy</a>
          </div>

          {/* Elegant Circular Back to Top Button */}
          <button
            onClick={scrollToTop}
            className="group relative w-12 h-12 rounded-full flex items-center justify-center border border-white/10 hover:border-[#F0DC6A] hover:shadow-[0_0_15px_rgba(240,220,106,0.25)] transition-all duration-500 bg-[#151515] cursor-pointer"
            aria-label="Back to top"
          >
            {/* Circular Scroll Progress Indicator */}
            <svg className="absolute inset-0 w-full h-full -rotate-90">
              <circle
                cx="24"
                cy="24"
                r="22"
                stroke="rgba(240, 220, 106, 0.1)"
                strokeWidth="2"
                fill="transparent"
              />
              <circle
                cx="24"
                cy="24"
                r="22"
                stroke="#F0DC6A"
                strokeWidth="2"
                fill="transparent"
                strokeDasharray="138.2" // 2 * pi * r (approx 138.2 for r=22)
                strokeDashoffset={138.2 - (138.2 * scrollPercentage) / 100}
                className="transition-all duration-100"
              />
            </svg>
            <ArrowUp className="w-4 h-4 text-white group-hover:text-[#F0DC6A] transition-colors duration-300 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
