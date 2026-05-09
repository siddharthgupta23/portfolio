"use client";

import { Section } from "@/components/ui/Section";
import { motion } from "framer-motion";

const experiences = [
  {
    role: "Campus Ambassador",
    company: "E-CELL IIT Bombay",
    duration: "Aug 2024 - Dec 2024",
    description:
      "Strengthened communication and organisational skills by coordinating entrepreneurship-focused workshops and events.",
  },
  {
    role: "Machine Learning Intern",
    company: "IBM",
    duration: "Oct 2024 - Nov 2024",
    description:
      "Implemented machine learning algorithms (linear regression, decision trees, k-means) using scikit-learn for classification tasks. Applied data preprocessing techniques.",
  },
  {
    role: "Frontend Web Development Intern",
    company: "IBM",
    duration: "Jun 2024 - Aug 2024",
    description:
      "Developed interactive and responsive web pages using HTML5, CSS3, and JavaScript, ensuring cross-browser compatibility and optimized performance.",
  },
  {
    role: "JavaScript Intern",
    company: "Mega Softel Pvt. Ltd",
    duration: "Jun 2024 - Aug 2024",
    description:
      "Assisted in developing web applications using React & Node.js. Gained hands-on experience in version control using GitHub.",
  },
];

export function Experience() {
  return (
    <Section id="experience">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-3xl font-bold mb-12 text-center">Experience</h2>

        <div className="max-w-3xl mx-auto relative border-l border-border pl-6 ml-4 md:ml-auto">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.4 }}
              className="mb-10 relative"
            >
              {/* Timeline dot */}
              <div className="absolute left-[-31px] top-1.5 h-3 w-3 rounded-full bg-primary ring-4 ring-background" />

              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between mb-2 gap-1 sm:gap-4">
                <h3 className="text-xl font-bold text-foreground">
                  {exp.role}
                </h3>
                <span className="text-sm font-medium text-primary shrink-0">
                  {exp.duration}
                </span>
              </div>
              <h4 className="text-md font-medium text-muted-foreground mb-3">
                {exp.company}
              </h4>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {exp.description}
              </p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </Section>
  );
}
