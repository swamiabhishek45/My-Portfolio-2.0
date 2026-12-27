"use client";

import { useState } from "react";
import { ChevronDown, Github } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

import type { MiniProject } from "@/data/mini-projects";
import { cn } from "@/lib/utils";

export function MiniProjectsSection({
  projects,
}: {
  projects: MiniProject[];
}) {
  const [openName, setOpenName] = useState<string | null>(
    projects[0]?.name ?? null
  );

  if (projects.length === 0) {
    return null;
  }

  return (
    <section className="flex flex-col gap-3 px-1">
      <h2 className="font-mono text-sm font-medium text-neutral-600 dark:text-neutral-400">
        Mini / Side projects
      </h2>
      <ul className="divide-y divide-dotted divide-neutral-300 dark:divide-neutral-800">
        {projects.map((project) => {
          const isOpen = openName === project.name;
          return (
            <li key={project.name}>
              <button
                type="button"
                onClick={() =>
                  setOpenName(isOpen ? null : project.name)
                }
                className="flex w-full cursor-pointer items-center gap-3 py-3.5 text-left transition-colors hover:bg-neutral-100/50 dark:hover:bg-neutral-900/40"
                aria-expanded={isOpen}
              >
                <span className="min-w-0 flex-1 truncate text-sm font-semibold text-neutral-900 dark:text-neutral-100">
                  {project.name}
                </span>
                <span className="shrink-0 font-mono text-xs text-neutral-500">
                  {project.year}
                </span>
                <ChevronDown
                  className={cn(
                    "size-4 shrink-0 text-neutral-500 transition-transform duration-200",
                    isOpen && "rotate-180"
                  )}
                  aria-hidden
                />
              </button>
              <AnimatePresence initial={false}>
                {isOpen ? (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.22, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <div className="flex flex-col gap-3 pb-4 pl-0.5">
                      <p className="text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                        {project.description}
                      </p>
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex w-fit items-center gap-2 rounded-lg border border-dotted border-neutral-300 px-3 py-1.5 text-xs font-medium text-neutral-800 transition-colors hover:bg-neutral-100 dark:border-neutral-700 dark:text-neutral-200 dark:hover:bg-neutral-800/80"
                      >
                        <Github className="size-3.5" aria-hidden />
                        Source code
                      </a>
                    </div>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </li>
          );
        })}
      </ul>
    </section>
  );
}