import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowDownRight, Download, Eye } from "lucide-react";

import heroImage from "../assets/hero.jpeg";

const roles = [
  "SOFTWARE ENGINEER",
  "FULL STACK DEVELOPER",
  "GEN AI SPECIALIST",
  "FRONTEND DEVELOPER",
];

const particles = [
  { left: "43%", top: "28%", size: 2, duration: 5 },
  { left: "51%", top: "18%", size: 1, duration: 7 },
  { left: "61%", top: "31%", size: 2, duration: 6 },
  { left: "72%", top: "43%", size: 1, duration: 8 },
  { left: "67%", top: "68%", size: 2, duration: 5 },
  { left: "48%", top: "75%", size: 1, duration: 7 },
  { left: "38%", top: "60%", size: 2, duration: 6 },
  { left: "79%", top: "28%", size: 1, duration: 9 },
];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="hero"
      className="
        relative
        min-h-screen
        overflow-hidden
        bg-[#030303]
        px-5
        py-8
        text-white
        sm:px-7
        sm:py-10
        md:px-12
        lg:px-20
        xl:px-24
      "
    >
      {/* =====================================================
          ATMOSPHERIC BACKGROUND
      ===================================================== */}

      <div className="pointer-events-none absolute inset-0">

        {/* GRID */}

        <motion.div
          className="
            absolute inset-0
            opacity-[0.02]
            sm:opacity-[0.025]
          "
          animate={{
            opacity: [0.02, 0.035, 0.02],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          style={{
            backgroundImage:
              "linear-gradient(rgba(139,92,246,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(139,92,246,0.5) 1px, transparent 1px)",
            backgroundSize: "55px 55px",
          }}
        />

        {/* MAIN PURPLE NEBULA */}

        <motion.div
          className="
            absolute
            left-[15%]
            top-[18%]
            h-[300px]
            w-[300px]
            rounded-full
            bg-violet-700/[0.055]
            blur-[90px]
            sm:left-[25%]
            sm:h-[420px]
            sm:w-[420px]
            sm:blur-[110px]
            md:left-[38%]
            md:top-[18%]
            md:h-[580px]
            md:w-[580px]
            md:blur-[130px]
          "
          animate={{
            scale: [1, 1.16, 1],
            x: [0, 20, 0],
            y: [0, -15, 0],
            opacity: [0.35, 0.65, 0.35],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        {/* SECOND NEBULA */}

        <motion.div
          className="
            absolute
            right-[-15%]
            top-[45%]
            h-[230px]
            w-[230px]
            rounded-full
            bg-fuchsia-600/[0.035]
            blur-[80px]
            sm:right-[0]
            sm:h-[300px]
            sm:w-[300px]
            md:right-[5%]
            md:h-[330px]
            md:w-[330px]
            md:blur-[110px]
          "
          animate={{
            scale: [1, 1.2, 1],
            x: [0, -20, 0],
            opacity: [0.25, 0.55, 0.25],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        {/* DESKTOP ORBITS */}

        <motion.div
          className="
            absolute
            left-[48%]
            top-[50%]
            hidden
            h-[570px]
            w-[570px]
            -translate-x-1/2
            -translate-y-1/2
            rounded-full
            border
            border-violet-400/[0.11]
            md:block
          "
          animate={{ rotate: 360 }}
          transition={{
            duration: 32,
            repeat: Infinity,
            ease: "linear",
          }}
        />

        <motion.div
          className="
            absolute
            left-[48%]
            top-[50%]
            hidden
            h-[450px]
            w-[680px]
            -translate-x-1/2
            -translate-y-1/2
            rounded-[50%]
            border
            border-violet-300/[0.08]
            md:block
          "
          animate={{ rotate: -360 }}
          transition={{
            duration: 24,
            repeat: Infinity,
            ease: "linear",
          }}
        />

        <motion.div
          className="
            absolute
            left-[48%]
            top-[50%]
            hidden
            h-[690px]
            w-[380px]
            -translate-x-1/2
            -translate-y-1/2
            rounded-[50%]
            border
            border-fuchsia-300/[0.06]
            md:block
          "
          animate={{ rotate: 360 }}
          transition={{
            duration: 44,
            repeat: Infinity,
            ease: "linear",
          }}
        />

        <motion.div
          className="
            absolute
            left-[48%]
            top-[50%]
            hidden
            h-[280px]
            w-[500px]
            -translate-x-1/2
            -translate-y-1/2
            rounded-[50%]
            border
            border-violet-200/[0.055]
            md:block
          "
          animate={{ rotate: -360 }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "linear",
          }}
        />

        {/* DESKTOP ORBIT LIGHT */}

        <motion.div
          className="
            absolute
            left-[48%]
            top-[50%]
            hidden
            h-[570px]
            w-[570px]
            -translate-x-1/2
            -translate-y-1/2
            md:block
          "
          animate={{ rotate: 360 }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          <div className="absolute left-1/2 top-0 h-1.5 w-1.5 rounded-full bg-violet-300 shadow-[0_0_20px_rgba(167,139,250,0.9)]" />
        </motion.div>

        <motion.div
          className="
            absolute
            left-[48%]
            top-[50%]
            hidden
            h-[450px]
            w-[680px]
            -translate-x-1/2
            -translate-y-1/2
            md:block
          "
          animate={{ rotate: -360 }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          <div className="absolute left-1/2 top-0 h-1 w-1 rounded-full bg-fuchsia-300 shadow-[0_0_15px_rgba(232,121,249,0.9)]" />
        </motion.div>

        {/* MOBILE SUBTLE GLOW */}

        <motion.div
          className="
            absolute
            left-1/2
            top-[45%]
            h-[280px]
            w-[280px]
            -translate-x-1/2
            rounded-full
            border
            border-violet-400/[0.07]
            md:hidden
          "
          animate={{
            scale: [1, 1.08, 1],
            rotate: [0, 180, 360],
          }}
          transition={{
            scale: {
              duration: 7,
              repeat: Infinity,
              ease: "easeInOut",
            },
            rotate: {
              duration: 35,
              repeat: Infinity,
              ease: "linear",
            },
          }}
        />

        {/* PARTICLES */}

        {particles.map((particle, index) => (
          <motion.span
            key={index}
            className="absolute rounded-full bg-violet-300"
            style={{
              left: particle.left,
              top: particle.top,
              width: particle.size,
              height: particle.size,
            }}
            animate={{
              y: [0, -18, 0],
              x: [0, index % 2 === 0 ? 10 : -10, 0],
              opacity: [0.15, 0.8, 0.15],
              scale: [0.7, 1.4, 0.7],
            }}
            transition={{
              duration: particle.duration,
              repeat: Infinity,
              ease: "easeInOut",
              delay: index * 0.35,
            }}
          />
        ))}

        {/* VERTICAL LIGHT */}

        <motion.div
          className="
            absolute
            left-1/2
            top-[15%]
            h-[70%]
            w-px
            bg-gradient-to-b
            from-transparent
            via-violet-400/[0.06]
            to-transparent
            md:via-violet-400/[0.08]
          "
          animate={{
            opacity: [0.15, 0.5, 0.15],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </div>

      {/* =====================================================
          SECTION NUMBER
      ===================================================== */}

      <motion.div
        className="
          absolute
          right-5
          top-6
          font-mono
          text-[8px]
          tracking-[0.25em]
          text-violet-300/40
          sm:right-8
          sm:top-8
          md:right-12
          lg:right-16
          lg:top-10
        "
        animate={{
          opacity: [0.3, 0.7, 0.3],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        01 / 06
      </motion.div>

      {/* =====================================================
          MAIN HERO
      ===================================================== */}

      <div
        className="
          relative
          z-10
          mx-auto
          flex
          min-h-[calc(100vh-40px)]
          max-w-7xl
          items-center
          py-14
          sm:min-h-[90vh]
          sm:py-16
        "
      >
        <div
          className="
            grid
            w-full
            items-center
            gap-14
            md:grid-cols-[1.1fr_0.9fr]
            md:gap-12
            lg:gap-16
          "
        >
          {/* =================================================
              LEFT SIDE
          ================================================= */}

          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              duration: 0.9,
              ease: "easeOut",
            }}
            className="text-center md:text-left"
          >
            {/* ROLE */}

            <div className="mb-5 h-5 overflow-hidden sm:mb-6">
              <AnimatePresence mode="wait">
                <motion.p
                  key={roles[roleIndex]}
                  initial={{
                    opacity: 0,
                    y: 18,
                    filter: "blur(5px)",
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                    filter: "blur(0px)",
                  }}
                  exit={{
                    opacity: 0,
                    y: -18,
                    filter: "blur(5px)",
                  }}
                  transition={{ duration: 0.45 }}
                  className="
                    font-mono
                    text-[8px]
                    tracking-[0.28em]
                    text-violet-300/70
                    sm:text-[9px]
                    sm:tracking-[0.35em]
                    md:text-[10px]
                    md:tracking-[0.4em]
                  "
                >
                  {roles[roleIndex]}
                </motion.p>
              </AnimatePresence>
            </div>

            {/* NAME */}

            <motion.h1
              className="
                text-[clamp(3.2rem,16vw,5.8rem)]
                font-black
                leading-[0.82]
                tracking-[-0.075em]
                sm:text-[clamp(4rem,13vw,7rem)]
                md:text-[clamp(4rem,7vw,7.5rem)]
                lg:text-[clamp(5rem,8vw,9rem)]
              "
              initial="hidden"
              animate="visible"
            >
              <motion.span
                className="block text-violet-200"
                variants={{
                  hidden: {
                    opacity: 0,
                    x: -35,
                    filter: "blur(10px)",
                  },
                  visible: {
                    opacity: 1,
                    x: 0,
                    filter: "blur(0px)",
                    transition: {
                      duration: 0.9,
                      delay: 0.25,
                    },
                  },
                }}
              >
                JONATHAN
              </motion.span>

              <motion.span
                className="block text-violet-400"
                variants={{
                  hidden: {
                    opacity: 0,
                    x: -35,
                    filter: "blur(10px)",
                  },
                  visible: {
                    opacity: 1,
                    x: 0,
                    filter: "blur(0px)",
                    transition: {
                      duration: 0.9,
                      delay: 0.4,
                    },
                  },
                }}
              >
                VIJAY
              </motion.span>

              <motion.span
                className="block text-violet-500"
                variants={{
                  hidden: {
                    opacity: 0,
                    x: -35,
                    filter: "blur(10px)",
                  },
                  visible: {
                    opacity: 1,
                    x: 0,
                    filter: "blur(0px)",
                    transition: {
                      duration: 0.9,
                      delay: 0.55,
                    },
                  },
                }}
              >
                SOLOMAN
              </motion.span>
            </motion.h1>

            {/* BUTTONS */}

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: 0.9,
                duration: 0.6,
              }}
              className="
                mt-8
                flex
                flex-wrap
                items-center
                justify-center
                gap-2.5
                sm:mt-10
                sm:gap-3
                md:justify-start
              "
            >
              {/* VIEW RESUME */}

              <motion.a
                href="/RESUME_JVSS.pdf"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{
                  y: -3,
                  scale: 1.015,
                }}
                whileTap={{
                  scale: 0.98,
                }}
                className="
                  group
                  relative
                  flex
                  items-center
                  gap-2
                  overflow-hidden
                  border
                  border-violet-400/35
                  bg-violet-500/[0.035]
                  px-3.5
                  py-2.5
                  font-mono
                  text-[8px]
                  tracking-[0.16em]
                  text-violet-200/75
                  transition-all
                  duration-300
                  hover:border-violet-300
                  hover:bg-violet-500/10
                  hover:text-white
                  hover:shadow-[0_0_35px_rgba(139,92,246,0.20)]
                  sm:px-4
                  sm:text-[9px]
                  sm:tracking-[0.2em]
                "
              >
                <motion.span
                  className="
                    absolute
                    inset-y-0
                    left-[-100%]
                    w-[60%]
                    bg-gradient-to-r
                    from-transparent
                    via-violet-300/15
                    to-transparent
                  "
                  animate={{
                    left: ["-100%", "180%"],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    repeatDelay: 2,
                    ease: "easeInOut",
                  }}
                />

                <Eye
                  size={14}
                  strokeWidth={1.5}
                  className="relative transition-transform duration-300 group-hover:scale-110"
                />

                <span className="relative">VIEW RESUME</span>
              </motion.a>

              {/* DOWNLOAD */}

              <motion.a
                href="/RESUME_JVSS.pdf"
                download="Jonathan-Vijay-Soloman-Resume.pdf"
                whileHover={{
                  y: -3,
                  scale: 1.015,
                }}
                whileTap={{
                  scale: 0.98,
                }}
                className="
                  group
                  flex
                  items-center
                  gap-2
                  border
                  border-violet-400/15
                  px-3.5
                  py-2.5
                  font-mono
                  text-[8px]
                  tracking-[0.16em]
                  text-violet-300/45
                  transition-all
                  duration-300
                  hover:border-fuchsia-400/40
                  hover:bg-fuchsia-500/[0.04]
                  hover:text-fuchsia-200
                  sm:px-4
                  sm:text-[9px]
                  sm:tracking-[0.2em]
                "
              >
                <Download
                  size={14}
                  strokeWidth={1.5}
                  className="transition-transform duration-300 group-hover:-translate-y-1"
                />

                DOWNLOAD
              </motion.a>
            </motion.div>

            {/* DESCRIPTION */}

            <motion.div
              initial={{
                opacity: 0,
                y: 20,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay: 1.05,
                duration: 0.7,
              }}
              className="
                mt-8
                flex
                items-start
                justify-center
                gap-3
                sm:mt-10
                sm:gap-4
                md:justify-start
              "
            >
              <motion.div
                animate={{
                  x: [0, 5, 0],
                  y: [0, 5, 0],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <ArrowDownRight
                  size={18}
                  strokeWidth={1}
                  className="mt-1 shrink-0 text-violet-400/70"
                />
              </motion.div>

              <p
                className="
                  max-w-[280px]
                  text-left
                  text-xs
                  leading-relaxed
                  text-violet-100/45
                  sm:max-w-md
                  sm:text-sm
                "
              >
                Building digital experiences at the intersection of
                technology, creativity, and artificial intelligence.
              </p>
            </motion.div>
          </motion.div>

          {/* =================================================
              RIGHT SIDE — IMAGE
          ================================================= */}

          <motion.div
            initial={{
              opacity: 0,
              scale: 0.92,
              x: 30,
            }}
            animate={{
              opacity: 1,
              scale: 1,
              x: 0,
            }}
            transition={{
              delay: 0.25,
              duration: 1,
              ease: "easeOut",
            }}
            className="
              relative
              flex
              items-center
              justify-center
              md:justify-end
            "
          >
            <div
              className="
                relative
                w-full
                max-w-[290px]
                sm:max-w-[330px]
                md:max-w-[370px]
                lg:max-w-[430px]
              "
            >
              {/* LARGE PURPLE AURA */}

              <motion.div
                className="
                  absolute
                  -inset-12
                  rounded-full
                  bg-violet-600/[0.05]
                  blur-[65px]
                  sm:-inset-16
                  sm:blur-[75px]
                  md:-inset-20
                  md:blur-[85px]
                "
                animate={{
                  scale: [0.92, 1.12, 0.92],
                  opacity: [0.25, 0.65, 0.25],
                }}
                transition={{
                  duration: 8,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />

              {/* SECOND AURA */}

              <motion.div
                className="
                  absolute
                  -inset-6
                  rounded-full
                  bg-fuchsia-500/[0.02]
                  blur-[35px]
                  md:-inset-8
                  md:blur-[45px]
                "
                animate={{
                  scale: [1.05, 0.92, 1.05],
                  opacity: [0.2, 0.5, 0.2],
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />

              {/* ORBIT BEHIND IMAGE */}

              <motion.div
                className="
                  absolute
                  left-1/2
                  top-1/2
                  h-[112%]
                  w-[88%]
                  -translate-x-1/2
                  -translate-y-1/2
                  rounded-[50%]
                  border
                  border-violet-300/[0.10]
                  sm:h-[112%]
                  sm:w-[82%]
                  md:w-[80%]
                  md:border-violet-300/[0.12]
                "
                animate={{
                  rotate: 360,
                }}
                transition={{
                  duration: 22,
                  repeat: Infinity,
                  ease: "linear",
                }}
              />

              <motion.div
                className="
                  absolute
                  left-1/2
                  top-1/2
                  h-[82%]
                  w-[125%]
                  -translate-x-1/2
                  -translate-y-1/2
                  rounded-[50%]
                  border
                  border-fuchsia-300/[0.055]
                  md:w-[120%]
                  md:border-fuchsia-300/[0.07]
                "
                animate={{
                  rotate: -360,
                }}
                transition={{
                  duration: 28,
                  repeat: Infinity,
                  ease: "linear",
                }}
              />

              {/* ORBITING LIGHT */}

              <motion.div
                className="
                  absolute
                  left-1/2
                  top-1/2
                  h-[112%]
                  w-[88%]
                  -translate-x-1/2
                  -translate-y-1/2
                  sm:w-[82%]
                  md:w-[80%]
                "
                animate={{
                  rotate: 360,
                }}
                transition={{
                  duration: 11,
                  repeat: Infinity,
                  ease: "linear",
                }}
              >
                <span
                  className="
                    absolute
                    left-1/2
                    top-0
                    h-1.5
                    w-1.5
                    -translate-x-1/2
                    rounded-full
                    bg-violet-200
                    shadow-[0_0_20px_rgba(167,139,250,1)]
                    md:h-2
                    md:w-2
                  "
                />
              </motion.div>

              <motion.div
                className="
                  absolute
                  left-1/2
                  top-1/2
                  h-[82%]
                  w-[125%]
                  -translate-x-1/2
                  -translate-y-1/2
                  md:w-[120%]
                "
                animate={{
                  rotate: -360,
                }}
                transition={{
                  duration: 15,
                  repeat: Infinity,
                  ease: "linear",
                }}
              >
                <span
                  className="
                    absolute
                    left-1/2
                    top-0
                    h-1
                    w-1
                    -translate-x-1/2
                    rounded-full
                    bg-fuchsia-200
                    shadow-[0_0_15px_rgba(232,121,249,1)]
                    md:h-1.5
                    md:w-1.5
                  "
                />
              </motion.div>

              {/* OUTER FRAME */}

              <motion.div
                className="
                  absolute
                  -inset-2
                  border
                  border-violet-400/[0.14]
                  sm:-inset-3
                "
                animate={{
                  opacity: [0.35, 0.9, 0.35],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />

              {/* CORNER MARKERS */}

              <motion.span
                className="
                  absolute
                  -left-2
                  -top-2
                  h-5
                  w-5
                  border-l
                  border-t
                  border-violet-300/70
                  sm:-left-3
                  sm:-top-3
                  sm:h-6
                  sm:w-6
                "
                animate={{
                  opacity: [0.4, 1, 0.4],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                }}
              />

              <motion.span
                className="
                  absolute
                  -right-2
                  -top-2
                  h-5
                  w-5
                  border-r
                  border-t
                  border-fuchsia-300/55
                  sm:-right-3
                  sm:-top-3
                  sm:h-6
                  sm:w-6
                "
                animate={{
                  opacity: [0.35, 0.9, 0.35],
                }}
                transition={{
                  duration: 3.5,
                  repeat: Infinity,
                }}
              />

              <motion.span
                className="
                  absolute
                  -bottom-2
                  -left-2
                  h-5
                  w-5
                  border-b
                  border-l
                  border-fuchsia-300/55
                  sm:-bottom-3
                  sm:-left-3
                  sm:h-6
                  sm:w-6
                "
                animate={{
                  opacity: [0.35, 0.9, 0.35],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                }}
              />

              <motion.span
                className="
                  absolute
                  -bottom-2
                  -right-2
                  h-5
                  w-5
                  border-b
                  border-r
                  border-violet-300/70
                  sm:-bottom-3
                  sm:-right-3
                  sm:h-6
                  sm:w-6
                "
                animate={{
                  opacity: [0.4, 1, 0.4],
                }}
                transition={{
                  duration: 3.2,
                  repeat: Infinity,
                }}
              />

              {/* IMAGE */}

              <motion.div
                className="
                  group
                  relative
                  aspect-[4/5]
                  overflow-hidden
                  border
                  border-violet-400/25
                  bg-black
                "
                animate={{
                  y: [0, -5, 0],
                }}
                transition={{
                  duration: 7,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                whileHover={{
                  scale: 1.018,
                }}
              >
                <motion.img
                  src={heroImage}
                  alt="Jonathan Vijay Soloman"
                  className="h-full w-full object-cover"
                  animate={{
                    scale: [1, 1.025, 1],
                  }}
                  transition={{
                    duration: 10,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />

                {/* PURPLE ATMOSPHERE */}

                <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-violet-700/[0.14] via-transparent to-fuchsia-600/[0.07]" />

                {/* VIGNETTE */}

                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/10" />

                {/* SCAN */}

                <motion.div
                  className="
                    pointer-events-none
                    absolute
                    left-0
                    right-0
                    top-[-20%]
                    h-[16%]
                    bg-gradient-to-b
                    from-transparent
                    via-violet-200/[0.16]
                    to-transparent
                    blur-md
                  "
                  animate={{
                    top: ["-20%", "115%"],
                  }}
                  transition={{
                    duration: 5,
                    repeat: Infinity,
                    repeatDelay: 3,
                    ease: "easeInOut",
                  }}
                />

                {/* DIAGONAL SWEEP */}

                <motion.div
                  className="
                    pointer-events-none
                    absolute
                    left-[-70%]
                    top-[-20%]
                    h-[150%]
                    w-[35%]
                    rotate-[18deg]
                    bg-gradient-to-r
                    from-transparent
                    via-violet-200/[0.12]
                    to-transparent
                    blur-sm
                  "
                  animate={{
                    left: ["-70%", "150%"],
                  }}
                  transition={{
                    duration: 6,
                    repeat: Infinity,
                    repeatDelay: 4,
                    ease: "easeInOut",
                  }}
                />

                {/* INNER BORDER */}

                <div className="pointer-events-none absolute inset-2 border border-violet-200/[0.08] sm:inset-3" />

                {/* HOVER */}

                <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-100">
                  <div className="absolute inset-0 bg-violet-500/[0.06]" />
                  <div className="absolute inset-0 shadow-[inset_0_0_80px_rgba(139,92,246,0.18)]" />
                </div>
              </motion.div>

              {/* FLOATING LIGHTS */}

              <motion.span
                className="
                  absolute
                  -right-5
                  top-[18%]
                  h-1.5
                  w-1.5
                  rounded-full
                  bg-violet-200
                  shadow-[0_0_18px_rgba(167,139,250,1)]
                  sm:-right-7
                "
                animate={{
                  y: [0, -25, 0],
                  opacity: [0.2, 1, 0.2],
                  scale: [0.8, 1.3, 0.8],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />

              <motion.span
                className="
                  absolute
                  -left-4
                  bottom-[24%]
                  h-1.5
                  w-1.5
                  rounded-full
                  bg-fuchsia-200
                  shadow-[0_0_18px_rgba(232,121,249,1)]
                  sm:-left-6
                "
                animate={{
                  y: [0, 22, 0],
                  opacity: [0.2, 0.9, 0.2],
                  scale: [0.8, 1.3, 0.8],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />

              {/* IMAGE LABEL */}

              <div className="mt-3 flex items-center justify-between sm:mt-4">
                <span className="font-mono text-[7px] tracking-[0.25em] text-violet-300/40 sm:text-[8px] sm:tracking-[0.3em]">
                  VISUAL // JVS
                </span>

                <motion.span
                  className="font-mono text-[7px] tracking-[0.25em] text-fuchsia-300/35 sm:text-[8px] sm:tracking-[0.3em]"
                  animate={{
                    opacity: [0.3, 0.8, 0.3],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                >
                  2026
                </motion.span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* =====================================================
          BOTTOM LABEL
      ===================================================== */}

      <div
        className="
          absolute
          bottom-5
          left-5
          right-5
          flex
          items-center
          justify-between
          sm:bottom-7
          sm:left-8
          sm:right-8
          md:bottom-8
          md:left-12
          md:right-12
          lg:left-16
          lg:right-16
        "
      >
        <motion.span
          className="
            font-mono
            text-[7px]
            tracking-[0.22em]
            text-violet-300/40
            sm:text-[8px]
            sm:tracking-[0.3em]
          "
          animate={{
            opacity: [0.25, 0.75, 0.25],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          SCROLL TO EXPLORE
        </motion.span>

        <span
          className="
            font-mono
            text-[7px]
            tracking-[0.22em]
            text-violet-300/25
            sm:text-[8px]
            sm:tracking-[0.3em]
          "
        >
          KURNOOL / INDIA
        </span>
      </div>
    </section>
  );
}