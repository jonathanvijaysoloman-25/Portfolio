import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    number: "01",
    title: "THEOPHILUS AI",
    category: "AI × SPIRITUALITY",
    description:
      "An AI-powered spiritual companion built to create thoughtful conversations around faith and scripture.",
    technologies: "REACT / NODE / GROQ",
    link: "https://theophiluss-ai-rouge.vercel.app",
    accent: "violet",
  },
  {
    number: "02",
    title: "RAPHA AI",
    category: "AI × HEALTHCARE",
    description:
      "An intelligent healthcare assistant designed to make medical information easier to understand and access.",
    technologies: "REACT / NODE / GROQ / OCR",
    link: "https://rapha-ai-sigma.vercel.app",
    accent: "fuchsia",
  },
  {
    number: "03",
    title: "BEZALEL AI",
    category: "AI × CREATIVE SYSTEMS",
    description:
      "An ongoing AI-focused project exploring creative technology, intelligent interfaces and new ways of interacting with digital systems.",
    technologies: "AI / REACT / WEB",
    status: "ONGOING",
    accent: "purple",
  },
];

const accentStyles = {
  violet: {
    text: "text-violet-300",
    softText: "text-violet-300/50",
    border: "border-violet-400/20",
    glow:
      "hover:text-violet-200 hover:[text-shadow:0_0_35px_rgba(139,92,246,0.45)]",
    line: "bg-violet-400",
  },

  fuchsia: {
    text: "text-fuchsia-300",
    softText: "text-fuchsia-300/50",
    border: "border-fuchsia-400/20",
    glow:
      "hover:text-fuchsia-200 hover:[text-shadow:0_0_35px_rgba(217,70,239,0.45)]",
    line: "bg-fuchsia-400",
  },

  purple: {
    text: "text-purple-300",
    softText: "text-purple-300/50",
    border: "border-purple-400/20",
    glow:
      "hover:text-purple-200 hover:[text-shadow:0_0_35px_rgba(168,85,247,0.45)]",
    line: "bg-purple-400",
  },
};

export default function Projects() {
  return (
    <section
      id="projects"
      className="relative overflow-hidden bg-[#080808] px-5 py-20 text-white sm:px-7 sm:py-24 md:px-16 md:py-28 lg:px-24"
    >
      {/* =====================================================
          BACKGROUND
      ===================================================== */}

      <div className="pointer-events-none absolute inset-0">
        {/* Grid */}
        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(139,92,246,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(139,92,246,0.5) 1px, transparent 1px)",
            backgroundSize: "70px 70px",
          }}
        />

        {/* Purple atmosphere */}
        <motion.div
          className="absolute right-[-20%] top-[25%] h-[280px] w-[280px] rounded-full bg-violet-700/[0.045] blur-[100px] sm:right-[0%] sm:h-[350px] sm:w-[350px] md:h-[450px] md:w-[450px] md:blur-[130px]"
          animate={{
            scale: [1, 1.15, 1],
            opacity: [0.3, 0.6, 0.3],
            x: [0, -20, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        <motion.div
          className="absolute bottom-[10%] left-[-15%] h-[220px] w-[220px] rounded-full bg-fuchsia-600/[0.035] blur-[90px] sm:left-[5%] sm:h-[260px] sm:w-[260px] md:h-[300px] md:w-[300px] md:blur-[110px]"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.2, 0.5, 0.2],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </div>

      {/* Background word */}
      <div className="pointer-events-none absolute right-[-5%] top-32 select-none text-[27vw] font-black leading-none tracking-[-0.08em] text-violet-300/[0.025] sm:text-[22vw] md:right-0 md:top-40 md:text-[16vw]">
        WORK
      </div>

      {/* Section number */}
      <motion.div
        className="absolute right-5 top-7 font-mono text-[8px] tracking-[0.25em] text-violet-300/35 sm:right-7 sm:top-8 md:right-16 md:top-10 md:text-[9px] md:tracking-[0.3em]"
        animate={{
          opacity: [0.3, 0.7, 0.3],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        04 / 06
      </motion.div>

      <div className="relative z-10 mx-auto max-w-7xl">

        {/* =====================================================
            HEADER
        ===================================================== */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16 sm:mb-20 md:mb-24"
        >
          <div className="flex items-start justify-between gap-5">
            <p className="font-mono text-[8px] tracking-[0.3em] text-violet-300/45 sm:text-[9px] sm:tracking-[0.4em]">
              04 // PROJECT ARCHIVE
            </p>

            <span className="text-right font-mono text-[7px] leading-4 tracking-[0.18em] text-white/20 sm:text-[8px] sm:tracking-[0.25em]">
              02 DEPLOYED / 01 ONGOING
            </span>
          </div>

          <h2 className="mt-7 max-w-5xl text-[clamp(3.2rem,14vw,8rem)] font-black leading-[0.82] tracking-[-0.08em] sm:mt-8">
            SELECTED
            <br />
            <span className="text-violet-400/30">WORK.</span>
          </h2>
        </motion.div>

        {/* =====================================================
            PROJECTS
        ===================================================== */}

        <div>
          {projects.map((project, index) => {
            const accent = accentStyles[project.accent];

            return (
              <motion.article
                key={project.number}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{
                  once: true,
                  amount: 0.2,
                }}
                transition={{
                  delay: index * 0.1,
                  duration: 0.8,
                }}
                className={`group relative border-t ${accent.border} py-8 sm:py-10 md:py-14`}
              >
                <div className="grid gap-7 md:grid-cols-[70px_1fr_240px] md:items-start md:gap-8">

                  {/* NUMBER */}

                  <div>
                    <motion.span
                      className={`font-mono text-[9px] tracking-[0.2em] ${accent.softText}`}
                      whileHover={{ x: 4 }}
                    >
                      {project.number}
                    </motion.span>
                  </div>

                  {/* MAIN */}

                  <div className="min-w-0">
                    <p
                      className={`mb-3 font-mono text-[7px] tracking-[0.25em] ${accent.softText} sm:mb-4 sm:text-[8px] sm:tracking-[0.3em]`}
                    >
                      {project.category}
                    </p>

                    {/* PROJECT NAME */}

                    <motion.h3
                      whileHover={{
                        x: 8,
                      }}
                      transition={{
                        duration: 0.35,
                      }}
                      className={`
                        break-words
                        text-[clamp(2rem,11vw,4.5rem)]
                        font-black
                        leading-[0.85]
                        tracking-[-0.065em]
                        transition-all
                        duration-500
                        sm:text-[clamp(2.4rem,8vw,4.5rem)]
                        ${accent.text}
                        ${accent.glow}
                      `}
                    >
                      {project.title}
                    </motion.h3>

                    <p className="mt-6 max-w-xl text-[13px] leading-relaxed text-white/35 sm:mt-7 sm:text-sm md:text-base">
                      {project.description}
                    </p>
                  </div>

                  {/* DETAILS */}

                  <div className="flex h-full flex-col justify-between gap-6 sm:gap-7">

                    <div>
                      <p className="mb-2 font-mono text-[7px] tracking-[0.25em] text-white/20 sm:mb-3 sm:text-[8px] sm:tracking-[0.3em]">
                        STACK
                      </p>

                      <p className="max-w-[280px] break-words font-mono text-[8px] leading-5 tracking-[0.1em] text-white/45 sm:text-[9px] sm:leading-6 sm:tracking-[0.12em]">
                        {project.technologies}
                      </p>
                    </div>

                    {/* STATUS */}

                    {project.status && (
                      <div
                        className={`w-fit border ${accent.border} px-3 py-1.5 font-mono text-[7px] tracking-[0.25em] ${accent.softText}`}
                      >
                        {project.status}
                      </div>
                    )}

                    {/* LINK */}

                    {project.link && (
                      <motion.a
                        href={project.link}
                        target="_blank"
                        rel="noreferrer"
                        whileHover={{
                          x: 5,
                        }}
                        className={`
                          group/link flex w-fit items-center gap-3
                          font-mono text-[8px]
                          tracking-[0.18em]
                          text-white/40
                          transition-colors duration-300
                          sm:text-[9px]
                          sm:tracking-[0.22em]
                          hover:${accent.text.replace("text-", "text-")}
                        `}
                      >
                        VIEW SYSTEM

                        <ArrowUpRight
                          size={14}
                          strokeWidth={1}
                          className="transition-transform duration-300 group-hover/link:-translate-y-1 group-hover/link:translate-x-1"
                        />
                      </motion.a>
                    )}
                  </div>
                </div>

                {/* =================================================
                    HOVER LINE
                ================================================= */}

                <motion.div
                  className={`absolute bottom-0 left-0 h-px ${accent.line}`}
                  initial={{
                    width: "0%",
                  }}
                  whileHover={{
                    width: "100%",
                  }}
                  transition={{
                    duration: 0.7,
                    ease: "easeOut",
                  }}
                />

                {/* Hover glow */}

                <div
                  className={`pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-700 group-hover:opacity-100 bg-gradient-to-r ${
                    project.accent === "violet"
                      ? "from-violet-500/[0.025]"
                      : project.accent === "fuchsia"
                      ? "from-fuchsia-500/[0.025]"
                      : "from-purple-500/[0.025]"
                  } via-transparent to-transparent`}
                />
              </motion.article>
            );
          })}
        </div>

        {/* =====================================================
            FOOTER STATEMENT
        ===================================================== */}

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{
            delay: 0.3,
            duration: 1,
          }}
          className="mt-16 border-t border-white/10 pt-7 sm:mt-20 sm:pt-8"
        >
          <p className="max-w-4xl text-lg font-light leading-relaxed text-white/25 sm:text-xl md:text-3xl">
            Ideas become interesting
            <br />

            <span className="text-violet-300/70">
              when they become real.
            </span>
          </p>
        </motion.div>
      </div>
    </section>
  );
}