"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { motion } from "framer-motion"
import { Briefcase, GraduationCap, Calendar, MapPin, Trophy } from "lucide-react"

export function ExperienceSection() {
  const experiences = [
    {
      type: "work",
      title: "Associate Software Developer",
      company: "Appycodes",
      location: "West Bengal",
      period: "Sept 2025 – Present",
      description:
        "Working as a Fullstack developer, currently using ReactJS, Typescript and NextJS",
      achievements: [
        // "Led frontend development for Laboratory Information Management System with real-time data handling",
        // "Built secure, role-based React portals with optimized performance across devices",
        // "Boosted frontend performance through query optimization and dynamic API-driven forms",
        // "Developed high-performance data visualizations with lazy loading and code splitting",
      ],
      technologies: ["ReactJS", "NextJS", "TypeScript", "Redux Toolkit", "TanStack Query", "SWR", "Git"],
    },
    {
      type: "work",
      title: "Software Developer",
      company: "HOVSOL Technologies",
      location: "West Bengal",
      period: "Feb 2025 – Sept 2025",
      description:
        "Leading React and TypeScript development for multiple enterprise applications including medical records platforms, real estate analytics, and CRM systems.",
      achievements: [
        "Led frontend development for Laboratory Information Management System with real-time data handling",
        "Built secure, role-based React portals with optimized performance across devices",
        "Boosted frontend performance through query optimization and dynamic API-driven forms",
        "Developed high-performance data visualizations with lazy loading and code splitting",
      ],
      technologies: ["React", "TypeScript", "Redux Toolkit", "TanStack Query", "Git", "CI/CD"],
    },
    {
      type: "work",
      title: "FullStack Developer Intern",
      company: "SaralTech Private Limited",
      location: "Remote",
      period: "Jan 2024 – May 2024",
      description:
        "Developed a comprehensive Learning Management System enabling course creation, publishing, and student enrollment with seamless payment integration.",
      achievements: [
        "Built complete LMS with instructor dashboard and student interface",
        "Implemented course creation, editing, publishing, and enrollment features",
        "Ensured responsive design across all devices using Next.js and React.js",
        "Collaborated effectively using Git and GitHub for version control",
      ],
      technologies: ["Next.js", "React.js", "Strapi", "TypeScript", "Git", "GitHub"],
    },
    {
      type: "education",
      title: "Bachelor of Technology in Computer Science Engineering",
      company: "Maulana Abul Kalam Azad University of Technology",
      location: "West Bengal, India",
      period: "2020 – 2024",
      description: "Graduated with 8.57/10 GPA, focusing on software development, algorithms, and system design.",
      achievements: [
        "Maintained excellent academic performance with 8.57/10 GPA",
        "Completed coursework in DSA, DBMS, OOP, Operating Systems, Computer Networks",
        "Developed strong foundation in computer science fundamentals",
        "Participated in various coding competitions and technical events",
        "Institute rank under 25 in GFG"
      ],
      technologies: ["Java", "Data Structures", "Algorithms", "Database Systems", "Operating Systems", "Object Oriented Programming"],
    },
  ]

  const achievements = [
    {
      title: "LeetCode Excellence",
      description: "Solved 650+ problems, achieved 3-star rating with 3K+ reputation",
      icon: Trophy,
      metric: "Top 50K globally",
    },
    {
      title: "GeeksforGeeks Achievement",
      description: "Solved 600+ problems with institute rank under 25",
      icon: Trophy,
      metric: "Institute Rank <25",
    },
    {
      title: "GDSC Competition",
      description: "Secured Rank 33 in inter-state coding competition",
      icon: Trophy,
      metric: "Rank 33",
    },
    {
      title: "CodeStudio Progress",
      description: "Consistently solved 500+ algorithmic problems",
      icon: Trophy,
      metric: "500+ Problems",
    },
  ]

  return (
    <section id="experience" className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Experience & Education</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            My professional journey and academic background in software development
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-border md:transform md:-translate-x-0.5" />

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
                className={`relative flex items-center ${index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}
              >
                {/* Timeline dot */}
                <div className="absolute left-4 md:left-1/2 w-4 h-4 bg-primary rounded-full border-4 border-background md:transform md:-translate-x-1/2 z-10">
                  <div className="absolute inset-1 bg-primary rounded-full" />
                </div>

                {/* Content */}
                <div className={`ml-12 md:ml-0 md:w-1/2 ${index % 2 === 0 ? "md:pr-8" : "md:pl-8"}`}>
                  <Card className="hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-2 mb-2">
                          {exp.type === "work" ? (
                            <Briefcase className="h-5 w-5 text-primary" />
                          ) : (
                            <GraduationCap className="h-5 w-5 text-primary" />
                          )}
                          <Badge variant={exp.type === "work" ? "default" : "secondary"}>
                            {exp.type === "work" ? "Work" : "Education"}
                          </Badge>
                        </div>
                      </div>

                      <CardTitle className="text-xl">{exp.title}</CardTitle>
                      <CardDescription className="space-y-1">
                        <div className="flex items-center gap-2 text-sm">
                          <span className="font-medium">{exp.company}</span>
                        </div>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <Calendar className="h-4 w-4" />
                            {exp.period}
                          </div>
                          <div className="flex items-center gap-1">
                            <MapPin className="h-4 w-4" />
                            {exp.location}
                          </div>
                        </div>
                      </CardDescription>
                    </CardHeader>

                    <CardContent className="space-y-4">
                      <p className="text-sm text-muted-foreground text-pretty">{exp.description}</p>

                      <div className="space-y-2">
                        <h4 className="font-semibold text-sm">Key Achievements:</h4>
                        <ul className="text-sm text-muted-foreground space-y-1">
                          {exp.achievements.map((achievement, idx) => (
                            <li key={idx} className="flex items-start gap-2">
                              <div className="w-1.5 h-1.5 bg-primary rounded-full flex-shrink-0 mt-2" />
                              <span className="text-pretty">{achievement}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="flex flex-wrap gap-1">
                        {exp.technologies.map((tech) => (
                          <Badge key={tech} variant="outline" className="text-xs">
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Achievements Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-20"
        >
          <h3 className="text-2xl font-bold text-center mb-8">Competitive Programming Achievements</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {achievements.map((achievement, index) => (
              <Card key={index} className="text-center p-6 hover:shadow-lg transition-shadow">
                <CardContent className="p-0">
                  <achievement.icon className="h-8 w-8 text-primary mx-auto mb-3" />
                  <h4 className="font-semibold mb-2">{achievement.title}</h4>
                  <p className="text-sm text-muted-foreground mb-2 text-pretty">{achievement.description}</p>
                  <Badge variant="secondary" className="text-xs">
                    {achievement.metric}
                  </Badge>
                </CardContent>
              </Card>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
