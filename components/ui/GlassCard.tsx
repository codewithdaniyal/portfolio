"use client";

import React from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';
import { cn } from '@/lib/utils';
import { easeCurve } from '@/lib/animations';

interface GlassCardProps extends HTMLMotionProps<"div"> {
    children: React.ReactNode;
    hover?: boolean;
}

/**
 * A wrapper div component that applies glassmorphism styling.
 */
export function GlassCard({ children, className, hover = false, ...props }: GlassCardProps) {
    return (
        <motion.div
      className= {
        cn(
        "rounded-2xl border border-[rgba(248,250,252,0.06)] bg-[rgba(13,17,23,0.6)] backdrop-blur-[16px] overflow-hidden",
            className
        )
    }
    whileHover = {
        hover
        ? {
        borderColor: 'rgba(245,158,11,0.2)',
            backgroundColor: 'rgba(10,13,18,0.7)',
                transition: { duration: 0.3, ease: easeCurve }
    }
          : undefined
}
{...props }
    >
    { children }
    </motion.div>
  );
}
