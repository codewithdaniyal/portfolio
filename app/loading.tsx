"use client";

import React from "react";
import { motion } from "framer-motion";

export default function Loading() {
    return (
        <div className= "fixed inset-0 flex flex-col items-center justify-center bg-[#080A0F] z-[9999]" >
        {/* Pulsing DA monogram */ }
        < motion.span
    className = "text-[3.5rem] font-bold italic text-[#F59E0B] leading-none select-none"
    style = {{ fontFamily: "var(--font-instrument)" }
}
animate = {{
    scale: [1, 1.08, 1],
        opacity: [0.8, 1, 0.8],
        }}
transition = {{
    duration: 1.6,
        ease: "easeInOut",
            repeat: Infinity,
        }}
      >
    DA
    </motion.span>

{/* Progress bar at bottom */ }
<motion.div
        className="fixed bottom-0 left-0 h-[2px] bg-gradient-to-r from-[#F59E0B]/0 via-[#F59E0B] to-[#F59E0B]/0"
initial = {{ width: "0%", x: "-100%" }}
animate = {{ width: "100%", x: "100%" }}
transition = {{
    duration: 1.4,
        ease: "easeInOut",
            repeat: Infinity,
        }}
      />
    </div>
  );
}
