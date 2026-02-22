"use client";

import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

/**
 * A custom cursor for desktop only.
 */
export function CustomCursor() {
    const [isVisible, setIsVisible] = useState(false);
    const [isHovering, setIsHovering] = useState(false);

    // Use motion values for better performance
    const mouseX = useMotionValue(-100);
    const mouseY = useMotionValue(-100);

    // Spring configuration for the outer ring delay
    const springConfig = { damping: 28, stiffness: 600 };
    const ringX = useSpring(mouseX, springConfig);
    const ringY = useSpring(mouseY, springConfig);

    useEffect(() => {
        // Only show on desktop
        if (window.innerWidth <= 768) return;
        setIsVisible(true);

        const updateMousePosition = (e: MouseEvent) => {
            mouseX.set(e.clientX);
            mouseY.set(e.clientY);
        };

        const handleMouseOver = (e: MouseEvent) => {
            const target = e.target as HTMLElement;
            // Check if we're hovering over something clickable
            const isClickable =
                target.tagName.toLowerCase() === 'a' ||
                target.tagName.toLowerCase() === 'button' ||
                target.closest('a') ||
                target.closest('button') ||
                target.dataset.cursor === 'pointer' ||
                target.closest('[data-cursor="pointer"]');

            setIsHovering(!!isClickable);
        };

        window.addEventListener('mousemove', updateMousePosition);
        window.addEventListener('mouseover', handleMouseOver);

        return () => {
            window.removeEventListener('mousemove', updateMousePosition);
            window.removeEventListener('mouseover', handleMouseOver);
        };
    }, [mouseX, mouseY]);

    if (!isVisible) return null;

    return (
        <>
        {/* Outer Ring */ }
        < motion.div
        className = "fixed top-0 left-0 rounded-full pointer-events-none z-[9999] border-[#F59E0B]"
    style = {{
        x: ringX,
            y: ringY,
                translateX: "-50%",
                    translateY: "-50%",
                        borderWidth: isHovering ? 0 : 1.5,
                            backgroundColor: isHovering ? "rgba(245, 158, 11, 0.1)" : "transparent",
        }
}
animate = {{
    width: isHovering ? 60 : 40,
        height: isHovering ? 60 : 40,
        }}
transition = {{
    width: { duration: 0.2 },
    height: { duration: 0.2 },
    backgroundColor: { duration: 0.2 }
}}
      />
{/* Inner Dot */ }
<motion.div
        className="fixed top-0 left-0 w-[10px] h-[10px] bg-[#F59E0B] rounded-full pointer-events-none z-[9999]"
style = {{
    x: mouseX,
        y: mouseY,
            translateX: "-50%",
                translateY: "-50%"
}}
animate = {{
    scale: isHovering ? 0 : 1,
        opacity: isHovering ? 0 : 1
}}
transition = {{ duration: 0.2 }}
      />
    </>
  );
}
