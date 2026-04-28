"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function FloatingActions() {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [language, setLanguage] = useState<"en" | "bn" | null>(null);
  const [messages, setMessages] = useState<{ sender: "user" | "bot"; text: string }[]>([]);
  const [inputText, setInputText] = useState("");

  const handleLanguageSelect = (lang: "en" | "bn") => {
    setLanguage(lang);
    if (lang === "en") {
      setMessages([
        {
          sender: "bot",
          text: "Pranam! Welcome to Babu Culture. How may I assist you today? Ask me about booking a table, exploring the menu, or finding our branches."
        }
      ]);
    } else {
      setMessages([
        {
          sender: "bot",
          text: "প্রণাম! বাবু কালচারে আপনাকে স্বাগত। আজ আমি আপনাকে কীভাবে সাহায্য করতে পারি? টেবিল বুকিং, খাবারের মেনু অথবা আমাদের শাখাগুলি সম্পর্কে জানতে আমাকে জিজ্ঞাসা করুন।"
        }
      ]);
    }
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const userMsg = inputText;
    setMessages(prev => [...prev, { sender: "user", text: userMsg }]);
    setInputText("");

    setTimeout(() => {
      if (language === "en") {
        setMessages(prev => [
          ...prev,
          { sender: "bot", text: "Thank you for reaching out. A representative will connect with you shortly, or you can use the Booking form above to reserve your spot instantly." }
        ]);
      } else {
        setMessages(prev => [
          ...prev,
          { sender: "bot", text: "যোগাযোগ করার জন্য ধন্যবাদ। একজন প্রতিনিধি শীঘ্রই আপনার সাথে যোগাযোগ করবেন, অথবা বুকিং ফর্মটি ব্যবহার করে এখনই আপনার আসন সংরক্ষণ করুন।" }
        ]);
      }
    }, 1000);
  };

  return (
    <>
      {/* Click Outside Overlay */}
      {isChatOpen && (
        <div 
          className="fixed inset-0 z-40 bg-black/5"
          onClick={() => {
            setIsChatOpen(false);
            setLanguage(null);
            setMessages([]);
          }}
        />
      )}

      {/* WhatsApp Logo FAB */}
      <a 
        href="https://wa.me/913324556789" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-6 left-6 z-50 flex items-center justify-center w-14 h-14 bg-[#25D366] text-white rounded-full shadow-2xl hover:scale-110 hover:bg-[#128C7E] transition-all duration-300 pointer-events-auto"
        aria-label="Chat on WhatsApp"
      >
        <svg className="w-7 h-7 fill-current" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.67-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.72.938 3.659 1.434 5.633 1.435h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
      </a>

      {/* AI Bot Chat Modal with Framer Motion Animation */}
      <AnimatePresence>
        {isChatOpen && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.8, y: 50, originX: 1, originY: 1 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 50 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="fixed bottom-24 right-6 z-50 w-[350px] md:w-[400px] h-[500px] bg-[#1A1A1A] border border-[#E8AF30]/40 rounded-xl shadow-2xl flex flex-col overflow-hidden font-sans pointer-events-auto"
          >
            {/* Header */}
            <div className="bg-[#111111] border-b border-[#E8AF30]/20 p-4 flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-[#E8AF30] text-[#1A1A1A] rounded-full flex items-center justify-center">
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                    <path d="M12 2L14.4 8.4L20.8 10.8L14.4 13.2L12 19.6L9.6 13.2L3.2 10.8L9.6 8.4L12 2Z" />
                  </svg>
                </div>
                <span className="font-serif font-bold text-[#E8AF30] tracking-wide">Babu Assistant</span>
              </div>
              <button 
                onClick={() => {
                  setIsChatOpen(false);
                  setLanguage(null);
                  setMessages([]);
                }}
                className="text-white/60 hover:text-[#991B1B] transition-colors"
                aria-label="Close Chat"
              >
                <svg className="w-6 h-6 fill-none stroke-current stroke-2" viewBox="0 0 24 24">
                  <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </div>

            {/* Chat Content */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 text-sm flex flex-col justify-end">
              {!language ? (
                <div className="text-center py-10 space-y-6">
                  <p className="text-[#E8AF30] font-serif text-lg">Choose Your Language / ভাষা নির্বাচন করুন:</p>
                  <div className="flex flex-col gap-3 px-10">
                    <button 
                      onClick={() => handleLanguageSelect("en")}
                      className="py-3 bg-[#E8AF30] text-[#1A1A1A] font-medium rounded hover:bg-[#991B1B] hover:text-[#E8AF30] transition-colors duration-200"
                    >
                      English
                    </button>
                    <button 
                      onClick={() => handleLanguageSelect("bn")}
                      className="py-3 border border-[#E8AF30] text-[#E8AF30] font-medium rounded hover:bg-[#991B1B] transition-colors duration-200"
                    >
                      বাংলা
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-4 overflow-y-auto max-h-full">
                  {messages.map((msg, idx) => (
                    <div 
                      key={idx} 
                      className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
                    >
                      <div 
                        className={`max-w-[80%] rounded p-3 ${
                          msg.sender === "user" 
                            ? "bg-[#991B1B] text-white" 
                            : "bg-[#222222] border border-[#E8AF30]/20 text-[#F5F5F5]"
                        }`}
                      >
                        {msg.text}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer Input */}
            {language && (
              <form onSubmit={handleSendMessage} className="p-3 border-t border-[#E8AF30]/20 bg-[#111111] flex gap-2">
                <input 
                  type="text" 
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder={language === "en" ? "Type your message..." : "আপনার বার্তা লিখুন..."}
                  className="flex-1 bg-[#1A1A1A] border border-[#E8AF30]/30 rounded px-3 py-2 text-white placeholder-white/30 focus:outline-none focus:border-[#E8AF30] transition-colors"
                />
                <button 
                  type="submit"
                  className="bg-[#E8AF30] text-[#1A1A1A] px-4 rounded font-medium hover:bg-[#991B1B] hover:text-[#E8AF30] transition-colors duration-200"
                >
                  {language === "en" ? "Send" : "পাঠান"}
                </button>
              </form>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* AI Bot Logo FAB */}
      <button 
        onClick={() => setIsChatOpen(!isChatOpen)}
        className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 bg-[#E8AF30] text-[#1A1A1A] rounded-full shadow-2xl hover:scale-110 hover:bg-[#991B1B] hover:text-[#E8AF30] transition-all duration-300 pointer-events-auto border border-[#1A1A1A]/20"
        aria-label="Toggle AI Assistant"
      >
        <svg className="w-7 h-7 fill-current" viewBox="0 0 24 24">
          <path d="M12 2L14.4 8.4L20.8 10.8L14.4 13.2L12 19.6L9.6 13.2L3.2 10.8L9.6 8.4L12 2Z" />
          <path d="M19 16L19.8 18.2L22 19L19.8 19.8L19 22L18.2 19.8L16 19L18.2 18.2L19 16Z" />
          <path d="M5 4L5.8 6.2L8 7L5.8 7.8L5 10L4.2 7.8L2 7L4.2 6.2L5 4Z" />
        </svg>
      </button>
    </>
  );
}
