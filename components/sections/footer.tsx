"use client";

export default function Footer() {
  return (
    <footer className="bg-[#0F0F0F] text-[#F5F5F5] border-t border-[#E8AF30]/20 font-sans relative overflow-hidden">
      {/* Decorative frame elements */}
      <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#E8AF30]/40 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8 mb-16">
          
          {/* Column 1: Brand & Socials */}
          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-3">
              <div className="bg-[#B91C1C] rounded-full p-3 shadow-md border border-[#E8AF30]/20 max-w-[60px] aspect-square flex items-center justify-center">
                <img src="/logo.png" alt="Babu Culture" className="w-full h-auto object-contain" />
              </div>
              <h3 className="font-serif text-2xl text-[#E8AF30] tracking-wider">Babu Culture</h3>
            </div>
            <p className="text-sm text-[#F5F5F5]/70 font-serif italic tracking-wide max-w-xs">
              "Where Kolkata meets Calcutta." Relive the opulent heritage of the 19th Century Zamindari cuisine.
            </p>
            
            {/* Social Links */}
            <div className="flex items-center gap-4 mt-2">
              <a 
                href="https://www.facebook.com/BabuCultureRestaurant" 
                target="_blank" 
                rel="noreferrer"
                className="w-10 h-10 rounded-full border border-[#E8AF30]/40 flex items-center justify-center text-[#E8AF30] hover:bg-[#E8AF30] hover:text-[#1A1A1A] transition-all duration-300"
                aria-label="Facebook"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M14 13.5h2.5l1-3H14V8.7c0-.8.2-1.1 1-1.1h1.5V5h-2.2c-2.4 0-3.3 1.2-3.3 3.1v2.4h-2v3h2V21h3v-7.5z"/>
                </svg>
              </a>
              <a 
                href="https://www.instagram.com/babuculture" 
                target="_blank" 
                rel="noreferrer"
                className="w-10 h-10 rounded-full border border-[#E8AF30]/40 flex items-center justify-center text-[#E8AF30] hover:bg-[#E8AF30] hover:text-[#1A1A1A] transition-all duration-300"
                aria-label="Instagram"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.1c3.2 0 3.6 0 4.9.1 1.2.1 1.8.3 2.2.5.6.2 1 .5 1.4.9.4.4.7.8.9 1.4.2.4.4 1.1.5 2.2.1 1.3.1 1.6.1 4.9s0 3.6-.1 4.9c-.1 1.2-.3 1.8-.5 2.2-.2.6-.5 1-.9 1.4-.4.4-.8.7-1.4.9-.4.2-1.1.4-2.2.5-1.3.1-1.6.1-4.9.1s-3.6 0-4.9-.1c-1.2-.1-1.8-.3-2.2-.5-.6-.2-1-.5-1.4-.9-.4-.4-.7-.8-.9-1.4-.2-.4-.4-1.1-.5-2.2-.1-1.3-.1-1.6-.1-4.9s0-3.6.1-4.9c.1-1.2.3-1.8.5-2.2.2-.6.5-1 .9-1.4.4-.4.8-.7 1.4-.9.4-.2 1.1-.4 2.2-.5 1.3-.1 1.6-.1 4.9-.1zM12 0C8.7 0 8.3 0 7.1.1 5.8.1 4.9.3 4.2.6c-.8.3-1.4.7-2.1 1.4S.9 3.4.6 4.2c-.3.7-.5 1.6-.6 2.8C0 8.3 0 8.7 0 12s0 3.7.1 4.9c.1 1.2.3 2.1.6 2.8.3.8.7 1.4 1.4 2.1s1.4 1.1 2.1 1.4c.7.3 1.6.5 2.8.6 1.2.1 1.6.1 4.9.1s3.7 0 4.9-.1c1.2-.1 2.1-.3 2.8-.6.8-.3 1.4-.7 2.1-1.4s1.1-1.4 1.4-2.1c.3-.7.5-1.6.6-2.8.1-1.2.1-1.6.1-4.9s0-3.7-.1-4.9c-.1-1.2-.3-2.1-.6-2.8-.3-.8-.7-1.4-1.4-2.1s-1.4-1.1-2.1-1.4c-.7-.3-1.6-.5-2.8-.6C15.7 0 15.3 0 12 0zm0 5.8c-3.4 0-6.2 2.8-6.2 6.2s2.8 6.2 6.2 6.2 6.2-2.8 6.2-6.2-2.8-6.2-6.2-6.2zm0 10.4c-2.3 0-4.2-1.9-4.2-4.2s1.9-4.2 4.2-4.2 4.2 1.9 4.2 4.2-1.9 4.2-4.2 4.2zm6.4-11.2c0 .8-.7 1.5-1.5 1.5s-1.5-.7-1.5-1.5.7-1.5 1.5-1.5 1.5.7 1.5 1.5z"/>
                </svg>
              </a>
            </div>
          </div>
          
          {/* Column 2: Quick Links */}
          <div className="flex flex-col gap-6">
            <h4 className="font-serif text-lg text-[#E8AF30] tracking-widest font-bold">Navigation</h4>
            <nav className="flex flex-col gap-3 text-sm text-[#F5F5F5]/80">
              <a href="#story" className="hover:text-[#E8AF30] hover:translate-x-1 transition-all duration-300">Our Story</a>
              <a href="#menu" className="hover:text-[#E8AF30] hover:translate-x-1 transition-all duration-300">Our Menu</a>
              <a href="#branches" className="hover:text-[#E8AF30] hover:translate-x-1 transition-all duration-300">Our Branches</a>
              <a href="#book" className="hover:text-[#E8AF30] hover:translate-x-1 transition-all duration-300">Book A Table</a>
            </nav>
          </div>
          
          {/* Column 3: Contact & Address */}
          <div className="flex flex-col gap-6">
            <h4 className="font-serif text-lg text-[#E8AF30] tracking-widest font-bold">Contact</h4>
            <div className="flex flex-col gap-3 text-sm text-[#F5F5F5]/80">
              <p className="font-serif italic">Gariahat, Jadavpur, Sodepur (Kolkata)</p>
              <p className="font-mono mt-1">+91 81006 12345</p>
              <p className="font-mono text-xs opacity-80">contact@babuculture.com</p>
            </div>
          </div>

          {/* Column 4: Hours */}
          <div className="flex flex-col gap-6">
            <h4 className="font-serif text-lg text-[#E8AF30] tracking-widest font-bold">Hours</h4>
            <div className="flex flex-col gap-2 text-sm text-[#F5F5F5]/80 font-mono">
              <div className="flex justify-between border-b border-[#E8AF30]/10 pb-1">
                <span>Mon - Sun</span>
                <span className="text-[#E8AF30]">12 PM - 11 PM</span>
              </div>
              <p className="text-xs italic text-[#F5F5F5]/50 mt-1 font-sans">Kitchen closes 30 mins early.</p>
            </div>
          </div>

        </div>

        {/* Divider */}
        <div className="h-px w-full bg-[#E8AF30]/20 mb-8" />

        {/* Bottom copyright */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-mono text-[#F5F5F5]/60 text-center md:text-left">
          <p>© {new Date().getFullYear()} Babu Culture. All rights preserved.</p>
          <div className="flex items-center gap-4">
            <span className="text-[#991B1B] font-bold">বাংলার ঐতিহ্য</span>
            <span className="w-1 h-1 rounded-full bg-[#E8AF30]/40" />
            <a href="#privacy" className="hover:text-[#E8AF30]">Privacy Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
