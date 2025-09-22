"use client"

import { Button } from "@/components/ui/button"
import { ArrowDown, Github, Instagram, Linkedin, Mail } from "lucide-react"
import { motion } from "framer-motion"
import { Spotlight } from "./ui/spotlight"

export function HeroSection() {

  const scrollToSection = (sectionId: string) => {
    const element = document.querySelector(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent" />

      {/* Animated background elements */}
      <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-primary/20 rounded-full animate-pulse" />
      <div className="absolute top-3/4 right-1/4 w-1 h-1 bg-accent/30 rounded-full animate-ping" />
      <div className="absolute bottom-1/4 left-1/3 w-1.5 h-1.5 bg-primary/15 rounded-full animate-bounce" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            {/* Spotlight effect */}
            <Spotlight className="-top-20 left-1/2 -translate-x-1/2" />
            <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl 
               font-bold text-balance mb-2 sm:mb-4 leading-tight">
              Hi, I'm <span className="text-primary">Jugantar Chakraborty</span>
            </h1>


            <p className="text-lg sm:text-xl md:text-2xl text-muted-foreground mb-6 sm:mb-8 text-balance font-medium">
              Full-Stack Developer crafting scalable, secure, and user-centric applications
            </p>

            <p className="text-sm sm:text-base md:text-lg text-muted-foreground mb-8 sm:mb-12 max-w-2xl mx-auto text-pretty leading-relaxed">
              Specializing in developing FullStack web and mobile applications. I deliver robust solutions across
              healthcare, analytics, and edtech domains.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col items-center justify-center gap-6 mb-8 sm:mb-12"
          >
            {/* Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
              <Button size="lg" onClick={() => scrollToSection("#projects")} className="group w-full sm:w-auto">
                View My Work
                <ArrowDown className="ml-2 h-4 w-4 group-hover:translate-y-1 transition-transform" />
              </Button>

              <Button variant="outline" size="lg" onClick={() => scrollToSection("#about")} className="w-full sm:w-auto">
                About Me
              </Button>
            </div>

            {/* Social Media Icons (separate row below buttons) */}
            <div className="flex items-center gap-3 sm:gap-4">
              <Button
                variant="outline"
                size="icon"
                asChild
                className="hover:scale-110 transition-transform bg-transparent"
              >
                <a href="https://github.com/ESNBLIZZARD" target="_blank" rel="noopener noreferrer">
                  <Github className="h-4 w-4" />
                  <span className="sr-only">GitHub</span>
                </a>
              </Button>

              <Button
                variant="outline"
                size="icon"
                asChild
                className="hover:scale-110 transition-transform bg-transparent"
              >
                <a href="https://linkedin.com/in/jugantarchakraborty" target="_blank" rel="noopener noreferrer">
                  <Linkedin className="h-4 w-4" />
                  <span className="sr-only">LinkedIn</span>
                </a>
              </Button>

              <Button
                variant="outline"
                size="icon"
                asChild
                className="hover:scale-110 transition-transform bg-transparent"
              >
                <a href="mailto:jugantrachakraborty@gmail.com">
                  <Mail className="h-4 w-4" />
                  <span className="sr-only">Email</span>
                </a>
              </Button>

              <Button
                variant="outline"
                size="icon"
                asChild
                className="hover:scale-110 transition-transform bg-transparent"
              >
                <a href="https://instagram.com/yourusername" target="_blank" rel="noopener noreferrer">
                  <Instagram className="h-4 w-4" />
                  <span className="sr-only">Instagram</span>
                </a>
              </Button>
            </div>
          </motion.div>


          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="cursor-pointer"
            onClick={() => scrollToSection("#about")}
          >
            <div className="flex flex-col items-center gap-2 animate-bounce">
              <span className="text-xs text-muted-foreground font-medium">Scroll to explore</span>
              <ArrowDown className="h-5 w-5 text-muted-foreground" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
