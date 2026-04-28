"use client";
import { motion } from "framer-motion";

export default function EditorialHeritage() {
  return (
    <section id="story" className="bg-[#1A1A1A] text-[#F5F5F5] py-32 px-8 md:px-24">
      <div className="max-w-7xl mx-auto flex flex-col gap-16 md:gap-24">
        
        {/* Header */}
        <motion.div 
          className="w-full flex flex-col gap-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] }}
          viewport={{ once: true, margin: "-100px" }}
        >
          <span className="font-sans text-xs tracking-[0.3em] uppercase text-[#E8AF30] font-bold">
            OUR STORY
          </span>
          <h2 className="text-4xl md:text-6xl font-serif text-[#E8AF30] leading-tight">
            Born from a city that never forgot its <span className="text-[#991B1B] italic">বাবুয়ানি</span>.
          </h2>
        </motion.div>

        {/* Divider */}
        <motion.div 
          className="w-full h-px bg-[#E8AF30]/20"
          initial={{ scaleX: 0, originX: 0 }}
          whileInView={{ scaleX: 1 }}
          transition={{ duration: 1.5, ease: [0.76, 0, 0.24, 1] }}
          viewport={{ once: true }}
        />

        {/* Two Columns */}
        <div className="flex flex-col md:flex-row gap-16 md:gap-32">
          {/* Left Column */}
          <motion.div 
            className="w-full md:w-1/2 flex flex-col gap-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1], delay: 0.2 }}
            viewport={{ once: true, margin: "-100px" }}
          >
            <p className="font-sans text-lg md:text-xl text-neutral-400 leading-relaxed tracking-wide">
              In the heart of 19th-century Calcutta, a new class of Bengali aristocrats emerged — the Babus. Patrons of art, poetry, and legendary feasts, they built a world where culture and cuisine were inseparable. Their tables were not just places to eat. They were stages.
            </p>
            <p className="font-sans text-lg md:text-xl text-neutral-400 leading-relaxed tracking-wide">
              That era faded. The colonial city became a modern one. But the flavours, the rituals, the unhurried joy of a proper Bengali meal — these never left.
            </p>
            <p className="font-sans text-lg md:text-xl text-neutral-400 leading-relaxed tracking-wide">
              Babu Culture was born to bring that world back. Not as a museum, but as a living, breathing table. We source seasonal. We cook slow. We serve the way the Babus would have — with pride, with excess, and with love.
            </p>
            <p className="font-sans text-lg md:text-xl text-neutral-400 leading-relaxed tracking-wide">
              This is not just a restaurant. This is <span className="text-[#E8AF30] italic font-serif">বাবুয়ানি</span> — the art of being a Babu.
            </p>
          </motion.div>

          {/* Right Column */}
          <motion.div 
            className="w-full md:w-1/2 flex flex-col justify-center gap-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1], delay: 0.4 }}
            viewport={{ once: true, margin: "-100px" }}
          >
            <blockquote className="text-4xl md:text-5xl font-serif text-[#E8AF30] leading-snug italic border-l-2 border-[#991B1B] pl-8">
              "Where Kolkata meets Calcutta — at the table."
            </blockquote>
            <p className="font-sans text-sm tracking-widest text-[#E8AF30]/50 uppercase pl-8 mt-4">
              Upasana Hospitality — Kolkata's keepers of the feast.
            </p>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
