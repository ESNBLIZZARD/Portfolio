"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { motion } from "framer-motion"
import { Code2, Database, Server, Wrench, Brain, Users, MessageSquare } from "lucide-react"

export function SkillsSection() {
  const skillCategories = [
    {
      title: "Languages",
      icon: Code2,
      skills: ["Java", "JavaScript", "TypeScript"],
      color: "text-blue-600",
    },
    {
      title: "Frontend",
      icon: Code2,
      skills: [
        "ReactJS",
        "React Native",
        "Redux Toolkit",
        "Tailwind CSS",
        "Bootstrap",
        "Material UI",
        "TanStack Query",
        "Zustand",
        "React Hook Form",
      ],
      color: "text-green-600",
    },
    {
      title: "Backend",
      icon: Server,
      skills: [
        "Spring Boot",
        "Spring MVC",
        "Spring Data JPA",
        "Spring Security",
        "JWT OAuth2",
        "NodeJS",
        "ExpressJS",
        "REST API",
        "Next.js SSR"
      ],
      color: "text-purple-600",
    },
    {
      title: "Databases",
      icon: Database,
      skills: ["PostgreSQL", "MySQL", "MongoDB", "Google Firebase", "DBeaver"],
      color: "text-orange-600",
    },
    {
      title: "Tools & Technologies",
      icon: Wrench,
      skills: ["VS Code", "IntelliJ Idea", "GitHub", "Xcode", "Postman", "Git", "CI/CD", "PgAdmin", "Appwrite / Vercel"],
      color: "text-red-600",
    },
    {
      title: "Core Concepts",
      icon: Brain,
      skills: [
        "Data Structures & Algorithms",
        "Database Management Systems",
        "Object Oriented Programming",
        "Operating Systems",
        "Computer Networks",
      ],
      color: "text-indigo-600",
    },
    {
      title: "Soft Skills",
      icon: Users,
      skills: ["Problem Solving", "Leadership", "Communication", "Team Collaboration"],
      color: "text-pink-600",
    },
  ]

  const achievements = [
    "650+ problems solved on LeetCode",
    "600+ problems solved on GeeksforGeeks",
    "Top 50K globally on LeetCode",
    "3-star rating on LeetCode",
    "Rank 33 in inter-state GDSC competition",
    "500+ questions solved in Codestudio",
  ]

  return (
    <section id="skills" className="py-16 sm:py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Technical Skills
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            A comprehensive toolkit for building modern, scalable applications
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-12 sm:mb-16">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="h-full hover:shadow-lg hover:scale-105 transition-all duration-300 border-border/50 hover:border-primary/20">
                <CardHeader className="pb-3 sm:pb-4">
                  <CardTitle className="flex items-center gap-2 sm:gap-3 text-sm sm:text-base">
                    <category.icon className={`h-5 w-5 sm:h-6 sm:w-6 ${category.color}`} />
                    {category.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="flex flex-wrap gap-1.5 sm:gap-2">
                    {category.skills.map((skill) => (
                      <Badge key={skill} variant="secondary" className="text-xs hover:bg-primary/10 transition-colors">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          {/* <Card className="bg-gradient-to-br from-primary/5 to-accent/5 border-primary/20 hover:shadow-lg transition-shadow">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="flex items-center gap-2 sm:gap-3 text-sm sm:text-base">
                <MessageSquare className="h-5 w-5 sm:h-6 sm:w-6 text-primary" />
                Competitive Programming Achievements
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
                {achievements.map((achievement, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="flex items-center gap-2 sm:gap-3 p-2 rounded-lg hover:bg-background/50 transition-colors"
                  >
                    <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-primary rounded-full flex-shrink-0" />
                    <span className="text-xs sm:text-sm">{achievement}</span>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card> */}
        </motion.div>
      </div>
    </section>
  )
}
