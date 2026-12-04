"use client";

import { useState } from "react";
import { motion, Variants, AnimatePresence } from "framer-motion";
import { certifications } from "@/data/certifications";
import { SectionHeading, Badge } from "@/components/ui/AceternityUI";
import { Award, ExternalLink, ChevronDown } from "lucide-react";

const CertIssuerLogo = ({ issuer }: { issuer: string }) => {
  const lower = issuer.toLowerCase();

  if (lower.includes("aws")) {
    return (
      <img
        src="/logos/aws.jpg"
        alt="AWS"
        className="h-6 w-auto object-contain rounded-xs"
      />
    );
  }

  if (lower.includes("simplilearn")) {
    return (
      <img
        src="/logos/simplilearn.png"
        alt="Simplilearn"
        className="h-5 w-auto object-contain"
      />
    );
  }

  if (lower.includes("freecodecamp")) {
    return (
      <img
        src="/logos/freecodecamp.png"
        alt="freeCodeCamp"
        className="h-6 w-6 object-contain rounded-xs"
      />
    );
  }

  return <Award className="w-4 h-4 text-[#0A0A0A]" />;
};

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 15 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function Certifications() {
  const [showFoundational, setShowFoundational] = useState(false);
  const primaryCerts = certifications.slice(0, 4);
  const extraCerts = certifications.slice(4);

  return (
    <section id="certifications" className="py-24 border-b border-[#EBEBEB] relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <SectionHeading
            number="06"
            subtitle="Verified Credentials"
            title="Certifications & Accreditations."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {primaryCerts.map((cert, index) => (
              <motion.div variants={itemVariants} key={index}>
                <a
                  href={cert.pdfLink || "#"}
                  target={cert.pdfLink ? "_blank" : "_self"}
                  rel="noopener noreferrer"
                  className="block h-full group"
                >
                  <div className="p-7 rounded-2xl bg-[#F8F8F8] border border-[#EBEBEB] hover:border-[#D6D6D6] h-full flex flex-col justify-between transition-all duration-300 shadow-2xs hover:shadow-[0_12px_32px_-8px_rgba(0,0,0,0.06)]">
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <div className="px-3 py-1.5 rounded-full bg-white border border-[#E5E5E5] flex items-center justify-center shadow-2xs">
                          <CertIssuerLogo issuer={cert.issuer} />
                        </div>
                        <span className="inline-flex items-center px-3 py-1 rounded-full bg-white border border-[#E5E5E5] text-xs font-sans font-medium text-[#0A0A0A]">
                          Verified
                        </span>
                      </div>

                      <h3 className="font-heading text-lg font-semibold text-[#0A0A0A] tracking-tight group-hover:underline underline-offset-4 transition-colors leading-snug mb-6">
                        {cert.title}
                      </h3>
                    </div>

                    <div className="pt-4 border-t border-[#EBEBEB] flex items-center justify-between text-xs font-sans text-[#6F6F6F]">
                      <span>{cert.issuer}</span>
                      <div className="flex items-center gap-2">
                        <span className="text-[#0A0A0A] font-semibold">{cert.date}</span>
                        <ExternalLink size={13} className="text-[#6F6F6F] group-hover:text-[#0A0A0A] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                      </div>
                    </div>
                  </div>
                </a>
              </motion.div>
            ))}
          </div>

          {extraCerts.length > 0 && (
            <div className="mt-6">
              <AnimatePresence>
                {showFoundational && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.25 }}
                    className="overflow-hidden mb-5"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      {extraCerts.map((cert, index) => (
                        <a
                          key={index}
                          href={cert.pdfLink || "#"}
                          target={cert.pdfLink ? "_blank" : "_self"}
                          rel="noopener noreferrer"
                          className="block h-full group"
                        >
                          <div className="p-7 rounded-2xl bg-[#F8F8F8] border border-[#EBEBEB] hover:border-[#D6D6D6] h-full flex flex-col justify-between transition-all duration-300 shadow-2xs hover:shadow-[0_12px_32px_-8px_rgba(0,0,0,0.06)]">
                            <div>
                              <div className="flex items-center justify-between mb-4">
                                <div className="px-3 py-1.5 rounded-full bg-white border border-[#E5E5E5] flex items-center justify-center shadow-2xs">
                                  <CertIssuerLogo issuer={cert.issuer} />
                                </div>
                                <span className="inline-flex items-center px-3 py-1 rounded-full bg-white border border-[#E5E5E5] text-xs font-sans font-medium text-[#0A0A0A]">
                                  Verified
                                </span>
                              </div>

                              <h3 className="font-heading text-lg font-semibold text-[#0A0A0A] tracking-tight group-hover:underline underline-offset-4 transition-colors leading-snug mb-6">
                                {cert.title}
                              </h3>
                            </div>

                            <div className="pt-4 border-t border-[#EBEBEB] flex items-center justify-between text-xs font-sans text-[#6F6F6F]">
                              <span>{cert.issuer}</span>
                              <div className="flex items-center gap-2">
                                <span className="text-[#0A0A0A] font-semibold">{cert.date}</span>
                                <ExternalLink size={13} className="text-[#6F6F6F] group-hover:text-[#0A0A0A] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                              </div>
                            </div>
                          </div>
                        </a>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="flex justify-center">
                <button
                  onClick={() => setShowFoundational((prev) => !prev)}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-[#E5E5E5] hover:border-[#0A0A0A] text-xs font-sans font-medium text-[#0A0A0A] transition-colors shadow-2xs cursor-pointer"
                >
                  <span>
                    {showFoundational
                      ? "Hide foundational credentials"
                      : `Show foundational credentials (+${extraCerts.length})`}
                  </span>
                  <ChevronDown
                    size={14}
                    className={`transition-transform duration-200 ${showFoundational ? "rotate-180" : ""}`}
                  />
                </button>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
