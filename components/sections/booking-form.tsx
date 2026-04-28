"use client";
import { useState } from "react";

export default function BookingForm() {
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [guests, setGuests] = useState("2");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = `Pranam! I would like to book a table for ${guests} guests on ${date} at ${time}.`;
    const whatsappUrl = `https://wa.me/913324556789?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank");
  };

  return (
    <section id="book" className="bg-[#1A1A1A] py-32 px-8 md:px-24 flex justify-center">
      <div className="w-full max-w-2xl">
        <h2 className="text-4xl md:text-6xl font-serif text-[#F5F5F5] mb-16 text-center">
          Reserve Your Table
        </h2>
        
        <form className="flex flex-col gap-8" onSubmit={handleSubmit}>
          <div className="flex flex-col gap-2">
            <label className="font-sans text-xs tracking-widest uppercase text-[#F5F5F5] opacity-50">Date</label>
            <input 
              type="date" 
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="bg-transparent border border-[#0F0F0F] rounded-none p-4 font-sans text-lg text-[#F5F5F5] outline-none focus:border-[#991B1B] transition-colors"
              required
            />
          </div>
          
          <div className="flex flex-col md:flex-row gap-8">
            <div className="flex flex-col gap-2 flex-1">
              <label className="font-sans text-xs tracking-widest uppercase text-[#F5F5F5] opacity-50">Time</label>
              <input 
                type="time" 
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="bg-transparent border border-[#0F0F0F] rounded-none p-4 font-sans text-lg text-[#F5F5F5] outline-none focus:border-[#991B1B] transition-colors"
                required
              />
            </div>
            
            <div className="flex flex-col gap-2 flex-1">
              <label className="font-sans text-xs tracking-widest uppercase text-[#F5F5F5] opacity-50">Guest Count</label>
              <input 
                type="number" 
                min="1"
                max="20"
                value={guests}
                onChange={(e) => setGuests(e.target.value)}
                className="bg-transparent border border-[#0F0F0F] rounded-none p-4 font-sans text-lg text-[#F5F5F5] outline-none focus:border-[#991B1B] transition-colors"
                required
              />
            </div>
          </div>
          
          <button 
            type="submit" 
            className="mt-8 bg-[#0F0F0F] text-[#E8AF30] border-none rounded-none p-6 font-sans text-lg tracking-widest uppercase"
          >
            Confirm via WhatsApp
          </button>
        </form>
      </div>
    </section>
  );
}
