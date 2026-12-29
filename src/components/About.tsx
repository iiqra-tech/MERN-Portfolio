import { GraduationCap, Briefcase, Rocket, Zap } from "lucide-react"
import SectionHeading from "./SectionHeading"
import Reveal from "./Reveal"

const CARDS = [
  {
    icon: Rocket,
    title: "My Journey",
    text: "From writing my first lines of HTML to architecting full stack apps, I've grown into a developer who loves turning complex problems into clean, scalable solutions.",
  },
  {
    icon: GraduationCap,
    title: "Education",
    text: "Bachelor's in Computer Science, complemented by continuous self-learning through real-world projects and modern web development courses.",
  },
  {
    icon: Briefcase,
    title: "Experience",
    text: "Hands-on experience building production-ready MERN applications — from REST APIs and authentication to responsive, animated frontends.",
  },
  {
    icon: Zap,
    title: "Strengths",
    text: "Problem solving, clean code, attention to detail, and a strong eye for UI/UX. I ship fast without compromising on quality.",
  },
]

const STATS = [
  { value: "15+", label: "Projects Built" },
  { value: "2+", label: "Years Coding" },
  { value: "100%", label: "Client Focus" },
  { value: "∞", label: "Curiosity" },
]

export default function About() {
  return (
    <section id="about" className="relative px-5 py-24 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="About Me"
          title="Crafting scalable web experiences"
          subtitle="A passionate MERN Stack Developer who blends thoughtful design with robust engineering to build products people love to use."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {CARDS.map((card, i) => (
            <Reveal key={card.title} delay={i * 0.1}>
              <article className="group h-full rounded-2xl glass p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 text-accent transition-transform duration-300 group-hover:scale-110">
                  <card.icon size={22} />
                </div>
                <h3 className="mb-2 text-lg font-semibold">{card.title}</h3>
                <p className="text-pretty leading-relaxed text-muted-foreground">
                  {card.text}
                </p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2}>
          <div className="mt-10 grid grid-cols-2 gap-4 rounded-2xl glass p-6 md:grid-cols-4">
            {STATS.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl font-bold text-gradient sm:text-4xl">
                  {stat.value}
                </div>
                <div className="mt-1 text-sm text-muted-foreground">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
