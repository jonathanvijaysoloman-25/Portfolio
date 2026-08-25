import { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const Logo = ({ type }) => {
  const logos = {
    java: "☕",
    python: "🐍",
    javascript: "JS",
    react: "⚛",
    next: "N",
    html: "5",
    css: "3",
    tailwind: "TW",
    bootstrap: "B",
    node: "JS",
    express: "EX",
    rest: "API",
    jwt: "JWT",
    mysql: "SQL",
    mongodb: "M",
    postgresql: "PG",
    openai: "AI",
    gemini: "✦",
    groq: "G",
    geoapify: "GEO",
    firebase: "F",
    supabase: "S",
    vercel: "▲",
    netlify: "N",
    render: "R",
    git: "G",
    github: "GH",
    vscode: "VS",
    figma: "F",
    dsa: "DS",
    oop: "OOP",
    dbms: "DB",
    os: "OS",
    network: "NET",
    problem: "∞",
  };

  return (
    <div className="flex h-9 min-w-9 items-center justify-center rounded-lg border border-violet-400/10 bg-violet-500/[0.025] px-1.5 text-[10px] font-bold text-violet-300/40 transition-all duration-500 group-hover:border-violet-400/35 group-hover:bg-violet-500/[0.08] group-hover:text-violet-200 group-hover:shadow-[0_0_25px_rgba(139,92,246,0.12)] sm:h-10 sm:min-w-10 sm:px-2 sm:text-xs">
      {logos[type] || "◇"}
    </div>
  );
};

const categories = [
  {
    id: "languages",
    number: "01",
    title: "PROGRAMMING",
    subtitle: "LANGUAGES",
    description:
      "The languages I use to think through problems and turn ideas into working systems.",
    skills: [
      { name: "Java", logo: "java" },
      { name: "Python", logo: "python" },
      { name: "JavaScript", logo: "javascript" },
    ],
  },

  {
    id: "frontend",
    number: "02",
    title: "FRONTEND",
    subtitle: "INTERFACES",
    description:
      "Building responsive, interactive and experience-focused interfaces for the web.",
    skills: [
      { name: "React.js", logo: "react" },
      { name: "Next.js", logo: "next" },
      { name: "HTML5", logo: "html" },
      { name: "CSS3", logo: "css" },
      { name: "Tailwind CSS", logo: "tailwind" },
      { name: "Bootstrap", logo: "bootstrap" },
    ],
  },

  {
    id: "backend",
    number: "03",
    title: "BACKEND",
    subtitle: "SYSTEMS",
    description:
      "Creating APIs and server-side systems that connect interfaces with intelligent services.",
    skills: [
      { name: "Node.js", logo: "node" },
      { name: "Express.js", logo: "express" },
      { name: "RESTful APIs", logo: "rest" },
      { name: "JWT", logo: "jwt" },
    ],
  },

  {
    id: "database",
    number: "04",
    title: "DATABASE",
    subtitle: "DATA",
    description:
      "Working with structured and document-based data to build reliable application systems.",
    skills: [
      { name: "MySQL", logo: "mysql" },
      { name: "MongoDB Atlas", logo: "mongodb" },
      { name: "PostgreSQL", logo: "postgresql" },
    ],
  },

  {
    id: "ai",
    number: "05",
    title: "AI / APIS",
    subtitle: "INTELLIGENCE",
    description:
      "Integrating generative AI and external APIs into real-world applications.",
    skills: [
      { name: "OpenAI API", logo: "openai" },
      { name: "Google Gemini", logo: "gemini" },
      { name: "Groq API", logo: "groq" },
      { name: "Geoapify API", logo: "geoapify" },
    ],
  },

  {
    id: "auth",
    number: "06",
    title: "AUTH",
    subtitle: "IDENTITY",
    description:
      "Implementing authentication systems that manage identity, sessions and secure access.",
    skills: [
      { name: "Firebase Auth", logo: "firebase" },
      { name: "Supabase Auth", logo: "supabase" },
      { name: "JWT Authentication", logo: "jwt" },
    ],
  },

  {
    id: "cloud",
    number: "07",
    title: "CLOUD",
    subtitle: "DEPLOYMENT",
    description:
      "Taking applications from local development to accessible production environments.",
    skills: [
      { name: "Vercel", logo: "vercel" },
      { name: "Netlify", logo: "netlify" },
      { name: "Firebase", logo: "firebase" },
      { name: "Render", logo: "render" },
    ],
  },

  {
    id: "tools",
    number: "08",
    title: "TOOLS",
    subtitle: "WORKFLOW",
    description:
      "The tools that shape my everyday development workflow and creative process.",
    skills: [
      { name: "Git", logo: "git" },
      { name: "GitHub", logo: "github" },
      { name: "VS Code", logo: "vscode" },
      { name: "Figma", logo: "figma" },
    ],
  },

  {
    id: "core",
    number: "09",
    title: "CORE",
    subtitle: "FOUNDATIONS",
    description:
      "The computer science foundations behind the applications I build.",
    skills: [
      { name: "Data Structures & Algorithms", logo: "dsa" },
      { name: "OOP", logo: "oop" },
      { name: "DBMS", logo: "dbms" },
      { name: "Operating Systems", logo: "os" },
      { name: "Computer Networks", logo: "network" },
      { name: "Problem Solving", logo: "problem" },
    ],
  },
];

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState("frontend");

  const stackRef = useRef(null);

  const active =
    categories.find((category) => category.id === activeCategory) ||
    categories[1];

  const selectCategory = (id) => {
    setActiveCategory(id);

    setTimeout(() => {
      stackRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 100);
  };

  return (
    <section
      id="skills"
      className="relative overflow-hidden bg-[#080808] px-5 py-20 text-white sm:px-7 sm:py-24 md:px-12 md:py-32 lg:px-20"
    >
      {/* =====================================================
          BACKGROUND
      ===================================================== */}

      <div className="pointer-events-none absolute inset-0">
        {/* GRID */}

        <motion.div
          className="absolute inset-0 opacity-[0.025]"
          animate={{
            opacity: [0.018, 0.035, 0.018],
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

        {/* PURPLE ATMOSPHERE */}

        <motion.div
          className="absolute left-[5%] top-[20%] h-[260px] w-[260px] rounded-full bg-violet-700/[0.035] blur-[90px] sm:left-[12%] sm:h-[330px] sm:w-[330px] md:left-[18%] md:h-[420px] md:w-[420px] md:blur-[120px]"
          animate={{
            scale: [1, 1.15, 1],
            x: [0, 25, 0],
            y: [0, -15, 0],
            opacity: [0.3, 0.7, 0.3],
          }}
          transition={{
            duration: 11,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        <motion.div
          className="absolute right-[-10%] top-[55%] h-[230px] w-[230px] rounded-full bg-fuchsia-600/[0.03] blur-[85px] sm:right-[0%] sm:h-[280px] sm:w-[280px] md:right-[5%] md:h-[330px] md:w-[330px] md:blur-[110px]"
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

        {/* LARGE FAINT ORBIT */}

        <motion.div
          className="absolute left-[55%] top-[48%] h-[380px] w-[380px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-violet-400/[0.035] sm:h-[500px] sm:w-[500px] md:h-[650px] md:w-[650px]"
          animate={{
            rotate: 360,
          }}
          transition={{
            duration: 45,
            repeat: Infinity,
            ease: "linear",
          }}
        />

        {/* SMALL LIGHT */}

        <motion.div
          className="absolute left-[55%] top-[48%] h-[380px] w-[380px] -translate-x-1/2 -translate-y-1/2 sm:h-[500px] sm:w-[500px] md:h-[650px] md:w-[650px]"
          animate={{
            rotate: 360,
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          <div className="absolute left-1/2 top-0 h-1 w-1 rounded-full bg-violet-300 shadow-[0_0_18px_rgba(167,139,250,0.8)]" />
        </motion.div>
      </div>

      {/* SECTION NUMBER */}

      <motion.div
        className="absolute right-5 top-7 font-mono text-[9px] tracking-[0.25em] text-violet-300/35 sm:right-7 sm:top-9 md:right-8 md:top-12 md:text-xs md:tracking-[0.3em]"
        animate={{
          opacity: [0.3, 0.75, 0.3],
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

        {/* =====================================================
            HEADER
        ===================================================== */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <p className="mb-5 font-mono text-[8px] tracking-[0.3em] text-violet-300/50 sm:mb-6 sm:text-[10px] sm:tracking-[0.4em]">
            05 // CAPABILITIES
          </p>

          <h2 className="max-w-6xl text-[clamp(3.6rem,15vw,10rem)] font-black leading-[0.8] tracking-[-0.08em] sm:text-[clamp(4rem,10vw,10rem)]">
            MY
            <br />
            <span className="text-violet-400/35">STACK.</span>
          </h2>

          <p className="mt-7 max-w-xl text-[13px] leading-relaxed text-violet-100/30 sm:mt-10 sm:text-sm">
            Not a list.
            <br />
            <span className="text-violet-300/55">A system.</span>
          </p>
        </motion.div>

        {/* =====================================================
            CATEGORY NAVIGATION
        ===================================================== */}

        <div className="mt-14 sm:mt-16 md:mt-20">

          <div className="mb-5 flex flex-col gap-2 sm:mb-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-mono text-[8px] tracking-[0.25em] text-violet-300/30 sm:text-[9px] sm:tracking-[0.3em]">
              SELECT A SYSTEM
            </p>

            <p className="font-mono text-[7px] tracking-[0.2em] text-violet-300/20 sm:text-[8px] sm:tracking-[0.25em]">
              {categories.length} SYSTEMS AVAILABLE
            </p>
          </div>

          {/* SMALLER CATEGORY BOXES */}

          <div className="grid grid-cols-1 border-l border-t border-violet-400/10 sm:grid-cols-2 md:grid-cols-3">
            {categories.map((category) => {
              const isActive = activeCategory === category.id;

              return (
                <motion.button
                  key={category.id}
                  type="button"
                  onClick={() => selectCategory(category.id)}
                  whileHover={{
                    y: -2,
                  }}
                  whileTap={{
                    scale: 0.99,
                  }}
                  className={`group relative min-h-[125px] cursor-pointer border-b border-r border-violet-400/10 p-4 text-left transition-all duration-500 sm:min-h-[145px] sm:p-5 ${
                    isActive
                      ? "bg-violet-500/[0.055]"
                      : "hover:bg-violet-500/[0.025]"
                  }`}
                >
                  {/* ACTIVE GLOW */}

                  <motion.div
                    initial={false}
                    animate={{
                      scaleX: isActive ? 1 : 0,
                      opacity: isActive ? 1 : 0,
                    }}
                    transition={{
                      duration: 0.45,
                    }}
                    className="absolute left-0 right-0 top-0 h-px origin-left bg-gradient-to-r from-violet-400 via-fuchsia-400 to-transparent"
                  />

                  {/* CORNER GLOW */}

                  <motion.div
                    initial={false}
                    animate={{
                      opacity: isActive ? 1 : 0,
                    }}
                    className="pointer-events-none absolute right-0 top-0 h-16 w-16 bg-violet-500/[0.06] blur-2xl"
                  />

                  <div className="flex items-start justify-between gap-3">
                    <span
                      className={`font-mono text-[8px] tracking-[0.2em] transition-colors duration-300 sm:text-[9px] ${
                        isActive
                          ? "text-violet-300/80"
                          : "text-violet-300/20"
                      }`}
                    >
                      {category.number}
                    </span>

                    <span
                      className={`font-mono text-[7px] tracking-[0.15em] transition-colors duration-300 sm:text-[8px] sm:tracking-[0.2em] ${
                        isActive
                          ? "text-fuchsia-300/60"
                          : "text-violet-300/15"
                      }`}
                    >
                      {isActive ? "SELECTED" : "OPEN"}
                    </span>
                  </div>

                  <h3
                    className={`mt-6 text-base font-bold tracking-[-0.03em] transition-all duration-300 sm:mt-7 sm:text-lg ${
                      isActive
                        ? "translate-x-1 text-violet-100"
                        : "text-violet-100/35 group-hover:translate-x-1 group-hover:text-violet-100/70"
                    }`}
                  >
                    {category.title}
                  </h3>

                  <p className="mt-1.5 font-mono text-[7px] tracking-[0.2em] text-violet-300/20 sm:text-[8px] sm:tracking-[0.25em]">
                    {category.subtitle}
                  </p>

                  <div
                    className={`absolute bottom-4 right-4 text-sm transition-all duration-300 sm:bottom-5 sm:right-5 sm:text-base ${
                      isActive
                        ? "translate-x-1 text-violet-300"
                        : "text-violet-300/15 group-hover:translate-x-1 group-hover:text-fuchsia-300/70"
                    }`}
                  >
                    ↘
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* =====================================================
            TRANSITION
        ===================================================== */}

        <div className="flex justify-center py-14 sm:py-16 md:py-20">
          <motion.div
            animate={{
              y: [0, 8, 0],
              opacity: [0.2, 0.7, 0.2],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
            }}
            className="text-xl text-violet-400/40"
          >
            ↓
          </motion.div>
        </div>

        {/* =====================================================
            TECHNOLOGY ARCHIVE
        ===================================================== */}

        <div ref={stackRef} className="scroll-mt-20 sm:scroll-mt-24">

          {/* STACK HEADER */}

          <div className="mb-8 flex flex-col gap-5 sm:mb-10 sm:flex-row sm:flex-wrap sm:items-end sm:justify-between sm:gap-6">
            <div className="min-w-0">
              <p className="font-mono text-[8px] tracking-[0.3em] text-violet-300/30 sm:text-[9px] sm:tracking-[0.35em]">
                TECHNOLOGY ARCHIVE
              </p>

              <AnimatePresence mode="wait">
                <motion.h3
                  key={active.id}
                  initial={{
                    opacity: 0,
                    x: -15,
                    filter: "blur(5px)",
                  }}
                  animate={{
                    opacity: 1,
                    x: 0,
                    filter: "blur(0px)",
                  }}
                  exit={{
                    opacity: 0,
                    x: 15,
                    filter: "blur(5px)",
                  }}
                  transition={{
                    duration: 0.35,
                  }}
                  className="mt-2 break-words text-[clamp(2.5rem,12vw,5rem)] font-black tracking-[-0.07em] text-violet-100/90 sm:mt-3 md:text-7xl"
                >
                  {active.title}
                </motion.h3>
              </AnimatePresence>
            </div>

            <div className="text-left sm:text-right">
              <span className="font-mono text-[8px] tracking-[0.25em] text-violet-300/25 sm:text-[9px] sm:tracking-[0.3em]">
                {active.skills.length} MODULES
              </span>

              <p className="mt-1.5 font-mono text-[7px] tracking-[0.15em] text-violet-300/15 sm:mt-2 sm:text-[8px] sm:tracking-[0.2em]">
                SYSTEM / {active.number}
              </p>
            </div>
          </div>

          {/* DESCRIPTION */}

          <div className="mb-8 max-w-2xl sm:mb-10">
            <p className="text-[13px] leading-6 text-violet-100/30 sm:text-sm sm:leading-7">
              {active.description}
            </p>
          </div>

          {/* TECHNOLOGY LIST */}

          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={{
                opacity: 0,
                y: 25,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              exit={{
                opacity: 0,
                y: -15,
              }}
              transition={{
                duration: 0.45,
              }}
            >
              <div className="border-t border-violet-400/10">
                {active.skills.map((skill, index) => (
                  <motion.div
                    key={skill.name}
                    initial={{
                      opacity: 0,
                      x: -20,
                    }}
                    animate={{
                      opacity: 1,
                      x: 0,
                    }}
                    transition={{
                      delay: index * 0.07,
                    }}
                    whileHover={{
                      backgroundColor:
                        "rgba(139,92,246,0.025)",
                    }}
                    className="group relative flex min-h-[75px] items-center border-b border-violet-400/10 py-3 transition-all duration-500 hover:px-2 sm:min-h-[88px] sm:py-4 sm:hover:px-4"
                  >
                    {/* NUMBER */}

                    <div className="w-8 shrink-0 sm:w-14">
                      <span className="font-mono text-[8px] tracking-[0.15em] text-violet-300/20 transition-colors group-hover:text-violet-300/60 sm:text-[9px] sm:tracking-[0.2em]">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>

                    {/* LOGO */}

                    <div className="mr-3 flex h-9 w-9 shrink-0 items-center justify-center text-base font-bold text-violet-300/30 transition-all duration-500 group-hover:scale-110 sm:mr-5 sm:h-10 sm:w-10 sm:text-lg">
                      <Logo type={skill.logo} />
                    </div>

                    {/* NAME */}

                    <div className="min-w-0 flex-1">
                      <h4 className="break-words text-base font-semibold leading-tight tracking-[-0.04em] text-violet-100/45 transition-all duration-500 group-hover:translate-x-1 group-hover:text-violet-100/90 sm:text-xl sm:group-hover:translate-x-2 md:text-3xl">
                        {skill.name}
                      </h4>

                      <p className="mt-1 font-mono text-[6px] tracking-[0.2em] text-violet-300/15 transition-colors group-hover:text-violet-300/35 sm:text-[7px] sm:tracking-[0.3em]">
                        {active.subtitle}
                      </p>
                    </div>

                    {/* ARROW */}

                    <div className="ml-2 mr-1 shrink-0 text-base text-violet-300/10 transition-all duration-500 group-hover:translate-x-1 group-hover:text-fuchsia-300/70 sm:mr-2 sm:text-lg">
                      ↗
                    </div>

                    {/* HOVER LINE */}

                    <motion.div
                      initial={{ scaleX: 0 }}
                      whileHover={{ scaleX: 1 }}
                      className="absolute bottom-0 left-0 h-px w-full origin-left bg-gradient-to-r from-violet-400 via-fuchsia-400 to-transparent"
                    />
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>

          {/* ARCHIVE FOOTER */}

          <div className="mt-6 flex flex-col gap-2 sm:mt-7 sm:flex-row sm:items-center sm:justify-between">
            <span className="font-mono text-[7px] tracking-[0.2em] text-violet-300/15 sm:text-[8px] sm:tracking-[0.25em]">
              JVS / TECHNOLOGY ARCHIVE
            </span>

            <motion.span
              className="font-mono text-[7px] tracking-[0.2em] text-fuchsia-300/25 sm:text-[8px] sm:tracking-[0.25em]"
              animate={{
                opacity: [0.3, 0.8, 0.3],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
              }}
            >
              {active.title} // READY
            </motion.span>
          </div>
        </div>

        {/* =====================================================
            BOTTOM STATEMENT
        ===================================================== */}

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 1 }}
          className="mt-16 border-t border-violet-400/10 pt-8 sm:mt-20 sm:pt-10 md:mt-24"
        >
          <p className="max-w-4xl text-[20px] font-light leading-relaxed text-violet-100/30 sm:text-2xl md:text-4xl">
            I don't collect technologies.
            <br />

            <span className="text-violet-200/70">
              I use them to build things that matter.
            </span>
          </p>
        </motion.div>
      </div>
    </section>
  );
}