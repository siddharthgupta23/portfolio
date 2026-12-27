"use client";

import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { motion } from "framer-motion";
import { Download, Mail } from "lucide-react";

export function Hero() {
  return (
    <Section
      id="home"
      className="relative min-h-[90vh] flex flex-col items-center justify-center text-center overflow-hidden"
    >
      {/* CSS-only subtle animated background for mobile */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,var(--tw-gradient-stops))] from-primary/20 via-background to-background" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="space-y-6"
      >
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
          Hi, I&apos;m <span className="text-primary">Siddharth Gupta</span>
        </h1>
        <h2 className="text-xl md:text-2xl text-muted-foreground font-medium max-w-2xl mx-auto">
          Full-Stack Developer | MERN | React Native | ML
        </h2>
        <p className="max-w-xl mx-auto text-muted-foreground">
          Motivated and detail-oriented Computer Science graduate, pursuing
          post-graduation with a strong foundation in software development.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <Button asChild size="lg">
            <a href="https://drive.google.com/file/d/1LF69WFhlfeotptn5TIwWK_4oxNakRn3y/view?usp=sharing" download>
              <Download className="mr-2 h-4 w-4" />
              Download Resume
            </a>
          </Button>
          <Button asChild variant="outline" size="lg">
            <a href="#contact">
              <Mail className="mr-2 h-4 w-4" />
              Contact Me
            </a>
          </Button>
        </div>
      </motion.div>
    </Section>
  );
}
