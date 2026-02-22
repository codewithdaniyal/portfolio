"use client";

import React, { useRef, useState, useEffect } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import Link from 'next/link';
import { cn } from '@/lib/utils';

interface MagneticButtonProps {
    children: React.ReactNode;
    className?: string;
    href?: string;
    onClick?: () => void;
}

/**
 * A button wrapper with magnetic mouse-follow effect.
 */
export function MagneticButton({ children, className, href, onClick }: MagneticButtonProps) {
    const ref = useRef<HTMLDivElement>(null);
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const handleResize = () => setIsMobile(window.innerWidth < 768);
        handleResize();
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const springConfig = { damping: 20, stiffness: 400 };
    const springX = useSpring(x, springConfig);
    const springY = useSpring(y, springConfig);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (isMobile || !ref.current) return;

        const { clientX, clientY } = e;
        const { height, width, left, top } = ref.current.getBoundingClientRect();
        const centerX = left + width / 2;
        const centerY = top + height / 2;

        const moveX = ((clientX - centerX) / (width / 2)) * 12;
        const moveY = ((clientY - centerY) / (height / 2)) * 12;

        x.set(moveX);
        y.set(moveY);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    const childContent = (
        <motion.div
            ref= { ref }
    onMouseMove = { handleMouseMove }
    onMouseLeave = { handleMouseLeave }
    style = {{ x: isMobile ? 0 : springX, y: isMobile ? 0 : springY }
}
className = { cn("inline-flex items-center justify-center transition-colors", className) }
onClick = { onClick }
    >
    { children }
    </motion.div>
    );

if (href) {
    return (
        <Link href= { href } className = "inline-block" onClick = { onClick } >
            { childContent }
            </Link>
        );
}

return childContent;
}
