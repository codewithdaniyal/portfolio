"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface GlowOrbProps {
    color?: 'amber' | 'blue';
    size?: number;
    opacity?: number;
    className?: string;
}

/**
 * A decorative ambient background element.
 */
export function GlowOrb({ color = 'amber', size = 400, opacity = 0.12, className }: GlowOrbProps) {
    const isAmber = color === 'amber';
    const blurValue = size <= 200 ? 'blur(80px)' : 'blur(120px)';

    return (
        <motion.div
      className= {
        cn(
        "absolute rounded-full pointer-events-none",
            isAmber? "bg-[#F59E0B]" : "bg-blue-600",
            className
        )
    }
    style = {{
        width: size,
            height: size,
                opacity,
                filter: blurValue,
      }
}
animate = {{
    x: [0, 30, -20, 0],
        y: [0, -40, 20, 0],
      }}
transition = {{
    duration: 18,
        repeat: Infinity,
            ease: "easeInOut"
}}
    />
  );
}
