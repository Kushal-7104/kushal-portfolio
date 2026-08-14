import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Values from './components/Values';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Services from './components/Services';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ResumeModal from './components/ResumeModal';

export default function App() {
  const [activeView, setActiveView] = useState('home');
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  return (
    <div className="relative min-h-screen bg-[#111113] text-[#f8f7f4] selection:bg-[#ffd700] selection:text-[#111113] overflow-x-hidden antialiased flex flex-col justify-between">
      {/* 1. Fine Metallic Glitter Noise Overlay (Non-intrusive 4.5% opacity) */}
      <div className="glitter-overlay" />

      {/* 2. Interactive Trail Cursor follower */}
      <CustomCursor />

      {/* 3. Sticky responsive Navbar with scroll detection & glassmorphic blurred background */}
      <Navbar
        activeView={activeView}
        onViewChange={(view) => setActiveView(view)}
        onResumeClick={() => setIsResumeOpen(true)}
      />

      {/* Main Container with subtle border offsets */}
      <main className="relative z-10 flex-grow">
        <AnimatePresence mode="wait">
          {activeView === 'home' && (
            <motion.div
              key="home"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              {/* Cinematic Hero */}
              <Hero
                onHireClick={() => setActiveView('contact')}
                onProjectsClick={() => setActiveView('works')}
              />
              {/* Philosophy & Values */}
              <About />
              <Values />
              {/* Capabilities */}
              <Services />
            </motion.div>
          )}

          {activeView === 'works' && (
            <motion.div
              key="works"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="pt-20"
            >
              <Projects />
            </motion.div>
          )}

          {activeView === 'journey' && (
            <motion.div
              key="journey"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="pt-20"
            >
              <Experience />
            </motion.div>
          )}

          {activeView === 'contact' && (
            <motion.div
              key="contact"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="pt-20"
            >
              <Contact />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Sleek minimalist Footer */}
      <Footer />

      {/* Immersive credentials dispatcher modal */}
      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
      />
    </div>
  );
}
