import type { ReactNode } from "react";

export default function SectionEyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="inline-flex items-center gap-2.5 text-xs font-extrabold tracking-[0.12em] text-hope-green uppercase sm:text-sm">
      <span aria-hidden="true" className="h-1 w-6 shrink-0 rounded-full bg-hope-yellow" />
      {children}
    </p>
  );
}
