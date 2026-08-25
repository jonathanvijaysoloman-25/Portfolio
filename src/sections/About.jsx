import { motion } from "framer-motion";

const profileData = [
  ["STATUS", "BUILDING"],
  ["FOCUS", "AI / WEB"],
  ["MODE", "CURIOUS"],
  ["BASE", "INDIA"],
];

export default function About() {
  return (
    <section
      id="about"
      className="relative min-h-screen overflow-hidden bg-[#080808] px-5 py-24 text-white sm:px-8 sm:py-28 md:px-16 md:py-32 lg:px-24"
    >
      {/* =====================================================
          ATMOSPHERIC BACKGROUND
      ===================================================== */}

      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {/* Purple glow */}
        <motion.div
          className="absolute left-[-20%] top-[15%] h-[300px] w-[300px] rounded-full bg-violet-700/[0.045] blur-[100px] sm:left-[8%] sm:h-[420px] sm:w-[420px] sm:blur-[120px]"
          animate={{
            x: [0, 35, 0],
            y: [0, -25, 0],
            scale: [1, 1.12, 1],
            opacity: [0.3, 0.65, 0.3],
          }}
          transition={{
            duration: 11,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        {/* Fuchsia glow */}
        <motion.div
          className="absolute right-[-20%] top-[48%] h-[250px] w-[250px] rounded-full bg-fuchsia-600/[0.035] blur-[90px] sm:right-[8%] sm:h-[320px] sm:w-[320px] sm:blur-[110px]"
          animate={{
            x: [0, -25, 0],
            y: [0, 30, 0],
            scale: [1, 1.15, 1],
            opacity: [0.2, 0.55, 0.2],
          }}
          transition={{
            duration: 13,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        {/* Grid */}
        <motion.div
          className="absolute inset-0 opacity-[0.018]"
          animate={{
            opacity: [0.012, 0.028, 0.012],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          style={{
            backgroundImage:
              "linear-gradient(rgba(139,92,246,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(139,92,246,0.5) 1px, transparent 1px)",
            backgroundSize: "80px 80px",
          }}
        />

        {/* Vertical light */}
        <motion.div
          className="absolute left-[22%] top-[10%] h-[80%] w-px bg-gradient-to-b from-transparent via-violet-400/[0.07] to-transparent"
          animate={{
            opacity: [0.15, 0.6, 0.15],
          }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        {/* Particles */}
        <motion.span
          className="absolute left-[18%] top-[34%] h-1 w-1 rounded-full bg-violet-300 shadow-[0_0_15px_rgba(167,139,250,0.8)]"
          animate={{
            y: [0, -20, 0],
            opacity: [0.15, 0.8, 0.15],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        <motion.span
          className="absolute right-[20%] top-[25%] h-1.5 w-1.5 rounded-full bg-fuchsia-300 shadow-[0_0_18px_rgba(232,121,249,0.8)]"
          animate={{
            y: [0, 25, 0],
            x: [0, -10, 0],
            opacity: [0.15, 0.8, 0.15],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        <motion.span
          className="absolute right-[38%] bottom-[18%] h-1 w-1 rounded-full bg-violet-400"
          animate={{
            y: [0, -15, 0],
            opacity: [0.1, 0.7, 0.1],
            scale: [0.7, 1.3, 0.7],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </div>

      {/* =====================================================
          SECTION NUMBER
      ===================================================== */}

      <motion.div
        className="absolute right-5 top-8 font-mono text-[9px] tracking-[0.25em] text-violet-300/40 sm:right-8 sm:top-10 sm:text-xs sm:tracking-[0.3em] md:right-16"
        animate={{
          opacity: [0.3, 0.75, 0.3],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        02 / 06
      </motion.div>

      {/* =====================================================
          BACKGROUND TEXT
      ===================================================== */}

      <motion.div
        className="pointer-events-none absolute -bottom-3 left-0 select-none text-[25vw] font-black leading-none tracking-[-0.08em] text-violet-300/[0.025] sm:-bottom-10 sm:text-[18vw]"
        animate={{
          x: [0, 15, 0],
          opacity: [0.5, 0.9, 0.5],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        ABOUT
      </motion.div>

      {/* =====================================================
          MAIN CONTENT
      ===================================================== */}

      <div className="relative z-10 mx-auto max-w-7xl">

        {/* =================================================
            HEADING
        ================================================= */}

        <motion.div
          initial={{
            opacity: 0,
            y: 40,
            filter: "blur(8px)",
          }}
          whileInView={{
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
          }}
          viewport={{
            once: true,
            amount: 0.2,
          }}
          transition={{
            duration: 0.9,
            ease: "easeOut",
          }}
        >
          <motion.p
            className="mb-5 font-mono text-[9px] tracking-[0.3em] text-violet-300/55 sm:mb-6 sm:text-xs sm:tracking-[0.4em]"
            animate={{
              opacity: [0.45, 0.8, 0.45],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            02 // SYSTEM PROFILE
          </motion.p>

          <h2 className="max-w-5xl text-[clamp(3rem,14vw,9rem)] font-black leading-[0.84] tracking-[-0.075em] sm:text-[clamp(3.5rem,9vw,9rem)]">
            <motion.span
              className="inline-block text-violet-100"
              whileHover={{
                x: 6,
                textShadow: "0 0 30px rgba(139,92,246,0.25)",
              }}
            >
              WHO IS
            </motion.span>

            <br />

            <motion.span
              className="inline-block text-violet-500/50"
              whileHover={{
                x: 8,
                color: "rgba(167,139,250,0.85)",
                textShadow: "0 0 40px rgba(139,92,246,0.35)",
              }}
              transition={{
                duration: 0.3,
              }}
            >
              JONATHAN?
            </motion.span>
          </h2>
        </motion.div>

        {/* =================================================
            MAIN CONTENT
        ================================================= */}

        <div className="mt-16 grid gap-14 sm:mt-20 md:mt-24 md:grid-cols-[1.4fr_0.8fr] md:gap-16">

          {/* =================================================
              DESCRIPTION
          ================================================= */}

          <motion.div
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
              amount: 0.2,
            }}
            transition={{
              delay: 0.2,
              duration: 0.9,
              ease: "easeOut",
            }}
          >
            <p className="max-w-3xl text-[1.35rem] font-light leading-[1.45] text-violet-100/65 sm:text-2xl md:text-4xl md:leading-relaxed">
              I build digital experiences where{" "}

              <motion.span
                className="inline-block text-violet-200"
                whileHover={{
                  color: "#c4b5fd",
                  textShadow: "0 0 25px rgba(139,92,246,0.55)",
                }}
              >
                AI
              </motion.span>
              ,{" "}

              <motion.span
                className="inline-block text-violet-300"
                whileHover={{
                  color: "#a78bfa",
                  textShadow: "0 0 25px rgba(139,92,246,0.55)",
                }}
              >
                code
              </motion.span>
              , and{" "}

              <motion.span
                className="inline-block text-fuchsia-200/80"
                whileHover={{
                  color: "#f0abfc",
                  textShadow: "0 0 25px rgba(232,121,249,0.45)",
                }}
              >
                human experience
              </motion.span>{" "}
              intersect.
            </p>

            <motion.p
              className="mt-8 max-w-2xl text-sm leading-7 text-violet-100/35 sm:mt-10 sm:text-base"
              initial={{
                opacity: 0,
                y: 15,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                delay: 0.5,
                duration: 0.7,
              }}
            >
              I'm a software engineering student fascinated by the space
              between technology and imagination. I enjoy turning ideas into
              interfaces, intelligent systems, and products that feel alive.
            </motion.p>
          </motion.div>

          {/* =================================================
              SYSTEM PROFILE
          ================================================= */}

          <motion.div
            initial={{
              opacity: 0,
              x: 30,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{
              once: true,
              amount: 0.2,
            }}
            transition={{
              delay: 0.35,
              duration: 0.8,
            }}
            className="border-t border-violet-400/[0.12]"
          >
            {profileData.map(([label, value], index) => (
              <motion.div
                key={label}
                initial={{
                  opacity: 0,
                  x: 15,
                }}
                whileInView={{
                  opacity: 1,
                  x: 0,
                }}
                viewport={{
                  once: true,
                }}
                transition={{
                  delay: 0.45 + index * 0.1,
                  duration: 0.5,
                }}
                whileHover={{
                  x: 5,
                  backgroundColor: "rgba(139,92,246,0.025)",
                }}
                className="group flex items-center justify-between gap-4 border-b border-violet-400/[0.10] py-4 transition-colors duration-300 sm:py-5"
              >
                <span className="shrink-0 font-mono text-[9px] tracking-[0.2em] text-violet-300/35 transition-colors duration-300 group-hover:text-violet-300/65 sm:text-[10px] sm:tracking-[0.3em]">
                  {label}
                </span>

                <span className="text-right font-mono text-[10px] tracking-[0.1em] text-violet-100/65 transition-colors duration-300 group-hover:text-violet-200 sm:text-xs sm:tracking-[0.15em]">
                  {value}
                </span>
              </motion.div>
            ))}

            {/* CURRENT DIRECTIVE */}

            <motion.div
              className="mt-8 sm:mt-10"
              initial={{
                opacity: 0,
                y: 15,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                delay: 0.8,
                duration: 0.7,
              }}
            >
              <span className="font-mono text-[9px] tracking-[0.25em] text-violet-300/25 sm:text-[10px] sm:tracking-[0.3em]">
                CURRENT DIRECTIVE
              </span>

              <motion.p
                className="mt-3 text-lg text-violet-100/65 sm:text-xl"
                animate={{
                  opacity: [0.55, 0.9, 0.55],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                Build something people remember.
              </motion.p>
            </motion.div>
          </motion.div>
        </div>

        {/* =================================================
            BOTTOM STATEMENT
        ================================================= */}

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
            delay: 0.6,
            duration: 1,
          }}
          className="mt-20 flex items-center gap-3 sm:mt-32 sm:gap-4"
        >
          <motion.div
            className="h-px w-12 bg-gradient-to-r from-violet-400/50 to-transparent sm:w-20"
            animate={{
              width: [35, 80, 35],
              opacity: [0.35, 0.8, 0.35],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />

          <motion.span
            className="font-mono text-[8px] tracking-[0.25em] text-violet-300/35 sm:text-[10px] sm:tracking-[0.3em]"
            animate={{
              opacity: [0.35, 0.8, 0.35],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            KEEP SCROLLING
          </motion.span>
        </motion.div>
      </div>
    </section>
  );
}