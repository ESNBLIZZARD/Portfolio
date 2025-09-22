"use client"

import { Button } from "@/components/ui/button"
import { Github, Linkedin, Heart, Mails } from "lucide-react"

export function Footer() {
  const currentYear = new Date().getFullYear()

  const socialLinks = [
    {
      icon: Github,
      href: "https://github.com/ESNBLIZZARD",
      label: "GitHub",
    },
    {
      icon: Linkedin,
      href: "https://linkedin.com/in/jugantarchakraborty",
      label: "LinkedIn",
    },
    {
      icon: Mails,
      href: "https://mail.google.com/mail/?view=cm&fs=1&to=jugantarchakraborty@gmail.com", 
      label: "Email",
    },
  ]

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <footer className="bg-muted/50 border-t">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col items-center space-y-6">
          {/* Logo/Name */}
          <button
            onClick={scrollToTop}
            className="text-2xl font-bold text-primary hover:text-primary/80 transition-colors"
          >
            Jugantar Chakraborty
          </button>

          {/* Social Links */}
          <div className="flex gap-4">
            {socialLinks.map((social, index) => (
              <Button key={index} variant="ghost" size="icon" asChild className="hover:text-primary">
                <a href={social.href} target="_blank" rel="noopener noreferrer" aria-label={social.label}>
                  <social.icon className="h-5 w-5" />
                </a>
              </Button>
            ))}
          </div>

          {/* Copyright */}
          <div className="text-center text-sm text-muted-foreground">
            <p className="flex items-center justify-center gap-1">
              © {currentYear} Jugantar Chakraborty.
               {/* Made with
              <Heart className="h-4 w-4 text-red-500 fill-current" />
              using Next.js & Tailwind CSS */}
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
