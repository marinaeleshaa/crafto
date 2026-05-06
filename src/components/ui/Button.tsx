// import { ReactNode } from "react";

// export interface IButtonStyle {
//   extraClasses?: string;
//   width?: "fit" | "full";
//   variant?:
//     | "primary"
//     | "secondary"
//     | "pop"
//     | "outline"
//     | "ghost"
//     | "link"
//     | "icon";
//   size?: "xs" | "sm" | "md" | "lg";
//   disabled?: boolean;
//   rounded?: "sm" | "md" | "lg" | "xl" | "2xl" | "3xl" | "full";
//   type?: "button" | "submit" | "reset";
//   textTransform?: "uppercase" | "lowercase" | "capitalize" | "normal-case";
//   children: ReactNode;
//   onClickAction?: () => void;
// }

// function variantClass(variant: IButtonStyle["variant"]) {
//   switch (variant) {
//     case "primary":
//       return "bg-primary text-primary-foreground group-hover:shadow-lg group-hover:shadow-primary/25 ";
//     case "secondary":
//       return "bg-secondary text-secondary-foreground  group-hover:shadow-lg group-hover:shadow-secondary/25";
//     case "pop":
//       return "bg-pop text-pop-foreground  group-hover:shadow-lg group-hover:shadow-pop/250";
//     case "outline":
//       return "border-2 border-primary/30 group-hover:border-primary text-primary group-hover:shadow-lg group-hover:shadow-primary/25";
//     case "ghost":
//       return "group-hover:text-pop-foreground group-hover:shadow-lg group-hover:shadow-pop/25";
//     case "link":
//       return "text-foreground  hover:text-secondary-foreground";
//     case "icon":
//       return " text-pop/80 hover:text-pop p-0!";
//   }
// }

// function sizeClass(size: IButtonStyle["size"]) {
//   switch (size) {
//     case "xs":
//       return "px-2 py-1 text-xs";
//     case "sm":
//       return "px-3 py-1.5 text-sm";
//     case "md":
//       return "px-4 py-2 text-base";
//     case "lg":
//       return "px-5 py-3 text-lg";
//   }
// }

// const Button = (props: IButtonStyle) => {
//   const {
//     children,
//     disabled,
//     textTransform,
//     type,
//     extraClasses,
//     rounded = "xl",
//     size = "md",
//     variant = "pop",
//     width = "fit",
//     onClickAction,
//   } = props;
//   return (
//     <button
//       type={type}
//       onClick={onClickAction}
//       className={`group relative   active:scale-[0.98] tracking-wider flex justify-center items-center font-semibold overflow-hidden myTransition hover:scale-102 ${disabled ? "opacity-50 cursor-not-allowed! hover:scale-100!" : "cursor-pointer"} ${extraClasses} ${variantClass(variant)} ${sizeClass(size)} rounded-${rounded} w-${width} ${textTransform}`}
//     >
//       <div className="relative z-10 w-full flex items-center h-full justify-center gap-2 text-nowrap">
//         {children}
//       </div>

//       {variant === "primary" ||
//         variant === "ghost" ||
//         (variant === "pop" && (
//           <span className="absolute inset-0 bg-linear-to-r from-primary/70 duration-700! to-pop opacity-0 group-hover:opacity-100 myTransition"></span>
//         ))}

//       {variant === "secondary" ||
//         (variant === "ghost" && (
//           <span className="absolute inset-0 bg-linear-to-r from-foreground/40 duration-700! to-primary/10 opacity-0 group-hover:opacity-100 myTransition"></span>
//         ))}
//     </button>
//   );
// };

// export default Button;
























import { ReactNode, MouseEvent } from "react";

export interface IButtonProps {
  extraClasses?: string;
  width?: "fit" | "full";
  variant?: "primary" | "secondary" | "pop" | "outline" | "ghost" | "link" | "icon";
  size?: "xs" | "sm" | "md" | "lg";
  disabled?: boolean;
  rounded?: "sm" | "md" | "lg" | "xl" | "2xl" | "3xl" | "full";
  type?: "button" | "submit" | "reset";
  textTransform?: "uppercase" | "lowercase" | "capitalize" | "normal-case";
  children: ReactNode;
  onClick?: (e: MouseEvent<HTMLButtonElement>) => void;
}

// ─── Lookup maps (safe for Tailwind JIT — no dynamic class construction) ──────

const widthMap: Record<NonNullable<IButtonProps["width"]>, string> = {
  fit: "w-fit",
  full: "w-full",
};

const roundedMap: Record<NonNullable<IButtonProps["rounded"]>, string> = {
  sm: "rounded-sm",
  md: "rounded-md",
  lg: "rounded-lg",
  xl: "rounded-xl",
  "2xl": "rounded-2xl",
  "3xl": "rounded-3xl",
  full: "rounded-full",
};

const sizeMap: Record<NonNullable<IButtonProps["size"]>, string> = {
  xs: "px-2 py-1 text-xs",
  sm: "px-3 py-1.5 text-sm",
  md: "px-4 py-2 text-base",
  lg: "px-5 py-3 text-lg",
};

const variantMap: Record<NonNullable<IButtonProps["variant"]>, string> = {
  primary:
    "bg-primary text-primary-foreground group-hover:shadow-lg group-hover:shadow-primary/25",
  secondary:
    "bg-secondary text-secondary-foreground group-hover:shadow-lg group-hover:shadow-secondary/25",
  pop:
    "bg-pop text-pop-foreground group-hover:shadow-lg group-hover:shadow-pop/25",
  outline:
    "border-2 border-primary/30 group-hover:border-primary text-primary group-hover:shadow-lg group-hover:shadow-primary/25",
  ghost:
    "group-hover:text-pop-foreground group-hover:shadow-lg group-hover:shadow-pop/25",
  link: "text-foreground hover:text-secondary-foreground",
  icon: "text-pop/80 hover:text-pop !p-0",
};

const textTransformMap: Record<
  NonNullable<IButtonProps["textTransform"]>,
  string
> = {
  uppercase: "uppercase",
  lowercase: "lowercase",
  capitalize: "capitalize",
  "normal-case": "normal-case",
};


const PrimaryGhostPopShimmer = () => (
  <span
    aria-hidden="true"
    className="absolute inset-0 bg-linear-to-r from-primary/70 to-pop opacity-0 group-hover:opacity-100 transition-opacity duration-700!"
  />
);

const SecondaryGhostShimmer = () => (
  <span
    aria-hidden="true"
    className="absolute inset-0 bg-linear-to-r from-foreground/40 to-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700!"
  />
);

//? ─── Component ────────────────────────────────────────────────────────────────

const Button = ({
  children,
  disabled = false,
  textTransform = "capitalize",
  type = "button",
  extraClasses = "",
  rounded = "xl",
  size = "md",
  variant = "primary",
  width = "fit",
  onClick,
}: IButtonProps) => {
  const disabledClasses = disabled
    ? "opacity-50 !cursor-not-allowed !hover:scale-100 pointer-events-none"
    : "cursor-pointer";

  const classes = [
    //* Base
    "group relative active:scale-[0.98] tracking-wider",
    "flex justify-center items-center font-semibold overflow-hidden",
    "myTransition hover:scale-[1.02]",
    //* Computed
    widthMap[width],
    variantMap[variant],
    sizeMap[size],
    roundedMap[rounded],
    textTransformMap[textTransform],
    disabledClasses,
    extraClasses,
  ]
    .filter(Boolean)
    .join(" ");

  const showPrimaryGhostPopShimmer =
    variant === "primary" || variant === "ghost" || variant === "pop";

  const showSecondaryGhostShimmer =
    variant === "secondary" || variant === "ghost";

  return (
    <button
      type={type}
      disabled={disabled}
      aria-disabled={disabled}
      onClick={disabled ? undefined : onClick}
      className={classes}
    >
      {/* Content */}
      <div className="relative z-10 w-full flex items-center h-full justify-center gap-2 text-nowrap">
        {children}
      </div>

      {/* Shimmer overlays — fixed conditional rendering */}
      {showPrimaryGhostPopShimmer && <PrimaryGhostPopShimmer />}
      {showSecondaryGhostShimmer && <SecondaryGhostShimmer />}
    </button>
  );
};

export default Button;
