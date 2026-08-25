import { motion } from "framer-motion";
import { ExternalLink, Award, ArrowUpRight } from "lucide-react";

import awsAI from "../assets/certificates/AI Practitioner.jpeg";
import awsCloud from "../assets/certificates/Cloud Practitioner.jpeg";
import CSA from "../assets/certificates/CSA.jpeg";
import generativeAI from "../assets/certificates/GEN AI.jpeg";
import fullStack from "../assets/certificates/MERN.jpeg";
import sql from "../assets/certificates/SQL.jpeg";

const certifications = [
  {
    title: "AWS Certified AI Practitioner",
    issuer: "Amazon Web Services",
    category: "ARTIFICIAL INTELLIGENCE",
    image: awsAI,
    accent: "violet",
  },
  {
    title: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services",
    category: "CLOUD COMPUTING",
    image: awsCloud,
    accent: "fuchsia",
  },
  {
    title: "AWS Certified Developer",
    issuer: "Amazon Web Services",
    category: "CLOUD DEVELOPMENT",
    image: null,
    accent: "purple",
  },
  {
    title: "AWS Certified Solutions Architect",
    issuer: "Amazon Web Services",
    category: "CLOUD ARCHITECTURE",
    image: null,
    accent: "violet",
  },
  {
    title: "Certified System Administrator",
    issuer: "ServiceNow University",
    category: "SYSTEM ADMINISTRATION",
    image: CSA,
    accent: "fuchsia",
  },
  {
    title: "AI Certified Fundamentals Associate",
    issuer: "Oracle University",
    category: "ARTIFICIAL INTELLIGENCE",
    image: null,
    accent: "purple",
  },
  {
    title: "Linguaskills – B2",
    issuer: "Cambridge University",
    category: "ENGLISH PROFICIENCY",
    image: null,
    accent: "violet",
  },
  {
    title: "Generative AI",
    issuer: "PrepInsta",
    category: "GENERATIVE AI",
    image: generativeAI,
    accent: "fuchsia",
  },
  {
    title: "Full Stack Web Development",
    issuer: "PrepInsta",
    category: "WEB DEVELOPMENT",
    image: fullStack,
    accent: "purple",
  },
  {
    title: "SQL",
    issuer: "PrepInsta",
    category: "DATABASE",
    image: sql,
    accent: "violet",
  },
];

const accentStyles = {
  violet: {
    text: "text-violet-300",
    soft: "text-violet-300/45",
    border: "border-violet-400/20",
    bg: "bg-violet-500/[0.035]",
    glow:
      "hover:[text-shadow:0_0_25px_rgba(139,92,246,0.4)]",
    line: "bg-violet-400",
  },

  fuchsia: {
    text: "text-fuchsia-300",
    soft: "text-fuchsia-300/45",
    border: "border-fuchsia-400/20",
    bg: "bg-fuchsia-500/[0.025]",
    glow:
      "hover:[text-shadow:0_0_25px_rgba(217,70,239,0.4)]",
    line: "bg-fuchsia-400",
  },

  purple: {
    text: "text-purple-300",
    soft: "text-purple-300/45",
    border: "border-purple-400/20",
    bg: "bg-purple-500/[0.025]",
    glow:
      "hover:[text-shadow:0_0_25px_rgba(168,85,247,0.4)]",
    line: "bg-purple-400",
  },
};

export default function Certifications() {
  return (
    <section
      id="certifications"
      className="relative overflow-hidden bg-[#080808] px-5 py-20 text-white sm:px-6 sm:py-24 md:px-12 md:py-28 lg:px-20"
    >
      {/* BACKGROUND */}
      <div className="pointer-events-none absolute inset-0">

        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(139,92,246,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(139,92,246,0.5) 1px, transparent 1px)",
            backgroundSize: "70px 70px",
          }}
        />

        <motion.div
          className="absolute left-[-15%] top-[15%] h-[280px] w-[280px] rounded-full bg-violet-700/[0.045] blur-[100px] sm:left-[10%] sm:h-[420px] sm:w-[420px] sm:blur-[130px]"
          animate={{
            scale: [1, 1.15, 1],
            opacity: [0.3, 0.6, 0.3],
            x: [0, 25, 0],
          }}
          transition={{
            duration: 11,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        <motion.div
          className="absolute bottom-[10%] right-[-15%] h-[250px] w-[250px] rounded-full bg-fuchsia-600/[0.035] blur-[90px] sm:right-[5%] sm:h-[350px] sm:w-[350px] sm:blur-[120px]"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.2, 0.5, 0.2],
          }}
          transition={{
            duration: 13,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </div>

      {/* BACKGROUND WORD */}
      <div className="pointer-events-none absolute -right-20 top-32 select-none text-[25vw] font-black leading-none tracking-[-0.1em] text-violet-300/[0.022] sm:-right-10 sm:text-[15vw]">
        CREDENTIALS
      </div>

      {/* SECTION NUMBER */}
      <motion.div
        className="absolute right-5 top-8 font-mono text-[8px] tracking-[0.25em] text-violet-300/35 sm:right-8 sm:top-10 sm:text-[9px] sm:tracking-[0.3em] md:right-16"
        animate={{
          opacity: [0.3, 0.7, 0.3],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        05 / 06
      </motion.div>

      <div className="relative z-10 mx-auto max-w-7xl">

        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-14 sm:mb-20"
        >
          <p className="mb-4 font-mono text-[8px] tracking-[0.3em] text-violet-300/45 sm:mb-5 sm:text-[9px] sm:tracking-[0.4em]">
            05 // CREDENTIAL ARCHIVE
          </p>

          <h2 className="max-w-5xl text-[clamp(3rem,15vw,8rem)] font-black leading-[0.82] tracking-[-0.08em] sm:text-[clamp(3.5rem,8vw,8rem)]">
            CERTIFIED
            <br />
            <span className="text-violet-400/30">SYSTEMS.</span>
          </h2>

          <div className="mt-7 flex flex-col gap-5 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-6">
            <p className="max-w-xl text-xs leading-6 text-white/30 sm:text-sm sm:leading-relaxed">
              A collection of certifications and professional credentials
              supporting my journey across AI, cloud, software development
              and technology.
            </p>

            <div className="font-mono text-[7px] tracking-[0.2em] text-white/15 sm:text-[8px] sm:tracking-[0.25em]">
              {certifications.length} CREDENTIALS
            </div>
          </div>
        </motion.div>

        {/* CERTIFICATION LIST */}
        <div className="border-t border-white/10">

          {certifications.map((cert, index) => {
            const accent = accentStyles[cert.accent];

            return (
              <motion.div
                key={cert.title}
                initial={{
                  opacity: 0,
                  y: 25,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{
                  once: true,
                  margin: "-50px",
                }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.05,
                }}
                className={`group relative border-b border-white/10 ${accent.bg} transition-all duration-500`}
              >

                <div className="flex flex-col gap-5 px-2 py-6 sm:px-3 sm:py-7 md:flex-row md:items-center md:gap-6 md:px-5 md:py-8">

                  {/* NUMBER */}
                  <div className="w-auto shrink-0 md:w-10">
                    <span
                      className={`font-mono text-[8px] tracking-[0.2em] transition-colors duration-300 sm:text-[9px] ${accent.soft}`}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  {/* ICON + DETAILS */}
                  <div className="flex min-w-0 flex-1 items-start gap-4">

                    <motion.div
                      whileHover={{
                        rotate: -5,
                        scale: 1.08,
                      }}
                      className={`flex h-9 w-9 shrink-0 items-center justify-center border ${accent.border} ${accent.bg} transition-all duration-300 sm:h-10 sm:w-10`}
                    >
                      <Award
                        size={16}
                        strokeWidth={1.2}
                        className={accent.text}
                      />
                    </motion.div>

                    <div className="min-w-0 flex-1">

                      <motion.h3
                        className={`break-words text-base font-semibold leading-5 tracking-[-0.03em] transition-all duration-500 sm:text-lg sm:leading-6 md:text-xl ${accent.text} ${accent.glow}`}
                        whileHover={{
                          x: 5,
                        }}
                      >
                        {cert.title}
                      </motion.h3>

                      <p className="mt-1 text-[11px] leading-5 text-white/35 sm:text-xs">
                        {cert.issuer}
                      </p>

                      <span
                        className={`mt-1.5 block font-mono text-[6px] tracking-[0.2em] sm:text-[7px] sm:tracking-[0.25em] ${accent.soft}`}
                      >
                        {cert.category}
                      </span>
                    </div>
                  </div>

                  {/* ACTION */}
                  <div className="shrink-0 md:ml-auto">

                    {cert.image ? (
                      <motion.a
                        href={cert.image}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{
                          y: -2,
                        }}
                        whileTap={{
                          scale: 0.97,
                        }}
                        className={`group/link flex w-fit items-center gap-2 border ${accent.border} px-3.5 py-2.5 font-mono text-[7px] tracking-[0.2em] ${accent.soft} transition-all duration-300 hover:bg-white/[0.04] hover:text-white sm:px-4 sm:text-[8px]`}
                      >
                        VIEW

                        <ExternalLink
                          size={11}
                          strokeWidth={1.3}
                          className="transition-transform duration-300 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
                        />
                      </motion.a>
                    ) : (
                      <span className="font-mono text-[7px] tracking-[0.2em] text-white/15">
                        COMING SOON
                      </span>
                    )}

                  </div>
                </div>

                {/* CERTIFICATE PREVIEW */}
                {cert.image && (
                  <div
                    className={`pointer-events-none absolute right-32 top-1/2 hidden h-28 w-44 -translate-y-1/2 translate-x-8 overflow-hidden border ${accent.border} bg-black opacity-0 shadow-[0_0_40px_rgba(139,92,246,0.15)] transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100 lg:block`}
                  >
                    <img
                      src={cert.image}
                      alt={cert.title}
                      className="h-full w-full object-cover opacity-80 transition-transform duration-700 group-hover:scale-105"
                    />

                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-violet-500/10 via-transparent to-fuchsia-500/10" />
                  </div>
                )}

                {/* HOVER LINE */}
                <motion.div
                  initial={{
                    scaleX: 0,
                  }}
                  whileHover={{
                    scaleX: 1,
                  }}
                  className={`absolute bottom-0 left-0 h-px w-full origin-left ${accent.line}`}
                />
              </motion.div>
            );
          })}
        </div>

        {/* FOOTER */}
        <motion.div
          initial={{
            opacity: 0,
          }}
          whileInView={{
            opacity: 1,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            delay: 0.3,
            duration: 1,
          }}
          className="mt-12 flex flex-col items-start gap-4 border-t border-white/10 pt-7 sm:mt-16 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-6 sm:pt-8"
        >
          <span className="font-mono text-[7px] tracking-[0.2em] text-white/15 sm:text-[8px] sm:tracking-[0.25em]">
            JVS / CREDENTIAL ARCHIVE
          </span>

          <span className="flex items-center gap-2 font-mono text-[7px] tracking-[0.2em] text-violet-300/30 sm:text-[8px] sm:tracking-[0.25em]">
            VERIFIED JOURNEY
            <ArrowUpRight size={12} strokeWidth={1} />
          </span>
        </motion.div>

      </div>
    </section>
  );
}