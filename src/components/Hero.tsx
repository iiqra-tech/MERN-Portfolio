import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { Github, Linkedin, ArrowDown, Sparkles } from "lucide-react"
import { PROFILE, TYPING_ROLES } from "../data"
import MagneticButton from "./MagneticButton"

function useTyping(words: string[]) {
  const [text, setText] = useState("")
  const [wordIndex, setWordIndex] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const current = words[wordIndex % words.length]
    const speed = deleting ? 45 : 90
    const timeout = setTimeout(() => {
      const next = deleting
        ? current.slice(0, text.length - 1)
        : current.slice(0, text.length + 1)
      setText(next)

      if (!deleting && next === current) {
        setTimeout(() => setDeleting(true), 1400)
      } else if (deleting && next === "") {
        setDeleting(false)
        setWordIndex((i) => i + 1)
      }
    }, speed)

    return () => clearTimeout(timeout)
  }, [text, deleting, wordIndex, words])

  return text
}

export default function Hero() {
  const typed = useTyping(TYPING_ROLES)

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center justify-center px-5 pt-28 pb-16 sm:px-6"
    >
      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 md:grid-cols-2">
        {/* Text */}
        <div className="text-center md:text-left">
          <motion.span
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 font-mono text-xs text-accent"
          >
            <Sparkles size={14} /> Available for freelance & full-time
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-6 text-balance text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl"
          >
            Hi, I&apos;m <span className="text-gradient">{PROFILE.name}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-3 text-xl font-semibold text-muted-foreground sm:text-2xl"
          >
            {PROFILE.role}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-4 flex items-center justify-center gap-1 font-mono text-base text-foreground md:justify-start sm:text-lg"
          >
            <span className="text-accent">&gt;</span>
            <span>{typed}</span>
            <span className="animate-blink text-accent">|</span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mx-auto mt-6 max-w-md text-pretty leading-relaxed text-muted-foreground md:mx-0"
          >
            I design and build fast, scalable full stack web applications —
            turning ideas into polished products with the MERN stack and a
            obsession for clean, delightful user experiences.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-8 flex flex-wrap items-center justify-center gap-4 md:justify-start"
          >
            <MagneticButton href="#projects">View Projects</MagneticButton>
            <MagneticButton href="#contact" variant="ghost">
              Contact Me
            </MagneticButton>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mt-8 flex items-center justify-center gap-3 md:justify-start"
          >
            {[
              { icon: Github, href: PROFILE.github, label: "GitHub" },
              { icon: Linkedin, href: PROFILE.linkedin, label: "LinkedIn" },
            ].map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex h-11 w-11 items-center justify-center rounded-full glass text-muted-foreground transition-all hover:scale-110 hover:text-accent hover:glow-primary"
              >
                <Icon size={18} />
              </a>
            ))}
          </motion.div>
        </div>

        {/* Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="relative mx-auto flex max-w-sm items-center justify-center"
        >
          <div className="absolute inset-0 -z-10 rounded-full bg-gradient-to-tr from-primary/40 to-accent/30 blur-3xl" />

          <motion.div
            animate={{ y: [0, -16, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="relative rounded-full p-1.5"
          >
            <div className="rounded-full bg-gradient-to-tr from-primary via-accent to-primary p-1">
              <img
                src="/profile.png"
                alt="Portrait of Iqra Shaikh, MERN stack developer"
                className="h-64 w-64 rounded-full object-cover sm:h-80 sm:w-80"
              />
            </div>
          </motion.div>

          {/* Floating chips */}
          {[
            { label: "React", cls: "left-0 top-10" },
            { label: "Node.js", cls: "right-0 top-24" },
            { label: "MongoDB", cls: "bottom-8 left-6" },
          ].map((chip, i) => (
            <motion.span
              key={chip.label}
              animate={{ y: [0, -10, 0] }}
              transition={{
                duration: 4 + i,
                repeat: Infinity,
                ease: "easeInOut",
                delay: i * 0.6,
              }}
              className={`absolute rounded-full glass px-3 py-1.5 font-mono text-xs text-accent ${chip.cls}`}
            >
              {chip.label}
            </motion.span>
          ))}
        </motion.div>
      </div>

      <motion.a
        href="#about"
        aria-label="Scroll to about section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-muted-foreground"
      >
        <motion.span
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.6, repeat: Infinity }}
          className="block"
        >
          <ArrowDown size={22} />
        </motion.span>
      </motion.a>
    </section>
  )
}
