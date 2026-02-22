"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { cn } from '@/lib/utils';
import { easeCurve } from '@/lib/animations';

interface AnimatedTextProps {
    text: string;
    className?: string;
    delay?: number;
}

/**
 * Splits a string into words and animates each word individually.
 */
export function AnimatedText({ text, className, delay = 0 }: AnimatedTextProps) {
    const words = text.split(' ');
    const [ref, inView] = useInView({
        triggerOnce: true,
        threshold: 0.1
    });

    const container = {
        hidden: { opacity: 0 },
        visible: (i = 1) => ({
            opacity: 1,
            transition: { staggerChildren: 0.07, delayChildren: delay }
        })
    };

    const child = {
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                ease: easeCurve,
                duration: 0.8
            }
        },
        hidden: {
            opacity: 0,
            y: 20
        }
    };

    return (
        <motion.div
      ref= { ref }
    className = { cn("flex flex-wrap", className) }
    variants = { container }
    initial = "hidden"
    animate = { inView? "visible": "hidden" }
        >
    {
        words.map((word, index) => (
            <span
          key= { index }
          className = "mr-[0.25em] overflow-hidden inline-flex"
            >
            <motion.span variants={ child } >
            { word }
            </motion.span>
        </span>
        ))
    }
        </motion.div>
  );
}
