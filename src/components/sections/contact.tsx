"use client";

import { Section } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { ArrowRight, Mail } from "lucide-react";

export function Contact() {
    return (
        <Section id="contact" className="pb-32">
            <div className="grid md:grid-cols-12 gap-12 items-start mb-24">
                {/* Languages & Extras */}
                <div className="md:col-span-4">
                    <h3 className="text-sm font-bold uppercase tracking-widest text-zinc-500 mb-4">
                        Languages
                    </h3>
                    <ul className="space-y-2 text-zinc-700 text-sm mb-12">
                        <li>
                            <span className="font-medium text-zinc-900">Bahasa Indonesia</span>{" "}
                            — Native
                        </li>
                        <li>
                            <span className="font-medium text-zinc-900">English</span> —
                            Professional
                        </li>
                        <li>
                            <span className="font-medium text-zinc-900">French</span> —
                            Elementary
                        </li>
                    </ul>

                    <h3 className="text-sm font-bold uppercase tracking-widest text-zinc-500 mb-4">
                        Organizations
                    </h3>
                    <p className="text-zinc-700 text-sm leading-relaxed">
                        Active leadership roles in BNEC and BIRDS, focusing on event
                        management and mediation.
                    </p>
                </div>

                {/* Final CTA */}
                <div className="md:col-span-8 flex flex-col items-start justify-center text-left bg-zinc-50 rounded-2xl p-8 md:p-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-zinc-900 mb-6">
                        Let&apos;s work together
                    </h2>
                    <p className="text-lg text-zinc-600 mb-8 max-w-lg">
                        I&apos;m currently available for new opportunities. If you think I&apos;d be a
                        good fit for your team, please get in touch.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4">
                        <a href="mailto:pingkankaligis.work@gmail.com">
                            <Button className="w-full sm:w-auto gap-2 px-8 py-4 text-base">
                                <Mail size={18} />
                                Email Me
                            </Button>
                        </a>
                        <a
                            href="https://www.linkedin.com/in/pingkan-kaligis/"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <Button variant="outline" className="w-full sm:w-auto gap-2 px-8 py-4 text-base">
                                LinkedIn
                                <ArrowRight size={18} />
                            </Button>
                        </a>
                    </div>
                </div>
            </div>

            <div className="text-center border-t border-zinc-100 pt-12 text-zinc-400 text-sm">
                <p>&copy; {new Date().getFullYear()} Pingkan Debora Phrily Kaligis. All rights reserved.</p>
            </div>
        </Section>
    );
}
