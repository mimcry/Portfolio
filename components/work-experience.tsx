"use client"

import { motion } from "framer-motion"
import { Briefcase, Calendar, MapPin, ExternalLink } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

interface ExperienceItem {
  title: string
  company: string
  location: string
  period: string
  description: string[]
  skills: string[]
  projectLink?: string
  linkLabel?: string
}

export default function WorkExperience() {
  // Newest first; kept in step with the CV in public/salongautam.pdf.
  const experiences: ExperienceItem[] = [
    {
      title: "Full-Stack Developer (AI & Automation)",
      company: "Life Science AI",
      location: "Remote · Part-time",
      period: "Jan 2026 - Present",
      description: [
        "Build AI agents that automate business operations, including a research assistant, a healthcare note-taking agent, and finance and executive reporting dashboards",
        "Design n8n workflows that connect AI models to business tools and remove repetitive manual work",
        "Develop Django backends with multi-tenant data separation, security reviews, monitoring and documented deployment and rollback",
      ],
      skills: ["AI Agents", "n8n", "Django", "Python", "LLMs", "Workflow Automation", "API Integration"],
      projectLink: "https://life-science-ai-self.vercel.app/",
      linkLabel: "Life Science AI",
    },
    {
      title: "Lead Software Engineer",
      company: "Neatly",
      location: "USA · Hybrid",
      period: "Apr 2025 - Present",
      description: [
        "Lead engineering for a cleaning-operations platform for vacation rentals: job scheduling, calendar, inspections, photo verification and damage reports",
        "Built the web app in Next.js and the mobile app in React Native, with shared reusable components",
        "Added an in-app AI assistant and help knowledge base for cleaners and property managers",
        "Set up automated testing (unit, end-to-end and production smoke tests) to keep releases safe",
      ],
      skills: ["Next.js", "React Native", "TypeScript", "Tailwind CSS", "AI Assistant", "Playwright", "Vitest"],
      projectLink: "https://neatlyhost.com/",
      linkLabel: "Neatly",
    },
    {
      title: "Frontend Developer",
      company: "DMCLounge AI",
      location: "Remote · Part-time",
      period: "Jun 2025 - Aug 2026",
      description: [
        "Built and improved the frontend of an AI product with Next.js and Tailwind CSS",
        "Integrated APIs for dynamic data and real-time user interactions",
      ],
      skills: ["Next.js", "TypeScript", "Tailwind CSS", "React Query", "API Integration"],
      projectLink: "https://www.dmclounge.ai/",
      linkLabel: "DMCLounge AI",
    },
    {
      title: "React Native Developer",
      company: "Yaks Inc.",
      location: "Kathmandu, Nepal · Remote",
      period: "Jan 2024 - Apr 2025",
      description: [
        "Built a doctor appointment booking app in React Native with real-time booking, notifications and login",
        "Improved the UI of Achivee.com, an event-hosting platform, using Next.js server-side rendering for speed",
        "Worked with backend developers on API design and data flow",
      ],
      skills: ["React Native", "Next.js", "TypeScript", "Tailwind CSS", "REST APIs"],
    },
  ]

  return (
    <section id="experience" className="py-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
      >
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          Work <span className="text-[#00abf0]">Experience</span>
        </h2>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#00abf0] to-purple-500"></div>

          {/* Experience items */}
          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div
                  className={`flex flex-col md:flex-row items-center ${index % 2 === 0 ? "md:flex-row-reverse" : ""}`}
                >
                  {/* Timeline dot */}
                  <div className="absolute left-0 md:left-1/2 transform -translate-x-1/2 flex items-center justify-center">
                    <div className="w-4 h-4 rounded-full bg-[#00abf0] z-10"></div>
                  </div>

                  {/* Card */}
                  <div
                    className={`w-full md:w-[calc(50%-20px)] ${index % 2 === 0 ? "md:pl-0 md:pr-10" : "md:pl-10 md:pr-0"} pl-10`}
                  >
                    <Card className="bg-gray-900 border-gray-800 hover:border-[#00abf0] transition-all duration-300">
                      <CardContent className="p-6">
                        <h3 className="text-xl font-semibold text-white">{exp.title}</h3>
                        <div className="flex items-center mt-2 text-[#00abf0]">
                          <Briefcase className="h-4 w-4 mr-2" />
                          <span>{exp.company}</span>
                        </div>
                        <div className="flex flex-wrap gap-x-4 mt-2 text-gray-400 text-sm">
                          <div className="flex items-center">
                            <MapPin className="h-4 w-4 mr-1" />
                            <span>{exp.location}</span>
                          </div>
                          <div className="flex items-center">
                            <Calendar className="h-4 w-4 mr-1" />
                            <span>{exp.period}</span>
                          </div>
                        </div>
                        <div className="mt-4">
                          <ul className="list-disc pl-5 space-y-1 text-gray-300">
                            {exp.description.map((item, i) => (
                              <li key={i}>{item}</li>
                            ))}
                          </ul>
                        </div>
                        <div className="mt-4 flex flex-wrap gap-2">
                          {exp.skills.map((skill, i) => (
                            <span key={i} className="bg-gray-800 text-gray-300 px-2 py-1 rounded-full text-xs">
                              {skill}
                            </span>
                          ))}
                        </div>
                        {exp.projectLink && (
                          <div className="mt-4 flex flex-wrap gap-3">
                            <a
                              href={exp.projectLink}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-2 bg-[#00abf0] hover:bg-[#0090d0] text-white px-4 py-2 rounded-lg text-sm transition-colors"
                            >
                              <ExternalLink className="h-4 w-4" />
                              {exp.linkLabel ?? exp.company}
                            </a>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  )
}

