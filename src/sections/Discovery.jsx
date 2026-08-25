import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowDownRight,
  ArrowLeft,
  ScanLine,
  X,
  UserRound,
  Sparkles,
} from "lucide-react";

import discoveryOuter from "../assets/discovey circle.jpeg";
import discoveryInner from "../assets/discovery-inner.jpeg";

export default function Discovery({ onClose }) {
  const [discovered, setDiscovered] = useState(false);
  const [personalFile, setPersonalFile] = useState(false);

  const handleDiscovery = () => {
    setDiscovered(true);
    setPersonalFile(false);
  };

  const handleClose = () => {
    setDiscovered(false);
    setPersonalFile(false);

    if (onClose) {
      onClose();
    }
  };

  const openPersonalFile = () => {
    setPersonalFile(true);
  };

  const backToIdentity = () => {
    setPersonalFile(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[9990] overflow-y-auto overflow-x-hidden bg-[#050505] text-white"
    >
      {/* =========================================================
          BACKGROUND
      ========================================================= */}

      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        {/* GRID */}
        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
            backgroundSize: "70px 70px",
          }}
        />

        {/* PURPLE GLOW */}
        <motion.div
          animate={{
            scale: [1, 1.15, 1],
            opacity: [0.08, 0.16, 0.08],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute left-[-15%] top-[15%] h-[350px] w-[350px] rounded-full bg-violet-600/20 blur-[120px] md:left-[10%] md:h-[450px] md:w-[450px]"
        />

        {/* CYAN GLOW */}
        <motion.div
          animate={{
            scale: [1.1, 1, 1.1],
            opacity: [0.05, 0.12, 0.05],
          }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute bottom-[-10%] right-[-15%] h-[320px] w-[320px] rounded-full bg-cyan-500/20 blur-[120px] md:bottom-[5%] md:right-[5%] md:h-[400px] md:w-[400px]"
        />

        {/* SCANLINE */}
        <div className="absolute inset-0 bg-[repeating-linear-gradient(0deg,transparent,transparent_5px,rgba(255,255,255,0.018)_6px)]" />
      </div>

      {/* =========================================================
          TOP NAV
      ========================================================= */}

      <header className="fixed left-0 right-0 top-0 z-[100] border-b border-white/10 bg-[#050505]/80 backdrop-blur-xl">
        <div className="mx-auto flex h-[68px] max-w-[1400px] items-center justify-between px-4 sm:px-6 md:h-20 md:px-10">
          {/* LEFT */}
          <div className="flex items-center gap-3 md:gap-4">
            <motion.div
              animate={{
                opacity: [0.4, 1, 0.4],
                boxShadow: [
                  "0 0 0px rgba(139,92,246,0)",
                  "0 0 18px rgba(139,92,246,0.8)",
                  "0 0 0px rgba(139,92,246,0)",
                ],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
              }}
              className="h-1.5 w-1.5 rounded-full bg-violet-400 md:h-2 md:w-2"
            />

            <div>
              <p className="font-mono text-[7px] tracking-[0.25em] text-white/40 sm:text-[9px] sm:tracking-[0.35em]">
                JVS // DISCOVERY
              </p>

              <p className="mt-1 font-mono text-[6px] tracking-[0.2em] text-violet-300/50 sm:text-[7px] sm:tracking-[0.25em]">
                PRIVATE ACCESS
              </p>
            </div>
          </div>

          {/* CLOSE */}
          <button
            type="button"
            onClick={handleClose}
            className="group relative flex cursor-pointer items-center gap-2 overflow-hidden border border-white/15 bg-white/[0.02] px-3 py-2 font-mono text-[7px] tracking-[0.2em] text-white/50 transition-all duration-300 hover:border-red-400/50 hover:bg-red-500/10 hover:text-white sm:gap-3 sm:px-5 sm:py-3 sm:text-[9px] sm:tracking-[0.25em]"
          >
            <span className="relative z-10">CLOSE</span>

            <X
              size={13}
              strokeWidth={1.5}
              className="relative z-10 transition-transform duration-300 group-hover:rotate-90 sm:h-[15px] sm:w-[15px]"
            />

            <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-red-500/10 to-transparent transition-transform duration-500 group-hover:translate-x-full" />
          </button>
        </div>
      </header>

      {/* =========================================================
          MAIN
      ========================================================= */}

      <main className="relative z-10 mx-auto min-h-screen w-full max-w-[1400px] px-4 pb-20 pt-[95px] sm:px-6 sm:pt-[110px] md:px-10 md:pb-24 md:pt-32">

        {/* =====================================================
            SECTION LABEL
        ===================================================== */}

        <div className="mb-7 flex items-center justify-between sm:mb-10">
          <div className="flex items-center gap-2 sm:gap-3">
            <ScanLine
              size={14}
              strokeWidth={1}
              className="text-violet-400"
            />

            <span className="font-mono text-[7px] tracking-[0.25em] text-white/35 sm:text-[9px] sm:tracking-[0.35em]">
              PERSONAL ARCHIVE
            </span>
          </div>

          <span className="font-mono text-[6px] tracking-[0.2em] text-white/20 sm:text-[8px] sm:tracking-[0.25em]">
            ACCESS // 04
          </span>
        </div>

        {/* =====================================================
            TITLE
        ===================================================== */}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="font-mono text-[7px] tracking-[0.3em] text-violet-300/50 sm:text-[9px] sm:tracking-[0.4em]">
            04 // HIDDEN LAYER
          </p>

          <h1 className="mt-4 text-[clamp(3.3rem,15vw,9rem)] font-black leading-[0.8] tracking-[-0.08em] sm:mt-5">
            DISCOVERY
            <br />
            <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-cyan-400 bg-clip-text text-transparent">
              MODE.
            </span>
          </h1>
        </motion.div>

        {/* =========================================================
            INTERFACE
        ========================================================= */}

        <motion.section
          initial={{ opacity: 0, y: 40, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{
            delay: 0.2,
            duration: 0.8,
          }}
          className="relative mt-12 min-h-[500px] overflow-hidden border border-white/10 bg-white/[0.015] backdrop-blur-sm sm:mt-16 sm:min-h-[550px] md:mt-20"
        >
          {/* TOP GLOWING LINE */}

          <motion.div
            animate={{
              opacity: [0.3, 1, 0.3],
            }}
            transition={{
              duration: 2.5,
              repeat: Infinity,
            }}
            className="absolute left-0 right-0 top-0 h-px bg-gradient-to-r from-transparent via-violet-400 to-transparent"
          />

          {/* CORNERS */}

          <div className="absolute left-0 top-0 h-6 w-6 border-l border-t border-violet-400/40 sm:h-8 sm:w-8" />

          <div className="absolute right-0 top-0 h-6 w-6 border-r border-t border-cyan-400/40 sm:h-8 sm:w-8" />

          <div className="absolute bottom-0 left-0 h-6 w-6 border-b border-l border-cyan-400/40 sm:h-8 sm:w-8" />

          <div className="absolute bottom-0 right-0 h-6 w-6 border-b border-r border-violet-400/40 sm:h-8 sm:w-8" />

          {/* INNER SCAN */}

          <div className="pointer-events-none absolute inset-0 opacity-20">
            <div className="absolute left-0 right-0 top-1/2 h-px bg-white/10" />
            <div className="absolute bottom-0 left-1/2 top-0 hidden w-px bg-white/5 sm:block" />
          </div>

          {/* =====================================================
              CONTENT
          ===================================================== */}

          <div className="relative z-20 flex min-h-[500px] items-center justify-center p-5 sm:min-h-[550px] sm:p-8 md:p-12">
            <AnimatePresence mode="wait">

              {/* =================================================
                  SCREEN 1 — LOCKED
              ================================================= */}

              {!discovered && (
                <motion.div
                  key="locked"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="flex w-full flex-col items-center text-center"
                >
                  {/* IMAGE */}

                  <div className="relative mb-8 sm:mb-10">
                    <motion.div
                      animate={{
                        rotate: [0, 360],
                      }}
                      transition={{
                        duration: 20,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                      className="absolute -inset-4 rounded-full border border-dashed border-violet-400/20 sm:-inset-5"
                    />

                    <motion.div
                      animate={{
                        scale: [1, 1.05, 1],
                        boxShadow: [
                          "0 0 20px rgba(139,92,246,0.15)",
                          "0 0 60px rgba(139,92,246,0.4)",
                          "0 0 20px rgba(139,92,246,0.15)",
                        ],
                      }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      className="relative h-28 w-28 overflow-hidden rounded-full border border-violet-400/40 sm:h-36 sm:w-36"
                    >
                      <img
                        src={discoveryOuter}
                        alt="Discovery"
                        className="h-full w-full object-cover"
                      />

                      <div className="absolute inset-0 bg-gradient-to-br from-violet-500/20 via-transparent to-cyan-500/20" />
                    </motion.div>
                  </div>

                  <p className="font-mono text-[7px] tracking-[0.3em] text-cyan-300/50 sm:text-[9px] sm:tracking-[0.4em]">
                    SOMETHING ELSE EXISTS HERE
                  </p>

                  <h2 className="mt-4 text-2xl font-light leading-tight tracking-[-0.04em] sm:mt-5 sm:text-3xl md:text-5xl">
                    You found the
                    <br />
                    <span className="bg-gradient-to-r from-violet-300 to-cyan-300 bg-clip-text text-transparent">
                      hidden layer.
                    </span>
                  </h2>

                  {/* ENTER */}

                  <motion.button
                    type="button"
                    onClick={handleDiscovery}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.96 }}
                    className="group relative mt-8 flex cursor-pointer items-center gap-3 overflow-hidden border border-violet-400/30 bg-violet-500/[0.06] px-5 py-3.5 font-mono text-[7px] tracking-[0.25em] text-violet-200 transition-all duration-300 hover:border-violet-300/70 hover:bg-violet-500/15 hover:shadow-[0_0_35px_rgba(139,92,246,0.2)] sm:mt-10 sm:gap-4 sm:px-7 sm:py-4 sm:text-[9px] sm:tracking-[0.3em]"
                  >
                    <span>ENTER DISCOVERY</span>

                    <ArrowDownRight
                      size={15}
                      strokeWidth={1}
                      className="transition-transform duration-300 group-hover:translate-x-1 group-hover:translate-y-1"
                    />

                    <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/10 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                  </motion.button>
                </motion.div>
              )}

              {/* =================================================
                  SCREEN 2 — IDENTITY
              ================================================= */}

              {discovered && !personalFile && (
                <motion.div
                  key="identity"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.6 }}
                  className="w-full max-w-6xl"
                >
                  {/* HEADER */}

                  <div className="mb-7 flex items-center justify-between border-b border-white/10 pb-4 sm:mb-10 sm:pb-5">
                    <div className="flex items-center gap-2 sm:gap-3">
                      <motion.div
                        animate={{
                          opacity: [0.3, 1, 0.3],
                        }}
                        transition={{
                          duration: 1.5,
                          repeat: Infinity,
                        }}
                        className="h-1.5 w-1.5 rounded-full bg-cyan-400 shadow-[0_0_12px_rgba(34,211,238,0.8)] sm:h-2 sm:w-2"
                      />

                      <span className="font-mono text-[7px] tracking-[0.2em] text-cyan-300/60 sm:text-[9px] sm:tracking-[0.3em]">
                        IDENTITY DETECTED
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={handleClose}
                      className="group flex cursor-pointer items-center gap-1.5 border border-white/10 px-2 py-1.5 font-mono text-[6px] tracking-[0.15em] text-white/30 transition-all hover:border-red-400/40 hover:bg-red-500/10 hover:text-white sm:gap-2 sm:px-3 sm:py-2 sm:text-[8px] sm:tracking-[0.2em]"
                    >
                      CLOSE

                      <X
                        size={12}
                        className="transition-transform group-hover:rotate-90 sm:h-[14px] sm:w-[14px]"
                      />
                    </button>
                  </div>

                  {/* MOBILE FIRST / DESKTOP TWO COLUMNS */}

                  <div className="grid items-center gap-8 sm:gap-12 md:grid-cols-[0.8fr_1.2fr]">
                    {/* IMAGE */}

                    <div className="flex justify-center">
                      <motion.div
                        initial={{ opacity: 0, scale: 0.85 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8 }}
                        className="relative h-[300px] w-[205px] overflow-hidden border border-violet-400/20 sm:h-[360px] sm:w-[250px] md:h-[430px] md:w-[300px]"
                      >
                        <img
                          src={discoveryInner}
                          alt="Jonathan Vijay Soloman"
                          className="h-full w-full object-cover"
                        />

                        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-[#050505]/20" />

                        <div className="absolute inset-0 bg-gradient-to-r from-violet-500/10 via-transparent to-cyan-500/10" />

                        <div className="absolute bottom-3 left-3 font-mono text-[6px] tracking-[0.25em] text-white/40 sm:bottom-4 sm:left-4 sm:text-[8px] sm:tracking-[0.3em]">
                          ID // JVS
                        </div>

                        <motion.div
                          animate={{ y: ["0%", "100%"] }}
                          transition={{
                            duration: 3,
                            repeat: Infinity,
                            ease: "linear",
                          }}
                          className="absolute left-0 right-0 top-0 h-px bg-cyan-400/70 shadow-[0_0_12px_rgba(34,211,238,0.8)]"
                        />
                      </motion.div>
                    </div>

                    {/* TEXT */}

                    <div className="text-center md:text-left">
                      <p className="font-mono text-[7px] tracking-[0.3em] text-violet-300/50 sm:text-[9px] sm:tracking-[0.4em]">
                        PRIVATE ARCHIVE
                      </p>

                      <h2 className="mt-4 text-4xl font-black tracking-[-0.07em] sm:text-5xl md:mt-5 md:text-7xl">
                        JONATHAN
                      </h2>

                      <p className="mt-1 text-lg text-cyan-300/50 sm:text-xl">
                        VIJAY SOLOMAN
                      </p>

                      <p className="mx-auto mt-6 max-w-lg text-xs leading-6 text-white/45 sm:mt-8 sm:text-sm sm:leading-7 md:mx-0">
                        Beyond the code, I'm someone who enjoys exploring
                        ideas, experimenting with technology, and turning
                        curiosity into things that can actually be experienced.
                      </p>

                      {/* STATS */}

                      <div className="mx-auto mt-6 grid max-w-lg grid-cols-2 border-y border-white/10 sm:mt-8 md:mx-0">
                        <div className="border-r border-white/10 py-4 pr-3 sm:py-5 sm:pr-5">
                          <p className="font-mono text-[6px] tracking-[0.2em] text-white/20 sm:text-[8px] sm:tracking-[0.25em]">
                            CURRENT MODE
                          </p>

                          <p className="mt-2 text-xs text-violet-300/70 sm:text-sm">
                            EXPLORING
                          </p>
                        </div>

                        <div className="py-4 pl-3 sm:py-5 sm:pl-5">
                          <p className="font-mono text-[6px] tracking-[0.2em] text-white/20 sm:text-[8px] sm:tracking-[0.25em]">
                            DIRECTIVE
                          </p>

                          <p className="mt-2 text-xs text-cyan-300/70 sm:text-sm">
                            CREATE / DISCOVER
                          </p>
                        </div>
                      </div>

                      {/* PERSONAL FILE */}

                      <div className="flex justify-center md:justify-start">
                        <motion.button
                          type="button"
                          onClick={openPersonalFile}
                          whileHover={{ x: 5 }}
                          whileTap={{ scale: 0.97 }}
                          className="group relative mt-6 flex cursor-pointer items-center gap-2 overflow-hidden border border-cyan-400/20 bg-cyan-400/[0.03] px-4 py-3 font-mono text-[7px] tracking-[0.2em] text-cyan-200/60 transition-all hover:border-cyan-300/60 hover:bg-cyan-400/10 hover:text-white hover:shadow-[0_0_30px_rgba(34,211,238,0.12)] sm:mt-8 sm:gap-3 sm:px-5 sm:text-[8px] sm:tracking-[0.25em]"
                        >
                          <UserRound
                            size={14}
                            strokeWidth={1}
                            className="transition-transform group-hover:scale-110"
                          />

                          PERSONAL FILE

                          <ArrowDownRight
                            size={13}
                            className="transition-transform group-hover:translate-x-1 group-hover:translate-y-1"
                          />
                        </motion.button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* =================================================
                  SCREEN 3 — PERSONAL FILE
              ================================================= */}

              {discovered && personalFile && (
                <motion.div
                  key="personal"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -30 }}
                  className="w-full max-w-5xl"
                >
                  {/* HEADER */}

                  <div className="mb-7 flex items-center justify-between border-b border-white/10 pb-4 sm:mb-10 sm:pb-5">
                    <div className="flex items-center gap-2 sm:gap-3">
                      <Sparkles
                        size={13}
                        className="text-violet-400 sm:h-[14px] sm:w-[14px]"
                      />

                      <span className="font-mono text-[7px] tracking-[0.2em] text-violet-300/60 sm:text-[9px] sm:tracking-[0.3em]">
                        PERSONAL FILE
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={handleClose}
                      className="group flex cursor-pointer items-center gap-1.5 border border-white/10 px-2 py-1.5 font-mono text-[6px] tracking-[0.15em] text-white/30 transition-all hover:border-red-400/40 hover:bg-red-500/10 hover:text-white sm:gap-2 sm:px-3 sm:py-2 sm:text-[8px] sm:tracking-[0.2em]"
                    >
                      CLOSE

                      <X
                        size={12}
                        className="transition-transform group-hover:rotate-90 sm:h-[14px] sm:w-[14px]"
                      />
                    </button>
                  </div>

                  {/* CONTENT */}

                  <div className="grid gap-8 sm:gap-12 md:grid-cols-[0.7fr_1.3fr]">
                    <div>
                      <p className="font-mono text-[7px] tracking-[0.3em] text-violet-300/40 sm:text-[8px] sm:tracking-[0.4em]">
                        CLASSIFIED // JVS
                      </p>

                      <h2 className="mt-4 text-4xl font-black leading-[0.9] tracking-[-0.07em] sm:text-5xl md:mt-5 md:text-6xl">
                        PERSONAL
                        <br />
                        <span className="bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
                          DETAILS.
                        </span>
                      </h2>

                      <p className="mt-6 max-w-sm text-xs leading-6 text-white/35 sm:mt-7 sm:text-sm sm:leading-7">
                        A glimpse beyond the professional side.
                        <br />
                        This is the person behind the code.
                      </p>
                    </div>

                    {/* DETAILS */}

                    <div className="border-t border-white/10">
                      {[
                        [
                          "FULL NAME",
                          "JONATHAN VIJAY SOLOMAN SAMPATH",
                        ],
                        ["FATHER", "SAMRAJ SAMPATH"],
                        ["MOTHER", "KEZIA VIJAYA KUMARI"],
                        ["LOCATION", "KURNOOL, ANDHRA PRADESH"],
                      ].map(([label, value], index) => (
                        <motion.div
                          key={label}
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.08 }}
                          className="flex flex-col gap-2 border-b border-white/10 py-4 sm:py-5 md:flex-row md:items-center md:justify-between"
                        >
                          <span className="font-mono text-[6px] tracking-[0.25em] text-white/20 sm:text-[8px] sm:tracking-[0.3em]">
                            {label}
                          </span>

                          <span className="break-words text-xs text-white/65 md:text-right sm:text-sm">
                            {value}
                          </span>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  {/* BACK */}

                  <motion.button
                    type="button"
                    onClick={backToIdentity}
                    whileHover={{ x: -4 }}
                    whileTap={{ scale: 0.97 }}
                    className="group mt-7 flex cursor-pointer items-center gap-2 border border-violet-400/20 bg-violet-400/[0.03] px-4 py-3 font-mono text-[7px] tracking-[0.2em] text-violet-200/60 transition-all hover:border-violet-300/60 hover:bg-violet-400/10 hover:text-white sm:mt-10 sm:gap-3 sm:px-5 sm:text-[8px] sm:tracking-[0.25em]"
                  >
                    <ArrowLeft
                      size={13}
                      className="transition-transform group-hover:-translate-x-1"
                    />

                    BACK TO IDENTITY
                  </motion.button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* =====================================================
              STATUS
          ===================================================== */}

          <div className="absolute bottom-3 left-4 font-mono text-[5px] tracking-[0.2em] text-white/20 sm:bottom-5 sm:left-6 sm:text-[7px] sm:tracking-[0.25em]">
            SIGNAL:{" "}
            <span className="text-violet-300/50">
              {discovered ? "UNLOCKED" : "DETECTED"}
            </span>
          </div>

          <div className="absolute bottom-3 right-4 font-mono text-[5px] tracking-[0.2em] text-white/20 sm:bottom-5 sm:right-6 sm:text-[7px] sm:tracking-[0.25em]">
            STATUS:{" "}
            <span className="text-cyan-300/50">
              {personalFile
                ? "PERSONAL FILE"
                : discovered
                ? "IDENTITY"
                : "STANDBY"}
            </span>
          </div>
        </motion.section>
      </main>
    </motion.div>
  );
}