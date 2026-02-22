"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { Github, Linkedin, Menu, X } from 'lucide-react';
import { MagneticButton } from '@/components/ui';
import { cn } from '@/lib/utils';

const navLinks = [
    { name: 'Home', href: '#hero' },
    { name: 'About', href: '#about' },
    { name: 'Projects', href: '#projects' },
    { name: 'Services', href: '#services' },
    { name: 'Contact', href: '#contact' },
];

export function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [activeSection, setActiveSection] = useState('hero');

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 80);

            const sections = navLinks.map(link => link.href.substring(1));
            let current = '';

            // Simple offset-based scroll spy
            const scrollPosition = window.scrollY + 100; // Offset for navbar

            for (const section of sections) {
                const element = document.getElementById(section);
                if (element) {
                    const offsetTop = element.offsetTop;
                    const offsetHeight = element.offsetHeight;

                    if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
                        current = section;
                        break;
                    }
                }
            }

            if (current) {
                setActiveSection(current);
            }
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        // Trigger once on mount
        handleScroll();
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
        if (targetId.startsWith('#')) {
            e.preventDefault();
            const target = document.getElementById(targetId.substring(1));
            if (target) {
                const offsetPosition = target.offsetTop - 80;
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
                setIsMobileMenuOpen(false);
            } else {
                // Fallback if not on home page
                window.location.href = `/${targetId}`;
            }
        }
    };

    return (
        <>
        <motion.nav
        initial= {{ opacity: 0 }
}
animate = {{ opacity: 1 }}
transition = {{ duration: 0.5, delay: 0.1 }}
className = {
    cn(
          "fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-12 transition-all duration-350 ease-[cubic-bezier(0.22,1,0.36,1)]",
          "h-16 md:h-[72px]",
        isScrolled
            ? "bg-[rgba(8,10,15,0.8)] backdrop-blur-md border-b border-[rgba(248,250,252,0.06)]"
            : "bg-transparent border-b border-transparent"
    )
}
    >
    {/* Monogram */ }
    < Link
href = "#hero"
onClick = {(e) => handleScrollTo(e, '#hero')}
className = "text-[#F59E0B] text-2xl relative z-50 tracking-wider"
style = {{ fontFamily: 'var(--font-instrument)' }}
aria-label="Home"
    >
    DA
    </Link>

{/* Desktop Navigation */ }
<div className="hidden md:flex items-center gap-8" >
{
    navLinks.map((link, i) => {
        const isActive = activeSection === link.href.substring(1);
        return (
            <motion.div
                key= { link.name }
        initial = {{ opacity: 0, y: -10 }
    }
                animate = {{ opacity: 1, y: 0 }}
transition = {{ duration: 0.4, delay: 0.1 + i * 0.05 }}
              >
    <Link
                  href={ link.href }
onClick = {(e) => handleScrollTo(e, link.href)}
className = {
    cn(
                    "relative text-sm font-medium transition-colors duration-200 py-2",
        isActive? "text-[#F59E0B]" : "text-[#94A3B8] hover:text-white"
    )
}
    >
    { link.name }
    < motion.div
className = "absolute bottom-0 left-0 right-0 h-[2px] bg-[#F59E0B] origin-left"
initial = {{ scaleX: 0 }}
animate = {{ scaleX: isActive ? 1 : 0 }}
transition = {{ duration: 0.3 }}
                  />
{/* Hover underline */ }
<motion.div
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#F59E0B] origin-left"
initial = {{ scaleX: 0 }}
whileHover = {{ scaleX: 1 }}
transition = {{ duration: 0.3 }}
style = {{ opacity: isActive ? 0 : 1 }}
                  />
    </Link>
    </motion.div>
            );
          })}
</div>

{/* Desktop Social & CTA */ }
<div className="hidden md:flex items-center gap-4" >
    <motion.a 
          href="https://github.com"
target = "_blank"
rel = "noopener noreferrer"
aria-label="GitHub Profile"
className = "text-[#94A3B8] hover:text-white transition-colors p-2"
initial = {{ opacity: 0 }}
animate = {{ opacity: 1 }}
transition = {{ delay: 0.4 }}
        >
    <Github className="w-5 h-5" />
        </motion.a>
        < motion.a
href = "https://linkedin.com"
target = "_blank"
rel = "noopener noreferrer"
aria-label="LinkedIn Profile"
className = "text-[#94A3B8] hover:text-white transition-colors p-2"
initial = {{ opacity: 0 }}
animate = {{ opacity: 1 }}
transition = {{ delay: 0.45 }}
        >
    <Linkedin className="w-5 h-5" />
        </motion.a>

        < motion.div
initial = {{ opacity: 0 }}
animate = {{ opacity: 1 }}
transition = {{ delay: 0.5 }}
          >
    <MagneticButton 
              className="border border-[#F59E0B] text-amber-400 px-5 py-2 rounded-lg text-sm hover:bg-amber-500/10 hover:border-amber-400 hover:scale-[1.02] transition-all"
    >
    <a 
                href="#contact"
onClick = {(e) => {
    e.preventDefault();
    const target = document.getElementById('contact');
    if (target) {
        window.scrollTo({ top: target.offsetTop - 80, behavior: 'smooth' });
    }
}}
              >
    Hire Me
        </a>
        </MagneticButton>
        </motion.div>
        </div>

        < button
className = "md:hidden text-[#F8FAFC] p-2 relative z-50"
onClick = {() => setIsMobileMenuOpen(!isMobileMenuOpen)}
aria-label={ isMobileMenuOpen ? "Close menu" : "Open menu" }
        >
    { isMobileMenuOpen?<X className = "w-6 h-6" /> : <Menu className="w-6 h-6" />}
</button>
    </motion.nav>

{/* Mobile Menu Overlay */ }
<AnimatePresence>
    { isMobileMenuOpen && (
        <motion.div
            initial={ { opacity: 0 } }
animate = {{ opacity: 1 }}
exit = {{ opacity: 0, transition: { delay: 0.2 } }}
className = "fixed inset-0 z-40 bg-[#080A0F] flex flex-col justify-center px-8"
    >
    <div className="flex flex-col gap-8" >
    {
        navLinks.map((link, i) => (
            <motion.div
                  key= { link.name }
                  initial = {{ opacity: 0, x: -20 }}
animate = {{ opacity: 1, x: 0 }}
exit = {{ opacity: 0, x: -20 }}
transition = {{ delay: i * 0.1, duration: 0.4 }}
                >
    <Link
                    href={ link.href }
onClick = {(e) => handleScrollTo(e, link.href)}
className = {
    cn(
                      "text-4xl font-light",
        activeSection === link.href.substring(1) ? "text-[#F59E0B]" : "text-[#F8FAFC]"
                    )}
                  >
    { link.name }
    </Link>
    </motion.div>
              ))}

<motion.div 
                className="flex items-center gap-6 mt-8"
initial = {{ opacity: 0, y: 20 }}
animate = {{ opacity: 1, y: 0 }}
exit = {{ opacity: 0, y: 20 }}
transition = {{ delay: 0.5, duration: 0.4 }}
              >
    <a href="https://github.com" target = "_blank" rel = "noopener noreferrer" className = "text-[#94A3B8]" >
        <Github className="w-6 h-6" />
            </a>
            < a href = "https://linkedin.com" target = "_blank" rel = "noopener noreferrer" className = "text-[#94A3B8]" >
                <Linkedin className="w-6 h-6" />
                    </a>
                    < Link
href = "#contact"
onClick = {(e) => handleScrollTo(e, '#contact')}
className = "border border-[#F59E0B] text-amber-400 px-6 py-2 rounded-lg text-sm"
    >
    Hire Me
        </Link>
        </motion.div>
        </div>
        </motion.div>
        )}
</AnimatePresence>
    </>
  );
}
