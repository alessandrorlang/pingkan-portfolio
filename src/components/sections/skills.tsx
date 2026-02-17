"use client";

import { Section } from "@/components/ui/section";

const professionalSkills = [
    "Account Management",
    "Business Analysis",
    "Interpersonal Communication",
    "Public Relations",
    "Analytical Problem Solving",
    "Strategic Planning",
    "Teamwork",
];

const tools = ["Microsoft Office", "Google Workspace", "Salesforce", "Asana"];

export function Skills() {
    return (
        <Section id="skills" className="bg-zinc-50/50">
            <div className="grid md:grid-cols-12 gap-12 items-start">
                <div className="md:col-span-4">
                    <h3 className="text-sm font-bold uppercase tracking-widest text-zinc-400 mb-4 sticky top-24">
                        Skills & Tools
                    </h3>
                </div>
                <div className="md:col-span-8 space-y-12">
                    {/* Professional Skills */}
                    <div>
                        <h4 className="text-lg font-medium text-zinc-900 mb-6">
                            Professional Skills
                        </h4>
                        <div className="flex flex-wrap gap-3">
                            {professionalSkills.map((skill) => (
                                <span
                                    key={skill}
                                    className="px-5 py-2.5 rounded-full bg-white border border-zinc-200 text-zinc-700 text-sm font-medium shadow-sm hover:border-zinc-300 hover:shadow-md transition-all cursor-default"
                                >
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* Tools */}
                    <div>
                        <h4 className="text-lg font-medium text-zinc-900 mb-6">Tools</h4>
                        <div className="flex flex-wrap gap-3">
                            {tools.map((tool) => (
                                <span
                                    key={tool}
                                    className="px-4 py-2 rounded-lg bg-zinc-100 text-zinc-600 text-sm"
                                >
                                    {tool}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </Section>
    );
}
