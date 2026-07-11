import { type ReactNode } from "react";
import Reveal from "./Reveal";

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: ReactNode;
  align?: "start" | "center";
  tone?: "dark" | "light";
  className?: string;
};

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  tone = "dark",
  className = "",
}: SectionHeadingProps) {
  const alignment = align === "center" ? "items-center text-center mx-auto" : "items-start text-start";
  const justify = align === "center" ? "justify-center" : "justify-start";
  const titleColor = tone === "dark" ? "text-navy-950" : "text-white";
  const descColor = tone === "dark" ? "text-navy-700/75" : "text-muted";
  const eyebrowColor = tone === "dark" ? "text-gold-600" : "text-gold-400";

  return (
    <Reveal className={`flex flex-col gap-5 max-w-2xl ${alignment} ${className}`}>
      {eyebrow ? (
        <div className={`flex items-center gap-3 ${justify}`}>
          <span className="h-1.5 w-1.5 rotate-45 bg-gold-500" aria-hidden="true" />
          <span className={`text-xs font-semibold uppercase tracking-[0.2em] ${eyebrowColor}`}>
            {eyebrow}
          </span>
          <span className="h-1.5 w-1.5 rotate-45 bg-gold-500" aria-hidden="true" />
        </div>
      ) : null}
      <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-heading font-semibold tracking-tight ${titleColor}`}>
        {title}
      </h2>
      {description ? (
        <p className={`text-base sm:text-lg leading-relaxed ${descColor}`}>{description}</p>
      ) : null}
    </Reveal>
  );
}
