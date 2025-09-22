"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { motion } from "framer-motion"
import { Code, Database, Server, Smartphone } from "lucide-react"

export function AboutSection() {
  const highlights = [
    {
      icon: Code,
      title: "Frontend Development",
      description: "React, TypeScript, Next.js with modern UI libraries",
    },
    {
      icon: Server,
      title: "Backend Development",
      description: "Spring Boot, Node.js, Express.js with REST APIs",
    },
    {
      icon: Database,
      title: "Database Management",
      description: "PostgreSQL, MongoDB, MySQL with optimized queries",
    },
    {
      icon: Smartphone,
      title: "Mobile Development",
      description: "React Native for cross-platform applications",
    },
  ]

  return (
    <section id="about" className="py-16 sm:py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4 bg-gradient-to-r from-foreground to-foreground/80 bg-clip-text text-transparent">
            About Me
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Passionate full-stack developer with expertise in modern web technologies
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="space-y-4 sm:space-y-6">
              <p className="text-sm sm:text-base md:text-lg text-muted-foreground text-pretty leading-relaxed">
                I'm a dedicated Full-Stack Developer with a strong foundation in computer science and a passion for
                creating scalable, secure applications. Currently working at Appycodes, I specialize in
                building comprehensive solutions from frontend interfaces to robust backend systems.
              </p>

              <p className="text-sm sm:text-base md:text-lg text-muted-foreground text-pretty leading-relaxed">
                My journey in software development has led me through various domains including healthcare systems, real
                estate analytics, and educational technology. I believe in writing clean, maintainable code and
                following best practices for optimal performance and user experience.
              </p>

              <div className="flex flex-wrap gap-2">
                <Badge variant="secondary" className="text-xs hover:bg-primary/10 transition-colors">
                  Problem Solving
                </Badge>
                <Badge variant="secondary" className="text-xs hover:bg-primary/10 transition-colors">
                  Team Leadership
                </Badge>
                <Badge variant="secondary" className="text-xs hover:bg-primary/10 transition-colors">
                  Agile Development
                </Badge>
                <Badge variant="secondary" className="text-xs hover:bg-primary/10 transition-colors">
                  CI/CD
                </Badge>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4"
          >
            {highlights.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="p-4 sm:p-6 hover:shadow-lg hover:scale-105 transition-all duration-300 border-border/50 hover:border-primary/20">
                  <CardContent className="p-0">
                    <item.icon className="h-6 w-6 sm:h-8 sm:w-8 text-primary mb-3 sm:mb-4" />
                    <h3 className="font-semibold mb-2 text-sm sm:text-base">{item.title}</h3>
                    <p className="text-xs sm:text-sm text-muted-foreground text-pretty leading-relaxed">
                      {item.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
