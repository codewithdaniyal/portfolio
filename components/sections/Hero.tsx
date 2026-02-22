"use client";

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Github, Linkedin } from 'lucide-react';
import {
    SectionLabel,
    AnimatedText,
    MagneticButton,
    GlowOrb,
    GlassCard
} from '@/components/ui';
import { fadeIn, slideUp, easeCurve } from '@/lib/animations';

export function Hero() {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 100);
        };
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
        e.preventDefault();
        const target = document.getElementById(targetId.substring(1));
        if (target) {
            window.scrollTo({
                top: target.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    };

    return (
        <section 
      id= "hero"
    className = "relative min-h-[100svh] w-full overflow-hidden flex items-center pt-24 pb-12 px-6 md:px-12 lg:px-24"
        >
        {/* Background Layer */ }
        < div className = "absolute inset-0 z-0 pointer-events-none" >
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(248,250,252,0.15)_1px,transparent_1px)] bg-[length:24px_24px] opacity-4" />
                <GlowOrb color="amber" size = { 500} opacity = { 0.10} className = "top-[-10%] right-[-10%]" />
                    <GlowOrb color="blue" size = { 700} opacity = { 0.06} className = "bottom-[-20%] left-[-10%]" />
                        </div>

                        < div className = "w-full max-w-7xl mx-auto z-10 grid grid-cols-1 lg:grid-cols-[55%_45%] gap-12 lg:gap-8 items-center" >

                            {/* Left Column - Content */ }
                            < div className = "flex flex-col items-center lg:items-start text-center lg:text-left" >

                                <motion.div
            initial={ { opacity: 0, y: 20 } }
    animate = {{ opacity: 1, y: 0 }
}
transition = {{ delay: 0.4, duration: 0.8, ease: easeCurve }}
          >
    <SectionLabel className="mb-6" >
        Available for Projects · 2026
            </SectionLabel>
            </motion.div>

{/* Animated Headline */ }
<h1 className="text-[clamp(3rem,6vw,5.5rem)] font-bold leading-[1.1] tracking-tight text-[#F8FAFC] mb-6 flex flex-col whitespace-nowrap" >
    <AnimatedText text="Building Web Apps" delay = { 0.5} />
        <AnimatedText text="That Actually" delay = { 0.7} />
            <div className="flex flex-wrap justify-center lg:justify-start" >
                <AnimatedText text="Work." delay = { 0.9} className = "text-[#F59E0B] drop-shadow-lg" />
                    </div>
                    </h1>

{/* Subtitle */ }
<motion.p
            variants={ fadeIn(1.3) }
initial = "initial"
animate = "animate"
className = "text-[#94A3B8] text-base md:text-lg leading-relaxed max-w-[480px] mb-10"
    >
    I build fully functional, production - ready websites and web apps for businesses across various industries.Using modern technologies and AI - assisted workflows, I deliver fast, reliable, and high - quality solutions.
          </motion.p>

{/* CTA Buttons */ }
<motion.div
            variants={ slideUp(1.5) }
initial = "initial"
animate = "animate"
className = "flex flex-col sm:flex-row items-center gap-4 mb-12"
    >
    <MagneticButton className="w-full sm:w-auto" >
        <a 
                href="#projects"
onClick = {(e) => handleScrollTo(e, '#projects')}
className = "inline-block w-full sm:w-auto bg-[#F59E0B] text-black font-medium px-8 py-4 rounded-xl shadow-[0_0_20px_rgba(245,158,11,0.3)] hover:scale-[1.03] hover:brightness-110 transition-all duration-300"
    >
    View My Work
        </a>
        </MagneticButton>

        < MagneticButton className = "w-full sm:w-auto" >
            <a 
                href="#contact"
onClick = {(e) => handleScrollTo(e, '#contact')}
className = "inline-block w-full sm:w-auto border border-[#F59E0B]/40 text-[#F59E0B] font-medium px-8 py-4 rounded-xl hover:bg-[#F59E0B]/10 transition-colors duration-300"
    >
    Let's Talk
        </a>
        </MagneticButton>
        </motion.div>

{/* Social Row */ }
<motion.div
            initial={ { opacity: 0 } }
animate = {{ opacity: 1 }}
transition = {{ delay: 1.7, duration: 0.8, ease: easeCurve }}
className = "w-full flex-col self-stretch opacity-80"
    >
    {/* Divider Line */ }
    < motion.div
className = "h-[1px] bg-gradient-to-r from-[#F59E0B]/30 to-transparent w-full mb-6"
initial = {{ scaleX: 0, opacity: 0 }}
animate = {{ scaleX: 1, opacity: 1 }}
transition = {{ delay: 1.8, duration: 0.6, ease: easeCurve }}
style = {{ transformOrigin: "left" }}
            />

    < motion.div
className = "flex items-center justify-center lg:justify-start gap-4"
initial = {{ opacity: 0, y: 10 }}
animate = {{ opacity: 1, y: 0 }}
transition = {{ delay: 1.9, duration: 0.6, ease: easeCurve }}
            >
    <a 
      href="https://github.com"
target = "_blank"
rel = "noopener noreferrer"
aria-label="GitHub Profile"
className = "text-slate-400 hover:text-white transition-colors"
    >
    <Github size={ 24 } />
        </a>
        < a
href = "https://linkedin.com"
target = "_blank"
rel = "noopener noreferrer"
aria-label="LinkedIn Profile"
className = "text-slate-400 hover:text-white transition-colors"
    >
    <Linkedin size={ 24 } />
        </a>

        < div className = "w-[1px] h-[16px] bg-slate-700 mx-2" />

            <span className="text-sm text-slate-500 font-medium" >
                Open to opportunities
                    </span>
                    </motion.div>
                    </motion.div>
                    </div>

{/* Right Column - Image Composition */ }
<motion.div 
          className="relative w-full max-w-[420px] mx-auto mt-12 lg:mt-0"
initial = {{ opacity: 0, scale: 0.95 }}
animate = {{ opacity: 1, scale: 1 }}
transition = {{ delay: 0.6, duration: 1, ease: easeCurve }}
        >
    {/* Main Photo Frame */ }
    < div
className = "relative aspect-[4/5] w-full rounded-2xl overflow-hidden border border-[#F59E0B]/30 shadow-[0_40px_80px_rgba(0,0,0,0.4)] bg-[#13181F]"
style = {{ transform: 'rotate(-1.5deg)' }}
          >
    {/* Using a placeholder gradient for image since public/images/avatar.jpg is currently empty */ }
    < div className = "absolute inset-0 bg-gradient-to-br from-slate-800 to-slate-900" />

        {/* Next.js Image component layout=fill */ }
        < Image
src = "/images/avatar.jpg"
alt = "Daniyal Ahmed"
fill
priority
className = "object-cover object-top opacity-0 transition-opacity duration-500"
onLoadingComplete = {(img) => img.classList.remove('opacity-0')}
            />

{/* Bottom Gradient Overlay */ }
<div className="absolute inset-0 bg-gradient-to-t from-[#080A0F]/90 via-[#080A0F]/20 to-transparent pointer-events-none" />
    </div>

{/* Floating Badge 1 (Bottom Left) */ }
<motion.div
            className="absolute -bottom-4 -left-6 z-20"
animate = {{ y: [-6, 6, -6] }}
transition = {{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          >
    <GlassCard className="px-4 py-3 shadow-xl border border-white/10" >
        <p className="text-sm font-medium text-white tracking-wide" style = {{ fontFamily: 'var(--font-jetbrains-mono)' }}>
                💼 3 + Years Experience
    </p>
    </GlassCard>
    </motion.div>

{/* Floating Badge 2 (Top Right) */ }
<motion.div
          className="absolute -top-4 -right-6 z-20"
animate = {{ y: [8, -8, 8] }}
transition = {{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        >
    <GlassCard className="px-4 py-3 shadow-xl border border-[#F59E0B]/20 bg-[#F59E0B]/5" >
        <p className="text-sm font-medium text-[#F59E0B] tracking-wide" style = {{ fontFamily: 'var(--font-jetbrains-mono)' }}>
              ✅ 15 + Projects
    </p>
    </GlassCard>
    </motion.div>
    </motion.div>
    </div>

{/* Scroll Indicator (Desktop Only) */ }
<AnimatePresence>
    {!scrolled && (
        <motion.div 
          className="hidden md:flex absolute bottom-8 left-1/2 -translate-x-1/2 flex-col items-center gap-3 z-20"
initial = {{ opacity: 0 }}
animate = {{ opacity: 1 }}
exit = {{ opacity: 0 }}
transition = {{ duration: 0.5, delay: 2 }}
        >
    <div className="w-[2px] h-[40px] bg-[#F59E0B]/40 relative overflow-hidden rounded-full" >
        <motion.div 
              className="absolute top-0 left-0 w-full h-[8px] bg-[#F59E0B] rounded-full"
animate = {{ top: ['0%', '100%'], opacity: [0, 1, 0] }}
transition = {{ duration: 1.5, repeat: Infinity, ease: "linear" }}
            />
    </div>
    < span
className = "text-xs text-slate-500 uppercase tracking-[0.3em]"
style = {{ fontFamily: 'var(--font-jetbrains-mono)' }}
          >
    scroll
    </span>
    </motion.div>
      )}
</AnimatePresence>
    </section>
  );
}
