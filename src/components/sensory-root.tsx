"use client";

import { useEffect } from "react";

import { SensoryUIProvider, useSensoryUI } from "@/lib/provider";
import { toggleThemeWithAnimation } from "@/lib/theme-toggle";

function ThemeShortcutListener() {
  const { playSound } = useSensoryUI();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "d" && e.key !== "D") return;
      if (e.metaKey || e.ctrlKey || e.altKey || e.repeat) return;
      const target = e.target;
      if (target instanceof HTMLElement) {
        if (target.isContentEditable) return;
        const tag = target.tagName;
        if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      }
      e.preventDefault();
      void playSound("interaction.toggle");
      void toggleThemeWithAnimation({
        origin: {
          x: window.innerWidth / 2,
          y: window.innerHeight / 2,
        },
      });
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [playSound]);

  return null;
}

export function SensoryRoot({ children }: { children: React.ReactNode }) {
  return (
    <SensoryUIProvider
      config={{
        enabled: true,
        volume: 0.4,
        theme: "crisp",
        reducedMotion: "force-on",
      }}
    >
      <ThemeShortcutListener />
      {children}
    </SensoryUIProvider>
  );
}