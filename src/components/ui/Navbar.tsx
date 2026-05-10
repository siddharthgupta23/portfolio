"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60">
      <div className="container-custom flex h-16 items-center justify-between">
        <Link href="/" className="font-bold text-xl tracking-tight" onClick={closeMenu}>
          SG<span className="text-primary">.</span>
        </Link>
        
        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
          <Link href="#about" className="transition-colors hover:text-primary">About</Link>
          <Link href="#skills" className="transition-colors hover:text-primary">Skills</Link>
          <Link href="#projects" className="transition-colors hover:text-primary">Projects</Link>
          <Link href="#experience" className="transition-colors hover:text-primary">Experience</Link>
          <Link href="#contact" className="transition-colors hover:text-primary">Contact</Link>
        </nav>

        <div className="hidden md:flex items-center gap-4 text-sm font-medium">
          <a href="https://github.com/siddharthgupta23" target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
            GitHub
          </a>
          <a href="https://www.linkedin.com/in/siddharth-gupta-05a65225b" target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
            LinkedIn
          </a>
        </div>

        {/* Mobile Nav Toggle */}
        <button 
          className="md:hidden p-2 -mr-2 text-muted-foreground hover:text-foreground focus:outline-none"
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {isOpen && (
        <div className="md:hidden border-b border-border bg-background absolute top-[100%] left-0 w-full shadow-lg z-[9999] block">
          <nav className="flex flex-col container-custom text-base font-medium">
            <Link href="#about" onClick={closeMenu} className="block w-full px-4 py-3 border-b border-border/50 hover:text-primary transition-colors">About</Link>
            <Link href="#skills" onClick={closeMenu} className="block w-full px-4 py-3 border-b border-border/50 hover:text-primary transition-colors">Skills</Link>
            <Link href="#projects" onClick={closeMenu} className="block w-full px-4 py-3 border-b border-border/50 hover:text-primary transition-colors">Projects</Link>
            <Link href="#experience" onClick={closeMenu} className="block w-full px-4 py-3 border-b border-border/50 hover:text-primary transition-colors">Experience</Link>
            <Link href="#contact" onClick={closeMenu} className="block w-full px-4 py-3 border-b border-border/50 hover:text-primary transition-colors">Contact</Link>
            <div className="flex gap-6 px-4 py-6">
              <a href="https://github.com/siddharthgupta23" target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-primary transition-colors" onClick={closeMenu}>
                GitHub
              </a>
              <a href="https://www.linkedin.com/in/siddharth-gupta-05a65225b" target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-primary transition-colors" onClick={closeMenu}>
                LinkedIn
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
