import React from "react";

const VARIANT_CLASSES = {
  primary:
    "bg-gradient-to-r from-[#0f2957] via-[#1d4ed8] to-[#0284c7] text-white shadow-md shadow-blue-900/20 hover:brightness-110 dark:from-blue-600 dark:via-blue-500 dark:to-sky-500",
  secondary:
    "border border-slate-300 bg-white text-slate-800 hover:border-blue-400 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900/80 dark:text-slate-100 dark:hover:border-sky-400/60 dark:hover:bg-slate-800",
  ghost:
    "text-slate-700 hover:bg-slate-100 hover:text-blue-700 dark:text-slate-300 dark:hover:bg-slate-800/70 dark:hover:text-sky-300",
};

const SIZE_CLASSES = {
  sm: "px-3.5 py-2 text-xs",
  md: "px-5 py-2.5 text-sm",
  lg: "px-6 py-3 text-sm sm:text-base",
};

export default function Button({
  as = "button",
  variant = "primary",
  size = "md",
  className = "",
  children,
  ...props
}) {
  const Component = as;
  const classes = [
    "inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-950 disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer",
    VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary,
    SIZE_CLASSES[size] || SIZE_CLASSES.md,
    className,
  ].join(" ");

  return (
    <Component className={classes} {...props}>
      {children}
    </Component>
  );
}
