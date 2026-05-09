"use client";

import { Section } from "@/components/ui/Section";
import { motion } from "framer-motion";
import { BookOpen } from "lucide-react";

export function Research() {
  return (
    <Section id="research" className="bg-card/50">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-3xl font-bold mb-12 text-center">Research</h2>

        <div className="max-w-2xl mx-auto">
          <div className="p-8 rounded-2xl border border-primary/20 bg-linear-to-b from-card to-background relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <BookOpen className="w-24 h-24 text-primary" />
            </div>

            <div className="relative z-10">
              <h3 className="text-2xl font-bold text-foreground mb-4">
                Data Mining Applications and Trends
              </h3>
              <div className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-sm font-semibold text-primary mb-6">
                Published In: BCIIT Conference, March 2024
              </div>
              <p className="text-muted-foreground leading-relaxed">
                Explored the role of data mining techniques across multiple
                domains (healthcare, finance, e-commerce, education, etc.) and
                analyzed emerging trends such as big data analytics, artificial
                intelligence integration, and automated knowledge discovery.
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </Section>
  );
}
