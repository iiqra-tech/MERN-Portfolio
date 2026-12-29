import { useRef, useState } from "react"
import { motion } from "framer-motion"
import type { ReactNode } from "react"

type Props = {
  children: ReactNode
  href?: string
  onClick?: () => void
  variant?: "primary" | "ghost"
  className?: string
  download?: boolean
  external?: boolean
  ariaLabel?: string
}

export default function MagneticButton({
  children,
  href,
  onClick,
  variant = "primary",
  className = "",
  download,
  external,
  ariaLabel,
}: Props) {
  const ref = useRef<HTMLAnchorElement | HTMLButtonElement>(null)
  const [offset, setOffset] = useState({ x: 0, y: 0 })

  const handleMove = (e: React.MouseEvent) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = e.clientX - (rect.left + rect.width / 2)
    const y = e.clientY - (rect.top + rect.height / 2)
    setOffset({ x: x * 0.3, y: y * 0.3 })
  }

  const reset = () => setOffset({ x: 0, y: 0 })

  const base =
    "relative inline-flex items-center justify-center gap-2 rounded-full px-7 py-3 text-sm font-semibold transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
  const styles =
    variant === "primary"
      ? "bg-gradient-to-r from-primary to-accent text-primary-foreground glow-primary hover:brightness-110"
      : "glass text-foreground hover:border-primary/40"

  const content = (
    <motion.span
      className="flex items-center gap-2"
      animate={{ x: offset.x, y: offset.y }}
      transition={{ type: "spring", stiffness: 250, damping: 18 }}
    >
      {children}
    </motion.span>
  )

  const sharedProps = {
    className: `${base} ${styles} ${className}`,
    onMouseMove: handleMove,
    onMouseLeave: reset,
    "aria-label": ariaLabel,
  }

  if (href) {
    return (
      <a
        ref={ref as React.RefObject<HTMLAnchorElement>}
        href={href}
        download={download}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        {...sharedProps}
      >
        {content}
      </a>
    )
  }

  return (
    <button
      ref={ref as React.RefObject<HTMLButtonElement>}
      onClick={onClick}
      type="button"
      {...sharedProps}
    >
      {content}
    </button>
  )
}
