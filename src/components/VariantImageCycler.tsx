"use client";

import { useEffect, useState } from "react";

export interface VariantSlide {
  src: string;
  label: string;
}

export interface VariantImageCyclerProps {
  slides: VariantSlide[];
  /** Milliseconds each variant stays visible (default: 3200) */
  intervalMs?: number;
  className?: string;
}

export function VariantImageCycler({
  slides,
  intervalMs = 3200,
  className = "",
}: VariantImageCyclerProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (slides.length <= 1 || isPaused) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, intervalMs);

    return () => clearInterval(timer);
  }, [slides.length, intervalMs, isPaused]);

  if (!slides.length) return null;

  return (
    <div
      className={`img-glass-wrapper mito-variant-cycler ${className}`.trim()}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      style={{ position: "relative", width: "100%", overflow: "hidden" }}
    >
      <style
        dangerouslySetInnerHTML={{
          __html: `
          .mito-variant-slide {
            position: absolute;
            inset: 0;
            width: 100%;
            height: 100%;
            object-fit: cover;
            opacity: 0;
            transform: scale(1.035);
            filter: blur(4px);
            transition:
              opacity 0.75s cubic-bezier(0.22, 1, 0.36, 1),
              transform 0.85s cubic-bezier(0.22, 1, 0.36, 1),
              filter 0.75s cubic-bezier(0.22, 1, 0.36, 1);
            will-change: opacity, transform, filter;
            pointer-events: none;
          }

          .mito-variant-slide.is-active {
            opacity: 1;
            transform: scale(1);
            filter: blur(0);
          }

          .mito-variant-hud {
            position: absolute;
            left: 50%;
            bottom: 14px;
            transform: translateX(-50%);
            z-index: 3;
            display: inline-flex;
            align-items: center;
            gap: 0.45rem;
            padding: 0.32rem 0.65rem;
            border-radius: 999px;
            background: rgba(15, 23, 42, 0.62);
            backdrop-filter: blur(10px);
            -webkit-backdrop-filter: blur(10px);
            border: 1px solid rgba(255, 255, 255, 0.16);
            box-shadow: 0 6px 18px rgba(0, 0, 0, 0.25);
          }

          .mito-variant-label {
            font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
            font-size: 0.7rem;
            font-weight: 600;
            letter-spacing: 0.05em;
            text-transform: uppercase;
            color: #f8fafc;
            min-width: 96px;
            text-align: center;
          }

          .mito-variant-dot {
            width: 7px;
            height: 7px;
            padding: 0;
            border-radius: 999px;
            border: none;
            background: rgba(255, 255, 255, 0.35);
            cursor: pointer;
            transition: width 0.25s ease, background-color 0.25s ease;
          }

          .mito-variant-dot.is-active {
            width: 18px;
            background: #ffffff;
          }
        `,
        }}
      />

      <img
        src={slides[0].src}
        alt=""
        aria-hidden="true"
        className="cta-img"
        style={{ opacity: 0, visibility: "hidden", display: "block", width: "100%" }}
      />

      {slides.map((slide, idx) => (
        <img
          key={slide.label}
          src={slide.src}
          alt={`${slide.label} design variant`}
          className={`cta-img mito-variant-slide ${idx === activeIndex ? "is-active" : ""}`}
        />
      ))}

      <div className="img-glow-overlay" aria-hidden="true" />

      <div className="mito-variant-hud" role="tablist" aria-label="Design system variants">
        <span className="mito-variant-label">{slides[activeIndex].label}</span>
        {slides.map((slide, idx) => (
          <button
            key={slide.label}
            type="button"
            role="tab"
            aria-selected={idx === activeIndex}
            aria-label={`Show ${slide.label} variant`}
            className={`mito-variant-dot ${idx === activeIndex ? "is-active" : ""}`}
            onClick={() => setActiveIndex(idx)}
          />
        ))}
      </div>
    </div>
  );
}

export default VariantImageCycler;