"use client";

import { Section } from "@/components/ui/section";

export function About() {
    return (
        <Section id="about" className="bg-zinc-50/50">
            <div className="grid md:grid-cols-12 gap-12 items-start">
                <div className="md:col-span-4">
                    <h3 className="text-sm font-bold uppercase tracking-widest text-zinc-500 mb-4 sticky top-24">
                        About
                    </h3>
                </div>
                <div className="md:col-span-8 space-y-8">
                    <div className="prose prose-lg text-zinc-800 leading-relaxed">
                        <p className="text-xl md:text-2xl text-zinc-900 font-medium mb-6">
                            I am a self-motivated and hardworking individual with a strong
                            background in relationship management and strategic communication.
                        </p>
                        <p>
                            Over the years, I have honed my skills in building trust, managing
                            complex accounts, and driving business growth. I pride myself on
                            being honest, trustworthy, and always eager to learn new things. Whether
                            it's navigating team dynamics or strategizing for long-term client
                            success, I bring a dedicated and organized approach to every challenge.
                        </p>
                    </div>

                    <div className="flex flex-wrap gap-3 pt-4">
                        {[
                            "Relationship Management",
                            "Strategic Thinking",
                            "Team Collaboration",
                        ].map((tag) => (
                            <span
                                key={tag}
                                className="px-4 py-2 rounded-full bg-white border border-zinc-200 text-sm text-zinc-600 shadow-sm"
                            >
                                {tag}
                            </span>
                        ))}
                    </div>
                </div>
            </div>
        </Section>
    );
}
