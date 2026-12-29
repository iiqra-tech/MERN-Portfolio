import {
  SiReact,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiTailwindcss,
  SiJavascript,
  SiHtml5,
  SiCss,
  SiGit,
  SiGithub,
} from "react-icons/si"
import { VscVscode } from "react-icons/vsc"
import type { IconType } from "react-icons"

export const PROFILE = {
  name: "Iqra Shaikh",
  role: "MERN Stack Developer",
  email: "iiqra@29gmail.com",
  location: "Hyderabad, Pakistan",
  github: "https://github.com/your-username",
  linkedin: "https://linkedin.com/in/your-username",
  resume: "/resume.pdf",
}

export const TYPING_ROLES = [
  "React Developer",
  "Node.js Developer",
  "Full Stack Web Developer",
]

export type Skill = {
  name: string
  icon: IconType
  level: number
  color: string
}

export const SKILL_GROUPS: { category: string; skills: Skill[] }[] = [
  {
    category: "Frontend",
    skills: [
      { name: "HTML", icon: SiHtml5, level: 95, color: "#e34f26" },
      { name: "CSS", icon: SiCss, level: 92, color: "#1572b6" },
      { name: "JavaScript", icon: SiJavascript, level: 90, color: "#f7df1e" },
      { name: "Tailwind CSS", icon: SiTailwindcss, level: 93, color: "#38bdf8" },
      { name: "React", icon: SiReact, level: 94, color: "#61dafb" },
    ],
  },
  {
    category: "Backend",
    skills: [
      { name: "Node.js", icon: SiNodedotjs, level: 88, color: "#5fa04e" },
      { name: "Express.js", icon: SiExpress, level: 87, color: "#cfcfcf" },
    ],
  },
  {
    category: "Database",
    skills: [{ name: "MongoDB", icon: SiMongodb, level: 86, color: "#47a248" }],
  },
  {
    category: "Tools",
    skills: [
      { name: "Git", icon: SiGit, level: 89, color: "#f05032" },
      { name: "GitHub", icon: SiGithub, level: 90, color: "#cfcfcf" },
      { name: "VS Code", icon: VscVscode, level: 91, color: "#22a7f0" },
    ],
  },
]

export type Project = {
  title: string
  description: string
  image: string
  tech: string[]
  demo: string
  repo: string
}

export const PROJECTS: Project[] = [
  {
    title: "Techist Website",
    description:
      "A modern and responsive Techist website built with HTML and CSS, featuring a clean layout and professional design.",
    image: "/projects/techist.jpeg",
    tech: ["html", "css"],
    demo: "https://iiqra-tech.github.io/Techist-website/",
    repo: "https://github.com/iiqra-tech/Techist-website",
  },
  {
    title: "Gallery Website",
    description:
      "A responsive image gallery website with a clean, modern layout for showcasing and exploring images.",
    image: "/projects/gallery-website.jpeg",
    tech: ["React", "Tailwind"],
    demo: "https://iiqra-tech.github.io/Gallery-project/",
    repo: "https://github.com/iiqra-tech/Gallery-project",
  },
  {
    title: "TODO-LIST Project",
    description:
      "A simple and responsive Todo List web app for managing daily tasks with ease.",
    image: "/projects/todo.jpeg",
    tech: ["React", "Node.js", "Express", "MongoDB"],
    demo: " https://iiqra-tech.github.io/TODO-List/",
    repo: "https://github.com/iiqra-tech/TODO-List",
  },
  {
    title: "Food Website",
    description:
      "A responsive and visually appealing food website showcasing delicious dishes with a modern and user-friendly design.",
    image: "/projects/food-website.jpeg",
    tech: ["html", "css"],
    demo: "https://iiqra-tech.github.io/Food-website/",
    repo: "https://github.com/iiqra-tech/Food-website",
  },
  {
    title: "Portfolio Website",
    description:
      "This very portfolio — a premium, animated, fully responsive showcase built with html, css and js.",
    image: "/projects/portfolio.jpeg",
    tech: ["html", "css", "js"],
    demo: "https://iiqra-tech.github.io/My-Portfolio-Website/",
    repo: "https://github.com/iiqra-tech/My-Portfolio-Website",
  },
  {
    title: "Quizz App",
    description:
      "A fun and interactive quiz application built with html, css and js.",
    image: "/projects/quizz-app.jpeg",
    tech: ["html", "css", "js"],
    demo: "https://iiqra-tech.github.io/Quizz-App/",
    repo: "https://github.com/iiqra-tech/Quizz-App",
  },
]

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
]
