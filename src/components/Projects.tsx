import { motion } from "framer-motion"
import { ExternalLink, Github } from "lucide-react"
import SectionHeading from "./SectionHeading"
import Reveal from "./Reveal"
import { PROJECTS } from "../data"

export default function Projects() {
  return (
<section id="projects" className="relative px-5 py-24 sm:px-6">
  <div className="mx-auto max-w-6xl">

    <SectionHeading
      eyebrow="Projects"
      title="Selected work"
      subtitle="A collection of full stack applications showcasing my approach to design, architecture and detail."
    />

    <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

      {PROJECTS.map((project, i) => (
        <Reveal
          key={project.title}
          delay={(i % 3) * 0.08}
        >
          <motion.article
            whileHover={{ y: -5 }}
            transition={{
              type: "spring",
              stiffness: 250,
              damping: 22,
            }}
            className="
              group flex h-full flex-col
              overflow-hidden
              rounded-2xl
              border border-white/[0.08]
              bg-white/[0.035]
              backdrop-blur-md
              transition-all duration-300
              hover:border-primary/30
              hover:bg-white/[0.05]
            "
          >

            {/* IMAGE */}
            <div className="relative h-44 overflow-hidden">
              <img
                src={project.image}
                alt={`${project.title} project preview`}
                className="
                  h-full w-full
                  object-cover
                  transition-transform
                  duration-500
                  group-hover:scale-105
                "
              />

              <div className="
                absolute inset-0
                bg-gradient-to-t
                from-black/45
                to-transparent
              " />

              <span className="
                absolute left-4 top-4
                rounded-md
                border border-white/10
                bg-black/30
                px-2 py-1
                font-mono
                text-[10px]
                text-white/70
                backdrop-blur-sm
              ">
                0{i + 1}
              </span>
            </div>

            {/* CONTENT */}
            <div className="flex flex-1 flex-col p-5">

              <h3 className="
                text-lg
                font-semibold
                tracking-tight
                text-foreground
                transition-colors
                duration-300
                group-hover:text-accent
              ">
                {project.title}
              </h3>

              <p className="
                mt-2
                line-clamp-3
                text-sm
                leading-6
                text-muted-foreground
              ">
                {project.description}
              </p>

              {/* TECH */}
              <div className="mt-4 flex flex-wrap gap-1.5">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="
                      rounded-md
                      border border-primary/15
                      bg-primary/5
                      px-2 py-1
                      font-mono
                      text-[10px]
                      text-accent/90
                    "
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* BUTTONS */}
              <div className="mt-auto flex gap-2 pt-5">

                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
                    inline-flex
                    items-center
                    gap-1.5
                    rounded-lg
                    bg-gradient-to-r
                    from-primary
                    to-accent
                    px-3
                    py-2
                    text-xs
                    font-semibold
                    text-primary-foreground
                    transition-all
                    hover:-translate-y-0.5
                  "
                >
                  <ExternalLink size={13} />
                  Live Demo
                </a>

                <a
                  href={project.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
                    inline-flex
                    items-center
                    gap-1.5
                    rounded-lg
                    border border-white/10
                    bg-white/[0.03]
                    px-3
                    py-2
                    text-xs
                    font-semibold
                    text-foreground
                    transition-all
                    hover:border-primary/30
                    hover:text-accent
                  "
                >
                  <Github size={13} />
                  Code
                </a>

              </div>

            </div>
          </motion.article>
        </Reveal>
      ))}

    </div>
  </div>
</section>



  )
}




    // <section id="projects" className="relative px-5 py-24 sm:px-6">
    //   <div className="mx-auto max-w-6xl">
    //     <SectionHeading
    //       eyebrow="Projects"
    //       title="Selected work"
    //       subtitle="A collection of full stack applications showcasing my approach to design, architecture and detail."
    //     />

    //     <div className="grid gap-6 md:grid-cols-2">
    //       {PROJECTS.map((project, i) => (
    //         <Reveal
    //           key={project.title}
    //           delay={(i % 2) * 0.1}
    //           className={i === 0 ? "md:col-span-2" : ""}
    //         >
    //           <motion.article
    //             whileHover={{ y: -8 }}
    //             transition={{ type: "spring", stiffness: 200, damping: 20 }}
    //             className="group h-full overflow-hidden rounded-2xl glass transition-colors duration-300 hover:border-primary/40"
    //           >
    //             <div className="relative overflow-hidden">
    //               <img
    //                 src={project.image}
    //                 alt={`${project.title} project preview`}
    //                 className={`w-full object-cover transition-transform duration-700 group-hover:scale-105 ${
    //                   i === 0 ? "h-64 md:h-80" : "h-52"
    //                 }`}
    //               />
    //               <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
    //             </div>

    //             <div className="p-6">
    //               <h3 className="text-xl font-semibold">{project.title}</h3>
    //               <p className="mt-2 text-pretty leading-relaxed text-muted-foreground">
    //                 {project.description}
    //               </p>

    //               <div className="mt-4 flex flex-wrap gap-2">
    //                 {project.tech.map((tech) => (
    //                   <span
    //                     key={tech}
    //                     className="rounded-full border border-primary/20 bg-primary/10 px-3 py-1 font-mono text-xs text-accent"
    //                   >
    //                     {tech}
    //                   </span>
    //                 ))}
    //               </div>

    //               <div className="mt-6 flex gap-3">
    //                 <a
    //                   href={project.demo}
    //                   target="_blank"
    //                   rel="noopener noreferrer"
    //                   className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-accent px-4 py-2 text-sm font-semibold text-primary-foreground transition-transform hover:scale-105"
    //                 >
    //                   <ExternalLink size={15} /> Live Demo
    //                 </a>
    //                 <a
    //                   href={project.repo}
    //                   target="_blank"
    //                   rel="noopener noreferrer"
    //                   className="inline-flex items-center gap-2 rounded-full glass px-4 py-2 text-sm font-semibold transition-colors hover:border-primary/40 hover:text-accent"
    //                 >
    //                   <Github size={15} /> Code
    //                 </a>
    //               </div>
    //             </div>
    //           </motion.article>
    //         </Reveal>
    //       ))}
    //     </div>
    //   </div>
    // </section>
