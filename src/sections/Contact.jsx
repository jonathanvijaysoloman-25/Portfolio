import { motion } from "framer-motion";

const contacts = [
  {
    number: "01",
    label: "EMAIL",
    value: "solomanjonathan18@gmail.com",
    description: "PRIMARY CHANNEL",
    href: "mailto:solomanjonathan18@gmail.com",
  },
  {
    number: "02",
    label: "LINKEDIN",
    value: "Jonathan Vijay Soloman Sampath",
    description: "PROFESSIONAL NETWORK",
    href: "https://www.linkedin.com/in/jonathan-vijay-soloman-sampath-a8266136b/",
  },
  {
    number: "03",
    label: "GITHUB",
    value: "jonathanvijaysoloman-25",
    description: "CODE / PROJECTS",
    href: "https://github.com/jonathanvijaysoloman-25",
  },
  {
    number: "04",
    label: "WHATSAPP",
    value: "Message directly",
    description: "QUICK CONVERSATION",
    href: "https://wa.me/917671013964",
  },
  {
    number: "05",
    label: "PHONE",
    value: "+91 76710 13964",
    description: "DIRECT CONTACT",
    href: "tel:+917671013964",
  },
];

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative min-h-screen overflow-hidden bg-[#030303] px-4 py-20 text-white sm:px-6 sm:py-24 md:px-12 md:py-28 lg:px-20"
    >
      {/* =====================================================
          BACKGROUND
      ===================================================== */}

      <div className="pointer-events-none absolute inset-0">

        {/* Grid */}

        <div
          className="absolute inset-0 opacity-[0.018] sm:opacity-[0.025]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(139,92,246,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(139,92,246,0.5) 1px, transparent 1px)",
            backgroundSize: "70px 70px",
          }}
        />

        {/* Main purple glow */}

        <motion.div
          className="absolute left-[20%] top-[25%] h-[260px] w-[260px] rounded-full bg-violet-700/[0.055] blur-[90px] sm:left-[35%] sm:h-[380px] sm:w-[380px] sm:blur-[110px] lg:left-[45%] lg:h-[500px] lg:w-[500px] lg:blur-[130px]"
          animate={{
            scale: [1, 1.15, 1],
            x: [0, 30, 0],
            y: [0, -20, 0],
            opacity: [0.3, 0.7, 0.3],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        {/* Secondary glow */}

        <motion.div
          className="absolute -right-[15%] bottom-[10%] h-[180px] w-[180px] rounded-full bg-fuchsia-600/[0.035] blur-[80px] sm:h-[240px] sm:w-[240px] sm:blur-[100px] lg:h-[280px] lg:w-[280px] lg:blur-[110px]"
          animate={{
            x: [0, -30, 0],
            opacity: [0.2, 0.6, 0.2],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        {/* Vertical light */}

        <motion.div
          className="absolute left-1/2 top-0 h-full w-px bg-gradient-to-b from-transparent via-violet-400/[0.05] to-transparent sm:via-violet-400/[0.08]"
          animate={{
            opacity: [0.15, 0.5, 0.15],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
          }}
        />
      </div>

      {/* =====================================================
          SECTION NUMBER
      ===================================================== */}

      <motion.div
        className="absolute right-4 top-6 font-mono text-[8px] tracking-[0.25em] text-violet-300/30 sm:right-8 sm:top-8 sm:text-[9px] md:right-16 md:top-10"
        animate={{
          opacity: [0.3, 0.7, 0.3],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
        }}
      >
        06 / 06
      </motion.div>

      {/* =====================================================
          MAIN CONTAINER
      ===================================================== */}

      <div className="relative z-10 mx-auto max-w-7xl">

        {/* =====================================================
            HEADER
        ===================================================== */}

        <motion.div
          initial={{
            opacity: 0,
            y: 35,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: 0.8,
          }}
        >
          <p className="mb-4 font-mono text-[8px] tracking-[0.32em] text-violet-300/50 sm:mb-5 sm:text-[9px] sm:tracking-[0.4em]">
            06 // COMMUNICATION NODE
          </p>

          <h2 className="max-w-5xl text-[clamp(3.2rem,14vw,8rem)] font-black leading-[0.82] tracking-[-0.08em]">
            LET'S
            <br />
            <span className="text-violet-500">CONNECT.</span>
          </h2>

          <p className="mt-6 max-w-lg text-xs leading-6 text-violet-100/35 sm:mt-8 sm:text-sm sm:leading-relaxed">
            Have an opportunity, idea, collaboration or something worth
            building? Open a channel.
          </p>
        </motion.div>

        {/* =====================================================
            MAIN
        ===================================================== */}

        <div className="mt-14 grid gap-12 sm:mt-16 sm:gap-14 lg:mt-20 lg:grid-cols-[0.65fr_1.35fr] lg:gap-16">

          {/* =================================================
              CORE
          ================================================= */}

          <motion.div
            initial={{
              opacity: 0,
              scale: 0.9,
            }}
            whileInView={{
              opacity: 1,
              scale: 1,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              duration: 1,
            }}
            className="relative flex min-h-[270px] items-center justify-center sm:min-h-[320px] lg:min-h-[340px]"
          >

            {/* Orbit 1 */}

            <motion.div
              className="absolute h-[210px] w-[210px] rounded-full border border-violet-400/[0.13] sm:h-[250px] sm:w-[250px] lg:h-[270px] lg:w-[270px]"
              animate={{
                rotate: 360,
              }}
              transition={{
                duration: 25,
                repeat: Infinity,
                ease: "linear",
              }}
            />

            {/* Orbit 2 */}

            <motion.div
              className="absolute h-[165px] w-[240px] rounded-[50%] border border-fuchsia-400/[0.08] sm:h-[195px] sm:w-[285px] lg:h-[210px] lg:w-[310px]"
              animate={{
                rotate: -360,
              }}
              transition={{
                duration: 18,
                repeat: Infinity,
                ease: "linear",
              }}
            />

            {/* Orbit light */}

            <motion.div
              className="absolute h-[210px] w-[210px] sm:h-[250px] sm:w-[250px] lg:h-[270px] lg:w-[270px]"
              animate={{
                rotate: 360,
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: "linear",
              }}
            >
              <span className="absolute left-1/2 top-0 h-1 w-1 rounded-full bg-violet-300 shadow-[0_0_15px_rgba(167,139,250,0.9)] sm:h-1.5 sm:w-1.5" />
            </motion.div>

            {/* Core */}

            <motion.div
              className="relative flex h-28 w-28 flex-col items-center justify-center rounded-full border border-violet-300/20 bg-violet-500/[0.035] sm:h-32 sm:w-32 lg:h-36 lg:w-36"
              animate={{
                scale: [1, 1.03, 1],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <span className="font-mono text-[7px] tracking-[0.3em] text-violet-300/40 sm:text-[8px] sm:tracking-[0.35em]">
                NODE
              </span>

              <span className="mt-1.5 text-lg font-black tracking-[-0.05em] text-violet-300/80 sm:mt-2 sm:text-xl">
                JVS
              </span>

              <motion.span
                className="mt-2 h-1.5 w-1.5 rounded-full bg-violet-400 sm:mt-3"
                animate={{
                  opacity: [0.2, 1, 0.2],
                  scale: [0.7, 1.4, 0.7],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                }}
              />
            </motion.div>

            {/* Mobile labels */}

            <span className="absolute left-2 top-8 font-mono text-[6px] tracking-[0.25em] text-violet-300/20 sm:top-12 sm:text-[7px] sm:tracking-[0.3em]">
              ONLINE
            </span>

            <span className="absolute bottom-7 right-2 font-mono text-[6px] tracking-[0.25em] text-fuchsia-300/20 sm:bottom-10 sm:right-3 sm:text-[7px] sm:tracking-[0.3em]">
              OPEN CHANNEL
            </span>
          </motion.div>

          {/* =================================================
              CONTACT LIST
          ================================================= */}

          <motion.div
            initial={{
              opacity: 0,
              x: 35,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              duration: 0.8,
              delay: 0.2,
            }}
            className="min-w-0"
          >

            {/* List header */}

            <div className="mb-4 flex items-center justify-between gap-4 sm:mb-5">
              <span className="font-mono text-[7px] tracking-[0.28em] text-violet-300/30 sm:text-[8px] sm:tracking-[0.35em]">
                AVAILABLE CHANNELS
              </span>

              <span className="shrink-0 font-mono text-[7px] tracking-[0.2em] text-white/15 sm:text-[8px] sm:tracking-[0.25em]">
                05 ACTIVE
              </span>
            </div>

            <div className="border-t border-violet-400/10">

              {contacts.map((contact, index) => (
                <motion.a
                  key={contact.number}
                  href={contact.href}
                  target={
                    contact.href.startsWith("http")
                      ? "_blank"
                      : undefined
                  }
                  rel={
                    contact.href.startsWith("http")
                      ? "noopener noreferrer"
                      : undefined
                  }
                  initial={{
                    opacity: 0,
                    x: 25,
                  }}
                  whileInView={{
                    opacity: 1,
                    x: 0,
                  }}
                  viewport={{
                    once: true,
                  }}
                  transition={{
                    delay: 0.1 + index * 0.08,
                    duration: 0.5,
                  }}
                  className="group relative flex min-h-[82px] w-full min-w-0 items-center gap-3 overflow-hidden border-b border-violet-400/10 py-3 transition-all duration-500 sm:min-h-[86px] sm:gap-4 md:gap-5 md:hover:px-4"
                >

                  {/* Hover glow */}

                  <motion.div
                    className="absolute inset-0 -z-10 bg-gradient-to-r from-violet-500/[0.08] via-violet-500/[0.025] to-transparent"
                    initial={{
                      x: "-100%",
                    }}
                    whileHover={{
                      x: "0%",
                    }}
                    transition={{
                      duration: 0.5,
                    }}
                  />

                  {/* Number */}

                  <span className="w-6 shrink-0 font-mono text-[7px] tracking-[0.15em] text-violet-300/20 transition-colors group-hover:text-violet-300/60 sm:w-8 sm:text-[8px] sm:tracking-[0.2em]">
                    {contact.number}
                  </span>

                  {/* Small symbol */}

                  <div className="flex h-7 w-7 shrink-0 items-center justify-center border border-violet-400/10 text-[9px] font-bold text-violet-300/40 transition-all duration-300 group-hover:border-violet-400/30 group-hover:bg-violet-500/[0.08] group-hover:text-violet-300 sm:h-8 sm:w-8 sm:text-[10px]">
                    ↗
                  </div>

                  {/* Content */}

                  <div className="min-w-0 flex-1">

                    <p className="font-mono text-[7px] tracking-[0.25em] text-violet-300/30 sm:text-[8px] sm:tracking-[0.3em]">
                      {contact.label}
                    </p>

                    <p className="mt-1 break-words text-xs font-medium leading-5 tracking-[-0.01em] text-violet-100/45 transition-colors duration-300 group-hover:text-violet-100/90 sm:text-sm sm:tracking-[-0.02em] md:text-base">
                      {contact.value}
                    </p>

                    <p className="mt-0.5 font-mono text-[6px] tracking-[0.16em] text-white/15 sm:mt-1 sm:text-[7px] sm:tracking-[0.2em]">
                      {contact.description}
                    </p>

                  </div>

                  {/* Arrow */}

                  <span className="mr-0 shrink-0 text-xs text-violet-300/15 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-violet-300/80 sm:mr-2 sm:text-sm">
                    ↗
                  </span>

                </motion.a>
              ))}

            </div>
          </motion.div>
        </div>

        {/* =====================================================
            FINAL STATEMENT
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
            delay: 0.3,
            duration: 0.8,
          }}
          className="mt-16 border-t border-violet-400/10 pt-7 sm:mt-20 sm:pt-8 md:mt-24"
        >
          <div className="flex flex-col gap-5 sm:gap-6 md:flex-row md:items-end md:justify-between">

            <div className="min-w-0">
              <p className="font-mono text-[7px] tracking-[0.28em] text-violet-300/25 sm:text-[8px] sm:tracking-[0.35em]">
                JONATHAN VIJAY SOLOMAN
              </p>

              <p className="mt-2 text-lg font-light leading-7 tracking-[-0.03em] text-violet-100/50 sm:mt-3 sm:text-xl">
                Let's build something people remember.
              </p>
            </div>

            <div className="text-left md:text-right">

              <p className="font-mono text-[7px] tracking-[0.25em] text-white/15 sm:text-[8px] sm:tracking-[0.3em]">
                SOFTWARE ENGINEER
              </p>

              <p className="mt-2 font-mono text-[7px] tracking-[0.25em] text-violet-300/25 sm:text-[8px] sm:tracking-[0.3em]">
                INDIA // 2026
              </p>

            </div>

          </div>
        </motion.div>

        {/* =====================================================
            FOOTER
        ===================================================== */}

        <div className="mt-10 flex flex-col gap-3 sm:mt-12 sm:flex-row sm:items-center sm:justify-between sm:gap-4">

          <span className="font-mono text-[6px] tracking-[0.25em] text-violet-300/15 sm:text-[7px] sm:tracking-[0.3em]">
            PORTFOLIO SYSTEM / JVS
          </span>

          <motion.span
            className="font-mono text-[6px] tracking-[0.25em] text-violet-300/20 sm:text-[7px] sm:tracking-[0.3em]"
            animate={{
              opacity: [0.2, 0.7, 0.2],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
            }}
          >
            CONNECTION READY
          </motion.span>

        </div>

      </div>
    </section>
  );
}