"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  ChevronDown,
  User,
  Code2,
  FolderCode,
  Sparkles,
  Mail,
  Home,
  Newspaper,
  BookOpen,
  Heart,
  Glasses,
} from "lucide-react";

import { AnimatedThemeToggler } from "@/components/ui/animated-theme-toggler";
import { LineHoverLink } from "@/components/ui/line-hover-link";
import { MobiusLoopIcon } from "@/components/mobius-loop-icon";
import { useSensoryUI } from "@/lib/provider";
import { cn } from "@/lib/utils";

interface SectionItem {
  id: string;
  label: string;
  icon: React.ElementType;
  path?: string;
}

const SECTIONS: SectionItem[] = [
  { id: "header", label: "Home", icon: Home },
  { id: "overview", label: "Overview", icon: User },
  { id: "technologies", label: "Skills", icon: Code2 },
  { id: "projects", label: "Projects", icon: FolderCode, path: "/projects" },
  { id: "github", label: "Open Source", icon: Sparkles },
  { id: "contact", label: "Contact", icon: Mail },
  { id: "blog", label: "Blogs", icon: Newspaper, path: "/blog" },
  { id: "books", label: "Books", icon: BookOpen, path: "/books" },
  { id: "favorites", label: "Favorites", icon: Heart, path: "/favorites" },
  { id: "read", label: "Read", icon: Glasses, path: "/read" },
];

const activeNavClass =
  "text-neutral-900 dark:text-neutral-100 font-semibold hover:opacity-90";

const inactiveNavClass =
  "text-neutral-700 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-neutral-100";

export default function Navbar() {
  const router = useRouter();
  const pathname = usePathname();
  const { playSound } = useSensoryUI();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const isHome = pathname === "/";
  const isProjects =
    pathname === "/projects" || pathname.startsWith("/projects/");

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setDropdownOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const handleNavigate = useCallback(
    (item: SectionItem) => {
      void playSound("navigation.forward");
      setDropdownOpen(false);

      if (item.path) {
        router.push(item.path);
        return;
      }

      const element = document.getElementById(item.id);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      } else {
        router.push(`/#${item.id}`);
      }
    },
    [playSound, router]
  );

  const toggleDropdown = () => {
    setDropdownOpen((prev) => {
      const next = !prev;
      if (next) {
        void playSound("overlay.open");
      } else {
        void playSound("overlay.close");
      }
      return next;
    });
  };

  return (
    <nav className="flex w-full select-none items-center justify-between px-4 py-2.5 font-sans sm:px-6">
      <a
        href="/"
        onClick={(e) => {
          e.preventDefault();
          void playSound("interaction.subtle");
          router.push("/");
        }}
        className="text-neutral-900 transition-opacity hover:opacity-80 dark:text-neutral-50"
        aria-label="Home"
      >
        <MobiusLoopIcon className="size-7 sm:size-8" />
      </a>

      <div className="flex items-center gap-3 text-xs font-medium text-neutral-700 sm:gap-4 sm:text-sm dark:text-neutral-300">
        <LineHoverLink
          href="/"
          variant="slide"
          onClick={(e) => {
            e.preventDefault();
            void playSound("navigation.tab");
            router.push("/");
          }}
          className={cn(isHome ? activeNavClass : inactiveNavClass)}
        >
          Home
        </LineHoverLink>

        <LineHoverLink
          href="/projects"
          variant="slide"
          onClick={(e) => {
            e.preventDefault();
            void playSound("navigation.tab");
            router.push("/projects");
          }}
          className={cn(isProjects ? activeNavClass : inactiveNavClass)}
        >
          Projects
        </LineHoverLink>

        <div className="relative" ref={dropdownRef}>
          <button
            type="button"
            onClick={toggleDropdown}
            className="flex cursor-pointer items-center gap-0.5 transition-colors hover:text-neutral-900 dark:hover:text-neutral-100"
          >
            <span>More</span>
            <ChevronDown className="h-3.5 w-3.5 opacity-70" />
          </button>

          {dropdownOpen && (
            <div className="absolute right-0 z-50 mt-2 flex w-36 flex-col rounded-xl border border-dotted border-neutral-300 bg-white/95 py-1.5 font-mono text-xs shadow-lg backdrop-blur-md dark:border-neutral-800 dark:bg-neutral-900/95">
              {SECTIONS.filter((item) =>
                ["blog", "books", "favorites", "read"].includes(item.id)
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavigate(item)}
                  className="flex cursor-pointer items-center justify-between px-3 py-1.5 text-left text-neutral-700 transition-colors hover:bg-neutral-100 hover:text-neutral-900 dark:text-neutral-300 dark:hover:bg-neutral-800/60 dark:hover:text-neutral-100"
                >
                  <span>{item.label}</span>
                  <span className="text-[10px] opacity-60">↗</span>
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="flex items-center justify-center">
          <AnimatedThemeToggler />
        </div>
      </div>
    </nav>
  );
}