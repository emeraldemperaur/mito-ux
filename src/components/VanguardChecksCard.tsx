"use client";

import {
  Card,
  CardHeader,
  CardTitle,
  CardSubtitle,
  CardListGroup,
  CardListItem,
  CardFooter,
  type CardDesignVariant,
} from "./Card"; 


export interface VanguardCheckItem {
  id: string;
  label: string;
  description: string;
  badge?: string;
}

export interface VanguardChecksCardProps {
  /** Card architectural surface variant */
  design?: CardDesignVariant;
  /** Toggle dark mode rendering */
  darkMode?: boolean;
  /** Enable frosted glassmorphism optics */
  trueGlass?: boolean;
  /** Enable tactile hover lift */
  tactile?: boolean;
  /** Optional custom heading */
  title?: string;
  /** Optional custom subtitle */
  subtitle?: string;
  /** Optional override for checklist items */
  items?: VanguardCheckItem[];
  /** Optional max-width constraint */
  maxWidth?: string | number;
  className?: string;
}

const DEFAULT_VANGUARD_CHECKS: VanguardCheckItem[] = [
  {
    id: "strictly-typed",
    label: "Strictly Typed",
    description: "AST-verified TypeScript prop contracts, compound slots, and imperative ref handles.",
    badge: "TS 5.x",
  },
  {
    id: "ide-autocomplete",
    label: "IDE Autocomplete",
    description: "Rich JSDoc annotations and deterministic schemas for instant IntelliSense.",
    badge: "JSDoc + AST",
  },
  {
    id: "mito-context-resources",
    label: "Mito Context Resources",
    description: "Live component status and blueprint URIs streamed directly into AI coding agents.",
    badge: "MCP",
  },
  {
    id: "fullstack-prompts",
    label: "Fullstack Prompts",
    description: "Orchestrated agent workflows pairing UI modules with zero-trust BFF routes.",
    badge: "12 Tools",
  },
  {
    id: "zero-regression-deployments",
    label: "Zero-Regression Deployments",
    description: "Static TSX validation and strict CLI doctor gates for CI/CD pipelines.",
    badge: "CI Ready",
  },
];

function CircularTickIcon({ darkMode }: { darkMode: boolean }) {
  return (
    <span
      aria-hidden="true"
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        width: "24px",
        height: "24px",
        borderRadius: "9999px",
        flexShrink: 0,
        marginTop: "1px",
        background: darkMode
          ? "linear-gradient(180deg, rgba(16, 185, 129, 0.24) 0%, rgba(5, 150, 105, 0.14) 100%)"
          : "linear-gradient(180deg, #ecfdf5 0%, #d1fae5 100%)",
        border: darkMode
          ? "1px solid rgba(52, 211, 153, 0.4)"
          : "1px solid rgba(16, 185, 129, 0.35)",
        boxShadow: darkMode
          ? "inset 0 1px 0 rgba(255, 255, 255, 0.12), 0 2px 6px rgba(0, 0, 0, 0.35)"
          : "inset 0 1px 0 rgba(255, 255, 255, 0.9), 0 1px 3px rgba(16, 185, 129, 0.15)",
      }}
    >
      <svg
        width="13"
        height="13"
        viewBox="0 0 16 16"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M3.5 8.25L6.5 11.25L12.5 4.75"
          stroke={darkMode ? "#34d399" : "#059669"}
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

export function VanguardChecksCard({
  design = "skeuomorphic",
  darkMode = false,
  trueGlass = false,
  tactile = true,
  title = "Vanguard Architecture Checks",
  subtitle = "Deterministic guardrails enforced across UI primitives, CLI audits, and MCP.",
  items = DEFAULT_VANGUARD_CHECKS,
  maxWidth = 540,
  className = "",
}: VanguardChecksCardProps) {
  const headingId = "vanguard-checks-heading";

  return (
    <Card
      id="vanguard-checks-card"
      role="region"
      aria-labelledby={headingId}
      design={design}
      darkMode={darkMode}
      trueGlass={trueGlass}
      tactile={tactile}
      hoverEffect="subtle"
      borderRadius="16px"
      fontFamily='"Quicksand", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif'
      className={className}
      style={{
        width: "100%",
        maxWidth: typeof maxWidth === "number" ? `${maxWidth}px` : maxWidth,
      }}
    >
      <CardHeader justify="space-between" align="flex-start" gap={12}>
        <div>
          <CardTitle
            id={headingId}
            style={{
              fontSize: "1.05rem",
              fontFamily: 'Quicksand',
              fontWeight: 600,
              letterSpacing: "-0.01em",
              marginBottom: "0.25rem",
            }}
          >
            {title}
          </CardTitle>
          <CardSubtitle
            style={{
              margin: 0,
              fontSize: "0.82rem",
              fontWeight: 400,
              lineHeight: 1.45,
            }}
          >
            {subtitle}
          </CardSubtitle>
        </div>

        <span
          style={{
            padding: "0.22rem 0.6rem",
            borderRadius: "9999px",
            fontSize: "0.7rem",
            fontWeight: 700,
            letterSpacing: "0.06em",
            textTransform: "uppercase",
            flexShrink: 0,
            fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
            background: darkMode ? "rgba(52, 211, 153, 0.14)" : "#ecfdf5",
            color: darkMode ? "#34d399" : "#047857",
            border: darkMode
              ? "1px solid rgba(52, 211, 153, 0.32)"
              : "1px solid rgba(16, 185, 129, 0.3)",
          }}
        >
          {items.length}/{items.length} Verified
        </span>
      </CardHeader>

      <CardListGroup flush aria-label="Vanguard verification checks">
        {items.map((item) => (
          <CardListItem
            key={item.id}
            style={{
              display: "flex",
              alignItems: "flex-start",
              justifyContent: "space-between",
              gap: "0.85rem",
              padding: "0.9rem 1.5rem",
            }}
          >
            <div style={{ display: "flex", alignItems: "flex-start", gap: "0.8rem", minWidth: 0 }}>
              <CircularTickIcon darkMode={darkMode} />
              <div style={{ display: "flex", flexDirection: "column", gap: "0.18rem", minWidth: 0 }}>
                <span
                  style={{
                    fontSize: "0.9rem",
                    fontWeight: 600,
                    lineHeight: 1.35,
                  }}
                >
                  {item.label}
                </span>
                <span
                  style={{
                    fontSize: "0.8rem",
                    lineHeight: 1.45,
                    opacity: 0.72,
                  }}
                >
                  {item.description}
                </span>
              </div>
            </div>

            {item.badge && (
              <span
                style={{
                  padding: "0.18rem 0.5rem",
                  borderRadius: "6px",
                  fontSize: "0.68rem",
                  fontWeight: 600,
                  flexShrink: 0,
                  marginTop: "2px",
                  fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
                  background: darkMode
                    ? "rgba(255, 255, 255, 0.06)"
                    : "rgba(15, 23, 42, 0.05)",
                  border: darkMode
                    ? "1px solid rgba(255, 255, 255, 0.12)"
                    : "1px solid rgba(15, 23, 42, 0.12)",
                  opacity: 0.85,
                }}
              >
                {item.badge}
              </span>
            )}
          </CardListItem>
        ))}
      </CardListGroup>

      <CardFooter justify="space-between" align="center" gap={12}>
        <span
          style={{
            fontSize: "0.74rem",
            opacity: 0.7,
            fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
          }}
        >
          @emeraldemperaur/mito-ui
        </span>
        <span
          style={{
            fontSize: "0.74rem",
            fontWeight: 600,
            color: darkMode ? "#34d399" : "#059669",
            fontFamily: 'Google Sans Code'
          }}
        >
          WCAG 2.2 AA Compliant
        </span>
      </CardFooter>
    </Card>
  );
}

export default VanguardChecksCard;