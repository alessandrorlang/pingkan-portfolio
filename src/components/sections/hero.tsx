"use client";

import { motion } from "framer-motion";
import { ArrowRight, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import Image from "next/image";

export function Hero() {
    return (
        <section className="min-h-[90vh] flex flex-col justify-center px-6 md:px-12 pt-20">
            <div className="container mx-auto max-w-6xl">
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                    {/* Text Content */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                        className="space-y-8 order-2 lg:order-1"
                    >
                        {/* Intro Label */}
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1, duration: 0.6 }}
                            className="inline-block"
                        >
                            <span className="px-3 py-1 rounded-full bg-zinc-100 text-zinc-600 text-xs font-medium tracking-wide">
                                Available for work
                            </span>
                        </motion.div>

                        {/* Name & Role */}
                        <div className="space-y-4">
                            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-zinc-900">
                                Pingkan Debora Phrily Kaligis
                            </h1>
                            <h2 className="text-2xl md:text-3xl text-zinc-700 font-light">
                                Relationship Manager & Account Strategist
                            </h2>
                        </div>

                        {/* Tagline */}
                        <p className="max-w-2xl text-lg md:text-xl text-zinc-800 leading-relaxed">
                            I build trust and drive growth through strategic account management and
                            meaningful relationships. Self-motivated, reliable, and always eager to learn.
                        </p>

                        {/* CTAs */}
                        <div className="flex flex-col sm:flex-row gap-4 pt-4">
                            <a href="mailto:pingkankaligis.work@gmail.com">
                                <Button className="w-full sm:w-auto gap-2 text-base px-8 py-6">
                                    <Mail size={18} />
                                    Email Pingkan
                                </Button>
                            </a>
                            <a
                                href="https://www.linkedin.com/in/pingkan-kaligis/"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <Button
                                    variant="outline"
                                    className="w-full sm:w-auto gap-2 text-base px-8 py-6"
                                >
                                    LinkedIn Profile
                                    <ArrowRight size={16} className="-mr-1" />
                                </Button>
                            </a>
                        </div>
                    </motion.div>

                    {/* Profile Image */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                        className="order-1 lg:order-2 flex justify-center lg:justify-end"
                    >
                        <div className="relative w-48 h-48 md:w-64 md:h-64 lg:w-[400px] lg:h-[400px] rounded-full overflow-hidden border-4 border-white shadow-2xl shadow-zinc-200/50">
                            <Image
                                src="/profile-new.jpg"
                                alt="Pingkan Debora Phrily Kaligis"
                                fill
                                className="object-cover"
                                priority
                            />
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
