import type { ReactNode } from "react";

export function WorkCaption({
  name,
  tag,
  children,
}: {
  name: string;
  tag: string;
  children: ReactNode;
}) {
  return (
    <div className="mt-4.5">
      <div className="flex items-baseline justify-between">
        <h3 className="font-display text-[21px] font-bold text-navy">{name}</h3>
        <span className="text-[11px] font-semibold tracking-[0.12em] text-accent">
          {tag}
        </span>
      </div>
      <p className="mt-1.5 text-[14.5px] leading-relaxed text-navy/70">{children}</p>
    </div>
  );
}
