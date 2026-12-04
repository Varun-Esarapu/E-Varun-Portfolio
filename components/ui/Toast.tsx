"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check } from "lucide-react";

interface ToastItem {
  id: number;
  message: string;
}

export function showToast(message: string) {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("portfolio-toast", { detail: message }));
  }
}

export function Toaster() {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  useEffect(() => {
    const handler = (e: Event) => {
      const custom = e as CustomEvent<string>;
      const id = Date.now() + Math.random();
      setToasts((prev) => [...prev.slice(-2), { id, message: custom.detail }]);
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 2600);
    };

    window.addEventListener("portfolio-toast", handler);
    return () => window.removeEventListener("portfolio-toast", handler);
  }, []);

  return (
    <div className="fixed bottom-20 left-1/2 -translate-x-1/2 z-[120] flex flex-col gap-2 pointer-events-none">
      <AnimatePresence>
        {toasts.map((t) => (
          <motion.div
            key={t.id}
            initial={{ opacity: 0, y: 16, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-[#0A0A0A] text-white border border-[#ADFA1D]/40 shadow-[0_12px_32px_rgba(0,0,0,0.25)] text-xs font-sans font-medium whitespace-nowrap"
          >
            <span className="w-4 h-4 rounded-full bg-[#ADFA1D] text-[#0A0A0A] flex items-center justify-center shrink-0">
              <Check size={11} strokeWidth={3} />
            </span>
            <span>{t.message}</span>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
