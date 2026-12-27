"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { Moon, Sun } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/sensory-ui/button"
import {
  getIsDarkTheme,
  toggleThemeWithAnimation,
} from "@/lib/theme-toggle"

interface AnimatedThemeTogglerProps
  extends React.ComponentProps<typeof Button> {
  duration?: number
}

export const AnimatedThemeToggler = ({
  className,
  duration = 400,
  ...props
}: AnimatedThemeTogglerProps) => {
  const [isDark, setIsDark] = useState(false)
  const buttonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const updateTheme = () => {
      setIsDark(getIsDarkTheme())
    }

    updateTheme()

    const observer = new MutationObserver(updateTheme)
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    })

    return () => observer.disconnect()
  }, [])

  const toggleTheme = useCallback(async () => {
    if (!buttonRef.current) return

    const { top, left, width, height } =
      buttonRef.current.getBoundingClientRect()

    await toggleThemeWithAnimation({
      duration,
      origin: { x: left + width / 2, y: top + height / 2 },
    })

    setIsDark(getIsDarkTheme())
  }, [duration])

  return (
    <Button
      ref={buttonRef}
      type="button"
      variant="ghost"
      size="icon-sm"
      data-theme-toggle
      sound="interaction.toggle"
      onClick={toggleTheme}
      className={cn(className)}
      {...props}
    >
      {isDark ? <Sun /> : <Moon />}
      <span className="sr-only">Toggle theme</span>
    </Button>
  )
}
