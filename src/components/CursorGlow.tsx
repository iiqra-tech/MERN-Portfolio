import { useEffect, useState } from "react"
import { motion } from "framer-motion"

export default function CursorGlow() {
  const [pos, setPos] = useState({ x: -200, y: -200 })
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    // Disable on touch / coarse pointers
    if (window.matchMedia("(pointer: coarse)").matches) return

    const move = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY })
      setVisible(true)
    }
    const leave = () => setVisible(false)

    window.addEventListener("mousemove", move)
    window.addEventListener("mouseout", leave)
    return () => {
      window.removeEventListener("mousemove", move)
      window.removeEventListener("mouseout", leave)
    }
  }, [])

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed z-30 hidden h-72 w-72 rounded-full md:block"
      animate={{ x: pos.x - 144, y: pos.y - 144, opacity: visible ? 1 : 0 }}
      transition={{ type: "spring", stiffness: 120, damping: 20, mass: 0.4 }}
      style={{
        background:
          "radial-gradient(circle, oklch(0.68 0.16 245 / 0.18), transparent 60%)",
      }}
    />
  )
}
