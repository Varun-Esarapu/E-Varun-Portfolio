"use client";

import { motion, Variants } from "framer-motion";
import { SectionHeading, Badge } from "@/components/ui/AceternityUI";
import { Code2, Database, Cpu, Cloud, Terminal, ArrowUpRight } from "lucide-react";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12 },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 15 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const skillProofs: Record<string, { project: string; metric: string }> = {
  "LangGraph": {
    project: "Auto-STAIR",
    metric: "Multi-hop agentic retrieval without brittle chunking",
  },
  "PySpark (MLlib)": {
    project: "Cinematch",
    metric: "Distributed ALS over 32M+ records (<15ms latency)",
  },
  "FastAPI": {
    project: "Production Microservices",
    metric: "Low-latency async REST serving & ML inference",
  },
  "Trie Indexing": {
    project: "Auto-STAIR",
    metric: "Zero-shot prefix validation eliminating hallucinated paths",
  },
};

export default function Skills() {
  const skillCategories = [
    {
      title: "Agentic AI & Machine Learning",
      icon: <Cpu className="w-4 h-4 text-[#0A0A0A]" />,
      skills: ["LangGraph", "LangChain", "PyTorch", "TensorFlow", "scikit-learn", "PySpark (MLlib)", "Agentic RAG", "Groq", "Librosa"],
      tag: "Specialty",
    },
    {
      title: "Backend, APIs & Cloud Systems",
      icon: <Database className="w-4 h-4 text-[#0A0A0A]" />,
      skills: ["FastAPI", "Django (DRF)", "RESTful APIs", "Streamlit", "PostgreSQL", "MySQL", "MongoDB", "Docker", "AWS (EC2, S3)"],
      tag: "Production",
    },
    {
      title: "Languages & Core Systems",
      icon: <Terminal className="w-4 h-4 text-[#0A0A0A]" />,
      skills: ["Python", "SQL", "C", "Trie Indexing", "NumPy", "Pandas"],
      tag: "Foundation",
    },
    {
      title: "Core Competencies & AI Reliability",
      icon: <Cloud className="w-4 h-4 text-[#0A0A0A]" />,
      skills: ["Multi-Hop Retrieval", "LLM Evaluation", "HITL Validation", "Distributed Systems", "Recommendation Engines", "Git / GitHub"],
      tag: "Architecture",
    },
  ];

  return (
    <section id="skills" className="py-24 border-b border-[#EBEBEB] relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <SectionHeading
            number="04"
            subtitle="Verified Stack"
            title="Technical Arsenal & Tooling."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {skillCategories.map((category, index) => (
              <motion.div variants={itemVariants} key={index}>
                <div className="p-7 rounded-[28px] bg-[#F8F8F8] border border-[#EBEBEB] hover:border-[#D6D6D6] h-full flex flex-col justify-between transition-all duration-300">
                  <div>
                    {/* Header with category icon and badge */}
                    <div className="flex items-center justify-between mb-6">
                      <div className="flex items-center gap-3">
                        <div className="p-2.5 rounded-full bg-white border border-[#E5E5E5] shadow-2xs">
                          {category.icon}
                        </div>
                        <h3 className="font-heading text-lg font-semibold text-[#0A0A0A] tracking-tight">
                          {category.title}
                        </h3>
                      </div>
                      <span className="px-3 py-1 rounded-full bg-white border border-[#E5E5E5] text-xs font-sans font-medium text-[#6F6F6F]">
                        {category.tag}
                      </span>
                    </div>

                    {/* Skill chips in clean white pills with Hover Card proof */}
                    <div className="flex flex-wrap gap-2 pt-1">
                      {category.skills.map((skill) => {
                        const proof = skillProofs[skill];
                        return (
                          <div key={skill} className="relative group/skill">
                            <span
                              className={`inline-flex items-center gap-1 px-3.5 py-1.5 bg-white border text-[#0A0A0A] text-xs font-sans font-medium tracking-tight rounded-full transition-colors duration-200 shadow-2xs ${
                                proof
                                  ? "border-[#D4D4D8] hover:border-[#0A0A0A] cursor-pointer"
                                  : "border-[#E5E5E5] hover:border-[#0A0A0A] cursor-default"
                              }`}
                            >
                              {skill}
                              {proof && <ArrowUpRight size={11} className="text-[#6F6F6F] group-hover/skill:text-[#0A0A0A] transition-colors" />}
                            </span>

                            {proof && (
                              <div className="pointer-events-none opacity-0 translate-y-1 group-hover/skill:opacity-100 group-hover/skill:translate-y-0 transition-all duration-200 absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-56 p-3 rounded-xl bg-[#0A0A0A] text-white shadow-xl border border-white/10 z-30">
                                <div className="text-[10px] uppercase tracking-wider text-[#ADFA1D] font-semibold mb-0.5">
                                  {proof.project}
                                </div>
                                <div className="text-[11px] leading-snug text-white/90 font-sans">
                                  {proof.metric}
                                </div>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Micro metric footer */}
                  <div className="mt-8 pt-4 border-t border-[#EBEBEB] flex items-center justify-between text-xs font-sans text-[#6F6F6F]">
                    <span>Proficiency: Production Ready</span>
                    <span className="text-[#000000] font-semibold">
                      High Confidence
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
