"use client";
import { motion } from "framer-motion";

export default function BranchesPage() {
  const branches = [
    {
      city: "Kolkata",
      location: "Gariahat",
      address: "18/1, Ballygunge Place, Gariahat, Kolkata - 700019",
      phone: "+91 33 2455 6789",
      timings: "12:00 PM - 11:00 PM"
    },
    {
      city: "Kolkata",
      location: "Salt Lake",
      address: "Block CF-34, Sector 1, Salt Lake City, Kolkata - 700064",
      phone: "+91 33 4166 7890",
      timings: "12:00 PM - 11:00 PM"
    },
    {
      city: "Kolkata",
      location: "Sodepur",
      address: "HB 24, Sodepur Barasat Road, Kolkata - 700110",
      phone: "+91 33 2566 1122",
      timings: "12:00 PM - 11:00 PM"
    },
    {
      city: "Kolkata",
      location: "Narendrapur",
      address: "NSC Bose Road, Narendrapur, Kolkata - 700103",
      phone: "+91 33 2477 3344",
      timings: "12:00 PM - 11:00 PM"
    }
  ];

  // Animation configurations
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.4
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.95 },
    show: { 
      opacity: 1, 
      y: 0, 
      scale: 1, 
      transition: { 
        type: "spring" as const, 
        stiffness: 100, 
        damping: 15 
      } 
    }
  };

  return (
    <main className="min-h-screen bg-[#E8AF30] text-[#1A1A1A] font-serif selection:bg-[#991B1B] selection:text-[#E8AF30] flex flex-col items-center justify-center px-6 py-20 relative overflow-hidden">
      
      {/* Cinematic entry curtain swipe */}
      <motion.div 
        initial={{ scaleY: 1 }}
        animate={{ scaleY: 0 }}
        transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
        style={{ originY: 0 }}
        className="fixed inset-0 bg-[#1A1A1A] z-[100] pointer-events-none"
      />

      {/* Floating back button */}
      <a 
        href="/" 
        className="fixed top-6 left-6 z-50 px-5 py-3 rounded-full bg-[#1A1A1A] text-[#E8AF30] hover:bg-[#991B1B] hover:text-[#FFFFFF] transition-all duration-300 flex items-center gap-2 font-mono text-sm shadow-lg shadow-black/20"
      >
        ← Back Home
      </a>

      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.6 }}
        className="text-center max-w-3xl mb-16 flex flex-col items-center gap-4 relative z-10"
      >
        <span className="text-sm font-mono tracking-widest text-[#991B1B] uppercase font-bold">
          Our Heritage Locations
        </span>
        <h1 className="text-4xl md:text-6xl font-serif text-[#1A1A1A] tracking-tight">
          The Babu's Territories
        </h1>
        <div className="h-[2px] w-24 bg-[#991B1B]/40 mt-2" />
      </motion.div>

      {/* Locations Grid */}
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 w-full max-w-7xl relative z-10"
      >
        {branches.map((branch, index) => (
          <motion.div
            key={index}
            variants={itemVariants}
            className="bg-[#FDFBF7] border border-[#1A1A1A]/10 rounded-2xl p-8 shadow-md hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 hover:border-[#991B1B]/30 flex flex-col justify-between group"
          >
            <div>
              <span className="text-xs font-mono text-[#991B1B] font-bold block mb-2">
                0{index + 1}.
              </span>
              <h2 className="text-3xl font-serif text-[#1A1A1A] mb-1 group-hover:text-[#991B1B] transition-colors duration-300">
                {branch.location}
              </h2>
              <p className="text-sm font-mono tracking-wider text-[#1A1A1A]/60 mb-6">
                {branch.city}
              </p>
              
              <div className="space-y-4 text-sm font-serif text-[#1A1A1A]/80 leading-relaxed border-t border-[#1A1A1A]/5 pt-4">
                <p>{branch.address}</p>
                <p className="font-mono text-xs text-[#1A1A1A]/60">{branch.phone}</p>
                <p className="text-xs text-[#991B1B] font-bold tracking-wide">Timings: {branch.timings}</p>
              </div>
            </div>

            <button className="mt-8 w-full py-3 bg-[#1A1A1A] text-[#E8AF30] hover:bg-[#991B1B] hover:text-[#FFFFFF] transition-all duration-300 rounded-lg text-sm font-mono tracking-wide font-bold">
              Book Here
            </button>
          </motion.div>
        ))}
      </motion.div>

    </main>
  );
}
