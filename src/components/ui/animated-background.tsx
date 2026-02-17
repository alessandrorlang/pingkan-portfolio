"use client";

import { motion } from "framer-motion";
import { Circle, Hexagon, Square, Triangle, Star, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";

const icons = [Circle, Triangle, Square, Hexagon, Star, Sparkles];
const colors = [
    "text-blue-400",
    "text-purple-400",
    "text-pink-400",
    "text-teal-400",
    "text-indigo-400",
    "text-orange-400",
];

export function AnimatedBackground() {
    const [elements, setElements] = useState<
        {
            Icon: any;
            color: string;
            top: number;
            left: number;
            size: number;
            duration: number;
            delay: number;
            xOffset: number;
            yOffset: number;
        }[]
    >([]);

    useEffect(() => {
        // Generate random elements only on client to avoid hydration mismatch
        const newElements = Array.from({ length: 15 }).map((_, i) => {
            const Icon = icons[Math.floor(Math.random() * icons.length)];
            const color = colors[Math.floor(Math.random() * colors.length)];
            return {
                Icon,
                color,
                top: Math.random() * 100, // %
                left: Math.random() * 100, // %
                size: Math.random() * 20 + 10, // 10px to 30px
                duration: Math.random() * 20 + 10, // 10s to 30s
                delay: Math.random() * 5,
                xOffset: (Math.random() - 0.5) * 100, // -50 to 50
                yOffset: (Math.random() - 0.5) * 100, // -50 to 50
            };
        });
        setElements(newElements);
    }, []);

    return (
        <div className="fixed inset-0 w-full h-full overflow-hidden pointer-events-none z-0">
            {elements.map((el, i) => (
                <motion.div
                    key={i}
                    className={`absolute ${el.color} opacity-20`}
                    initial={{
                        top: `${el.top}%`,
                        left: `${el.left}%`,
                        x: 0,
                        y: 0,
                        rotate: 0,
                    }}
                    animate={{
                        x: [0, el.xOffset, 0],
                        y: [0, el.yOffset, 0],
                        rotate: [0, 360],
                    }}
                    transition={{
                        duration: el.duration,
                        repeat: Infinity,
                        ease: "linear",
                        delay: el.delay,
                    }}
                    style={{ width: el.size, height: el.size }}
                >
                    <el.Icon size={el.size} />
                </motion.div>
            ))}
        </div>
    );
}
