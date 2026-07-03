"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Activity, Clock3, Gauge, SignalHigh } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeader } from "@/components/ui/SectionHeader";

const metrics = [
  { label: "PSNR", value: 34.8, suffix: " dB", decimals: 1, icon: SignalHigh },
  { label: "SSIM", value: 0.92, suffix: "", decimals: 2, icon: Gauge },
  { label: "FID", value: 18.6, suffix: "", decimals: 1, icon: Activity },
  { label: "Inference Time", value: 42, suffix: " ms", decimals: 0, icon: Clock3 }
] as const;

function AnimatedCounter({ value, decimals, suffix }: { value: number; decimals: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const startedAt = performance.now();
    const duration = 1200;
    let frame = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - startedAt) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(value * eased);
      if (progress < 1) frame = window.requestAnimationFrame(tick);
    };

    frame = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frame);
  }, [inView, value]);

  return (
    <span ref={ref}>
      {display.toFixed(decimals)}
      {suffix}
    </span>
  );
}

export function MetricsSection() {
  return (
    <section id="metrics" className="px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeader eyebrow="Evaluation Metrics" title="Measured for realism, structure, and speed.">
          Benchmark the pipeline against image quality metrics and operational latency for scalable tile processing.
        </SectionHeader>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {metrics.map((metric, index) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: index * 0.06 }}
              whileHover={{ scale: 1.04, y: -6 }}
            >
              <GlassCard className="p-6">
                <metric.icon className="mb-8 size-7 text-satellite-cyan" aria-hidden="true" />
                <p className="text-sm text-white/50">{metric.label}</p>
                <p className="mt-2 text-4xl font-semibold tracking-[-0.03em] text-white">
                  <AnimatedCounter value={metric.value} decimals={metric.decimals} suffix={metric.suffix} />
                </p>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

