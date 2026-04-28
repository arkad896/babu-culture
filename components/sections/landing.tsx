"use client";
import { useRef, useState } from "react";
import { motion, useScroll, useTransform, useSpring, AnimatePresence } from "framer-motion";

export default function LandingSection() {
  const [isNavOpen, setIsNavOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsNavOpen(false);
    
    if (href === "/") {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (href.startsWith("#")) {
      const targetId = href.substring(1);
      const element = document.getElementById(targetId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      window.location.href = href;
    }
  };

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const smoothProgress = useSpring(scrollYProgress, { stiffness: 120, damping: 25 });

  // Phase 1: Yellow text fades out
  const heroContentOpacity = useTransform(smoothProgress, [0, 0.12], [1, 0]);

  // Phase 2: Yellow Panel slides up
  const sidesY = useTransform(smoothProgress, [0.05, 0.35], ["0%", "-115%"]);

  // Phase 3: Red Reveal Text Fades & Scales In
  const revealOpacity = useTransform(smoothProgress, [0.2, 0.45], [0, 1]);
  const revealScale = useTransform(smoothProgress, [0.2, 0.45], [0.95, 1]);

  return (
    <section ref={containerRef} className="relative h-[200vh] bg-[#991B1B] overflow-clip">
      
      {/* FLOATING NAVBAR TRIGGER */}
      <button 
        onClick={() => setIsNavOpen(!isNavOpen)} 
        className="fixed top-6 right-6 z-50 flex items-center justify-center p-3 rounded-full bg-[#1A1A1A] border border-[#E8AF30]/20 text-[#E8AF30] shadow-xl hover:bg-[#2A2A2A] hover:border-[#E8AF30] transition-all group duration-300 pointer-events-auto"
        aria-label="Toggle Navigation"
      >
        <div className="w-6 h-5 flex flex-col justify-between items-center relative">
          <span className={`w-6 h-0.5 bg-[#E8AF30] rounded-full transition-all duration-300 ${isNavOpen ? 'rotate-45 translate-y-2' : ''}`} />
          <span className={`w-6 h-0.5 bg-[#E8AF30] rounded-full transition-all duration-300 ${isNavOpen ? 'opacity-0' : 'opacity-100'}`} />
          <span className={`w-6 h-0.5 bg-[#E8AF30] rounded-full transition-all duration-300 ${isNavOpen ? '-rotate-45 -translate-y-2.5' : ''}`} />
        </div>
      </button>

      {/* FULL SCREEN SLIDEOUT MENU (Left alignment, sliding off-screen to the left) */}
      <motion.div
        initial={{ x: "-100%" }}
        animate={{ x: isNavOpen ? "0%" : "-100%" }}
        transition={{ type: "spring", stiffness: 100, damping: 20 }}
        className="fixed inset-y-0 left-0 w-full md:w-[400px] bg-[#1A1A1A] z-40 shadow-2xl border-r border-[#E8AF30]/20 flex flex-col px-8 md:px-12 py-24 overflow-y-auto"
      >
        <div className="absolute inset-0 bg-[#1A1A1A] opacity-95" />
        
        <div className="relative z-10 flex flex-col justify-between h-full">
          {/* Header section with brand asset */}
          <div className="flex flex-col gap-6">
            <img 
              src="/logo.png" 
              alt="Babu Culture" 
              className="h-16 w-auto object-contain self-start" 
            />
            <div className="h-px w-full bg-[#E8AF30]/20" />
          </div>

          {/* Navigation nodes */}
          <nav className="flex flex-col gap-8 my-auto font-serif">
            {[
              { label: "Home", href: "/" },
              { label: "Our Story", href: "#story" },
              { label: "Our Menu", href: "#menu" },
              { label: "Our Branches", href: "/branches" },
              { label: "Takeaway & Delivery", href: "#delivery" },
              { label: "Book a Table", href: "#book" }
            ].map((node, index) => (
              <a 
                key={index} 
                href={node.href}
                onClick={(e) => handleScrollTo(e, node.href)}
                className="text-2xl md:text-3xl text-[#E8AF30]/80 hover:text-[#E8AF30] hover:translate-x-2 transition-all duration-300 font-serif flex items-center gap-4"
              >
                <span className="text-xs font-mono text-[#991B1B] font-bold">0{index + 1}.</span>
                {node.label}
              </a>
            ))}
          </nav>

          {/* Footer constraints */}
          <div className="flex flex-col gap-4 text-[#E8AF30]/60 text-xs font-mono">
            {/* Social Links */}
            <div className="flex items-center gap-4 mb-2">
              <a 
                href="https://www.facebook.com/BabuCultureRestaurant" 
                target="_blank" 
                rel="noreferrer"
                className="w-8 h-8 rounded-full border border-[#E8AF30]/40 flex items-center justify-center text-[#E8AF30] hover:bg-[#E8AF30] hover:text-[#1A1A1A] transition-all duration-300"
                aria-label="Facebook"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M14 13.5h2.5l1-3H14V8.7c0-.8.2-1.1 1-1.1h1.5V5h-2.2c-2.4 0-3.3 1.2-3.3 3.1v2.4h-2v3h2V21h3v-7.5z"/>
                </svg>
              </a>
              <a 
                href="https://www.instagram.com/babuculture" 
                target="_blank" 
                rel="noreferrer"
                className="w-8 h-8 rounded-full border border-[#E8AF30]/40 flex items-center justify-center text-[#E8AF30] hover:bg-[#E8AF30] hover:text-[#1A1A1A] transition-all duration-300"
                aria-label="Instagram"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.1c3.2 0 3.6 0 4.9.1 1.2.1 1.8.3 2.2.5.6.2 1 .5 1.4.9.4.4.7.8.9 1.4.2.4.4 1.1.5 2.2.1 1.3.1 1.6.1 4.9s0 3.6-.1 4.9c-.1 1.2-.3 1.8-.5 2.2-.2.6-.5 1-.9 1.4-.4.4-.8.7-1.4.9-.4.2-1.1.4-2.2.5-1.3.1-1.6.1-4.9.1s-3.6 0-4.9-.1c-1.2-.1-1.8-.3-2.2-.5-.6-.2-1-.5-1.4-.9-.4-.4-.7-.8-.9-1.4-.2-.4-.4-1.1-.5-2.2-.1-1.3-.1-1.6-.1-4.9s0-3.6.1-4.9c.1-1.2.3-1.8.5-2.2.2-.6.5-1 .9-1.4.4-.4.8-.7 1.4-.9.4-.2 1.1-.4 2.2-.5 1.3-.1 1.6-.1 4.9-.1zM12 0C8.7 0 8.3 0 7.1.1 5.8.1 4.9.3 4.2.6c-.8.3-1.4.7-2.1 1.4S.9 3.4.6 4.2c-.3.7-.5 1.6-.6 2.8C0 8.3 0 8.7 0 12s0 3.7.1 4.9c.1 1.2.3 2.1.6 2.8.3.8.7 1.4 1.4 2.1s1.4 1.1 2.1 1.4c.7.3 1.6.5 2.8.6 1.2.1 1.6.1 4.9.1s3.7 0 4.9-.1c1.2-.1 2.1-.3 2.8-.6.8-.3 1.4-.7 2.1-1.4s1.1-1.4 1.4-2.1c.3-.7.5-1.6.6-2.8.1-1.2.1-1.6.1-4.9s0-3.7-.1-4.9c-.1-1.2-.3-2.1-.6-2.8-.3-.8-.7-1.4-1.4-2.1s-1.4-1.1-2.1-1.4c-.7-.3-1.6-.5-2.8-.6C15.7 0 15.3 0 12 0zm0 5.8c-3.4 0-6.2 2.8-6.2 6.2s2.8 6.2 6.2 6.2 6.2-2.8 6.2-6.2-2.8-6.2-6.2-6.2zm0 10.4c-2.3 0-4.2-1.9-4.2-4.2s1.9-4.2 4.2-4.2 4.2 1.9 4.2 4.2-1.9 4.2-4.2 4.2zm6.4-11.2c0 .8-.7 1.5-1.5 1.5s-1.5-.7-1.5-1.5.7-1.5 1.5-1.5 1.5.7 1.5 1.5z"/>
                </svg>
              </a>
            </div>
            <p>© {new Date().getFullYear()} Babu Culture Pvt. Ltd.</p>
            <p className="text-[#991B1B] text-[10px] tracking-wider leading-relaxed">
              Gariahat • Salt Lake • Sodepur • Narendrapur<br />(All in Kolkata)
            </p>
          </div>
        </div>
      </motion.div>

      {/* Backdrop overlay layer */}
      <AnimatePresence>
        {isNavOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsNavOpen(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-30 pointer-events-auto" 
          />
        )}
      </AnimatePresence>
      
      {process.env.NODE_ENV === 'development' && (
        <motion.div 
          className="fixed top-4 right-4 z-[9999] bg-black text-white text-xs px-3 py-2 rounded font-mono"
          style={{ opacity: 1 }}
        >
          <motion.span>{scrollYProgress}</motion.span>
        </motion.div>
      )}

      <div className="sticky top-0 h-screen w-full overflow-hidden">
        
        {/* UNDERLYING REVEAL LAYER: Force strictly z-10 and REMOVED bg-[#991B1B] */}
        <motion.div 
          style={{ opacity: revealOpacity, scale: revealScale }}
          className="absolute inset-0 flex flex-col items-center justify-center origin-center z-10 px-8 md:px-24 overflow-hidden"
        >
          <div className="absolute inset-6 md:inset-12 border border-[#E8AF30]/30 pointer-events-none" />
          <div className="absolute inset-8 md:inset-14 border border-[#E8AF30]/10 pointer-events-none" />
          
          <div className="absolute top-4 left-4 md:top-10 md:left-10 w-8 h-8 border-t-2 border-l-2 border-[#E8AF30]/60 pointer-events-none" />
          <div className="absolute top-4 right-4 md:top-10 md:right-10 w-8 h-8 border-t-2 border-r-2 border-[#E8AF30]/60 pointer-events-none" />
          <div className="absolute bottom-4 left-4 md:bottom-10 md:left-10 w-8 h-8 border-b-2 border-l-2 border-[#E8AF30]/60 pointer-events-none" />
          <div className="absolute bottom-4 right-4 md:bottom-10 md:right-10 w-8 h-8 border-b-2 border-r-2 border-[#E8AF30]/60 pointer-events-none" />

          <div className="max-w-5xl mx-auto text-center flex flex-col items-center relative z-10">
            <div className="bg-[#B91C1C] rounded-full p-10 shadow-2xl max-w-[260px] aspect-square flex items-center justify-center mx-auto border border-[#E8AF30]/30 shadow-black/70 mb-12">
              <img 
                src="/logo.png" 
                alt="Babu Culture" 
                className="w-full h-auto object-contain drop-shadow-[0_12px_12px_rgba(0,0,0,0.5)]" 
              />
            </div>
            <h2 className="text-3xl sm:text-5xl md:text-7xl font-serif text-[#E8AF30] leading-tight tracking-wide mb-12">
              “Come as a guest,<br className="md:hidden" /> leave as a Babu.”
            </h2>
            <div className="flex items-center gap-4">
              <div className="h-[2px] w-12 bg-[#E8AF30]/40" />
              <div className="w-2 h-2 rounded-full bg-[#E8AF30]" />
              <div className="h-[2px] w-12 bg-[#E8AF30]/40" />
            </div>
          </div>
        </motion.div>

        {/* PARALLAX PANELS LAYER: Force strictly z-20 */}
        <motion.div 
          style={{ y: sidesY }}
          className="absolute inset-0 z-20 flex items-center justify-center bg-[#E8AF30] w-full h-full"
        >
          <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
            <img src="/images/hero-line-art-v2.png" alt="" className="absolute inset-0 w-full h-full object-cover" />
          </div>

          <motion.div 
            style={{ opacity: heroContentOpacity }} 
            className="relative z-10 flex flex-col items-center justify-center text-center gap-8 px-4 md:px-6 max-w-2xl mx-auto"
          >
            <div className="bg-[#B91C1C] rounded-full p-10 shadow-2xl max-w-[250px] aspect-square flex items-center justify-center mx-auto border border-[#E8AF30]/30 shadow-[#1A1A1A]/60">
              <img 
                src="/logo.png" 
                alt="Babu Culture"
                className="w-full h-auto object-contain drop-shadow-[0_8px_8px_rgba(0,0,0,0.4)]"
              />
            </div>
            <p className="text-[#1A1A1A]/80 font-serif text-xl md:text-2xl italic tracking-wide">
              Where Kolkata meets Calcutta
            </p>
            <h1 className="text-3xl sm:text-5xl md:text-7xl font-serif leading-snug text-[#1A1A1A] mt-4">
              A Return to <br /> <span className="text-[#991B1B] italic">বাংলার বাবুয়ানি</span>.
            </h1>
            <div className="flex items-center gap-6 mt-2">
              <div className="h-px w-12 bg-[#991B1B]/40" />
              <p className="text-[#1A1A1A] text-xs md:text-sm uppercase font-bold tracking-[0.3em]">
                Scroll to Unveil
              </p>
              <div className="h-px w-12 bg-[#991B1B]/40" />
            </div>
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
}
