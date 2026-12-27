"use client";

import * as React from "react";
import {
  Button as BaseButton,
  buttonVariants,
} from "@/components/ui/button";
import { unlockAudioContext } from "@/lib/engine";
import { useSensoryUI } from "@/lib/provider";
import type { SoundRole } from "@/lib/sound-roles";

const DEFAULT_BUTTON_SOUND = "interaction.tap" as const;

const Button = React.forwardRef<
  HTMLButtonElement,
  React.ComponentProps<typeof BaseButton> & {
    /** Sound to play on click. Defaults to "interaction.tap". Set to false to disable. */
    sound?: SoundRole | false;
    /** Per-component volume multiplier (0–1). Stacks with master volume. */
    volume?: number;
  }
>(function SensoryButton(
  { sound, volume, onClick, onPointerDown, ...props },
  ref
) {
  const { playSound } = useSensoryUI();

  const handlePointerDown = React.useCallback(
    (e: React.PointerEvent<HTMLButtonElement>) => {
      unlockAudioContext();
      onPointerDown?.(e);
    },
    [onPointerDown]
  );

  const handleClick = React.useCallback(
    (e: React.MouseEvent<HTMLButtonElement>) => {
      unlockAudioContext();
      if (sound !== false)
        void playSound(sound ?? DEFAULT_BUTTON_SOUND, { volume });
      onClick?.(e);
    },
    [sound, volume, playSound, onClick]
  );

  return (
    <BaseButton
      ref={ref}
      {...props}
      onPointerDown={handlePointerDown}
      onClick={handleClick}
    />
  );
});

export { Button, buttonVariants };
