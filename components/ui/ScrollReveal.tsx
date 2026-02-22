"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { easeCurve } from '@/lib/animations';

interface ScrollRevealProps {
    children: React.ReactNode;
    delay?: number;
    direction?: 'up' | 'down' | 'left' | 'right';
    className?: string;
}

/**
 * A wrapper that animates children when they enter the viewport.
 */
export function ScrollReveal({
    children,
    delay = 0,
    direction = 'up',
    className
}: ScrollRevealProps) {
    const [ref, inView] = useInView({
        threshold: 0.15,
        triggerOnce: true
    });

    const getDirectionOffset = () => {
        switch (direction) {
            case 'up': return { y: 40, x: 0 };
            case 'down': return { y: -40, x: 0 };
            case 'left': return { x: 40, y: 0 };
            case 'right': return { x: -40, y: 0 };
            default: return { y: 40, x: 0 };
        }
    };

    const initialOffset = getDirectionOffset();

    return (
        <motion.div
      ref= { ref }
    initial = {{ opacity: 0, ...initialOffset }
}
animate = { inView? { opacity: 1, x: 0, y: 0 } : { opacity: 0, ...initialOffset }}
transition = {{
    duration: 0.7,
        delay,
        ease: easeCurve
}}
className = { className }
    >
    { children }
    </motion.div>
  );
}

export default ScrollReveal;
