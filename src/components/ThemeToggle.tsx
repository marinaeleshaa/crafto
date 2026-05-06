"use client";

import { ReactNode, useEffect, useState } from "react";
import Button from "./ui/Button";
import { Icon } from "@iconify/react";

interface Props {
  content?: "text" | "icon";
}

const SunIcon = () => (
  <Icon
    className="inline"
    icon="line-md:sun-rising-twotone"
    width="30"
    height="30"
  />
);

const MoonIcon = () => (
  <Icon className="inline" icon="line-md:moon-filled" width="30" height="30" />
);

const getInitialDark = (): boolean => {
  const saved = localStorage.getItem("theme");
  if (saved) return saved === "dark";
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
};

const ThemeToggle = ({ content = "text" }: Props) => {
  const [dark, setDark] = useState(getInitialDark);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem("theme", dark ? "dark" : "light");
  }, [dark]);

  const toggle = () => setDark((prev) => !prev);

  const icon = dark ? <MoonIcon /> : <SunIcon />;
  const label: ReactNode =
    content === "icon" ? (
      icon
    ) : (
      <span className="flex items-center gap-1">
        {icon}
        {dark ? "Dark" : "Light"}
      </span>
    );
  return (
    <Button
      onClick={toggle}
      variant="icon"
      aria-label={`Switch to ${dark ? "light" : "dark"} mode`}
    >
      {label}
    </Button>
  );
};

export default ThemeToggle;
