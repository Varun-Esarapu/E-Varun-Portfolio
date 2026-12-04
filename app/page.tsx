"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import Experience from "@/components/sections/Experience";
import Education from "@/components/sections/Education";
import Projects from "@/components/sections/Projects";
import Certifications from "@/components/sections/Certifications";
import Contact from "@/components/sections/Contact";
import RecruiterHUD from "@/components/ui/RecruiterHUD";
import { Briefcase, Eye, Sparkles } from "lucide-react";

export default function Home() {
  const [isRecruiterMode, setIsRecruiterMode] = useState(false);

  useEffect(() => {
    const handleExit = () => setIsRecruiterMode(false);
    window.addEventListener("exit-recruiter-mode", handleExit);
    window.addEventListener("hashchange", handleExit);
    return () => {
      window.removeEventListener("exit-recruiter-mode", handleExit);
      window.removeEventListener("hashchange", handleExit);
    };
  }, []);

  return (
    <>
      {/* Floating Recruiter Mode Toggle Switch + ⌘K Command Palette Trigger */}
      <div className="fixed bottom-4 left-4 sm:bottom-auto sm:left-auto sm:top-5 sm:right-8 z-40 flex items-center gap-2">
        <button
          onClick={() => window.dispatchEvent(new CustomEvent("open-command-palette"))}
          className="hidden sm:flex items-center gap-1.5 px-3 py-2 rounded-full text-xs font-sans font-medium bg-white/80 backdrop-blur-xl border border-white/60 ring-1 ring-black/5 text-[#0A0A0A] hover:bg-white transition-all duration-200 shadow-xs cursor-pointer select-none active:scale-[0.98]"
          title="Open Command Palette (⌘K / Ctrl+K)"
        >
          <kbd className="text-[11px] font-sans font-semibold text-[#6F6F6F]">⌘K</kbd>
        </button>
        <button
          onClick={() => setIsRecruiterMode(!isRecruiterMode)}
          className={`flex items-center gap-2.5 px-4 py-2 rounded-full text-xs font-sans font-medium tracking-tight backdrop-blur-xl transition-all duration-200 shadow-xs border cursor-pointer select-none active:scale-[0.98] ${
            isRecruiterMode
              ? "bg-[#000000] !text-white border-[#000000]"
              : "bg-white/80 !text-[#000000] hover:bg-white border-white/60 ring-1 ring-black/5"
          }`}
          title="Toggle 60-Second Executive Recruiter Mode"
        >
          {isRecruiterMode ? (
            <Eye size={13} className="!text-white" />
          ) : (
            <Briefcase size={13} className="text-[#000000]" />
          )}
          <span className="hidden sm:inline">
            {isRecruiterMode ? "Exit 60s Scan" : "Recruiter 60s Scan"}
          </span>
          <span className="sm:hidden">
            {isRecruiterMode ? "Full" : "60s"}
          </span>
        </button>
      </div>

      {/* Main Viewport Content */}
      <AnimatePresence mode="wait">
        {isRecruiterMode ? (
          <motion.div
            key="recruiter-hud"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          >
            <RecruiterHUD onExit={() => setIsRecruiterMode(false)} />
          </motion.div>
        ) : (
          <motion.div
            key="narrative-portfolio"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="max-w-5xl mx-auto w-full"
          >
            <Hero />
            <About />
            <Projects />
            <Experience />
            <Skills />
            <Education />
            <Certifications />
            <Contact />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
