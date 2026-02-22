"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { easeCurve } from '@/lib/animations';

interface SectionLabelProps {
    children: React.ReactNode;
    className?: string;
}

/**
 * A small label shown above section headings.
 */
export function SectionLabel({ children, className }: SectionLabelProps) {
    return (
        <motion.div
      initial= {{ opacity: 0 }
}
animate = {{ opacity: 1 }}
transition = {{ duration: 0.4, ease: easeCurve }}
className = {
    cn(
        "inline-flex items-center gap-2",
        "text-[0.75rem] uppercase tracking-widest text-[#F59E0B]",
        className
    )
}
style = {{ fontFamily: "var(--font-jetbrains-mono)" }}
    >
    <motion.span
        className="block h-[4px] w-[4px] rounded-full bg-[#F59E0B]"
animate = {{ scale: [1, 1.5, 1] }}
transition = {{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      />
{ children }
</motion.div>
  );
}
