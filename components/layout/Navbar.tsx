"use client";

import { BarChart3, Github, LayoutDashboard, Rocket, Satellite } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";

const links = ["About", "Pipeline", "Features", "Demo", "Metrics"];

export function Navbar() {
  return (
    <motion.nav
      initial={{ opacity: 0, y: -18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      aria-label="Primary navigation"
      className="fixed left-0 right-0 top-0 z-50 border-b border-white/10 bg-midnight-950/55 backdrop-blur-2xl"
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#hero" className="flex items-center gap-3 text-white" aria-label="NabhDrishti home">
          <span className="grid size-9 place-items-center rounded-lg border border-satellite-cyan/30 bg-satellite-cyan/10 shadow-glow">
            <Satellite className="size-5 text-satellite-cyan" aria-hidden="true" />
          </span>
          <span className="text-sm font-semibold tracking-wide">NabhDrishti</span>
        </a>

        <div className="hidden items-center gap-1 rounded-full border border-white/10 bg-white/[0.045] p-1 md:flex">
          {links.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="rounded-full px-4 py-2 text-sm text-white/68 transition-colors hover:bg-white/[0.08] hover:text-white"
            >
              {link}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <Button variant="ghost" className="hidden h-10 px-3 sm:inline-flex" aria-label="Open GitHub">
            <Github className="size-4" aria-hidden="true" />
          </Button>
          <Button variant="secondary" className="hidden h-10 px-4 lg:inline-flex">
            <LayoutDashboard className="size-4" aria-hidden="true" />
            Dashboard
          </Button>
          <Button className="h-10 px-4">
            <Rocket className="size-4" aria-hidden="true" />
            <span className="hidden sm:inline">Get Started</span>
          </Button>
        </div>
      </div>
    </motion.nav>
  );
}

