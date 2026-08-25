import { motion } from "framer-motion";

const educationData = [
  {
    year: "2023 — 2027",
    degree: "B.Tech — Computer Science & Engineering",
    institution: "G. Pullaiah College of Engineering & Technology",
    score: "CGPA 8.3",
    type: "UNDERGRADUATE",
  },
  {
    year: "2021 — 2023",
    degree: "Intermediate",
    institution: "Board of Intermediate Education, Andhra Pradesh",
    score: "7.06 / 10",
    type: "HIGHER SECONDARY",
  },
  {
    year: "2021",
    degree: "Secondary School Certificate",
    institution: "Board of Secondary Education, Andhra Pradesh",
    score: "10.0 / 10",
    type: "SECONDARY",
  },
];

export default function Education() {
  return (
    <section
      id="education"
      className="relative min-h-screen overflow-hidden bg-[#080808] px-5 py-20 text-white sm:px-7 sm:py-24 md:px-12 md:py-28 lg:px-20"
    >
      {/* =====================================================
          ATMOSPHERIC BACKGROUND
      ===================================================== */}

      <div className="pointer-events-none absolute inset-0">

        {/* PURPLE GRID */}

        <motion.div
          className="absolute inset-0 opacity-[0.018]"
          animate={{
            opacity: [0.012, 0.03, 0.012],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          style={{
            backgroundImage:
              "linear-gradient(rgba(139,92,246,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(139,92,246,0.5) 1px, transparent 1px)",
            backgroundSize: "70px 70px",
          }}
        />

        {/* LEFT PURPLE AURA */}

        <motion.div
          className="absolute -left-32 top-[20%] h-[280px] w-[280px] rounded-full bg-violet-700/[0.035] blur-[90px] sm:-left-40 sm:h-[350px] sm:w-[350px] md:h-[420px] md:w-[420px] md:blur-[120px]"
          animate={{
            scale: [1, 1.15, 1],
            x: [0, 25, 0],
            opacity: [0.3, 0.65, 0.3],
          }}
          transition={{
            duration: 11,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        {/* RIGHT FUCHSIA AURA */}

        <motion.div
          className="absolute -right-24 bottom-[10%] h-[250px] w-[250px] rounded-full bg-fuchsia-600/[0.025] blur-[85px] sm:-right-32 sm:h-[300px] sm:w-[300px] md:h-[350px] md:w-[350px] md:blur-[110px]"
          animate={{
            scale: [1, 1.18, 1],
            x: [0, -25, 0],
            opacity: [0.2, 0.6, 0.2],
          }}
          transition={{
            duration: 13,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        {/* FAINT ORBIT */}

        <motion.div
          className="absolute left-[70%] top-[45%] h-[330px] w-[330px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-violet-400/[0.035] sm:h-[420px] sm:w-[420px] md:h-[520px] md:w-[520px]"
          animate={{
            rotate: 360,
          }}
          transition={{
            duration: 40,
            repeat: Infinity,
            ease: "linear",
          }}
        />

        {/* ORBIT LIGHT */}

        <motion.div
          className="absolute left-[70%] top-[45%] h-[330px] w-[330px] -translate-x-1/2 -translate-y-1/2 sm:h-[420px] sm:w-[420px] md:h-[520px] md:w-[520px]"
          animate={{
            rotate: 360,
          }}
          transition={{
            duration: 16,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          <div className="absolute left-1/2 top-0 h-1 w-1 rounded-full bg-violet-300 shadow-[0_0_18px_rgba(167,139,250,0.9)]" />
        </motion.div>
      </div>

      {/* SECTION NUMBER */}

      <motion.div
        className="absolute right-5 top-7 font-mono text-[9px] tracking-[0.25em] text-violet-300/35 sm:right-7 sm:top-9 md:right-8 md:top-12 md:text-xs md:tracking-[0.3em]"
        animate={{
          opacity: [0.3, 0.7, 0.3],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        03 / 06
      </motion.div>

      <div className="relative z-10 mx-auto max-w-6xl">

        {/* =====================================================
            HEADING
        ===================================================== */}

        <motion.div
          initial={{
            opacity: 0,
            y: 30,
            filter: "blur(6px)",
          }}
          whileInView={{
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
          }}
          viewport={{
            once: true,
            amount: 0.3,
          }}
          transition={{
            duration: 0.8,
          }}
        >
          <p className="mb-3 font-mono text-[9px] tracking-[0.3em] text-violet-300/50 sm:text-xs sm:tracking-[0.4em]">
            03 / EDUCATION
          </p>

          <h2 className="text-[2.7rem] font-semibold leading-[0.95] tracking-[-0.05em] sm:text-5xl md:text-7xl">
            Where I{" "}
            <span className="text-violet-300/30">
              learned.
            </span>
          </h2>

          <p className="mt-5 max-w-xl text-[13px] leading-6 text-violet-100/35 sm:mt-6 sm:text-sm sm:leading-7">
            The academic foundation behind my journey into software
            engineering, artificial intelligence and modern web development.
          </p>
        </motion.div>

        {/* =====================================================
            TIMELINE
        ===================================================== */}

        <div className="relative mt-14 sm:mt-16 md:mt-20">

          {/* TIMELINE LINE */}

          <div className="absolute left-[6px] top-0 h-full w-px bg-gradient-to-b from-violet-400/40 via-violet-400/15 to-transparent sm:left-[7px]" />

          {/* MOVING LIGHT ON TIMELINE */}

          <motion.div
            className="absolute left-[5px] top-0 h-16 w-[3px] bg-gradient-to-b from-transparent via-violet-300/70 to-transparent blur-[1px] sm:left-[6px] sm:h-20"
            animate={{
              y: ["0%", "420%"],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />

          <div className="space-y-10 sm:space-y-12 md:space-y-14">

            {educationData.map((item, index) => (
              <motion.div
                key={item.degree}
                initial={{
                  opacity: 0,
                  x: -30,
                  filter: "blur(5px)",
                }}
                whileInView={{
                  opacity: 1,
                  x: 0,
                  filter: "blur(0px)",
                }}
                viewport={{
                  once: true,
                  margin: "-100px",
                }}
                transition={{
                  duration: 0.7,
                  delay: index * 0.15,
                }}
                className="group relative pl-9 sm:pl-12"
              >

                {/* =================================================
                    TIMELINE NODE
                ================================================= */}

                <motion.div
                  whileHover={{
                    scale: 1.3,
                  }}
                  className="absolute left-0 top-2 flex h-3.5 w-3.5 items-center justify-center rounded-full border border-violet-400/50 bg-[#080808] transition-all duration-500 group-hover:border-fuchsia-300/80 group-hover:shadow-[0_0_20px_rgba(139,92,246,0.45)] sm:h-4 sm:w-4"
                >
                  <motion.div
                    className="h-1.5 w-1.5 rounded-full bg-violet-400"
                    animate={{
                      scale: [1, 1.35, 1],
                      opacity: [0.5, 1, 0.5],
                    }}
                    transition={{
                      duration: 2.5,
                      repeat: Infinity,
                      delay: index * 0.4,
                    }}
                  />
                </motion.div>

                {/* =================================================
                    CARD
                ================================================= */}

                <motion.div
                  whileHover={{
                    x: 8,
                  }}
                  transition={{
                    duration: 0.35,
                  }}
                  className="group relative overflow-hidden rounded-xl border border-violet-400/10 bg-violet-500/[0.015] p-4 transition-all duration-500 hover:border-violet-400/30 hover:bg-violet-500/[0.035] hover:shadow-[0_0_45px_rgba(109,40,217,0.08)] sm:rounded-2xl sm:p-6"
                >

                  {/* CARD TOP LIGHT */}

                  <motion.div
                    className="absolute left-0 right-0 top-0 h-px origin-left bg-gradient-to-r from-violet-400 via-fuchsia-400 to-transparent"
                    initial={{
                      scaleX: 0,
                      opacity: 0,
                    }}
                    whileHover={{
                      scaleX: 1,
                      opacity: 1,
                    }}
                    transition={{
                      duration: 0.6,
                    }}
                  />

                  {/* CARD AMBIENT GLOW */}

                  <div className="pointer-events-none absolute -right-20 -top-20 h-40 w-40 rounded-full bg-violet-500/[0.04] blur-3xl transition-opacity duration-500 group-hover:bg-violet-500/[0.09]" />

                  <div className="relative z-10 flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-4">

                    {/* TYPE */}

                    <span className="font-mono text-[9px] tracking-[0.2em] text-violet-300/35 transition-colors duration-300 group-hover:text-violet-300/60 sm:text-xs sm:tracking-[0.3em]">
                      {item.type}
                    </span>

                    {/* YEAR */}

                    <span className="font-mono text-[9px] tracking-[0.12em] text-fuchsia-300/30 transition-colors duration-300 group-hover:text-fuchsia-300/60 sm:text-xs sm:tracking-widest">
                      {item.year}
                    </span>
                  </div>

                  {/* DEGREE */}

                  <h3 className="relative z-10 mt-4 break-words text-xl font-medium leading-tight tracking-[-0.03em] text-violet-100/75 transition-all duration-500 group-hover:translate-x-1 group-hover:text-violet-100 sm:mt-5 sm:text-2xl md:text-3xl">
                    {item.degree}
                  </h3>

                  {/* INSTITUTION */}

                  <p className="relative z-10 mt-3 break-words text-[13px] leading-5 text-violet-100/35 transition-colors duration-500 group-hover:text-violet-100/55 sm:text-sm">
                    {item.institution}
                  </p>

                  {/* SCORE */}

                  <motion.div
                    whileHover={{
                      scale: 1.04,
                    }}
                    className="relative z-10 mt-5 inline-flex max-w-full rounded-full border border-violet-400/15 bg-violet-500/[0.025] px-3 py-1.5 font-mono text-[9px] tracking-[0.12em] text-violet-300/55 transition-all duration-500 group-hover:border-violet-400/35 group-hover:bg-violet-500/[0.06] group-hover:text-violet-200 group-hover:shadow-[0_0_20px_rgba(139,92,246,0.10)] sm:mt-6 sm:px-4 sm:py-2 sm:text-xs sm:tracking-widest"
                  >
                    {item.score}
                  </motion.div>

                  {/* BOTTOM SCAN */}

                  <motion.div
                    className="pointer-events-none absolute bottom-0 left-[-100%] h-px w-[45%] bg-gradient-to-r from-transparent via-violet-300/40 to-transparent"
                    animate={{
                      left: ["-100%", "160%"],
                    }}
                    transition={{
                      duration: 5,
                      repeat: Infinity,
                      repeatDelay: 5,
                      ease: "easeInOut",
                    }}
                  />
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* =====================================================
            BOTTOM STATEMENT
        ===================================================== */}

        <motion.div
          initial={{
            opacity: 0,
            y: 20,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            delay: 0.4,
            duration: 0.8,
          }}
          className="mt-16 flex items-center gap-3 sm:mt-20 sm:gap-4 md:mt-24"
        >
          <motion.div
            animate={{
              width: [40, 65, 40],
              opacity: [0.25, 0.7, 0.25],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="h-px shrink-0 bg-gradient-to-r from-violet-400 to-fuchsia-400 sm:w-[50px]"
          />

          <span className="font-mono text-[8px] tracking-[0.2em] text-violet-300/35 sm:text-[10px] sm:tracking-[0.3em]">
            KEEP BUILDING
          </span>
        </motion.div>
      </div>
    </section>
  );
}