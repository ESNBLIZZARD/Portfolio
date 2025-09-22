"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { motion } from "framer-motion"
import { ExternalLink, Github, Database, Shield, Zap, Users } from "lucide-react"

export function ProjectsSection() {
  const projects = [
    {
      title: "CarePulse - Healthcare Management System",
      description:
        "Built a healthcare management system with real-time SMS notifications to streamline doctor appointments and patient management, solving a real-world problem.",
      technologies: [
        "Next.js",
        "TypeScript",
        "React Hook Form",
        "Zod",
        "Appwrite",
        "Twilio",
        "Tailwind CSS",
        "shadcn/ui",
        "Sentry",
      ],
      icon: Users,
      category: "Personal",
      features: [
        "Authentication & secure login",
        "Patient registration with medical history",
        "Appointment scheduling with confirmation screen",
        "Users can login and view all their booked appointments",
        "Admin panel for scheduling/canceling appointments",
        "Real-time SMS notifications via Twilio",
        "Responsive modern UI using Tailwind & shadcn/ui",
      ],
      github: "https://github.com/ESNBLIZZARD/CarePulse",
      demo: "https://care-pulse-iota-eight.vercel.app/admin",
    },
    {
      title: "Laboratory Information Management System",
      description:
        "Led React and TypeScript front-end development for a scalable medical records platform with real-time data handling using Redux Toolkit and TanStack Query.",
      technologies: ["React", "TypeScript", "Redux Toolkit", "TanStack Query"],
      icon: Database,
      category: "Healthcare",
      features: [
        "Real-time data synchronization",
        "Medical records management",
        "Scalable architecture",
        "Performance optimized",
      ],
    },
    {
      title: "Real Estate Broker Data Application",
      description:
        "Built secure, role-based React portals with reusable components, optimized for performance and cross-device compatibility with Agile-driven CI/CD deployments.",
      technologies: ["React", "TypeScript", "Git", "CI/CD"],
      icon: Shield,
      category: "Real Estate",
      features: [
        "Role-based access control",
        "Responsive design",
        "Reusable components",
        "CI/CD pipeline",
      ],
    },
    {
      title: "CRM Management System",
      description:
        "Boosted frontend performance through query optimization and dynamic API-driven forms. Established maintainable UI architecture for rapid feature development.",
      technologies: ["React", "API Integration", "Performance Optimization"],
      icon: Users,
      category: "Business",
      features: [
        "Dynamic form generation",
        "Query optimization",
        "Maintainable architecture",
        "Performance improvements",
      ],
    },
    {
      title: "Real Estate Data Analyzer",
      description:
        "Developed high-performance, real-time data visualizations with React and Redux Toolkit. Enhanced load times and UX via lazy loading and code splitting.",
      technologies: ["React", "Redux Toolkit", "Data Visualization", "Code Splitting"],
      icon: Zap,
      category: "Analytics",
      features: [
        "Real-time visualizations",
        "Lazy loading implementation",
        "Code splitting optimization",
        "Enhanced user experience",
      ],
      demo: "https://rei-numbers-analyzer.vercel.app/dashboard"
    },
    {
      title: "Patient Records Management System",
      description:
        "Built scalable backend with Spring Boot and PostgreSQL, featuring JWT authentication, OAuth2 authorization, and optimized database queries to prevent N+1 issues.",
      technologies: ["Spring Boot", "PostgreSQL", "JWT", "OAuth2", "Spring Security"],
      icon: Database,
      category: "Healthcare",
      features: [
        "JWT authentication",
        "OAuth2 authorization",
        "Optimized database queries",
        "Role-based access control",
      ],
      github: "https://github.com/ESNBLIZZARD",
    },
    {
      title: "Learning Management System",
      description:
        "Comprehensive LMS enabling instructors to create, edit, publish courses, take live classes while allowing students to purchase and access content seamlessly. Built with Next.js and Strapi.",
      technologies: ["Next.js", "React.js", "Strapi", "TypeScript"],
      icon: Users,
      category: "Education",
      features: [
        "Course management",
        "Student enrollment",
        "Content delivery",
        "Payment integration",
      ],
    },
  ];


  return (
    <section id="projects" className="py-16 sm:py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Featured Projects
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            A showcase of my work across healthcare, real estate, and educational technology
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="h-full hover:shadow-xl hover:scale-105 transition-all duration-300 group border-border/50 hover:border-primary/20">
                <CardHeader className="pb-3 sm:pb-4">
                  <div className="flex items-start justify-between mb-2">
                    <project.icon className="h-6 w-6 sm:h-8 sm:w-8 text-primary group-hover:scale-110 transition-transform" />
                    <Badge variant="outline" className="text-xs hover:bg-primary/10 transition-colors">
                      {project.category}
                    </Badge>
                  </div>
                  <CardTitle className="text-base sm:text-lg xl:text-xl group-hover:text-primary transition-colors leading-tight">
                    {project.title}
                  </CardTitle>
                  <CardDescription className="text-pretty text-xs sm:text-sm leading-relaxed">
                    {project.description}
                  </CardDescription>
                </CardHeader>

                <CardContent className="space-y-3 sm:space-y-4">
                  <div className="space-y-2">
                    <h4 className="font-semibold text-xs sm:text-sm">Key Features:</h4>
                    <ul className="text-xs sm:text-sm text-muted-foreground space-y-1">
                      {project.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center gap-2">
                          <div className="w-1 h-1 sm:w-1.5 sm:h-1.5 bg-primary rounded-full flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap gap-1 sm:gap-1.5">
                    {project.technologies.map((tech) => (
                      <Badge key={tech} variant="secondary" className="text-xs hover:bg-primary/10 transition-colors">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                  <div className="flex gap-2 pt-2">
                    {project.github && (
                      <Button
                        variant="outline"
                        size="sm"
                        asChild
                        className="flex-1 hover:bg-primary hover:text-primary-foreground transition-colors bg-transparent"
                      >
                        <a href={project.github} target="_blank" rel="noopener noreferrer">
                          <Github className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" />
                          <span className="text-xs sm:text-sm">Code</span>
                        </a>
                      </Button>
                    )}
                    {project.demo ? (
                      <Button
                        variant="outline"
                        size="sm"
                        asChild
                        className="flex-1 hover:bg-primary hover:text-primary-foreground transition-colors bg-transparent"
                      >
                        <a href={project.demo} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" />
                          <span className="text-xs sm:text-sm">Demo</span>
                        </a>
                      </Button>
                    ) : (
                      <Button variant="outline" size="sm" disabled className="flex-1 bg-transparent">
                        <ExternalLink className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" />
                        <span className="text-xs sm:text-sm">Demo</span>
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
