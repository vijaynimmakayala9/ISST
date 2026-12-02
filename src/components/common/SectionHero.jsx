import { sectionThemes } from "../../sectionThemes";
import React from "react";

export default function SectionHero({
  section,
  title,
  description,
  label,
  actionLabel,
  onAction,
  actionIcon,
  actionDisabled = false,
  illustration,
}) {
  const theme = sectionThemes[section];
  return (
    <section
      data-section-hero
      style={
        theme
          ? { "--hero-illustration-color": theme.illustrationColor }
          : undefined
      }
      className={`relative isolate flex min-h-[200px] w-full items-center justify-between gap-6 overflow-hidden rounded-2xl bg-gradient-to-r px-5 py-6 text-white shadow-lg sm:px-8 ${theme?.hero ?? "from-[#312E81] via-[#4338CA] to-[#6366F1] shadow-indigo-200"}`}
    >
      <svg
        className="pointer-events-none absolute inset-0 -z-10 h-full w-full"
        viewBox="0 0 1440 240"
        preserveAspectRatio="none"
        fill="none"
        aria-hidden="true"
      >
        {/* Top Wave */}
        <path
          d="M700 0C880 170 1080 -30 1440 70V0H700Z"
          fill="white"
          fillOpacity="0.15"
        />

        {/* Bottom Waves */}
        <path
          d="M450 240C700 60 950 280 1180 130C1300 55 1380 100 1440 80V240H450Z"
          fill="white"
          fillOpacity="0.16"
        />

        <path
          d="M650 240C850 120 1050 260 1220 160C1330 100 1390 145 1440 125V240H650Z"
          fill="white"
          fillOpacity="0.15"
        />

        {/* Decorative Lines */}
        <path
          d="M750 0C850 180 1150 20 1440 110"
          stroke="white"
          strokeOpacity="0.12"
          strokeWidth="1.5"
        />

        <path
          d="M650 240C850 80 1100 270 1440 120"
          stroke="white"
          strokeOpacity="0.12"
          strokeWidth="1.5"
        />

        {/* Decorative Circles */}
        <circle cx="1280" cy="120" r="110" stroke="white" strokeOpacity="0.1" />

        <circle cx="1280" cy="120" r="90" fill="white" fillOpacity="0.05" />

        <circle cx="80" cy="20" r="130" fill="white" fillOpacity="0.025" />
      </svg>
      <div className="relative z-10 min-w-0 flex-1">
        {label && (
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5">
            <span
              aria-hidden="true"
              className="h-2 w-2 shrink-0 rounded-full bg-white/70"
            />
            <span className="text-[11px] font-semibold uppercase tracking-widest text-white/90">
              {label}
            </span>
          </div>
        )}
        <h1 className="break-words text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl">
          {title}
        </h1>
        {description && (
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-white/90 sm:text-base">
            {description}
          </p>
        )}
        {actionLabel && onAction && (
          <button
            type="button"
            onClick={onAction}
            disabled={actionDisabled}
            className={`mt-4 inline-flex items-center justify-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold shadow-sm transition-colors hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white disabled:cursor-not-allowed disabled:opacity-60 ${theme?.accent ?? "text-[#4338CA]"}`}
          >
            {actionIcon}
            {actionLabel}
          </button>
        )}
      </div>
      {illustration && (
        <div
          aria-hidden="true"
          className="pointer-events-none hidden w-[32%] max-w-[340px] shrink-0 items-center justify-center md:flex"
        >
          {illustration}
        </div>
      )}
    </section>
  );
}
