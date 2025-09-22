"use client"

import React from "react"
import { cn } from "@/lib/utils"

export function Spotlight({
  className,
}: {
  className?: string
}) {
  return (
    <div
      className={cn(
        "pointer-events-none absolute h-[35rem] w-[35rem] rounded-full opacity-0",
        "animate-[spotlight_2s_ease_0.75s_forwards]",
        "bg-[conic-gradient(from_0deg_at_50%_50%,rgba(0,0,0,0.15)_0deg,transparent_60deg,rgba(0,0,0,0.15)_120deg,transparent_180deg,rgba(0,0,0,0.15)_240deg,transparent_300deg,rgba(0,0,0,0.15)_360deg)]",
        "dark:bg-[conic-gradient(from_0deg_at_50%_50%,rgba(255,255,255,0.2)_0deg,transparent_60deg,rgba(255,255,255,0.2)_120deg,transparent_180deg,rgba(255,255,255,0.2)_240deg,transparent_300deg,rgba(255,255,255,0.2)_360deg)]",
        "before:absolute before:inset-0 before:rounded-full",
        "before:bg-[radial-gradient(circle,rgba(0,0,0,0.08)_0%,transparent_70%)]",
        "dark:before:bg-[radial-gradient(circle,rgba(255,255,255,0.12)_0%,transparent_70%)]",
        className
      )}
      style={{
        mixBlendMode: "multiply", 
      }}
    />
  )
}
