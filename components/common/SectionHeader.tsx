import type { ReactNode } from "react";
import SectionEyebrow from "./SectionEyebrow";

export default function SectionHeader({
  id,
  subtitle,
  title,
  highlight,
  description,
  as: Heading = "h2",
  centered = false,
}: {
  id: string;
  subtitle: string;
  title: ReactNode;
  highlight?: string;
  description?: string;
  as?: "h1" | "h2";
  centered?: boolean;
}) {
  const headingStyle = Heading === "h1"
    ? "mt-4 text-[clamp(2rem,5vw,5.8rem)] leading-[1.02] tracking-[-0.055em] uppercase"
    : "mt-3 text-[clamp(1.7rem,4vw,3.5rem)] leading-[1.08] tracking-[-0.035em] text-balance";

  return (
    <div className={centered ? "text-center" : undefined}>
      <SectionEyebrow>{subtitle}</SectionEyebrow>
      <Heading id={id} className={`${headingStyle} font-heading font-extrabold text-hope-ink`}>
        {title}
        {highlight && <> <span className="text-hope-green">{highlight}</span></>}
      </Heading>
      {description && (
        <p className={`mt-4 max-w-3xl text-sm leading-relaxed text-hope-muted sm:text-base ${centered ? "mx-auto" : ""}`}>
          {description}
        </p>
      )}
    </div>
  );
}
