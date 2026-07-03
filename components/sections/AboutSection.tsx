"use client";

import { BrainCircuit, Crosshair, DatabaseZap, MapPinned } from "lucide-react";
import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";

const cards = [
  {
    title: "Defense-ready interpretation",
    text: "Sharper infrared structures help analysts inspect vehicles, roads, buildings, and terrain in low-visibility scenes.",
    icon: Crosshair,
    className: "lg:col-span-2"
  },
  {
    title: "Aligned Landsat data",
    text: "Co-registered IR and RGB tiles create reliable supervision for model training and validation.",
    icon: DatabaseZap
  },
  {
    title: "Semantic safeguards",
    text: "Land-cover priors keep water, vegetation, urban footprints, and thermal signatures consistent.",
    icon: BrainCircuit
  },
  {
    title: "Actionable geospatial context",
    text: "Bridge the gap between raw IR data and insights for defense, disaster management, and environmental monitoring.",
    icon: MapPinned,
    className: "lg:col-span-2"
  }
];

export function AboutSection() {
  return (
    <section id="about" className="relative px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeader eyebrow="About NabhDrishti" title="Infrared visibility, rebuilt for decisions.">
          A complete AI framework for enhancing structural detail, predicting realistic color, and preserving the
          ground truth semantics that downstream models depend on.
        </SectionHeader>
        <div className="grid gap-4 lg:grid-cols-3">
          {cards.map((card, index) => (
            <Reveal key={card.title} delay={index * 0.06} className={card.className}>
              <motion.div whileHover={{ y: -6 }} transition={{ duration: 0.25 }}>
                <GlassCard className="h-full p-6">
                  <card.icon className="mb-8 size-7 text-satellite-cyan" aria-hidden="true" />
                  <h3 className="text-xl font-semibold text-white">{card.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-white/58">{card.text}</p>
                </GlassCard>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

