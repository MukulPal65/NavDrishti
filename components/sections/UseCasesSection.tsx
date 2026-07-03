"use client";

import { Building2, Crosshair, Sprout, TriangleAlert } from "lucide-react";
import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeader } from "@/components/ui/SectionHeader";

const useCases = [
  ["Defense", "Night-time surveillance, vehicle interpretation, route awareness, and terrain change detection.", Crosshair],
  ["Agriculture", "Vegetation stress mapping, irrigation assessment, and crop condition monitoring.", Sprout],
  ["Urban Planning", "Building footprint visibility, road network clarity, and heat island inspection.", Building2],
  ["Disaster Management", "Flood, fire, and storm response workflows with fast low-visibility assessment.", TriangleAlert]
] as const;

export function UseCasesSection() {
  return (
    <section className="px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeader eyebrow="Impact" title="Stakeholder intelligence from the same satellite signal." />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {useCases.map(([title, text, Icon], index) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: index * 0.06 }}
              whileHover={{ scale: 1.04, y: -6 }}
            >
              <GlassCard className="h-full p-6">
                <Icon className="mb-10 size-8 text-satellite-amber" aria-hidden="true" />
                <h3 className="text-lg font-semibold text-white">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-white/58">{text}</p>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

