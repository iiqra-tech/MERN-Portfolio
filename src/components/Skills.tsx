import { motion } from "framer-motion"
import SectionHeading from "./SectionHeading"
import Reveal from "./Reveal"
import { SKILL_GROUPS } from "../data"

export default function Skills() {
  return (
    <section id="skills" className="relative px-5 py-24 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Skills"
          title="My technical toolkit"
          subtitle="The technologies I use every day to design, build and ship full stack applications."
        />

        <div className="flex flex-col gap-10">
          {SKILL_GROUPS.map((group, gi) => (
            <Reveal key={group.category} delay={gi * 0.08}>
              <div>
                <h3 className="mb-5 flex items-center gap-3 font-mono text-sm uppercase tracking-[0.2em] text-muted-foreground">
                  <span className="h-px w-8 bg-gradient-to-r from-primary to-accent" />
                  {group.category}
                </h3>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {group.skills.map((skill, i) => (
                    <motion.article
                      key={skill.name}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-60px" }}
                      transition={{ duration: 0.5, delay: i * 0.06 }}
                      whileHover={{ y: -6 }}
                      className="group rounded-2xl glass p-5 transition-colors duration-300 hover:border-primary/40"
                    >
                      <div className="mb-4 flex items-center gap-3">
                        <span
                          className="flex h-11 w-11 items-center justify-center rounded-xl bg-muted/40 transition-transform duration-300 group-hover:scale-110"
                          style={{ color: skill.color }}
                        >
                          <skill.icon size={24} />
                        </span>
                        <div>
                          <p className="font-semibold">{skill.name}</p>
                          <p className="font-mono text-xs text-muted-foreground">
                            {skill.level}%
                          </p>
                        </div>
                      </div>
                      <div className="h-2 overflow-hidden rounded-full bg-muted/50">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
                          className="h-full rounded-full bg-gradient-to-r from-primary to-accent"
                        />
                      </div>
                    </motion.article>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
