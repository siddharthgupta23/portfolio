"use client";

import { Section } from "@/components/ui/Section";
import { motion } from "framer-motion";

export function About() {
  return (
    <Section id="about" className="bg-card/50">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-3xl font-bold mb-6 md:mb-8 text-center">About Me</h2>

        <div className="max-w-4xl mx-auto space-y-8 md:space-y-12">
          {/* Bio */}
          <div className="text-muted-foreground text-base md:text-lg leading-relaxed text-center px-4 md:px-0">
            <p>
              I am a motivated and detail-oriented Computer Science graduate,
              currently pursuing my Master&apos;s degree. I have a strong
              foundation in software development, aiming to contribute technical
              expertise and grow in a professional environment.
            </p>
          </div>

          {/* Education */}
          <div className="space-y-4">
            <h3 className="text-2xl font-semibold text-primary mb-4 px-2 md:px-0">
              Education
            </h3>
            
            {/* Desktop Table */}
            <div className="hidden md:block overflow-x-auto rounded-lg border border-border bg-card">
              <table className="w-full text-sm text-left">
                <thead className="text-xs uppercase bg-muted text-muted-foreground">
                  <tr>
                    <th className="px-6 py-3">Degree</th>
                    <th className="px-6 py-3">Institution</th>
                    <th className="px-6 py-3">University</th>
                    <th className="px-6 py-3">Year</th>
                    <th className="px-6 py-3">CGPA</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  <tr className="hover:bg-muted/50 transition-colors">
                    <td className="px-6 py-4 font-medium text-foreground">
                      MCA
                    </td>
                    <td className="px-6 py-4">
                      Jagan Institute of Management Studies
                    </td>
                    <td className="px-6 py-4">GGSIPU</td>
                    <td className="px-6 py-4">2025–2027</td>
                    <td className="px-6 py-4 text-primary font-semibold">
                      9.08/10
                    </td>
                  </tr>
                  <tr className="hover:bg-muted/50 transition-colors">
                    <td className="px-6 py-4 font-medium text-foreground">
                      BCA
                    </td>
                    <td className="px-6 py-4">
                      Vivekananda Institute of Professional Studies
                    </td>
                    <td className="px-6 py-4">GGSIPU</td>
                    <td className="px-6 py-4">2025</td>
                    <td className="px-6 py-4 text-primary font-semibold">
                      9.14/10
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Mobile Stack layout */}
            <div className="md:hidden space-y-4 px-2">
              <div className="p-5 rounded-lg border border-border bg-card shadow-sm">
                <div className="flex justify-between items-start mb-3">
                  <h4 className="font-bold text-foreground text-lg">MCA</h4>
                  <span className="inline-flex items-center rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-semibold text-primary">9.08/10</span>
                </div>
                <p className="text-sm font-medium text-foreground mb-2">Jagan Institute of Management Studies</p>
                <div className="flex justify-between text-xs text-muted-foreground pt-3 border-t border-border/50">
                  <span>GGSIPU</span>
                  <span>2025–2027</span>
                </div>
              </div>
              
              <div className="p-5 rounded-lg border border-border bg-card shadow-sm">
                <div className="flex justify-between items-start mb-3">
                  <h4 className="font-bold text-foreground text-lg">BCA</h4>
                  <span className="inline-flex items-center rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-semibold text-primary">9.14/10</span>
                </div>
                <p className="text-sm font-medium text-foreground mb-2">Vivekananda Institute of Professional Studies</p>
                <div className="flex justify-between text-xs text-muted-foreground pt-3 border-t border-border/50">
                  <span>GGSIPU</span>
                  <span>2025</span>
                </div>
              </div>
            </div>
          </div>

          {/* Certifications */}
          <div className="space-y-4">
            <h3 className="text-2xl font-semibold text-primary mb-4 px-2 md:px-0">
              Certifications & Achievements
            </h3>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 px-2 md:px-0">
              {[
                {
                  title: "Certificate in Data Structures",
                  issuer: "Educlentt",
                  date: "August 2023",
                },
                {
                  title: "OCI AI Foundations Associate",
                  issuer: "Oracle",
                  date: "October 2025",
                },
                {
                  title: "OCI Generative AI Professional",
                  issuer: "Oracle",
                  date: "October 2025",
                },
              ].map((cert, index) => (
                <li
                  key={index}
                  className="p-4 rounded-lg border border-border bg-card hover:border-primary/50 transition-colors"
                >
                  <p className="font-medium text-foreground">{cert.title}</p>
                  <p className="text-sm text-muted-foreground mt-1">
                    {cert.issuer} • {cert.date}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </motion.div>
    </Section>
  );
}
