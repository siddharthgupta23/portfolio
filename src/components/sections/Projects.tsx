"use client";

import { Section } from "@/components/ui/Section";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { motion } from "framer-motion";

const projectsData = [
  {
    title: "Online MCQ Technical Test System",
    stack: ["MongoDB", "Express.js", "React.js", "Node.js"],
    description:
      "Full stack technical test system with JWT auth, role-based access, quiz management, and automated results.",
    github: "https://github.com/siddharthgupta23/online-MCQ-technical-test-system",
  },
  {
    title: "MindCare AI",
    stack: ["AI", "React.js", "Node.js", "Express.js", "MongoDB"],
    description:
      "AI-driven platform for mental health with real-time user interaction, modular architecture, and API integration.",
    github: "https://github.com/siddharthgupta23/MindCare-AI",
  },
  {
    title: "Placement & Internship Management System",
    stack: ["MongoDB", "Express.js", "React.js", "Node.js", "REST API"],
    description:
      "MERN stack portal with role-based auth, dynamic dashboards, and internship tracking.",
    github: "https://placement-and-internship-project-os.vercel.app/",
  },
  {
    title: "Food Delivery Platform",
    stack: ["MongoDB", "Express.js", "React.js", "Node.js"],
    description:
      "Web app enabling users to browse restaurants, order food, and track orders in real-time.",
    github: "https://github.com/siddharthgupta23/food-platform",
  },
  {
    title: "Online Book Selling System",
    stack: ["MongoDB", "Express.js", "React.js", "Node.js"],
    description:
      "Fully functional e-commerce platform for book sales with cart management and payment integration.",
    github: "https://github.com/siddharthgupta23/book-Store-Project",
  },
  {
    title: "Ecommerce Website",
    stack: ["MongoDB", "Express.js", "React.js", "Node.js"],
    description:
      "Scalable e-commerce platform with admin/user interfaces, product filters, and order tracking.",
    github: "https://github.com/siddharthgupta23/ecommerce-websiteeee",
  },
];

export function Projects() {
  return (
    <Section id="projects" className="bg-card/50">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-3xl font-bold mb-12 text-center">Projects</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto">
          {projectsData.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.3 }}
              className="p-6 rounded-xl border border-border bg-card hover:border-primary/50 transition-colors flex flex-col h-full group"
            >
              <h3 className="text-xl font-semibold text-foreground mb-3 group-hover:text-primary transition-colors">
                {project.title}
              </h3>
              <div className="flex flex-wrap gap-2 mb-4">
                {project.stack.map((tech, idx) => (
                  <Badge key={idx}>{tech}</Badge>
                ))}
              </div>
              <p className="text-muted-foreground text-sm line-clamp-2 mb-6 grow">
                {project.description}
              </p>
              <Button asChild variant="outline" className="w-fit" size="sm">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="mr-2 font-serif font-bold">gh</span>
                  GitHub Repository
                </a>
              </Button>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </Section>
  );
}
