"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export type MenuItem = {
  id: number;
  name: string;
  desc: string;
  price: string;
  backContent: string;
};

interface MenuCardProps {
  item: MenuItem;
  index: number;
}

export default function MenuCard({ item, index }: MenuCardProps) {
  const [isFlipped, setIsFlipped] = useState(false);

  // Framer motion variants for entrance animation
  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { delay: index * 0.05 } },
  };

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={cardVariants}
      className="relative h-[22rem] w-full cursor-pointer flip-card-outer"
      onClick={() => setIsFlipped(!isFlipped)}
    >
      <div className={`flip-card-inner ${isFlipped ? "flip-card-flipped" : ""}`}>
        {/* Front Face */}
        <div 
          style={{ backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden" }}
          className="absolute inset-0 flex flex-col border border-[#0F0F0F] bg-[#E8AF30] text-[#0F0F0F]"
        >
          <div className="h-1/2 w-full border-b border-[#0F0F0F] overflow-hidden relative bg-[#0F0F0F]/10">
            <div className="w-full h-full bg-[#1A1A1A] flex items-center justify-center">
              <span className="font-sans text-xs tracking-widest uppercase opacity-50 text-[#F5F5F5]">Dish Preview</span>
            </div>
          </div>
          <div className="p-6 flex-1 flex flex-col justify-between">
            <div>
              <h3 className="font-serif text-xl sm:text-2xl mb-2">{item.name}</h3>
              <p className="font-sans text-sm tracking-wide opacity-80">{item.desc}</p>
            </div>
            <span className="text-[10px] font-sans opacity-70 uppercase tracking-widest mt-2 flex items-center gap-1.5 text-[#991B1B] font-bold">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#991B1B] animate-pulse"></span>
              <span className="md:hidden">Tap to view price</span>
              <span className="hidden md:inline">Flip to view price</span>
            </span>
          </div>
        </div>

        {/* Back Face */}
        <div 
          style={{ 
            transform: "rotateY(180deg)", 
            backfaceVisibility: "hidden", 
            WebkitBackfaceVisibility: "hidden" 
          }}
          className="absolute inset-0 flex flex-col justify-between items-center p-8 border border-[#0F0F0F] bg-[#991B1B] text-[#E8AF30]"
        >
          <h3 className="font-serif text-2xl text-center">{item.name}</h3>
          
          <div className="flex flex-col items-center gap-2 my-auto">
            <div className="h-px w-12 bg-[#E8AF30]/40" />
            <span className="font-sans text-sm tracking-widest uppercase opacity-90 text-center">
              {item.backContent}
            </span>
            <div className="h-px w-12 bg-[#E8AF30]/40" />
          </div>

          <p className="font-mono text-2xl tracking-wider">{item.price}</p>
        </div>
      </div>
    </motion.div>
  );
}
