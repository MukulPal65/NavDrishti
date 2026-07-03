"use client";

import { ArrowRight, Cpu, Orbit, Play, ShieldCheck } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { SatelliteCanvas } from "@/components/sections/SatelliteCanvas";

export function HeroSection() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 700], [0, 120]);
  const opacity = useTransform(scrollY, [0, 620], [1, 0.15]);

  return (
    <section id="hero" className="relative isolate min-h-screen overflow-hidden bg-midnight-950 pt-16">
      <div className="absolute inset-0 bg-radial-grid bg-[size:100%_100%,100%_100%,72px_72px,72px_72px]" />
      <motion.div style={{ y, opacity }} className="absolute inset-x-0 top-16 h-[58vh] min-h-[420px]">
        <SatelliteCanvas />
      </motion.div>
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(3,7,17,0.1),rgba(3,7,17,0.56)_62%,#030711)]" />

      <div className="relative z-10 mx-auto flex min-h-[calc(100vh-4rem)] max-w-7xl flex-col justify-end px-4 pb-16 pt-24 sm:px-6 lg:px-8 lg:pb-20">
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: "easeOut" }}
          className="mx-auto max-w-5xl text-center"
        >
          <div className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-satellite-cyan/25 bg-satellite-cyan/10 px-4 py-2 text-sm text-satellite-cyan shadow-glow backdrop-blur-xl">
            <Orbit className="size-4" aria-hidden="true" />
            Landsat 8/9 IR-to-RGB intelligence pipeline
          </div>
          <h1 className="text-balance text-4xl font-semibold tracking-[-0.03em] text-white sm:text-6xl lg:text-7xl">
            Transforming Infrared Satellite Data into Geospatial Intelligence.
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-pretty text-base leading-8 text-white/68 sm:text-xl">
            NabhDrishti enhances raw thermal and infrared tiles into high-fidelity RGB intelligence for
            defense, disaster response, agriculture, and environmental monitoring.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button aria-label="Start satellite image analysis">
              <Play className="size-4 fill-current" aria-hidden="true" />
              Start Analysis
              <ArrowRight className="size-4" aria-hidden="true" />
            </Button>
            <Button variant="secondary">
              <Cpu className="size-4" aria-hidden="true" />
              View Model Pipeline
            </Button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35, ease: "easeOut" }}
          className="mx-auto mt-14 grid w-full max-w-4xl grid-cols-1 gap-3 sm:grid-cols-3"
        >
          {[
            ["Semantic-safe colorization", "Land-cover constraints reduce hallucinated features."],
            ["Real-time inference", "Optimized tile processing for scalable operations."],
            ["Analyst-grade outputs", "Sharper edges, realistic RGB, preserved structures."]
          ].map(([title, text]) => (
            <div key={title} className="rounded-lg border border-white/10 bg-white/[0.055] p-4 text-left backdrop-blur-xl">
              <ShieldCheck className="mb-3 size-5 text-satellite-amber" aria-hidden="true" />
              <p className="text-sm font-semibold text-white">{title}</p>
              <p className="mt-1 text-sm leading-6 text-white/55">{text}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

