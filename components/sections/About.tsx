"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { SectionLabel, AnimatedText, GlassCard, ScrollReveal } from "@/components/ui";

function useCounter(end: number, duration: number, inView: boolean) {
    const [count, setCount] = useState(0);

    useEffect(() => {
        if (!inView) return;

        let start = 0;
        const step = end / (duration / 16); // ~60fps

        const timer = setInterval(() => {
            start += step;
            if (start >= end) {
                setCount(end);
                clearInterval(timer);
            } else {
                setCount(Math.floor(start));
            }
        }, 16);

        return () => clearInterval(timer);
    }, [inView, end, duration]);

    return count;
}

const tags = [
    "React",
    "Next.js",
    "TypeScript",
    "Node.js",
    "TailwindCSS",
    "PostgreSQL",
    "MongoDB",
    "Prisma",
    "Docker",
    "REST APIs",
    "AI Integration",
    "Vercel",
];

function StatCard({
    value,
    suffix = "",
    label,
    subtext,
    delay = 0,
    className = "",
}: {
    value: number;
    suffix?: string;
    label: string;
    subtext: string;
    delay?: number;
    className?: string;
}) {
    const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.5 });
    const count = useCounter(value, 1500, inView);

    return (
        <motion.div
      initial= {{ opacity: 0, y: 30 }
}
whileInView = {{ opacity: 1, y: 0 }}
viewport = {{ once: true, margin: "-50px" }}
transition = {{ duration: 0.6, delay }}
ref = { ref }
className = {`h-full ${className}`}
    >
    <GlassCard
        hover
className = "h-full flex flex-col justify-center p-8 border border-[var(--glass-border)]"
    >
    <h3
          className="text-[3.5rem] font-bold text-[#F59E0B] leading-none mb-2"
style = {{ fontFamily: "var(--font-dm-sans)" }}
        >
    { count }
{ suffix }
</h3>
    < p className = "text-sm text-slate-400 font-medium mb-1" > { label } </p>
        < p
className = "text-xs text-slate-500"
style = {{ fontFamily: "var(--font-jetbrains-mono)" }}
        >
    { subtext }
    </p>
    </GlassCard>
    </motion.div>
  );
}

export function About() {
    return (
        <section
      id= "about"
    className = "relative py-32 px-6 md:px-12 lg:px-24 bg-[var(--bg-base)] overflow-hidden"
        >
        {/* Ambient Section Number */ }
        < div
    className = "absolute top-0 right-0 text-[20vw] font-black text-white opacity-[0.02] select-none pointer-events-none leading-none -translate-y-[15%] translate-x-[5%]"
    style = {{ fontFamily: "var(--font-jetbrains-mono)" }
}
      >
        01
    </div>

    < ScrollReveal className = "w-full max-w-7xl mx-auto relative z-10" >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24" >

            {/* Left Column */ }
            < motion.div
initial = {{ opacity: 0, x: -50 }}
whileInView = {{ opacity: 1, x: 0 }}
viewport = {{ once: true, margin: "-100px" }}
transition = {{ duration: 0.8, ease: "easeOut" }}
className = "flex flex-col items-start"
    >
    <SectionLabel className="mb-8" > About Me </SectionLabel>

        < h2
className = "text-[clamp(2rem,4vw,3.5rem)] font-bold text-white leading-[1.1] mb-8 flex flex-col items-start"
style = {{ fontFamily: "var(--font-dm-sans)" }}
            >
    <AnimatedText text="Crafting digital" delay = { 0.1} />
        <AnimatedText text="experiences" delay = { 0.3} className = "mt-1" />
            <div
                className="mt-1 text-[#F59E0B] italic font-normal tracking-wide"
style = {{ fontFamily: "var(--font-instrument)" }}
              >
    <AnimatedText text="with purpose." delay = { 0.5} />
        </div>
        </h2>

        < div className = "flex flex-col gap-6 text-[#94A3B8] text-base md:text-lg leading-relaxed mb-10" >
            <p>
            I'm Daniyal Ahmed, a Modern Web App Developer based in Pakistan. I
specialize in building fast, scalable, and beautiful web
                applications using the latest technologies and AI-assisted
workflows.
              </p>
    <p>
                My focus is delivering real value to clients — not just code.
                Every project I take on is treated as a product: designed for
                users, optimized for performance, and built to last.
              </p>
        </div>

        < div className = "w-full h-[1px] bg-[var(--glass-border)] mb-8" />

            <p
              className="text-slate-500 text-sm mb-6 uppercase tracking-wider"
style = {{ fontFamily: "var(--font-jetbrains-mono)" }}
            >
    What I bring to every project:
</p>

    < div className = "flex flex-wrap gap-2" >
    {
        tags.map((tag, i) => (
            <span
                  key= { i }
                  className = "px-4 py-1.5 rounded-full border border-[var(--glass-border)] bg-[var(--accent-subtle)] text-[#F59E0B] text-sm font-medium transition-all duration-200 hover:border-[#F59E0B]/40 hover:bg-[#F59E0B]/12 hover:scale-[1.03]"
                  style = {{ fontFamily: "var(--font-jetbrains-mono)" }}
        >
        { tag }
        </span>
              ))}
</div>
    </motion.div>

{/* Right Column */ }
<motion.div
            initial={ { opacity: 0, x: 50 } }
whileInView = {{ opacity: 1, x: 0 }}
viewport = {{ once: true, margin: "-100px" }}
transition = {{ duration: 0.8, ease: "easeOut" }}
className = "flex flex-col justify-center"
    >
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 h-full content-center" >
        <StatCard
                value={ 15 }
suffix = "+"
label = "Projects Delivered"
subtext = "Across various industries"
delay = { 0.1}
    />

    <StatCard
                value={ 3 }
suffix = "+"
label = "Years of Experience"
subtext = "Building modern web apps"
delay = { 0.2}
className = "sm:mt-12"
    />

    <StatCard
                value={ 100 }
suffix = "%"
label = "Client Satisfaction"
subtext = "On-time, on-budget delivery"
delay = { 0.3}
className = "sm:col-span-2"
    />
    </div>
    </motion.div>

    </div>
    </ScrollReveal>
    </section>
  );
}
