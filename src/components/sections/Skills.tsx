"use client";

import { Section } from "@/components/ui/Section";
import { Badge } from "@/components/ui/Badge";
import { motion } from "framer-motion";

const skillsData = [
  {
    category: "Languages",
    skills: ["C", "C++", "Java", "Python", "JavaScript", "TypeScript"],
  },
  {
    category: "Web Technologies",
    skills: [
      "HTML",
      "CSS",
      "React",
      "Node.js",
      "Express.js",
      "Next.js",
      "PHP",
      "Tailwind CSS",
    ],
  },
  {
    category: "Mobile",
    skills: ["Flutter", "React Native", "Android (Java)"],
  },
  {
    category: "Databases",
    skills: ["MongoDB", "MySQL", "PostgreSQL", "Firebase"],
  },
  {
    category: "Tools & Others",
    skills: [
      "Git",
      "GitHub",
      "VS Code",
      "Postman",
      "Machine Learning",
      "Data Structures",
    ],
  },
];

export function Skills() {
  return (
    <Section id="skills">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-3xl font-bold mb-12 text-center">Technical Skills</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {skillsData.map((group, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.3 }}
              className="p-6 rounded-xl border border-border bg-card flex flex-col h-full hover:border-primary/50 transition-colors"
            >
              <h3 className="text-lg font-semibold text-primary mb-4">
                {group.category}
              </h3>
              <div className="flex flex-wrap gap-2 mt-auto">
                {group.skills.map((skill, skillIdx) => (
                  <Badge key={skillIdx}>{skill}</Badge>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </Section>
  );
}
