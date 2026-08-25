import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";

const navItems = [
  { label: "ABOUT", id: "about" },
  { label: "SKILLS", id: "skills" },
  { label: "EDUCATION", id: "education" },
  { label: "PROJECTS", id: "projects" },
  { label: "CERTIFICATIONS", id: "certifications" },
  { label: "CONTACT", id: "contact" },
];

export default function Navigation({ onDiscovery }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("hero");

  const scrollToSection = (id) => {
    setMenuOpen(false);
    setActive(id);

    const element = document.getElementById(id);

    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <>
      {/* =====================================================
          MAIN NAVIGATION
      ===================================================== */}

      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.8,
          ease: "easeOut",
        }}
        className="
          fixed left-0 right-0 top-0 z-[9000]
          px-4 pt-4
          sm:px-6
          md:px-8 md:pt-6
        "
      >
        <div
          className="
            mx-auto flex max-w-7xl
            items-center justify-between
          "
        >

          {/* =================================================
              LOGO
          ================================================= */}

          <motion.button
            type="button"
            onClick={() => scrollToSection("hero")}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="group relative flex items-center gap-2.5 sm:gap-3"
          >

            {/* Glow */}

            <motion.div
              className="
                absolute -inset-3
                rounded-full
                bg-violet-500/10
                blur-xl
              "
              animate={{
                opacity: [0.3, 0.7, 0.3],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />

            {/* Mark */}

            <div
              className="
                relative flex
                h-9 w-9
                shrink-0
                items-center justify-center
                border border-violet-300/20
                bg-[#080808]/80
                backdrop-blur-xl

                sm:h-10 sm:w-10
              "
            >
              <span
                className="
                  font-mono
                  text-[9px] font-bold
                  tracking-[0.1em]
                  text-violet-200
                  sm:text-[10px]
                "
              >
                JVS
              </span>

              <span
                className="
                  absolute -right-1 -top-1
                  h-1.5 w-1.5
                  rounded-full
                  bg-violet-300
                  shadow-[0_0_10px_rgba(167,139,250,0.9)]
                "
              />
            </div>

            {/* Name */}

            <div className="hidden text-left sm:block">
              <p
                className="
                  font-mono
                  text-[8px]
                  tracking-[0.25em]
                  text-violet-100/70
                  md:text-[9px]
                "
              >
                JONATHAN
              </p>

              <p
                className="
                  font-mono
                  text-[6px]
                  tracking-[0.28em]
                  text-violet-300/30
                  md:text-[7px]
                "
              >
                SOFTWARE / AI
              </p>
            </div>
          </motion.button>

          {/* =================================================
              DESKTOP NAVIGATION
          ================================================= */}

          <nav
            className="
              hidden
              items-center
              gap-1
              border border-violet-300/10
              bg-black/30
              p-1
              backdrop-blur-2xl
              lg:flex
            "
          >
            {navItems.map((item) => {
              const isActive = active === item.id;

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  className="group relative px-3 py-2"
                >

                  {/* Active background */}

                  <motion.span
                    className="absolute inset-0 bg-violet-500/[0.07]"
                    initial={false}
                    animate={{
                      opacity: isActive ? 1 : 0,
                    }}
                    transition={{
                      duration: 0.25,
                    }}
                  />

                  {/* Active line */}

                  <motion.span
                    className="
                      absolute
                      bottom-0
                      left-2
                      right-2
                      h-px
                      origin-left
                      bg-violet-300
                    "
                    initial={false}
                    animate={{
                      scaleX: isActive ? 1 : 0,
                    }}
                    transition={{
                      duration: 0.3,
                    }}
                  />

                  <span
                    className={`
                      relative
                      font-mono
                      text-[8px]
                      tracking-[0.2em]
                      transition-colors
                      duration-300

                      ${
                        isActive
                          ? "text-violet-100"
                          : "text-violet-200/35 group-hover:text-violet-100"
                      }
                    `}
                  >
                    {item.label}
                  </span>
                </button>
              );
            })}
          </nav>

          {/* =================================================
              DESKTOP DISCOVERY
          ================================================= */}

          <motion.button
            type="button"
            onClick={onDiscovery}
            whileHover={{
              scale: 1.04,
              y: -2,
            }}
            whileTap={{
              scale: 0.97,
            }}
            className="
              group relative
              hidden
              items-center
              gap-2
              overflow-hidden
              border border-violet-300/25
              bg-violet-500/[0.05]
              px-4 py-2.5
              backdrop-blur-xl
              lg:flex
            "
          >

            <motion.span
              className="
                absolute inset-y-0
                left-[-100%]
                w-[70%]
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

            <Sparkles
              size={12}
              strokeWidth={1.5}
              className="
                relative
                text-violet-300
                transition-transform
                duration-300
                group-hover:rotate-12
              "
            />

            <span
              className="
                relative
                font-mono
                text-[8px]
                tracking-[0.25em]
                text-violet-200/70
              "
            >
              DISCOVERY
            </span>

            <ArrowUpRight
              size={12}
              strokeWidth={1.3}
              className="
                relative
                text-violet-300/50
                transition-transform
                duration-300
                group-hover:-translate-y-0.5
                group-hover:translate-x-0.5
              "
            />
          </motion.button>

          {/* =================================================
              MOBILE MENU BUTTON
          ================================================= */}

          <motion.button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            whileTap={{ scale: 0.9 }}
            className="
              flex
              h-10 w-10
              shrink-0
              items-center
              justify-center
              border border-violet-300/20
              bg-black/50
              text-violet-200
              backdrop-blur-xl

              sm:h-11 sm:w-11
              lg:hidden
            "
            aria-label={
              menuOpen
                ? "Close navigation"
                : "Open navigation"
            }
            aria-expanded={menuOpen}
          >
            {menuOpen ? (
              <X
                size={18}
                strokeWidth={1.5}
              />
            ) : (
              <Menu
                size={18}
                strokeWidth={1.5}
              />
            )}
          </motion.button>
        </div>
      </motion.header>

      {/* =====================================================
          MOBILE MENU
      ===================================================== */}

      <AnimatePresence>
        {menuOpen && (
          <>
            {/* Mobile backdrop */}

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMenuOpen(false)}
              className="
                fixed inset-0
                z-[8998]
                bg-black/50
                backdrop-blur-[2px]
                lg:hidden
              "
            />

            {/* Menu panel */}

            <motion.div
              initial={{
                opacity: 0,
                y: -15,
                scale: 0.98,
              }}
              animate={{
                opacity: 1,
                y: 0,
                scale: 1,
              }}
              exit={{
                opacity: 0,
                y: -15,
                scale: 0.98,
              }}
              transition={{
                duration: 0.28,
                ease: "easeOut",
              }}
              className="
                fixed
                left-3 right-3
                top-[70px]
                z-[8999]

                overflow-hidden
                border border-violet-300/15
                bg-[#080808]/95
                p-2.5

                shadow-[0_20px_80px_rgba(76,29,149,0.25)]
                backdrop-blur-2xl

                sm:left-5
                sm:right-5
                sm:top-[78px]
                sm:p-3

                lg:hidden
              "
            >

              {/* Ambient glow */}

              <div
                className="
                  pointer-events-none
                  absolute
                  -right-20
                  -top-20
                  h-48
                  w-48
                  rounded-full
                  bg-violet-600/10
                  blur-[70px]
                "
              />

              {/* Top decorative line */}

              <div
                className="
                  pointer-events-none
                  absolute
                  left-4
                  right-4
                  top-0
                  h-px
                  bg-gradient-to-r
                  from-transparent
                  via-violet-400/30
                  to-transparent
                "
              />

              <div className="relative">

                {/* Mobile navigation items */}

                {navItems.map((item, index) => (
                  <motion.button
                    key={item.id}
                    type="button"
                    onClick={() =>
                      scrollToSection(item.id)
                    }
                    initial={{
                      opacity: 0,
                      x: -15,
                    }}
                    animate={{
                      opacity: 1,
                      x: 0,
                    }}
                    transition={{
                      delay: index * 0.04,
                    }}
                    className={`
                      group
                      flex
                      min-h-[54px]
                      w-full
                      items-center
                      justify-between
                      border-b
                      border-violet-300/[0.07]
                      px-3
                      py-3
                      text-left

                      sm:min-h-[58px]
                      sm:px-4
                    `}
                  >

                    <div className="flex items-center gap-3 sm:gap-4">

                      {/* Number */}

                      <span
                        className={`
                          w-5
                          font-mono
                          text-[7px]
                          tracking-[0.2em]
                          transition-colors
                          ${
                            active === item.id
                              ? "text-violet-300/70"
                              : "text-violet-300/25"
                          }
                        `}
                      >
                        {String(index + 1).padStart(
                          2,
                          "0"
                        )}
                      </span>

                      {/* Active indicator */}

                      <span
                        className={`
                          h-1
                          w-1
                          rounded-full
                          transition-all
                          duration-300
                          ${
                            active === item.id
                              ? "bg-violet-300 shadow-[0_0_8px_rgba(167,139,250,0.8)]"
                              : "bg-transparent"
                          }
                        `}
                      />

                      {/* Label */}

                      <span
                        className={`
                          font-mono
                          text-[9px]
                          tracking-[0.25em]
                          transition-colors
                          duration-300

                          sm:text-[10px]

                          ${
                            active === item.id
                              ? "text-violet-100"
                              : "text-violet-100/55 group-hover:text-violet-100"
                          }
                        `}
                      >
                        {item.label}
                      </span>
                    </div>

                    <ArrowUpRight
                      size={13}
                      strokeWidth={1.2}
                      className="
                        text-violet-300/20
                        transition-all
                        duration-300
                        group-hover:-translate-y-1
                        group-hover:translate-x-1
                        group-hover:text-violet-300
                      "
                    />
                  </motion.button>
                ))}

                {/* =================================================
                    MOBILE DISCOVERY
                ================================================= */}

                <motion.button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onDiscovery();
                  }}
                  initial={{
                    opacity: 0,
                    y: 10,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  transition={{
                    delay: 0.3,
                  }}
                  whileTap={{
                    scale: 0.98,
                  }}
                  className="
                    mt-3
                    flex
                    min-h-[54px]
                    w-full
                    items-center
                    justify-between
                    border border-violet-300/20
                    bg-violet-500/[0.06]
                    px-3
                    py-3

                    sm:min-h-[58px]
                    sm:px-4
                  "
                >

                  <div className="flex items-center gap-3">

                    <Sparkles
                      size={13}
                      strokeWidth={1.5}
                      className="text-violet-300"
                    />

                    <span
                      className="
                        font-mono
                        text-[8px]
                        tracking-[0.25em]
                        text-violet-200

                        sm:text-[9px]
                      "
                    >
                      OPEN DISCOVERY
                    </span>
                  </div>

                  <ArrowUpRight
                    size={14}
                    strokeWidth={1.3}
                    className="text-violet-300/60"
                  />
                </motion.button>

                {/* Mobile menu footer */}

                <div className="px-3 pb-1 pt-4 sm:px-4">
                  <span
                    className="
                      font-mono
                      text-[6px]
                      tracking-[0.3em]
                      text-violet-300/20
                    "
                  >
                    JVS / NAVIGATION SYSTEM
                  </span>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}