import { Github, Satellite, Twitter } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-midnight-950/70 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3 text-white">
          <span className="grid size-9 place-items-center rounded-lg border border-satellite-cyan/30 bg-satellite-cyan/10">
            <Satellite className="size-5 text-satellite-cyan" aria-hidden="true" />
          </span>
          <div>
            <p className="text-sm font-semibold">NabhDrishti</p>
            <p className="text-xs text-white/48">© 2026 NabhDrishti Intelligence Labs</p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-white/58">
          <a href="#pipeline" className="hover:text-white">Documentation</a>
          <a href="#metrics" className="hover:text-white">Benchmarks</a>
          <a href="#demo" className="hover:text-white">Live Demo</a>
          <a href="#" aria-label="GitHub" className="hover:text-white"><Github className="size-4" /></a>
          <a href="#" aria-label="Twitter" className="hover:text-white"><Twitter className="size-4" /></a>
        </div>
      </div>
    </footer>
  );
}

