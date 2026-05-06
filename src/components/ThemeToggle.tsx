"use client";

import { ReactNode, useEffect, useState } from "react";
import Button from "./ui/Button";
import { Icon } from "@iconify/react";

interface Props {
  content?: "text" | "icon";
}

const widthMap = {
  text: "20",
  icon: "30",
};

const SunIcon = ({ content = "text" }: { content?: Props["content"] }) => (
  <Icon
    className="inline"
    icon="line-md:sun-rising-twotone"
    width={widthMap[content]}
    height={widthMap[content]}
  />
);

const MoonIcon = ({ content = "text" }: { content?: Props["content"] }) => (
  <Icon
    className="inline"
    icon="line-md:moon-filled"
    width={widthMap[content]}
    height={widthMap[content]}
  />
);

// ─── Component ─────────────────────────

const ThemeToggle = ({ content = "icon" }: Props) => {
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

  if (dark === null) return null;

  const icon = dark ? (
    <SunIcon content={content} />
  ) : (
    <MoonIcon content={content} />
  );

  const label: ReactNode =
    content === "icon" ? (
      icon
    ) : (
      <span className="flex items-center gap-1">
        {icon}
        {dark ? "Light" : "Dark"}
      </span>
    );

  const type = content === "icon" ? "icon" : "primary";

  return (
    <Button
      onClick={toggle}
      variant={type}
      aria-label={`Switch to ${dark ? "light" : "dark"} mode`}
    >
      {label}
    </Button>
  );
};

export default ThemeToggle;
