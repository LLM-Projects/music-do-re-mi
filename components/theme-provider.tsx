"use client";
// components/theme-provider.tsx 
// Keeps track of the current theme ("light" | "dark" | "system"), saves the
// choice in localStorage, and puts the matching class on <html> so Tailwind's
// `dark:` styles switch on and off.

import type React from "react";
import { createContext, useContext, useEffect, useState } from "react";

type Theme = "dark" | "light" | "system";

type ThemeProviderProps = {
  children: React.ReactNode;
  defaultTheme?: Theme;
  storageKey?: string;
};

type ThemeProviderState = {
  theme: Theme;
  setTheme: (theme: Theme) => void;
};

const initialState: ThemeProviderState = {
  theme: "system",
  setTheme: () => null,
};

const ThemeProviderContext = createContext<ThemeProviderState>(initialState);

export function ThemeProvider({
  children,
  defaultTheme = "system",
  storageKey = "theme",
  ...props
}: ThemeProviderProps) {
  // FIX: the old code read localStorage while creating the state. The server
  // (and the static HTML) always uses `defaultTheme`, so a visitor who had
  // saved "dark" got a React hydration mismatch. We now start with the default
  // (same as the server) and load the saved value in an effect after mount.
  const [theme, setThemeState] = useState<Theme>(defaultTheme);

  // After the first render in the browser, load any saved choice.
  useEffect(() => {
    try {
      const saved = localStorage.getItem(storageKey) as Theme | null;
      if (saved === "light" || saved === "dark" || saved === "system") {
        setThemeState(saved);
      }
    } catch {
      /* localStorage can be unavailable (private mode); ignore */
    }
  }, [storageKey]);

  // Whenever the theme changes, update the class on <html>.
  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove("light", "dark");

    if (theme === "system") {
      const systemTheme = window.matchMedia("(prefers-color-scheme: dark)")
        .matches
        ? "dark"
        : "light";
      root.classList.add(systemTheme);
      return;
    }

    root.classList.add(theme);
  }, [theme]);

  const value: ThemeProviderState = {
    theme,
    setTheme: (next: Theme) => {
      try {
        localStorage.setItem(storageKey, next);
      } catch {
        /* ignore storage errors */
      }
      setThemeState(next);
    },
  };

  return (
    <ThemeProviderContext.Provider {...props} value={value}>
      {children}
    </ThemeProviderContext.Provider>
  );
}

// Hook other components use: const { theme, setTheme } = useTheme();
export const useTheme = () => {
  const context = useContext(ThemeProviderContext);

  if (context === undefined)
    throw new Error("useTheme must be used within a ThemeProvider");

  return context;
};
