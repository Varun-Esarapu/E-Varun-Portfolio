"use client";

import { useEffect, useState, useMemo } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Search, ArrowRight, Copy, FileText, GitBranch, X } from "lucide-react";
import { showToast } from "@/components/ui/Toast";

interface CommandItem {
  id: string;
  label: string;
  group: "Navigate" | "Actions" | "Pipelines";
  action: () => void;
}

export default function CommandPalette() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setIsOpen(false);
      }
    };
    const onOpenEvent = () => setIsOpen(true);

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("open-command-palette", onOpenEvent);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("open-command-palette", onOpenEvent);
    };
  }, []);

  useEffect(() => {
    if (isOpen) {
      window.dispatchEvent(new CustomEvent("lenis-stop"));
      setQuery("");
    } else {
      window.dispatchEvent(new CustomEvent("lenis-start"));
    }
  }, [isOpen]);

  const scrollTo = (id: string) => {
    setIsOpen(false);
    window.dispatchEvent(new CustomEvent("exit-recruiter-mode"));
    setTimeout(() => {
      const el = document.getElementById(id);
      if (el) {
        if ((window as any).__lenis) {
          (window as any).__lenis.scrollTo(el, { offset: -60, duration: 0.9 });
        } else {
          el.scrollIntoView({ behavior: "smooth" });
        }
      }
    }, 50);
  };

  const items: CommandItem[] = useMemo(
    () => [
      { id: "nav-intro", label: "Jump to Intro", group: "Navigate", action: () => scrollTo("intro") },
      { id: "nav-about", label: "Jump to About", group: "Navigate", action: () => scrollTo("about") },
      { id: "nav-projects", label: "Jump to Works / Projects", group: "Navigate", action: () => scrollTo("projects") },
      { id: "nav-experience", label: "Jump to Experience", group: "Navigate", action: () => scrollTo("experience") },
      { id: "nav-skills", label: "Jump to Skills", group: "Navigate", action: () => scrollTo("skills") },
      { id: "nav-education", label: "Jump to Education", group: "Navigate", action: () => scrollTo("education") },
      { id: "nav-certifications", label: "Jump to Certifications", group: "Navigate", action: () => scrollTo("certifications") },
      { id: "nav-contact", label: "Jump to Contact", group: "Navigate", action: () => scrollTo("contact") },
      {
        id: "act-email",
        label: "Copy Email (varunesarapu@gmail.com)",
        group: "Actions",
        action: () => {
          navigator.clipboard.writeText("varunesarapu@gmail.com");
          showToast("Email copied to clipboard");
          setIsOpen(false);
        },
      },
      {
        id: "act-resume",
        label: "Download Resume (PDF)",
        group: "Actions",
        action: () => {
          window.open("/Varun_CV.pdf", "_blank", "noopener,noreferrer");
          showToast("Opening Resume PDF");
          setIsOpen(false);
        },
      },
      {
        id: "pipe-autostair",
        label: "Open Auto-STAIR Pipeline",
        group: "Pipelines",
        action: () => {
          setIsOpen(false);
          window.dispatchEvent(new CustomEvent("open-project-pipeline", { detail: "auto-stair" }));
        },
      },
      {
        id: "pipe-cinematch",
        label: "Open Cinematch Pipeline",
        group: "Pipelines",
        action: () => {
          setIsOpen(false);
          window.dispatchEvent(new CustomEvent("open-project-pipeline", { detail: "cinematch" }));
        },
      },
      {
        id: "pipe-vehicle",
        label: "Open Vehicle Service Pipeline",
        group: "Pipelines",
        action: () => {
          setIsOpen(false);
          window.dispatchEvent(new CustomEvent("open-project-pipeline", { detail: "vehicle-service" }));
        },
      },
      {
        id: "pipe-speech",
        label: "Open Speech Emotion Pipeline",
        group: "Pipelines",
        action: () => {
          setIsOpen(false);
          window.dispatchEvent(new CustomEvent("open-project-pipeline", { detail: "speech-emotion" }));
        },
      },
    ],
    []
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q)
    );
  }, [items, query]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[110] flex items-start justify-center pt-[14vh] px-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-[#0A0A0A]/35 backdrop-blur-xs cursor-pointer"
          />
          <motion.div
            data-lenis-prevent
            initial={{ opacity: 0, scale: 0.96, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -10 }}
            transition={{ duration: 0.18 }}
            className="relative w-full max-w-lg bg-white/95 backdrop-blur-xl border border-white/60 ring-1 ring-black/10 rounded-2xl shadow-2xl overflow-hidden z-10"
          >
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[#EBEBEB]">
              <Search size={16} className="text-[#6F6F6F] shrink-0" />
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type a section, action, or pipeline..."
                className="w-full bg-transparent text-sm text-[#0A0A0A] placeholder:text-[#6F6F6F] focus:outline-none font-sans"
              />
              <button
                onClick={() => setIsOpen(false)}
                className="p-1 rounded-md text-[#6F6F6F] hover:text-[#0A0A0A] hover:bg-[#F3F4F6] cursor-pointer"
              >
                <X size={15} />
              </button>
            </div>

            <div className="max-h-[320px] overflow-y-auto p-2 space-y-1">
              {filtered.length === 0 ? (
                <p className="text-xs text-[#6F6F6F] text-center py-8 font-sans">
                  No matching commands.
                </p>
              ) : (
                filtered.map((item) => (
                  <button
                    key={item.id}
                    onClick={item.action}
                    className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-left text-xs sm:text-sm font-sans text-[#0A0A0A] hover:bg-[#ADFA1D]/25 transition-colors cursor-pointer group"
                  >
                    <span className="flex items-center gap-2.5 font-medium">
                      {item.group === "Navigate" && <ArrowRight size={14} className="text-[#6F6F6F] group-hover:text-[#0A0A0A]" />}
                      {item.group === "Actions" && (item.id === "act-email" ? <Copy size={14} className="text-[#6F6F6F]" /> : <FileText size={14} className="text-[#6F6F6F]" />)}
                      {item.group === "Pipelines" && <GitBranch size={14} className="text-[#5CA904]" />}
                      {item.label}
                    </span>
                    <span className="text-[10px] uppercase tracking-wider text-[#6F6F6F] font-semibold">
                      {item.group}
                    </span>
                  </button>
                ))
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
