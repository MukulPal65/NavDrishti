"use client";

import { motion } from "framer-motion";
import { SectionHeader } from "@/components/ui/SectionHeader";

const technologies = ["Python", "PyTorch", "TensorFlow", "OpenCV", "Rasterio", "GDAL", "CycleGAN", "Pix2Pix", "Landsat 8/9"];

export function TechStackSection() {
  return (
    <section className="px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeader eyebrow="Technology Stack" title="A proven geospatial ML foundation." />
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-9">
          {technologies.map((tech, index) => (
            <motion.div
              key={tech}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: index * 0.04 }}
              whileHover={{ y: -5, scale: 1.04 }}
              className="grid aspect-square place-items-center rounded-lg border border-white/10 bg-white/[0.045] p-3 text-center text-sm font-semibold text-white/78 backdrop-blur-xl hover:border-satellite-cyan/35 hover:text-white hover:shadow-glow"
            >
              {tech}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

