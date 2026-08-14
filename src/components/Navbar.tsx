import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { PORTFOLIO_OWNER } from '../data';

interface NavbarProps {
  activeView: string;
  onViewChange: (view: string) => void;
  onResumeClick: () => void;
}

export default function Navbar({ activeView, onViewChange, onResumeClick }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  const navItems = [
    { label: 'Home', id: 'home' },
    { label: 'Works', id: 'works' },
    { label: 'Journey', id: 'journey' },
    { label: 'Contact Me', id: 'contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      // Background shift detection
      setIsScrolled(window.scrollY > 50);

      // Scroll progress percentage
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        setScrollProgress((window.scrollY / totalScroll) * 100);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (id: string) => {
    setMobileMenuOpen(false);
    onViewChange(id);
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <>
      {/* Scroll Progress Bar */}
      <div
        className="fixed top-0 left-0 h-[3px] bg-[#F0DC6A] z-[999]"
        style={{ width: `${scrollProgress}%` }}
      />

      <header
        className={`fixed top-0 left-0 w-full z-[99] transition-all duration-500 ${
          isScrolled
            ? 'py-4 bg-[#111111]/85 backdrop-blur-xl border-b border-white/5 shadow-2xl'
            : 'py-6 bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Logo / Brand Name */}
          <button
            onClick={() => handleNavClick('home')}
            className="group flex items-center gap-2.5 font-display text-2xl tracking-wider text-white cursor-pointer"
          >
            <span className="flex items-center justify-center w-9 h-9 border border-white/10 bg-[#F0DC6A] text-[#111111] font-bold text-lg shadow-[2px_2px_12px_rgba(240,220,106,0.15)] transition-transform duration-500 group-hover:rotate-12 rounded-full">
              K
            </span>
            <span className="font-semibold tracking-widest transition-colors duration-300 group-hover:text-[#F0DC6A] uppercase font-sans text-lg text-white">
              {PORTFOLIO_OWNER.name}
            </span>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`text-sm font-semibold tracking-wider uppercase transition-all duration-300 relative py-1.5 cursor-pointer ${
                  activeView === item.id
                    ? 'text-[#F0DC6A] font-semibold'
                    : 'text-white/70 hover:text-white'
                }`}
              >
                {item.label}
                {activeView === item.id && (
                  <motion.div
                    layoutId="activeNavIndicator"
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#F0DC6A]"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </nav>

          {/* Action CTAs */}
          <div className="hidden lg:flex items-center gap-4">
            <button
              onClick={onResumeClick}
              className="group flex items-center gap-1.5 px-5 py-2.5 border border-white/10 text-xs font-mono tracking-wider text-white bg-white/5 hover:bg-[#F0DC6A] hover:text-[#111111] hover:border-[#F0DC6A] transition-all duration-300 cursor-pointer rounded-full"
            >
              CREDENTIALS
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#111111]" />
            </button>
            <button
              onClick={() => handleNavClick('contact')}
              className="relative px-6 py-2.5 border border-[#F0DC6A] text-xs font-semibold tracking-widest text-[#111111] bg-[#F0DC6A] hover:bg-transparent hover:text-[#F0DC6A] transition-all duration-300 cursor-pointer rounded-full shadow-[0_4px_14px_0_rgba(240,220,106,0.2)]"
            >
              COLLABORATE
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2.5 border border-white/10 text-white hover:text-[#F0DC6A] hover:bg-white/5 transition-colors duration-300 rounded-full bg-white/2 cursor-pointer"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Fullscreen Navigation Dropdown */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
              className="absolute top-full left-0 w-full bg-[#111111]/95 backdrop-blur-xl border-b border-white/10 py-8 px-6 flex flex-col gap-6 shadow-2xl lg:hidden"
            >
              <div className="flex flex-col gap-4">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    className={`text-left text-base font-semibold uppercase tracking-wider py-1 transition-all duration-300 cursor-pointer ${
                      activeView === item.id ? 'text-[#F0DC6A] pl-2 border-l-2 border-[#F0DC6A]' : 'text-white/80'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              <div className="h-[1px] bg-white/10 w-full" />

              <div className="flex flex-col gap-3">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onResumeClick();
                  }}
                  className="flex items-center justify-center gap-2 w-full py-3 border border-white/10 text-sm font-medium text-white hover:border-[#F0DC6A] hover:text-[#F0DC6A] transition-all duration-300 bg-white/5 rounded-full"
                >
                  View Credentials
                  <ArrowUpRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    handleNavClick('contact');
                  }}
                  className="w-full py-3 border border-[#F0DC6A] bg-[#F0DC6A] text-sm font-bold text-[#111111] text-center hover:bg-transparent hover:text-[#F0DC6A] transition-all duration-300 rounded-full"
                >
                  Collaborate
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
