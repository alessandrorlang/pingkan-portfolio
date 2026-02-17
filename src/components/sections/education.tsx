"use client";

import { Section } from "@/components/ui/section";

export function Education() {
    return (
        <Section id="education">
            <div className="grid md:grid-cols-12 gap-12 items-start">
                <div className="md:col-span-4">
                    <h3 className="text-sm font-bold uppercase tracking-widest text-zinc-500 mb-4 sticky top-24">
                        Education
                    </h3>
                </div>
                <div className="md:col-span-8">
                    <div className="bg-zinc-50 rounded-2xl p-8">
                        <h4 className="text-xl font-bold text-zinc-900">
                            BINUS International Relations
                        </h4>
                        <p className="text-zinc-600 font-medium mt-1">Bachelor&apos;s Degree</p>
                        <div className="mt-4 text-zinc-700 text-sm leading-relaxed">
                            <p>
                                Active participant in Model United Nations (MUN) and various student
                                organizations. Focused on international diplomacy, negotiation, and
                                cross-cultural communication.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </Section>
    );
}
