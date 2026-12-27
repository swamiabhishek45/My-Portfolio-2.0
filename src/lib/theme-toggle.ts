import { flushSync } from "react-dom";

import { uiClickSound } from "@/lib/ui-click-sound";

export function getIsDarkTheme(): boolean {
  return document.documentElement.classList.contains("dark");
}

export async function toggleThemeWithAnimation(options?: {
  origin?: { x: number; y: number };
  duration?: number;
  playSound?: boolean;
}): Promise<void> {
  if (typeof document === "undefined") return;

  const duration = options?.duration ?? 400;
  const playSound = options?.playSound !== false;

  if (playSound) {
    uiClickSound.unlock();
    uiClickSound.playPress();
  }

  const isDark = getIsDarkTheme();
  const newTheme = !isDark;

  const runToggle = () => {
    flushSync(() => {
      document.documentElement.classList.toggle("dark", newTheme);
      localStorage.setItem("theme", newTheme ? "dark" : "light");
    });
  };

  const x = options?.origin?.x ?? window.innerWidth / 2;
  const y = options?.origin?.y ?? window.innerHeight / 2;

  if (!document.startViewTransition) {
    runToggle();
    return;
  }

  await document.startViewTransition(runToggle).ready;

  const maxRadius = Math.hypot(
    Math.max(x, window.innerWidth - x),
    Math.max(y, window.innerHeight - y)
  );

  document.documentElement.animate(
    {
      clipPath: [
        `circle(0px at ${x}px ${y}px)`,
        `circle(${maxRadius}px at ${x}px ${y}px)`,
      ],
    },
    {
      duration,
      easing: "ease-in-out",
      pseudoElement: "::view-transition-new(root)",
    }
  );
}