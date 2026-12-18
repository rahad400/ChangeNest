import type { ReactNode } from "react";

// Section heading er shared style. Prottek section e same rhythm thake.
type SectionHeadingProps = {
  id?: string;
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  action?: ReactNode;
  demo?: string;
  className?: string;
};

export const SectionHeading = ({
  id,
  eyebrow,
  title,
  description,
  align = "left",
  action,
  demo,
  className = "",
}: SectionHeadingProps) => {
  const centered = align === "center";

  return (
    <div
      className={`flex flex-col gap-6 ${
        centered
          ? "items-center text-center"
          : "sm:flex-row sm:items-end sm:justify-between"
      } ${className}`}
    >
      <div className="max-w-2xl">
        <p
          className={`inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-leaf dark:text-moss ${
            centered ? "justify-center" : ""
          }`}
        >
          <span aria-hidden="true" className="h-px w-6 bg-gold" />
          {eyebrow}
          <span aria-hidden="true" className="h-px w-6 bg-gold" />
          {demo ? <span className="normal-case tracking-normal text-stone">({demo})</span> : null}
        </p>

        <h2
          id={id}
          className="mt-4 text-balance font-serif text-4xl font-normal leading-[1.08] tracking-tight text-ink sm:text-5xl"
        >
          {title}
        </h2>

        {description ? (
          <p className="mt-4 max-w-xl text-sm leading-7 text-stone sm:text-base">
            {description}
          </p>
        ) : null}
      </div>

      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
};

// Gold primary button — hero ar CTA te use hoy.
export const primaryButtonStyles =
  "group inline-flex items-center justify-center gap-2 rounded-full bg-gold px-6 py-3.5 text-sm font-bold text-forest-deep shadow-lg shadow-gold/25 transition duration-300 hover:-translate-y-0.5 hover:bg-[#f0c678] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-leaf focus-visible:ring-offset-2 focus-visible:ring-offset-canvas active:translate-y-0 motion-reduce:transform-none";

// Forest outline button.
export const secondaryButtonStyles =
  "group inline-flex items-center justify-center gap-2 rounded-full border border-forest/25 bg-surface px-6 py-3.5 text-sm font-bold text-forest transition duration-300 hover:-translate-y-0.5 hover:border-forest hover:bg-forest hover:text-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-leaf focus-visible:ring-offset-2 focus-visible:ring-offset-canvas active:translate-y-0 dark:border-moss/40 dark:text-moss dark:hover:bg-moss dark:hover:text-forest-deep motion-reduce:transform-none";

export const arrowStyles =
  "h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 motion-reduce:transform-none";

export const cardStyles =
  "rounded-[1.75rem] border border-line bg-surface shadow-sm shadow-forest/5";
