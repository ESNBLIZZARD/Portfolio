"use client"

import { cn } from "@/lib/utils"
import { motion } from "framer-motion"

interface GlowingEffectProps {
  className?: string
  blur?: string
  spread?: string
  color?: string
}

export function GlowingEffect({
  className,
  blur = "100px",
  spread = "200px",
  color,
}: GlowingEffectProps) {
  // Default multicolor gradients
  const colors = [
    "from-pink-500/40 via-orange-400/40 to-yellow-400/40",
    "from-green-400/40 via-teal-400/40 to-cyan-400/40",
    "from-blue-500/40 via-indigo-400/40 to-purple-400/40",
  ]

  return (
    <div
      className={cn(
        "absolute inset-0 -z-10 overflow-hidden pointer-events-none",
        className
      )}
    >
      {colors.map((gradient, i) => (
        <motion.div
          key={i}
          className={cn(
            "absolute rounded-full bg-gradient-to-r",
            gradient
          )}
          style={{
            filter: `blur(${blur})`,
            width: spread,
            height: spread,
            top: `${30 + i * 20}%`,
            left: `${20 + i * 25}%`,
          }}
          animate={{
            x: [0, 20, -20, 0],
            y: [0, -15, 15, 0],
          }}
          transition={{
            duration: 8 + i * 2,
            repeat: Infinity,
            repeatType: "mirror",
          }}
        />
      ))}
    </div>
  )
}
