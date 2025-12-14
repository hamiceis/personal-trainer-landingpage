import React, { useState, useEffect } from "react";
import { Hero } from "./components/Hero";
import { SocialProof } from "./components/SocialProof";
import { Features } from "./components/Features";
import { Results } from "./components/Results";
import { Process } from "./components/Process";
import { MessageCircle } from "lucide-react";
import { config } from "./data/config";

const App: React.FC = () => {
  const [showSticky, setShowSticky] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 500) {
        setShowSticky(true);
      } else {
        setShowSticky(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen font-sans text-dark bg-white">
      {/* Navigation (Simple) */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-dark/95 backdrop-blur-sm border-b border-white/10">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="text-2xl font-black text-white tracking-tighter">
            AF<span className="text-primary"> TREINER</span>
          </div>
          <a
            href={config.whatsappUrl}
            className="hidden md:flex items-center gap-2 bg-primary text-white px-5 py-2 rounded-full font-bold text-sm hover:bg-secondary transition-colors"
          >
            <MessageCircle size={18} />
            Consultoria Online
          </a>
        </div>
      </nav>

      <main>
        <Hero />
        <SocialProof />
        <Features />
        <Results />
        <Process />
      </main>

      {/* Sticky Floating CTA for Mobile/Desktop */}
      <div
        className={`fixed bottom-6 right-6 z-50 transition-all duration-500 transform ${
          showSticky ? "translate-y-0 opacity-100" : "translate-y-20 opacity-0"
        }`}
      >
        <a
          href={config.whatsappUrl}
          className="flex items-center gap-3 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:bg-[#128C7E] transition-colors animate-pulse-slow"
        >
          <MessageCircle className="w-8 h-8" />
          <span className="font-bold pr-2 hidden sm:block">
            Falar no WhatsApp
          </span>
        </a>
      </div>
    </div>
  );
};

export default App;
