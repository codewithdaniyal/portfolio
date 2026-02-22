"use client";

import React from "react";
import { motion } from "framer-motion";
import { SectionLabel, AnimatedText, ScrollReveal } from "@/components/ui";
import { techStack } from "@/lib/constants";

// ─── Category dot color ───────────────────────────────────────────────────────
function categoryColor(category: string): string {
    switch (category) {
        case "Frontend":
        case "Styling":
            return "#61DAFB";
        case "Framework":
        case "Backend":
            return "#ffffff";
        case "Database":
        case "ORM":
        case "Cache":
            return "#4DB33D";
        case "DevOps":
        case "Cloud":
        case "Deployment":
            return "#FF9900";
        case "Language":
            return "#3572A5";
        default:
            return "#F59E0B";
    }
}

// ─── Tech Pill ──────────────────────────────────────────────────────────────
function TechPill({ name, category }: { name: string; category: string }) {
    const dot = categoryColor(category);

    return (
        <div className= "inline-flex items-center gap-3 px-5 py-3 mx-3 rounded-xl border border-[var(--glass-border)] bg-[var(--glass-bg)] backdrop-blur-sm cursor-default select-none hover:border-[#F59E0B]/30 hover:bg-[#F59E0B]/5 transition-colors duration-200 shrink-0" >
        {/* Category dot */ }
        < span
    className = "block w-1.5 h-1.5 rounded-full shrink-0"
    style = {{ backgroundColor: dot }
}
      />
    < div className = "flex flex-col leading-none gap-0.5" >
        <span
          className="text-sm font-medium text-white whitespace-nowrap"
style = {{ fontFamily: "var(--font-dm-sans)" }}
        >
    { name }
    </span>
    < span
className = "text-[10px] text-slate-500 uppercase tracking-wider whitespace-nowrap"
style = {{ fontFamily: "var(--font-jetbrains-mono)" }}
        >
    { category }
    </span>
    </div>
    </div>
  );
}

// ─── Marquee Row ─────────────────────────────────────────────────────────────
function MarqueeRow({
    items,
    reverse = false,
}: {
    items: { name: string; category: string }[];
    reverse?: boolean;
}) {
    // Duplicate for seamless loop
    const doubled = [...items, ...items];

    return (
        <div className= "overflow-hidden marquee-container" >
        <div className={ `marquee-track ${reverse ? "marquee-track-reverse" : ""}` }>
        {
            doubled.map((item, i) => (
                <TechPill key= {`${item.name}-${i}`} name = { item.name } category = { item.category } />
        ))
}
</div>
    </div>
  );
}

// ─── TechStack Section ────────────────────────────────────────────────────────
export function TechStack() {
    return (
        <section
      id= "stack"
    className = "relative py-24 overflow-hidden bg-[var(--bg-surface)]"
        >
        {/* Header — has horizontal padding */ }
        < div className = "px-6 md:px-12 lg:px-24 mb-12" >
            <ScrollReveal>
            <div className="w-full max-w-7xl mx-auto" >
                <SectionLabel className="mb-5" > Tech Stack </SectionLabel>

                    < h2
    className = "text-[clamp(2rem,4vw,3.5rem)] font-bold text-white leading-[1.1] mb-4"
    style = {{ fontFamily: "var(--font-dm-sans)" }
}
            >
    <AnimatedText text="Tools I Work" delay = { 0.1} />
        <span
                className="block mt-1 text-[#F59E0B] italic font-normal tracking-wide"
style = {{ fontFamily: "var(--font-instrument)" }}
              >
    <AnimatedText text="With" delay = { 0.3} />
        </span>
        </h2>

        < p className = "text-slate-400 text-base md:text-lg leading-relaxed max-w-xl" >
            The technologies I use to build fast, scalable, modern products.
            </p>
                </div>
                </ScrollReveal>
                </div>

{/* Marquee Rows — full width, no padding */ }
<motion.div
        initial={ { opacity: 0 } }
whileInView = {{ opacity: 1 }}
viewport = {{ once: true, margin: "-80px" }}
transition = {{ duration: 0.6, delay: 0.2 }}
      >
    {/* Row 1 — scrolls right (marquee-right = from -50% to 0) */ }
    < MarqueeRow items = { techStack.row1 } reverse = { true} />

        {/* Row 2 — scrolls left (marquee-left = from 0 to -50%) */ }
        < div className = "mt-8" >
            <MarqueeRow items={ techStack.row2 } reverse = { false} />
                </div>
                </motion.div>
                </section>
  );
}
