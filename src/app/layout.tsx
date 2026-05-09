import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import { Menu } from "lucide-react";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Siddharth Gupta | Portfolio",
  description: "Full-Stack Developer | MERN | React Native | ML",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} dark antialiased scroll-smooth`}>
      <body className="min-h-screen bg-background text-foreground flex flex-col font-sans">
        <header className="sticky top-0 z-50 w-full border-b border-border bg-background/80 backdrop-blur supports-backdrop-filter:bg-background/60">
          <div className="container-custom flex h-16 items-center justify-between">
            <Link href="/" className="font-bold text-xl tracking-tight">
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
            <button className="md:hidden p-2 -mr-2 text-muted-foreground hover:text-foreground">
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </header>
        <main className="flex-1">{children}</main>
        <footer className="border-t border-border py-8 text-center text-sm text-muted-foreground">
          <div className="container-custom">
            <p>© {new Date().getFullYear()} Siddharth Gupta. All rights reserved.</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
