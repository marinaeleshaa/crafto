"use client";

import { useState, useEffect } from "react";

const useTheme = () => {
      // ? null cause we don't know yet and to prevent hydrate
  const [dark, setDark] = useState<boolean | null>(null);

  // to define initial state
  useEffect(() => {
    const saved = localStorage.getItem("theme");

    const isDark =
      saved === "dark" ||
      (!saved && window.matchMedia("(prefers-color-scheme: dark)").matches);

    setDark(isDark);
  }, []);

  useEffect(() => {
    if (dark === null) return;

    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem("theme", dark ? "dark" : "light");
  }, [dark]);

  const toggle = () => setDark((prev) => (prev === null ? false : !prev));
  return { dark, toggle };
}

export default useTheme
