"use client";

import type { CSSProperties } from "react";
import { resolveTechMeta } from "@/lib/tech-meta";
import { cn } from "@/lib/utils";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

export function TechStackIcons({
  items,
  max = 8,
  className,
  iconClassName,
}: {
  items: string[];
  max?: number;
  className?: string;
  iconClassName?: string;
}) {
  const resolved = items
    .map((name) => ({ name, meta: resolveTechMeta(name) }))
    .filter((entry): entry is { name: string; meta: NonNullable<typeof entry.meta> } =>
      Boolean(entry.meta?.icon)
    );

  const visible = resolved.slice(0, max);
  const hiddenCount = resolved.length - visible.length;

  if (visible.length === 0) {
    return null;
  }

  return (
    <TooltipProvider delayDuration={200}>
      <ul
        className={cn("flex flex-wrap items-center gap-1", className)}
        aria-label="Tech stack"
      >
        {visible.map(({ name, meta }) => {
          const Icon = meta.icon!;
          const monoOnDark =
            meta.color.toLowerCase() === "#000000" &&
            (meta.darkColor ?? meta.color).toLowerCase() === "#ffffff";
          return (
            <li key={name} className="leading-none">
              <Tooltip>
                <TooltipTrigger asChild>
                  <button
                    type="button"
                    className={cn(
                      "skill-icon inline-flex cursor-default items-center justify-center p-0.5",
                      monoOnDark &&
                        "dark:[&_img]:brightness-0 dark:[&_img]:invert dark:[&_svg]:brightness-0 dark:[&_svg]:invert",
                      iconClassName
                    )}
                    style={
                      {
                        color: meta.color,
                        "--skill-icon-dark": meta.darkColor ?? meta.color,
                      } as CSSProperties
                    }
                  >
                    <Icon className="size-[18px] shrink-0" aria-hidden />
                    <span className="sr-only">{name}</span>
                  </button>
                </TooltipTrigger>
                <TooltipContent side="top">{meta.label}</TooltipContent>
              </Tooltip>
            </li>
          );
        })}
        {hiddenCount > 0 ? (
          <li className="leading-none">
            <Tooltip>
              <TooltipTrigger asChild>
                <span className="inline-flex items-center px-0.5 font-mono text-xs font-semibold text-neutral-700 dark:text-neutral-100">
                  +{hiddenCount}
                </span>
              </TooltipTrigger>
              <TooltipContent side="top">
                {hiddenCount} more technologies
              </TooltipContent>
            </Tooltip>
          </li>
        ) : null}
      </ul>
    </TooltipProvider>
  );
}