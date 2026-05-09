import dynamic from "next/dynamic";

// Dynamically import sections for code splitting and better performance
const Hero = dynamic(() => import("@/components/sections/Hero").then(mod => mod.Hero));
const About = dynamic(() => import("@/components/sections/About").then(mod => mod.About));
const Skills = dynamic(() => import("@/components/sections/Skills").then(mod => mod.Skills));
const Projects = dynamic(() => import("@/components/sections/Projects").then(mod => mod.Projects));
const Experience = dynamic(() => import("@/components/sections/Experience").then(mod => mod.Experience));
const Research = dynamic(() => import("@/components/sections/Research").then(mod => mod.Research));
const Contact = dynamic(() => import("@/components/sections/Contact").then(mod => mod.Contact));

export default function Home() {
  return (
    <div className="flex flex-col w-full">
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Research />
      <Contact />
    </div>
  );
}
