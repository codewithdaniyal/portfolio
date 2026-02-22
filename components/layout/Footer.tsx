"use client";

import React from "react";
import { motion } from "framer-motion";
import { Github, Linkedin, ArrowRight } from "lucide-react";

const navLinks = [
    { label: "About", href: "#about" },
    { label: "Projects", href: "#projects" },
    { label: "Services", href: "#services" },
    { label: "Contact", href: "#contact" },
];

export default function Footer() {
    return (
        <footer className= "relative bg-[var(--bg-base)] py-12 px-6 md:px-24 overflow-hidden" >
        {/* Animated top border — amber gradient */ }
        < motion.div
    initial = {{ scaleX: 0 }
}
whileInView = {{ scaleX: 1 }}
viewport = {{ once: true, margin: "-40px" }}
transition = {{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
className = "absolute top-0 left-0 right-0 h-[1px] origin-left"
style = {{
    background:
    "linear-gradient(to right, transparent, rgba(245,158,11,0.35), transparent)",
        }}
      />

    < div className = "w-full max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-6" >

        {/* Left — monogram + copyright */ }
        < motion.div
initial = {{ opacity: 0, y: 10 }}
whileInView = {{ opacity: 1, y: 0 }}
viewport = {{ once: true }}
transition = {{ duration: 0.5 }}
className = "flex flex-col gap-1.5"
    >
    <span
            className="text-[1.6rem] font-bold text-[#F59E0B] italic leading-none"
style = {{ fontFamily: "var(--font-instrument)" }}
          >
    DA
    </span>
    < p className = "text-sm text-slate-500 flex items-center gap-1" >
            & copy; 2026 Daniyal Ahmed.Built with Next.js & amp; { " " }
<span className="text-[#F59E0B]" >&#10084; </span>
    </p>
    </motion.div>

{/* Center — nav links (hidden on mobile) */ }
<motion.nav
          initial={ { opacity: 0, y: 10 } }
whileInView = {{ opacity: 1, y: 0 }}
viewport = {{ once: true }}
transition = {{ duration: 0.5, delay: 0.1 }}
className = "hidden md:flex items-center gap-6"
aria-label="Footer navigation"
    >
{
    navLinks.map((link) => (
        <a
              key= { link.label }
              href = { link.href }
              className = "text-sm text-slate-400 hover:text-[#F59E0B] transition-colors duration-200"
        >
        { link.label }
        </a>
    ))
}
    </motion.nav>

{/* Right — social icons + hire me */ }
<motion.div
          initial={ { opacity: 0, y: 10 } }
whileInView = {{ opacity: 1, y: 0 }}
viewport = {{ once: true }}
transition = {{ duration: 0.5, delay: 0.15 }}
className = "flex items-center gap-4"
    >
    <a
            href="https://github.com"
target = "_blank"
rel = "noopener noreferrer"
aria-label="GitHub"
className = "text-slate-500 hover:text-white transition-colors duration-200"
    >
    <Github className="w-5 h-5" />
        </a>
        < a
href = "https://linkedin.com"
target = "_blank"
rel = "noopener noreferrer"
aria-label="LinkedIn"
className = "text-slate-500 hover:text-white transition-colors duration-200"
    >
    <Linkedin className="w-5 h-5" />
        </a>
        < a
href = "#contact"
className = "flex items-center gap-1 text-sm font-medium text-[#F59E0B] hover:underline underline-offset-4 transition-all duration-200"
    >
    Hire Me < ArrowRight className = "w-3.5 h-3.5" />
        </a>
        </motion.div>

        </div>
        </footer>
  );
}

// Named export for barrel imports
export { Footer };
