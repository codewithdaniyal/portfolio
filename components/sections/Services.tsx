"use client";

import React from "react";
import { motion } from "framer-motion";
import * as Icons from "lucide-react";
import { SectionLabel, AnimatedText, GlassCard, ScrollReveal } from "@/components/ui";
import { services } from "@/lib/constants";

// ─── Service Card ─────────────────────────────────────────────────────────────
function ServiceCard({
    service,
    index,
}: {
    service: (typeof services)[0];
    index: number;
}) {
    const IconName = service.icon as keyof typeof Icons;
    const IconComponent = (Icons[IconName] as React.ElementType) || Icons.Code2;

    return (
        <motion.div
      initial= {{ opacity: 0, y: 30 }
}
whileInView = {{ opacity: 1, y: 0 }}
viewport = {{ once: true, margin: "-50px" }}
transition = {{ duration: 0.55, delay: 0.3 + index * 0.08 }}
className = "h-full group"
    >
    <GlassCard
        className="h-full p-8 rounded-2xl relative overflow-hidden
          border border - [var(--glass - border)]
bg - [var(--bg - elevated)]/30
hover: border - [#F59E0B] / 20
hover: bg - [#13181F] / 80
hover: shadow - [0_8px_32px_rgba(245, 158, 11, 0.08)]
transition - all duration - 300"
    >
    {/* Icon Container */ }
    < div className = "w-12 h-12 rounded-xl bg-[#F59E0B]/10 flex items-center justify-center group-hover:bg-[#F59E0B]/20 transition-colors duration-300" >
        <IconComponent className="w-[22px] h-[22px] text-[#F59E0B] group-hover:scale-110 transition-transform duration-300" />
            </div>

{/* Title */ }
<h3
          className="text-[1.125rem] font-semibold text-white mt-5 mb-3"
style = {{ fontFamily: "var(--font-dm-sans)" }}
        >
    { service.title }
    </h3>

{/* Description */ }
<p className="text-slate-400 text-sm leading-relaxed" >
    { service.description }
    </p>

{/* Bottom Accent Line — CSS transition on width */ }
<div className="absolute bottom-0 left-0 h-[2px] bg-[#F59E0B] w-0 group-hover:w-full transition-[width] duration-[400ms] ease-out" />
    </GlassCard>
    </motion.div>
  );
}

// ─── Services Section ─────────────────────────────────────────────────────────
export function Services() {
    return (
        <section
      id= "services"
    className = "relative py-32 px-6 md:px-12 lg:px-24 bg-[var(--bg-base)] overflow-hidden"
        >
        {/* Ambient Section Number */ }
        < div
    className = "absolute top-12 left-0 text-[20vw] font-black text-white opacity-[0.02] select-none pointer-events-none leading-none -translate-x-[10%]"
    style = {{ fontFamily: "var(--font-jetbrains-mono)" }
}
      >
        03
    </div>

    < div className = "w-full max-w-7xl mx-auto relative z-10" >

        {/* Header — animates first, then cards stagger after 0.3s */ }
        < ScrollReveal >
        <div className="flex flex-col items-center text-center mb-16" >
            <SectionLabel className="mb-6 mx-auto" > What I Do </SectionLabel>

                < h2
className = "text-[clamp(2rem,4vw,3.5rem)] font-bold text-white leading-[1.1] mb-6 flex flex-col items-center"
style = {{ fontFamily: "var(--font-dm-sans)" }}
            >
    <AnimatedText text="Services Built" delay = { 0.1} />
        <div
                className="mt-1 text-[#F59E0B] italic font-normal tracking-wide"
style = {{ fontFamily: "var(--font-instrument)" }}
              >
    <AnimatedText text="Around Your Goals" delay = { 0.3} />
        </div>
        </h2>

        < p className = "text-slate-400 text-base md:text-lg max-w-xl mx-auto leading-relaxed" >
            From MVP to full - scale product & mdash; I cover the entire development lifecycle.
            </p>
                </div>
                </ScrollReveal>

{/* Services Grid */ }
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" >
{
    services.map((service, index) => (
        <ServiceCard key= { service.id } service = { service } index = { index } />
          ))
}
    </div>

    </div>
    </section>
  );
}
