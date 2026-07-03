"use client";

import { ArrowRight, Layers3, Palette, ScanSearch, Sparkles, Waves, Zap } from "lucide-react";
import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeader } from "@/components/ui/SectionHeader";

const steps = [
  { label: "Raw IR Input", icon: Waves, accent: "text-white" },
  { label: "Enhancement", icon: Sparkles, accent: "text-satellite-amber" },
  { label: "Super Resolution", icon: Zap, accent: "text-satellite-cyan" },
  { label: "Semantic Analysis", icon: ScanSearch, accent: "text-satellite-ion" },
  { label: "Neural Colorization", icon: Palette, accent: "text-satellite-violet" },
  { label: "RGB Output", icon: Layers3, accent: "text-white" }
];

export function PipelineSection() {
  return (
    <section id="pipeline" className="px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeader eyebrow="AI Pipeline" title="From monochrome signal to analyst-ready RGB.">
          A staged workflow designed for fidelity, explainability, and fast tile-level inference.
        </SectionHeader>
        <GlassCard className="p-4 sm:p-6">
          <div className="grid gap-3 lg:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr_auto_1fr_auto_1fr]">
            {steps.map((step, index) => (
              <div key={step.label} className="contents">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                  whileHover={{ scale: 1.04 }}
                  className="rounded-lg border border-white/10 bg-midnight-900/70 p-4 text-center"
                >
                  <step.icon className={`mx-auto mb-3 size-6 ${step.accent}`} aria-hidden="true" />
                  <p className="text-sm font-semibold text-white">{step.label}</p>
                </motion.div>
                {index < steps.length - 1 ? (
                  <div className="hidden items-center justify-center text-white/28 lg:flex">
                    <ArrowRight className="size-5" aria-hidden="true" />
                  </div>
                ) : null}
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </section>
  );
}

