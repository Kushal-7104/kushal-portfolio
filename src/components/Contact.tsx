import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Phone, MapPin, Send, CheckCircle, ArrowRight } from 'lucide-react';
import { PORTFOLIO_OWNER } from '../data';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  if (!formData.name || !formData.email || !formData.message) return;

  setIsSubmitting(true);

  try {
    const formDataToSend = new FormData();

    formDataToSend.append(
      "access_key",
      "39e735c4-41da-4fab-8e64-aad134147e0e"
    );

    formDataToSend.append("name", formData.name);
    formDataToSend.append("email", formData.email);
    formDataToSend.append("subject", formData.subject);
    formDataToSend.append("message", formData.message);

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formDataToSend,
    });

    const result = await response.json();

    if (result.success) {
      setIsSubmitting(false);
      setIsSuccess(true);
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: ''
      });

      setTimeout(() => setIsSuccess(false), 6000);
    } else {
      setIsSubmitting(false);
      alert("Something went wrong. Please try again.");
    }
  } catch (error) {
    setIsSubmitting(false);
    alert("Unable to send your enquiry. Please try again.");
  }
};

  const handleFocus = (field: string) => setFocusedField(field);
  const handleBlur = () => setFocusedField(null);

  const contactInfo = [
    { icon: <Mail className="w-5 h-5 text-[#F0DC6A]" />, title: 'EMAIL DISPATCH', value: PORTFOLIO_OWNER.socials.email, href: (PORTFOLIO_OWNER.socials as any).emailLink || `mailto:${PORTFOLIO_OWNER.socials.email}` },
    { icon: <Phone className="w-5 h-5 text-[#F0DC6A]" />, title: 'TELEPHONE LINE', value: PORTFOLIO_OWNER.socials.phone, href: `tel:${PORTFOLIO_OWNER.socials.phone}` },
    { icon: <MapPin className="w-5 h-5 text-[#F0DC6A]" />, title: 'HQ LOCATION', value: PORTFOLIO_OWNER.socials.location, href: '#' },
  ];

  return (
    <section id="contact" className="relative py-28 md:py-36 bg-[#151515] overflow-hidden border-t border-white/5">
      {/* Background spotlights */}
      <div className="absolute top-[20%] left-[-10%] w-[500px] h-[500px] rounded-full bg-[#F0DC6A]/4 blur-[140px] pointer-events-none animate-pulse" />
      <div className="absolute bottom-[10%] right-[-10%] w-[400px] h-[400px] rounded-full bg-[#F0DC6A]/2 blur-[110px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Title Block */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-6">
          <div>
            <span className="font-mono text-xs text-[#F0DC6A] tracking-[0.2em] uppercase block mb-3 font-semibold">
              LET'S CONNECT
            </span>
            <h2 className="font-display text-5xl sm:text-6xl md:text-7xl text-white tracking-tight uppercase leading-none select-none italic font-normal">
              ESTABLISH <br />
              <span className="text-[#F0DC6A] block mt-1 font-normal">
                CONTACT
              </span>
            </h2>
          </div>
          <p className="text-sm text-[#B8B8B8] max-w-sm leading-relaxed font-light font-sans">
            Let's design and build your signature corporate identity, sensory culinary campaign, or diagnostic digital systems.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          {/* Left Column: Coordinates & Social Grid */}
          <div className="lg:col-span-5 flex flex-col gap-10">
            <div className="flex flex-col gap-2">
              <h3 className="font-display text-4xl text-white tracking-tight leading-none uppercase italic font-normal">
                LET'S CRAFT THE <br />
                <span className="text-[#F0DC6A] block mt-1 font-normal">
                  UNEXPECTED
                </span>
              </h3>
              <p className="text-sm text-[#B8B8B8] leading-relaxed font-light mt-3 font-sans">
                Seeking a visionary Creative Director, premium commercial content photographer, or automated digital system engineer? Launch a secure transmission below.
              </p>
            </div>

            {/* Custom Contact Nodes */}
            <div className="flex flex-col gap-4">
              {contactInfo.map((item, idx) => (
                <a
                  key={idx}
                  href={item.href}
                  className="glass-card p-5 flex items-center gap-5 border border-white/5 bg-[#1B1B1B] hover:border-[#F0DC6A]/30 hover:bg-[#1B1B1B]/80 hover:-translate-y-1 transition-all duration-300 group rounded-[24px] shadow-xl"
                >
                  <div className="w-11 h-11 rounded-full bg-white/3 border border-white/5 text-[#F0DC6A] flex items-center justify-center shrink-0 group-hover:scale-105 group-hover:bg-[#F0DC6A]/10 group-hover:border-[#F0DC6A]/30 transition-all duration-300">
                    {item.icon}
                  </div>
                  <div>
                    <span className="block font-mono text-[9px] text-white/40 uppercase tracking-widest font-semibold">
                      {item.title}
                    </span>
                    <span className="block text-sm md:text-base text-white font-medium tracking-wide mt-0.5 font-sans">
                      {item.value}
                    </span>
                  </div>
                </a>
              ))}
            </div>

            {/* Custom Styled HQ Map Component */}
            <div className="relative aspect-video w-full rounded-[24px] overflow-hidden glass-card p-1.5 shadow-2xl group border border-white/5 bg-[#1B1B1B]">
              {/* Overlay with subtle grids to make it feel styled */}
              <div className="absolute inset-0 bg-[linear-gradient(rgba(240,220,106,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(240,220,106,0.015)_1px,transparent_1px)] bg-[size:15px_15px] pointer-events-none z-10" />
              <div className="absolute inset-0 bg-[#111111]/40 mix-blend-color z-10 pointer-events-none" />

              {/* Mock Map Image (Hyderabad luxury styling) */}
              <div className="relative w-full h-full rounded-[18px] overflow-hidden bg-[#1E1E1E]">
                <img
                  src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800"
                  alt="HQ Hyderabad Map Overlay"
                  className="w-full h-full object-cover opacity-30 filter contrast-125"
                  referrerPolicy="no-referrer"
                />

                {/* Pulsing Coordinates Pin */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-1">
                  <div className="relative flex items-center justify-center">
                    <span className="animate-ping absolute inline-flex h-8 w-8 rounded-full bg-[#F0DC6A] opacity-25" />
                    <span className="relative inline-flex rounded-full h-4.5 w-4.5 bg-[#F0DC6A] border border-[#111111] shadow-md shadow-[#F0DC6A]/40" />
                  </div>
                  <span className="font-mono text-[8px] bg-[#111111]/95 border border-white/10 text-[#F0DC6A] px-2.5 py-1 rounded-full shadow-lg mt-1.5 whitespace-nowrap tracking-widest font-semibold">
                    17.3850° N, 78.4867° E
                  </span>
                </div>
              </div>

              <div className="absolute top-4 left-4 z-20 bg-[#111111]/90 backdrop-blur-md border border-white/5 rounded-full px-4 py-1.5 font-mono text-[9px] text-[#F0DC6A] font-semibold uppercase">
                KUSHAL B | KARNATAKA
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Email form */}
          <div className="lg:col-span-7 glass-card p-8 md:p-12 border border-white/5 bg-[#1B1B1B] shadow-2xl relative rounded-[24px]">
            <AnimatePresence mode="wait">
              {!isSuccess ? (
                <motion.form
                  key="contact-form"
                  onSubmit={handleSubmit}
                  className="flex flex-col gap-6"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  {/* Name field */}
                  <div className="relative flex flex-col gap-1.5">
                    <label
                      htmlFor="name"
                      className={`font-mono text-xs transition-colors duration-300 ${
                        focusedField === 'name' ? 'text-[#F0DC6A]' : 'text-white/50'
                      }`}
                    >
                      YOUR NAME (REQUIRED)
                    </label>
                    <input
                      type="text"
                      id="name"
                      required
                      value={formData.name}
                      onFocus={() => handleFocus('name')}
                      onBlur={handleBlur}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-[#111111]/70 border border-white/5 hover:border-white/10 focus:border-[#F0DC6A] rounded-[12px] px-5 py-3.5 text-sm text-white focus:outline-none transition-all duration-300 font-sans"
                      placeholder="e.g., Charles Sterling"
                    />
                  </div>

                  {/* Email field */}
                  <div className="relative flex flex-col gap-1.5">
                    <label
                      htmlFor="email"
                      className={`font-mono text-xs transition-colors duration-300 ${
                        focusedField === 'email' ? 'text-[#F0DC6A]' : 'text-white/50'
                      }`}
                    >
                      EMAIL PORT (REQUIRED)
                    </label>
                    <input
                      type="email"
                      id="email"
                      required
                      value={formData.email}
                      onFocus={() => handleFocus('email')}
                      onBlur={handleBlur}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-[#111111]/70 border border-white/5 hover:border-white/10 focus:border-[#F0DC6A] rounded-[12px] px-5 py-3.5 text-sm text-white focus:outline-none transition-all duration-300 font-sans"
                      placeholder="charles@brandco.com"
                    />
                  </div>

                  {/* Subject field */}
                  <div className="relative flex flex-col gap-1.5">
                    <label
                      htmlFor="subject"
                      className={`font-mono text-xs transition-colors duration-300 ${
                        focusedField === 'subject' ? 'text-[#F0DC6A]' : 'text-white/50'
                      }`}
                    >
                      PROJECT SUBJECT
                    </label>
                    <input
                      type="text"
                      id="subject"
                      value={formData.subject}
                      onFocus={() => handleFocus('subject')}
                      onBlur={handleBlur}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full bg-[#111111]/70 border border-white/5 hover:border-white/10 focus:border-[#F0DC6A] rounded-[12px] px-5 py-3.5 text-sm text-white focus:outline-none transition-all duration-300 font-sans"
                      placeholder="Corporate identity or automated systems overhaul"
                    />
                  </div>

                  {/* Message field */}
                  <div className="relative flex flex-col gap-1.5">
                    <label
                      htmlFor="message"
                      className={`font-mono text-xs transition-colors duration-300 ${
                        focusedField === 'message' ? 'text-[#F0DC6A]' : 'text-white/50'
                      }`}
                    >
                      TRANSMISSION TEXT (REQUIRED)
                    </label>
                    <textarea
                      id="message"
                      required
                      rows={5}
                      value={formData.message}
                      onFocus={() => handleFocus('message')}
                      onBlur={handleBlur}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full bg-[#111111]/70 border border-white/5 hover:border-white/10 focus:border-[#F0DC6A] rounded-[12px] px-5 py-3.5 text-sm text-white focus:outline-none transition-all duration-300 resize-none font-sans"
                      placeholder="Hi Kushal, we have an idea that sits between creativity and technology. We’re looking for someone who can shape the concept, build the visual direction, and turn it into something meaningful...."
                    />
                  </div>

                  {/* Submit Button - Pill-shaped */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="group relative flex items-center justify-center gap-2.5 px-8 py-4 border border-[#F0DC6A] bg-[#F0DC6A] text-sm font-semibold tracking-wider text-[#111111] hover:bg-transparent hover:text-[#F0DC6A] disabled:opacity-50 transition-all duration-300 cursor-pointer text-center rounded-full shadow-lg"
                  >
                    {isSubmitting ? (
                      <>
                        <span className="w-4 h-4 border-2 border-[#111111] border-t-transparent rounded-full animate-spin" />
                        TRANSMITTING CHANNELS...
                      </>
                    ) : (
                      <>
                        SEND THE BRIEF 
                        <Send className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5" />
                      </>
                    )}
                  </button>
                </motion.form>
              ) : (
                <motion.div
                  key="success-card"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="flex flex-col items-center justify-center text-center py-12 gap-6"
                >
                  <div className="w-16 h-16 rounded-full bg-[#F0DC6A]/10 border border-[#F0DC6A]/30 flex items-center justify-center text-[#F0DC6A] mb-2 animate-bounce">
                    <CheckCircle className="w-8 h-8" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-white tracking-wide uppercase font-sans">
                      SENT SUCCESSFULLY
                    </h3>
                    <p className="text-sm text-[#D9D9D9] leading-relaxed font-light mt-2 max-w-md mx-auto font-sans">
                      Your project inquiry has been safely dispatched to Kushal's Studio. Expect a personal response transmission within 24 business hours.
                    </p>
                  </div>
                  <button
                    onClick={() => setIsSuccess(false)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F0DC6A] hover:text-white transition-colors duration-300 border border-[#F0DC6A]/20 hover:border-[#F0DC6A] rounded-full px-6 py-3 bg-white/5 cursor-pointer shadow-md"
                  >
                    SEND ANOTHER INQUIRY
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
