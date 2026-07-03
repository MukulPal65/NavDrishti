"use client";

import { Activity, Aperture, Gauge, Map, Palette, ScanLine } from "lucide-react";
import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";

const features = [
  ["Super Resolution", "Upscale low-resolution thermal bands while sharpening faint edges and textures.", Aperture],
  ["AI Colorization", "Translate IR signatures into plausible RGB representations without muddy artifacts.", Palette],
  ["Semantic Preservation", "Protect object boundaries and land-cover meaning during enhancement.", ScanLine],
  ["Geospatial Analytics", "Inspect tiles with spatial metadata, masks, and downstream model hooks.", Map],
  ["Real-time Inference", "Process satellite tiles with latency targets built for operational workflows.", Gauge],
  ["Quality Validation", "Measure PSNR, SSIM, FID, and qualitative hallucination risk in one loop.", Activity]
] as const;

export function FeaturesSection() {
  return (
    <section id="features" className="px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeader eyebrow="Features" title="Built for high-stakes remote sensing teams.">
          Sleek on the surface, rigorous underneath: every capability maps to a measurable image quality or
          interpretation outcome.
        </SectionHeader>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(([title, text, Icon], index) => (
            <Reveal key={title} delay={index * 0.04}>
              <motion.div whileHover={{ scale: 1.03, y: -6 }} transition={{ duration: 0.25 }}>
                <GlassCard className="group h-full p-6">
                  <div className="mb-8 flex size-12 items-center justify-center rounded-lg border border-satellite-cyan/25 bg-satellite-cyan/10 transition-shadow group-hover:shadow-glow">
                    <Icon className="size-6 text-satellite-cyan" aria-hidden="true" />
                  </div>
                  <h3 className="text-lg font-semibold text-white">{title}</h3>
                  <p className="mt-3 text-sm leading-7 text-white/58">{text}</p>
                </GlassCard>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

