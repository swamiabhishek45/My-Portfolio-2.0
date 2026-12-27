"use client";

import { Github } from "lucide-react";

import type { MiniProject } from "@/data/mini-projects";
import { Button } from "@/components/ui/sensory-ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/sensory-ui/accordion";
import { cn } from "@/lib/utils";

export function MiniProjectsSection({
  projects,
}: {
  projects: MiniProject[];
}) {
  if (projects.length === 0) {
    return null;
  }

  return (
    <section className="flex flex-col gap-3 px-1">
      <h2 className="font-mono text-sm font-medium text-neutral-600 dark:text-neutral-400">
        Mini / Side projects
      </h2>
      <Accordion
        type="single"
        collapsible
        className="divide-y divide-dotted divide-neutral-300 dark:divide-neutral-800"
        expandSound="overlay.expand"
        collapseSound="overlay.collapse"
      >
        {projects.map((project) => (
          <AccordionItem
            key={project.name}
            value={project.name}
            className="border-0"
          >
            <AccordionTrigger
              className={cn(
                "py-3.5 hover:no-underline hover:bg-neutral-100/50 dark:hover:bg-neutral-900/40",
                "[&>svg]:text-neutral-500"
              )}
            >
              <span className="flex min-w-0 flex-1 items-center gap-3 pr-2">
                <span className="truncate text-left text-sm font-semibold text-neutral-900 dark:text-neutral-100">
                  {project.name}
                </span>
                <span className="ml-auto shrink-0 font-mono text-xs text-neutral-500">
                  {project.year}
                </span>
              </span>
            </AccordionTrigger>
            <AccordionContent className="flex flex-col gap-3 pb-4 text-sm">
              <p className="leading-relaxed text-neutral-600 dark:text-neutral-400">
                {project.description}
              </p>
              <Button
                variant="outline"
                size="sm"
                sound="navigation.forward"
                className="h-8 w-fit gap-2 border-dotted font-medium"
                asChild
              >
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Github className="size-3.5" aria-hidden />
                  Source code
                </a>
              </Button>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}