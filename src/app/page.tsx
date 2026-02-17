import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Experience } from "@/components/sections/experience";
import { Skills } from "@/components/sections/skills";
import { Education } from "@/components/sections/education";
import { Contact } from "@/components/sections/contact";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pingkan Debora Phrily Kaligis | Relationship Manager & Strategist",
  description:
    "Portfolio of Pingkan Debora Phrily Kaligis, a Relationship Manager & Account Strategist focused on building trust and driving business growth.",
};

export default function Home() {
  return (
    <main className="min-h-screen bg-white relative">
      <div className="relative z-10">
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Education />
        <Contact />
      </div>
    </main>
  );
}
