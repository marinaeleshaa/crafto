"use client";
import { ReactNode } from "react";
import Button from "../../ui/Button";
import { Icon } from "@iconify/react";
import useTheme from "./useTheme";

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
  const { dark, toggle } = useTheme();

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
