"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Network, Database, Cpu, Activity, Layout, Mic, ShieldCheck, FileText, Smartphone, Server, Layers } from "lucide-react";

// Helper component for consistent architecture blocks with hover "Why" explanation
const ArchBlock = ({ icon: Icon, title, why }: { icon: any; title: string; why?: string }) => (
  <div className="relative bg-[#FFFFFF] border border-[#E5E5E5] hover:border-[#0A0A0A] p-4 rounded-xl flex flex-col items-center flex-1 w-full text-center transition-colors duration-200 group shadow-2xs">
    <div className="w-10 h-10 rounded-full bg-[#F5F5F5] flex items-center justify-center mb-2 group-hover:bg-[#ADFA1D] transition-colors duration-200">
      <Icon className="text-[#0A0A0A]" size={18} />
    </div>
    <span className="text-[11px] text-[#0A0A0A] font-semibold tracking-tight uppercase mt-1 block font-sans">{title}</span>
    {why && (
      <div className="pointer-events-none opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200 absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-52 p-2.5 rounded-xl bg-[#0A0A0A] text-white text-[11px] leading-snug font-sans shadow-xl border border-white/10 z-30">
        {why}
      </div>
    )}
  </div>
);

const Arrow = () => (
  <>
    <div className="hidden md:block text-[#6F6F6F] font-sans text-sm px-1">→</div>
    <div className="md:hidden text-[#6F6F6F] font-sans text-sm py-1">↓</div>
  </>
);

const architectures: Record<string, React.ReactNode> = {
  "auto-stair": (
    <div className="flex flex-col items-center justify-center p-4 md:p-8 space-y-6 w-full max-w-3xl mx-auto">
      <div className="text-center">
        <span className="font-sans text-xs text-[#0A0A0A] bg-[#ADFA1D] px-2.5 py-0.5 rounded-full font-semibold">
          PIPELINE 01
        </span>
        <h4 className="text-[#0A0A0A] font-sans font-semibold text-xl sm:text-2xl mt-2 tracking-tight">Auto-STAIR: Agentic Multi-Hop Retrieval</h4>
      </div>
      <div className="flex flex-col md:flex-row items-center gap-2 md:gap-3 w-full">
        <ArchBlock icon={FileText} title="Dynamic ToC Induction" why="Preserves hierarchical document structure without brittle fixed-size chunking." />
        <Arrow />
        <ArchBlock icon={Network} title="LangGraph Multi-Hop" why="Orchestrates stateful multi-step reasoning across nested document sections." />
        <Arrow />
        <ArchBlock icon={ShieldCheck} title="Zero-Shot Trie" why="Constrains agentic routing to valid prefixes, eliminating hallucinated paths." />
        <Arrow />
        <ArchBlock icon={Cpu} title="Constrained Reasoning" why="Ensures grounded, verifiable answers with deterministic citation trails." />
      </div>
      <p className="text-[#6F6F6F] text-xs sm:text-sm text-center mt-4 max-w-xl leading-relaxed font-sans">
        Eliminates brittle chunking through dynamic Table-of-Contents induction and multi-hop LangGraph traversal. Zero-shot Trie prefix validation constrains agentic routing to eliminate hallucinated document paths during multi-step reasoning.
      </p>
    </div>
  ),
  cinematch: (
    <div className="flex flex-col items-center justify-center p-4 md:p-8 space-y-6 w-full max-w-3xl mx-auto">
      <div className="text-center">
        <span className="font-sans text-xs text-[#0A0A0A] bg-[#ADFA1D] px-2.5 py-0.5 rounded-full font-semibold">
          PIPELINE 02
        </span>
        <h4 className="text-[#0A0A0A] font-sans font-semibold text-xl sm:text-2xl mt-2 tracking-tight">Cinematch: Distributed ALS Architecture</h4>
      </div>
      <div className="flex flex-col md:flex-row items-center gap-2 md:gap-3 w-full">
        <ArchBlock icon={Database} title="32M+ MovieLens" why="Large-scale real-world user-item interaction dataset for collaborative filtering." />
        <Arrow />
        <ArchBlock icon={Cpu} title="PySpark 3.5 MLlib" why="Distributed ALS matrix factorization scaling cleanly across 32M+ records." />
        <Arrow />
        <ArchBlock icon={Server} title="Django REST + PG15" why="Decoupled microservice API with indexed composite keys for <15ms inference." />
        <Arrow />
        <ArchBlock icon={Layout} title="Streamlit + TMDB" />
      </div>
      <p className="text-[#6F6F6F] text-xs sm:text-sm text-center mt-4 max-w-xl leading-relaxed font-sans">
        End-to-end distributed collaborative filtering pipeline on 32M+ interaction records using PySpark 3.5 MLlib ALS. Decoupled microservice serving boundary using Django REST Framework and PostgreSQL 15 delivers sub-15ms inference latency, enriched with TMDB Live Graph 4K metadata.
      </p>
    </div>
  ),
  "vehicle-service": (
    <div className="flex flex-col items-center justify-center p-4 md:p-8 space-y-6 w-full max-w-3xl mx-auto">
      <div className="text-center">
        <span className="font-sans text-xs text-[#0A0A0A] bg-[#ADFA1D] px-2.5 py-0.5 rounded-full font-semibold">
          PIPELINE 03
        </span>
        <h4 className="text-[#0A0A0A] font-sans font-semibold text-xl sm:text-2xl mt-2 tracking-tight">Vehicle Service Management: Transaction Flow</h4>
      </div>
      <div className="flex flex-col md:flex-row items-center gap-2 md:gap-3 w-full">
        <ArchBlock icon={Layout} title="Client UI (Streamlit)" />
        <Arrow />
        <ArchBlock icon={Network} title="REST API (Django)" />
        <Arrow />
        <ArchBlock icon={Cpu} title="Business Logic" />
        <Arrow />
        <ArchBlock icon={Database} title="SQL Database" />
      </div>
      <p className="text-[#6F6F6F] text-xs sm:text-sm text-center mt-4 max-w-xl leading-relaxed font-sans">
        The frontend client communicates securely with the Django REST Framework backend, which calculates labor and component pricing before persisting records in the relational SQL database.
      </p>
    </div>
  ),
  "speech-emotion": (
    <div className="flex flex-col items-center justify-center p-4 md:p-8 space-y-6 w-full max-w-3xl mx-auto">
      <div className="text-center">
        <span className="font-sans text-xs text-[#0A0A0A] bg-[#ADFA1D] px-2.5 py-0.5 rounded-full font-semibold">
          PIPELINE 04
        </span>
        <h4 className="text-[#0A0A0A] font-sans font-semibold text-xl sm:text-2xl mt-2 tracking-tight">Speech Emotion: Edge Audio Pipeline</h4>
      </div>
      <div className="flex flex-col md:flex-row items-center gap-2 md:gap-3 w-full">
        <ArchBlock icon={Mic} title="Raw Audio" />
        <Arrow />
        <ArchBlock icon={Activity} title="Librosa (MFCC)" />
        <Arrow />
        <ArchBlock icon={Network} title="CNN Model" />
        <Arrow />
        <ArchBlock icon={Smartphone} title="IoT Dashboard" />
      </div>
      <p className="text-[#6F6F6F] text-xs sm:text-sm text-center mt-4 max-w-xl leading-relaxed font-sans">
        Real-time audio is processed using Librosa to extract MFCC features, which are fed into a trained Convolutional Neural Network deployed on a Raspberry Pi edge device.
      </p>
    </div>
  ),
  "text-emotion": (
    <div className="flex flex-col items-center justify-center p-4 md:p-8 space-y-6 w-full max-w-3xl mx-auto">
      <div className="text-center">
        <span className="font-sans text-xs text-[#0A0A0A] bg-[#ADFA1D] px-2.5 py-0.5 rounded-full font-semibold">
          PIPELINE 05
        </span>
        <h4 className="text-[#0A0A0A] font-sans font-semibold text-xl sm:text-2xl mt-2 tracking-tight">Text Emotion: Sequential NLP Flow</h4>
      </div>
      <div className="flex flex-col md:flex-row items-center gap-2 md:gap-3 w-full">
        <ArchBlock icon={Database} title="Custom Dataset" />
        <Arrow />
        <ArchBlock icon={FileText} title="Tokenization" />
        <Arrow />
        <ArchBlock icon={Layers} title="LSTM (Keras)" />
        <Arrow />
        <ArchBlock icon={ShieldCheck} title="87% Accuracy" />
      </div>
      <p className="text-[#6F6F6F] text-xs sm:text-sm text-center mt-4 max-w-xl leading-relaxed font-sans">
        Raw text data is normalized, padded, and tokenized before being passed into a Long Short-Term Memory (LSTM) network designed for sequential emotion classification.
      </p>
    </div>
  ),
  "movie-recommendation": (
    <div className="flex flex-col items-center justify-center p-4 md:p-8 space-y-6 w-full max-w-3xl mx-auto">
      <div className="text-center">
        <span className="font-sans text-xs text-[#0A0A0A] bg-[#ADFA1D] px-2.5 py-0.5 rounded-full font-semibold">
          PIPELINE 06
        </span>
        <h4 className="text-[#0A0A0A] font-sans font-semibold text-xl sm:text-2xl mt-2 tracking-tight">Distributed Recommendation System</h4>
      </div>
      <div className="flex flex-col md:flex-row items-center gap-2 md:gap-3 w-full">
        <ArchBlock icon={Database} title="32M+ MovieLens" why="Large-scale real-world user-item interaction dataset for collaborative filtering." />
        <Arrow />
        <ArchBlock icon={Cpu} title="PySpark 3.5 MLlib" why="Distributed ALS matrix factorization scaling cleanly across 32M+ records." />
        <Arrow />
        <ArchBlock icon={Server} title="Django REST + PG15" why="Decoupled microservice API with indexed composite keys for <15ms inference." />
        <Arrow />
        <ArchBlock icon={Layout} title="Streamlit + TMDB" />
      </div>
      <p className="text-[#6F6F6F] text-xs sm:text-sm text-center mt-4 max-w-xl leading-relaxed font-sans">
        End-to-end distributed collaborative filtering pipeline on 32M+ interaction records using PySpark 3.5 MLlib ALS. Decoupled microservice serving boundary using Django REST Framework and PostgreSQL 15 delivers sub-15ms inference latency, enriched with TMDB Live Graph 4K metadata.
      </p>
    </div>
  )
};

export default function ArchitectureModal({ 
  projectId, 
  isOpen, 
  onClose 
}: { 
  projectId: string | null;
  isOpen: boolean;
  onClose: () => void;
}) {
  useEffect(() => {
    if (isOpen) {
      window.dispatchEvent(new CustomEvent("lenis-stop"));
    } else {
      window.dispatchEvent(new CustomEvent("lenis-start"));
    }
    return () => {
      window.dispatchEvent(new CustomEvent("lenis-start"));
    };
  }, [isOpen]);

  if (!projectId || !architectures[projectId]) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#0A0A0A]/40 backdrop-blur-xs cursor-pointer"
          />
          <motion.div 
            data-lenis-prevent
            initial={{ opacity: 0, scale: 0.96, y: 16 }} 
            animate={{ opacity: 1, scale: 1, y: 0 }} 
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            className="relative bg-white/90 backdrop-blur-xl border border-white/60 ring-1 ring-black/5 rounded-3xl w-full max-w-4xl overflow-hidden shadow-2xl z-10"
          >
            <div className="p-4 border-b border-[#E5E5E5] flex justify-between items-center bg-[#F8F8F8]">
              <span className="font-sans text-xs uppercase tracking-wider text-[#6F6F6F] font-semibold pl-2">
                Pipeline Specification
              </span>
              <button 
                onClick={onClose} 
                className="text-[#6F6F6F] hover:text-[#0A0A0A] transition-colors p-1.5 rounded-full hover:bg-[#EBEBEB] cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>
            <div className="p-4 sm:p-6 md:p-8">
              {architectures[projectId]}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}