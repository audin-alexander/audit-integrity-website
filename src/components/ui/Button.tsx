import { type ReactNode } from "react";
import Link from "next/link";

type BaseProps = {
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  size?: "md" | "lg";
  className?: string;
};

type ButtonAsLink = BaseProps & {
  href: string;
  onClick?: () => void;
  type?: never;
};

type ButtonAsButton = BaseProps & {
  href?: never;
  onClick?: () => void;
  type?: "button" | "submit";
};

type ButtonProps = ButtonAsLink | ButtonAsButton;

const variantStyles: Record<NonNullable<BaseProps["variant"]>, string> = {
  primary:
    "bg-gold-500 text-navy-950 shadow-sm shadow-gold-500/20 hover:bg-gold-400 hover:shadow-lg hover:shadow-gold-500/25 focus-visible:outline-gold-500",
  secondary:
    "bg-transparent text-white border border-white/25 hover:border-gold-400/60 hover:bg-white/5 hover:text-gold-300 focus-visible:outline-white",
  ghost:
    "bg-transparent text-navy-900 border border-navy-900/15 hover:border-gold-500/50 hover:bg-gold-500/5 hover:text-gold-600 focus-visible:outline-navy-900",
};

const sizeStyles: Record<NonNullable<BaseProps["size"]>, string> = {
  md: "px-5 py-2.5 text-sm",
  lg: "px-7 py-3.5 text-base",
};

const base =
  "inline-flex items-center justify-center gap-2 rounded-xl font-semibold tracking-wide transition-all duration-300 ease-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98]";

export default function Button({
  children,
  variant = "primary",
  size = "md",
  className = "",
  href,
  onClick,
  type = "button",
}: ButtonProps) {
  const classes = `${base} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`;

  if (href) {
    return (
      <Link href={href} onClick={onClick} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes}>
      {children}
    </button>
  );
}
