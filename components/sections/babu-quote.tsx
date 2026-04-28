"use client";
import { motion } from "framer-motion";

export default function BabuQuote() {
  return (
    <section className="relative min-h-screen bg-[#991B1B] flex flex-col items-center justify-center px-8 md:px-24 overflow-hidden">
      {/* Vintage Border Frame */}
      <div className="absolute inset-6 md:inset-12 border border-[#E8AF30]/30 pointer-events-none" />
      <div className="absolute inset-8 md:inset-14 border border-[#E8AF30]/10 pointer-events-none" />
      
      {/* Ornate Corners */}
      <div className="absolute top-4 left-4 md:top-10 md:left-10 w-8 h-8 border-t-2 border-l-2 border-[#E8AF30]/60 pointer-events-none" />
      <div className="absolute top-4 right-4 md:top-10 md:right-10 w-8 h-8 border-t-2 border-r-2 border-[#E8AF30]/60 pointer-events-none" />
      <div className="absolute bottom-4 left-4 md:bottom-10 md:left-10 w-8 h-8 border-b-2 border-l-2 border-[#E8AF30]/60 pointer-events-none" />
      <div className="absolute bottom-4 right-4 md:bottom-10 md:right-10 w-8 h-8 border-b-2 border-r-2 border-[#E8AF30]/60 pointer-events-none" />

      <motion.div 
        className="max-w-5xl mx-auto text-center flex flex-col items-center z-10"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.5, ease: [0.76, 0, 0.24, 1] }}
        viewport={{ once: true, margin: "-100px" }}
      >
        {/* Subtle Accent Logo */}
        <img 
          src="/logo.png" 
          alt="Babu Culture" 
          className="h-20 md:h-28 w-auto object-contain opacity-90 mb-12 brightness-125" 
        />

        <h2 className="text-4xl md:text-7xl font-serif text-[#E8AF30] leading-tight tracking-wide mb-12">
          “Come as a guest,<br className="md:hidden" /> leave as a Babu.”
        </h2>

        <div className="flex items-center gap-4">
          <div className="h-[2px] w-12 bg-[#E8AF30]/40" />
          <div className="w-2 h-2 rounded-full bg-[#E8AF30]" />
          <div className="h-[2px] w-12 bg-[#E8AF30]/40" />
        </div>
      </motion.div>
    </section>
  );
}
