"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ScanLine } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function ComparisonSlider() {
  const [split, setSplit] = useState(52);

  return (
    <section id="demo" className="px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeader eyebrow="Live Demo Preview" title="See the difference, tile by tile.">
          Slide between monochrome infrared input and the enhanced RGB output produced by the model pipeline.
        </SectionHeader>
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
        >
          <GlassCard className="mx-auto max-w-5xl p-3 sm:p-4">
            <div className="relative aspect-[16/9] overflow-hidden rounded-lg border border-white/10 bg-midnight-900">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.24),transparent_9%),radial-gradient(circle_at_70%_32%,rgba(255,255,255,0.2),transparent_10%),linear-gradient(135deg,#12161c,#575d62_42%,#11151a)]" />
              <div className="absolute inset-0 opacity-55 mix-blend-screen bg-[repeating-linear-gradient(0deg,transparent_0_13px,rgba(255,255,255,0.09)_14px),repeating-linear-gradient(90deg,transparent_0_17px,rgba(255,255,255,0.07)_18px)]" />
              <div
                className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(48,214,152,0.9),transparent_10%),radial-gradient(circle_at_72%_30%,rgba(255,191,71,0.86),transparent_10%),linear-gradient(135deg,#163d58,#1f7a65_35%,#c49a3b_68%,#183952)]"
                style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
              />
              <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-midnight-950/86 to-transparent" />
              <div className="absolute left-4 top-4 rounded-full border border-white/12 bg-black/35 px-3 py-1 text-xs font-semibold text-white/80 backdrop-blur-xl">
                Enhanced RGB Output
              </div>
              <div className="absolute right-4 top-4 rounded-full border border-white/12 bg-black/35 px-3 py-1 text-xs font-semibold text-white/80 backdrop-blur-xl">
                Grayscale IR
              </div>
              <div className="absolute inset-y-0 w-0.5 bg-white shadow-glow" style={{ left: `${split}%` }}>
                <div className="absolute left-1/2 top-1/2 grid size-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-satellite-cyan/50 bg-midnight-950/80 shadow-glow backdrop-blur-xl">
                  <ScanLine className="size-5 text-satellite-cyan" aria-hidden="true" />
                </div>
              </div>
              <label className="sr-only" htmlFor="comparison-slider">
                Compare grayscale infrared image with enhanced RGB output
              </label>
              {/* The range input controls both the clipping mask and divider position for the before/after comparison. */}
              <input
                id="comparison-slider"
                type="range"
                min="8"
                max="92"
                value={split}
                onChange={(event) => setSplit(Number(event.target.value))}
                className="absolute inset-x-6 bottom-6 h-2 cursor-ew-resize appearance-none rounded-full bg-white/14 accent-satellite-cyan"
                aria-valuemin={8}
                aria-valuemax={92}
                aria-valuenow={split}
              />
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </section>
  );
}

