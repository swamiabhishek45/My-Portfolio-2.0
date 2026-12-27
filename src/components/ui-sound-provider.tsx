"use client";

import { useEffect } from "react";

import { uiClickSound } from "@/lib/ui-click-sound";
import { toggleThemeWithAnimation } from "@/lib/theme-toggle";

const INTERACTIVE =
  "button, a[href], [role='button'], summary, [data-ui-click]";

export function UiSoundProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const unlock = () => uiClickSound.unlock();

    const onPointerDown = (e: PointerEvent) => {
      if (e.button !== 0) return;
      const target = e.target;
      if (!(target instanceof Element)) return;
      if (target.closest("input, textarea, select, [contenteditable='true']")) {
        return;
      }
      if (target.closest("[data-theme-toggle]")) return;
      if (!target.closest(INTERACTIVE)) return;

      uiClickSound.unlock();
      uiClickSound.playPress();
    };

    const onKeyDown = (e: KeyboardEvent) => {
      unlock();

      if (e.key === "d" || e.key === "D") {
        if (e.metaKey || e.ctrlKey || e.altKey || e.repeat) return;
        const target = e.target;
        if (target instanceof HTMLElement) {
          if (target.isContentEditable) return;
          const tag = target.tagName;
          if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
        }
        e.preventDefault();
        void toggleThemeWithAnimation({
          origin: {
            x: window.innerWidth / 2,
            y: window.innerHeight / 2,
          },
        });
      }
    };

    window.addEventListener("pointerdown", onPointerDown, true);
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keydown", unlock, true);

    return () => {
      window.removeEventListener("pointerdown", onPointerDown, true);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keydown", unlock, true);
    };
  }, []);

  return children;
}