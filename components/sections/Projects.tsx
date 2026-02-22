"use client";

import React, { useRef, useState, useEffect } from "react";
import Image from "next/image";
import { motion, useMotionValue, useTransform } from "framer-motion";
import { Github, ExternalLink, ArrowRight } from "lucide-react";
import { SectionLabel, AnimatedText, GlassCard, ScrollReveal } from "@/components/ui";
import { projects } from "@/lib/constants";

// ─── Tag Pill ────────────────────────────────────────────────────────────────
function TagPill({ label }: { label: string }) {
    return (
        <span
      className= "px-3 py-1 rounded-full border border-[var(--glass-border)] bg-[var(--accent-subtle)] text-[#F59E0B] text-xs font-medium"
    style = {{ fontFamily: "var(--font-jetbrains-mono)" }
}
    >
    { label }
    </span>
  );
}

// ─── Project Links ────────────────────────────────────────────────────────────
function ProjectLinks({
    github,
    demo,
    size = "md",
}: {
    github: string;
    demo: string;
    size?: "sm" | "md";
}) {
    const [githubHovered, setGithubHovered] = useState(false);
    const [demoHovered, setDemoHovered] = useState(false);

    const textSize = size === "sm" ? "text-xs" : "text-sm";
    const iconSize = size === "sm" ? "w-3.5 h-3.5" : "w-4 h-4";

    return (
        <div className= "flex items-center gap-4" >
        <motion.a
        href={ github }
    target = "_blank"
    rel = "noopener noreferrer"
    className = {`flex items-center gap-1.5 ${textSize} font-medium text-slate-400 hover:text-white transition-colors duration-200`
}
onMouseEnter = {() => setGithubHovered(true)}
onMouseLeave = {() => setGithubHovered(false)}
      >
    <Github className={ iconSize } />
        View Code
    < motion.span animate = {{ x: githubHovered ? 4 : 0 }} transition = {{ duration: 0.2 }}>
        <ArrowRight className={ iconSize } />
            </motion.span>
            </motion.a>

            < motion.a
href = { demo }
target = "_blank"
rel = "noopener noreferrer"
className = {`flex items-center gap-1.5 ${textSize} font-medium text-slate-400 hover:text-[#F59E0B] transition-colors duration-200`}
onMouseEnter = {() => setDemoHovered(true)}
onMouseLeave = {() => setDemoHovered(false)}
      >
    <ExternalLink className={ iconSize } />
        Live Demo
    < motion.span animate = {{ x: demoHovered ? 4 : 0 }} transition = {{ duration: 0.2 }}>
        <ArrowRight className={ iconSize } />
            </motion.span>
            </motion.a>
            </div>
  );
}

// ─── 3D Tilt Hook ──────────────────────────────────────────────────────────────
function useTilt(disabled = false) {
    const cardRef = useRef<HTMLDivElement>(null);
    const x = useMotionValue(0);
    const y = useMotionValue(0);
    const rotateX = useTransform(y, [-0.5, 0.5], [6, -6]);
    const rotateY = useTransform(x, [-0.5, 0.5], [-6, 6]);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (disabled) return;
        const rect = cardRef.current?.getBoundingClientRect();
        if (!rect) return;
        x.set((e.clientX - rect.left) / rect.width - 0.5);
        y.set((e.clientY - rect.top) / rect.height - 0.5);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    return { cardRef, rotateX, rotateY, handleMouseMove, handleMouseLeave };
}

// ─── Featured Project Card ────────────────────────────────────────────────────
function FeaturedCard({ project }: { project: (typeof projects)[0] }) {
    const [isMobile, setIsMobile] = useState(false);
    const [imageHovered, setImageHovered] = useState(false);

    useEffect(() => {
        const check = () => setIsMobile(window.innerWidth < 768);
        check();
        window.addEventListener("resize", check);
        return () => window.removeEventListener("resize", check);
    }, []);

    const { cardRef, rotateX, rotateY, handleMouseMove, handleMouseLeave } = useTilt(isMobile);

    return (
        <ScrollReveal>
        <motion.div
        ref= { cardRef }
    onMouseMove = { handleMouseMove }
    onMouseLeave = { handleMouseLeave }
    style = { isMobile? { } : { rotateX, rotateY, transformPerspective: 800 }
}
whileHover = {{
    y: -4,
        boxShadow: "0 24px 60px rgba(245,158,11,0.12)",
            transition: { duration: 0.3 },
}}
className = "w-full"
    >
    <GlassCard className="rounded-2xl overflow-hidden border border-[var(--glass-border)] bg-[var(--bg-elevated)]/30 hover:border-[#F59E0B]/20 transition-colors duration-300" >
        <div className="flex flex-col lg:flex-row" >

            {/* Image Area — 55% */ }
            < div
className = "relative w-full lg:w-[55%] aspect-video overflow-hidden cursor-pointer"
onMouseEnter = {() => setImageHovered(true)}
onMouseLeave = {() => setImageHovered(false)}
            >
    {/* Placeholder gradient (shown when image fails / empty) */ }
    < div className = "absolute inset-0 bg-gradient-to-br from-[#13181F] via-[#1a2030] to-[#0d1117]" />

        <Image
                src={ project.image }
alt = { project.title }
fill
className = "object-cover object-center opacity-0 transition-opacity duration-500"
onLoad = {(e) => (e.currentTarget as HTMLImageElement).classList.remove("opacity-0")}
              />

{/* Featured Badge */ }
<div className="absolute top-4 left-4 z-10" >
    <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#F59E0B]/30 bg-black/60 backdrop-blur-sm text-[#F59E0B] text-xs font-semibold tracking-wide" >
                  ✦ Featured Project
    </span>
    </div>

{/* Hover Overlay */ }
<motion.div
                className="absolute inset-0 bg-black/70 flex items-center justify-center z-10"
initial = {{ opacity: 0 }}
animate = {{ opacity: imageHovered ? 1 : 0 }}
transition = {{ duration: 0.25 }}
              >
    <motion.a
                  href={ project.demo }
target = "_blank"
rel = "noopener noreferrer"
className = "flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#F59E0B] text-black font-semibold text-sm shadow-lg"
initial = {{ scale: 0.85, opacity: 0 }}
animate = {{ scale: imageHovered ? 1 : 0.85, opacity: imageHovered ? 1 : 0 }}
transition = {{ duration: 0.2, delay: imageHovered ? 0.05 : 0 }}
                >
    Live Preview < ArrowRight className = "w-4 h-4" />
        </motion.a>
        </motion.div>
        </div>

{/* Content Area — 45% */ }
<div className="flex flex-col justify-center p-8 lg:w-[45%]" >
    {/* Tags */ }
    < div className = "flex flex-wrap gap-2 mb-5" >
    {
        project.tags.map((tag) => (
            <TagPill key= { tag } label = { tag } />
                ))
    }
        </div>

{/* Title */ }
<h3
                className="text-[1.75rem] font-bold text-white leading-tight mb-3"
style = {{ fontFamily: "var(--font-dm-sans)" }}
              >
    { project.title }
    </h3>

{/* Description */ }
<p className="text-slate-400 leading-relaxed mb-8 text-base" >
    { project.description }
    </p>

{/* Links */ }
<ProjectLinks github={ project.github } demo = { project.demo } />
    </div>

    </div>
    </GlassCard>
    </motion.div>
    </ScrollReveal>
  );
}

// ─── Regular Project Card ────────────────────────────────────────────────────
function ProjectCard({
    project,
    delay,
}: {
    project: (typeof projects)[0];
    delay: number;
}) {
    const [isMobile, setIsMobile] = useState(false);
    const [imageHovered, setImageHovered] = useState(false);

    useEffect(() => {
        const check = () => setIsMobile(window.innerWidth < 768);
        check();
        window.addEventListener("resize", check);
        return () => window.removeEventListener("resize", check);
    }, []);

    const { cardRef, rotateX, rotateY, handleMouseMove, handleMouseLeave } = useTilt(isMobile);

    return (
        <motion.div
      initial= {{ opacity: 0, y: 40 }
}
whileInView = {{ opacity: 1, y: 0 }}
viewport = {{ once: true, margin: "-50px" }}
transition = {{ duration: 0.6, delay }}
    >
    <motion.div
        ref={ cardRef }
onMouseMove = { handleMouseMove }
onMouseLeave = { handleMouseLeave }
style = { isMobile? { } : { rotateX, rotateY, transformPerspective: 800 }}
whileHover = {{
    y: -4,
        boxShadow: "0 24px 60px rgba(245,158,11,0.10)",
            transition: { duration: 0.3 },
}}
className = "h-full"
    >
    <GlassCard className="h-full flex flex-col rounded-2xl overflow-hidden border border-[var(--glass-border)] bg-[var(--bg-elevated)]/30 hover:border-[#F59E0B]/20 transition-colors duration-300" >

        {/* Image */ }
        < div
className = "relative w-full aspect-video overflow-hidden cursor-pointer"
onMouseEnter = {() => setImageHovered(true)}
onMouseLeave = {() => setImageHovered(false)}
          >
    <div className="absolute inset-0 bg-gradient-to-br from-[#13181F] via-[#1a2030] to-[#0d1117]" />

        <Image
              src={ project.image }
alt = { project.title }
fill
className = "object-cover object-center opacity-0 transition-opacity duration-500"
onLoad = {(e) => (e.currentTarget as HTMLImageElement).classList.remove("opacity-0")}
            />

{/* Hover Overlay */ }
<motion.div
              className="absolute inset-0 bg-black/70 flex items-center justify-center z-10"
initial = {{ opacity: 0 }}
animate = {{ opacity: imageHovered ? 1 : 0 }}
transition = {{ duration: 0.25 }}
            >
    <motion.a
                href={ project.demo }
target = "_blank"
rel = "noopener noreferrer"
className = "flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#F59E0B] text-black font-semibold text-sm shadow-md"
initial = {{ scale: 0.85, opacity: 0 }}
animate = {{ scale: imageHovered ? 1 : 0.85, opacity: imageHovered ? 1 : 0 }}
transition = {{ duration: 0.2, delay: imageHovered ? 0.05 : 0 }}
              >
    View < ArrowRight className = "w-3.5 h-3.5" />
        </motion.a>
        </motion.div>
        </div>

{/* Content */ }
<div className="flex flex-col flex-1 p-6" >
    {/* Tags */ }
    < div className = "flex flex-wrap gap-1.5 mb-4" >
    {
        project.tags.map((tag) => (
            <TagPill key= { tag } label = { tag } />
              ))
    }
        </div>

{/* Title */ }
<h3
              className="text-[1.125rem] font-semibold text-white mb-2"
style = {{ fontFamily: "var(--font-dm-sans)" }}
            >
    { project.title }
    </h3>

{/* Description — 2-line clamp */ }
<p className="text-slate-400 text-sm leading-relaxed mb-5 line-clamp-2 flex-1" >
    { project.description }
    </p>

{/* Links */ }
<ProjectLinks github={ project.github } demo = { project.demo } size = "sm" />
    </div>

    </GlassCard>
    </motion.div>
    </motion.div>
  );
}

// ─── Projects Section ─────────────────────────────────────────────────────────
export function Projects() {
    const featured = projects.find((p) => p.featured);
    const rest = projects.filter((p) => !p.featured);
    const [ctaHovered, setCtaHovered] = useState(false);

    return (
        <section
      id= "projects"
    className = "relative py-32 px-6 md:px-12 lg:px-24 bg-[var(--bg-surface)] overflow-hidden"
        >
        {/* Ambient Section Number */ }
        < div
    className = "absolute bottom-0 right-0 text-[20vw] font-black text-white opacity-[0.02] select-none pointer-events-none leading-none translate-y-[15%] translate-x-[5%]"
    style = {{ fontFamily: "var(--font-jetbrains-mono)" }
}
      >
        02
    </div>

    < div className = "w-full max-w-7xl mx-auto relative z-10" >

        {/* Header */ }
        < ScrollReveal >
        <div className="flex flex-col items-center text-center mb-16" >
            <SectionLabel className="mb-6 mx-auto" > My Work </SectionLabel>
                < h2
className = "text-[clamp(2rem,4vw,3.5rem)] font-bold text-white leading-[1.1] mb-6 flex flex-col items-center"
style = {{ fontFamily: "var(--font-dm-sans)" }}
            >
    <AnimatedText text="Projects That" delay = { 0.1} />
        <div
                className="mt-1 text-[#F59E0B] italic font-normal tracking-wide"
style = {{ fontFamily: "var(--font-instrument)" }}
              >
    <AnimatedText text="Deliver Results" delay = { 0.3} />
        </div>
        </h2>
        < p className = "text-slate-400 text-base md:text-lg max-w-xl mx-auto leading-relaxed" >
            A selection of production - ready work built with modern tech stacks.
            </p>
                </div>
                </ScrollReveal>

{/* Featured Card */ }
{
    featured && (
        <div className="mb-8" >
            <FeaturedCard project={ featured } />
                </div>
        )
}

{/* Regular Cards Grid */ }
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-14" >
{
    rest.map((project, idx) => (
        <ProjectCard
              key= { project.id }
              project = { project }
              delay = { 0.1 + idx * 0.1 }
        />
          ))
}
    </div>

{/* View All CTA */ }
<ScrollReveal>
    <div className="flex justify-center" >
        <motion.a
              href="https://github.com"
target = "_blank"
rel = "noopener noreferrer"
className = "group inline-flex items-center gap-2.5 px-8 py-3.5 rounded-xl border border-[#F59E0B]/30 text-[#F59E0B] font-medium text-sm hover:bg-[#F59E0B]/8 hover:border-[#F59E0B]/60 transition-all duration-300"
style = {{ fontFamily: "var(--font-dm-sans)" }}
onMouseEnter = {() => setCtaHovered(true)}
onMouseLeave = {() => setCtaHovered(false)}
            >
    View All Projects on GitHub
        < motion.span animate = {{ x: ctaHovered ? 5 : 0 }} transition = {{ duration: 0.2 }}>
            <ArrowRight className="w-4 h-4" />
                </motion.span>
                </motion.a>
                </div>
                </ScrollReveal>

                </div>
                </section>
  );
}
