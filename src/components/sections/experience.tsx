"use client";

import { Section } from "@/components/ui/section";
import { Card } from "@/components/ui/card";

const experiences = [
    {
        company: "Shopee Indonesia",
        role: "Relationship Manager",
        period: "May 2022 – April 2025",
        description: [
            "Managed key seller accounts, driving growth and ensuring high satisfaction rates.",
            "Developed strategic plans to improve seller performance and retention.",
            "Collaborated with cross-functional teams to resolve complex issues and optimize processes.",
        ],
    },
    {
        company: "Ministry of Education and Culture",
        role: "Administrative Assistant",
        period: "Previous Role", // Placeholder if exact dates aren't in memory/file, can update later
        description: [
            "Supported daily administrative operations and document management.",
            "Coordinated schedules and facilitated communication between departments.",
            "Ensured efficient workflow and organized record-keeping.",
        ],
    },
    {
        company: "Harian Kompas",
        role: "Brand Marketing Communication / Journalist",
        period: "Previous Role",
        description: [
            "Crafted compelling narratives and content for brand awareness.",
            "Conducted research and interviews for accurate news reporting.",
            "Assisted in executing marketing campaigns and events.",
        ],
    },
];

export function Experience() {
    return (
        <Section id="experience">
            <div className="grid md:grid-cols-12 gap-12 items-start">
                <div className="md:col-span-4">
                    <h3 className="text-sm font-bold uppercase tracking-widest text-zinc-500 mb-4 sticky top-24">
                        Experience
                    </h3>
                </div>
                <div className="md:col-span-8 flex flex-col gap-8">
                    {experiences.map((exp, index) => (
                        <Card key={index} className="group">
                            <div className="flex flex-col md:flex-row md:justify-between md:items-baseline mb-4 gap-2">
                                <div>
                                    <h4 className="text-xl font-bold text-zinc-900 group-hover:text-blue-700 transition-colors">
                                        {exp.role}
                                    </h4>
                                    <p className="text-zinc-700 font-medium">{exp.company}</p>
                                </div>
                                <span className="text-sm text-zinc-500 font-mono whitespace-nowrap">
                                    {exp.period}
                                </span>
                            </div>
                            <ul className="space-y-2">
                                {exp.description.map((item, i) => (
                                    <li key={i} className="text-zinc-700 text-sm leading-relaxed flex items-start gap-3">
                                        <span className="mt-2 h-1.5 w-1.5 bg-zinc-400 rounded-full shrink-0 block" />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </Card>
                    ))}
                </div>
            </div>
        </Section>
    );
}
