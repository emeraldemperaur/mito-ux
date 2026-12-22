import React, { useMemo, useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import '../styles/main.scss';
import '../styles/homePage.scss';
import '../styles/uiComponents.scss';
import '../styles/gettingStarted.scss';

type DeveloperTier = 'all' | 'beginner' | 'intermediate' | 'advanced';

interface CodeBlockProps {
    id: string;
    code: string;
    copiedId: string | null;
    onCopy: (text: string, id: string) => void;
}

const CodeBlock = ({ id, code, copiedId, onCopy }: CodeBlockProps) => (
    <div className="code-block">
        <button
            type="button"
            className="copy-btn"
            onClick={() => onCopy(code, id)}
            title="Copy to clipboard"
            aria-label="Copy code snippet"
        >
            {copiedId === id ? (
                <i className="fa-solid fa-check" style={{ color: '#27c93f' }}></i>
            ) : (
                <i className="fa-regular fa-copy"></i>
            )}
        </button>
        <code>{code}</code>
    </div>
);

interface FaqItemData {
    id: string;
    step: string;
    tier: Exclude<DeveloperTier, 'all'>;
    question: string;
    answer: React.ReactNode;
}

const CLI_COMMANDS_MATRIX = [
    {
        cmd: 'login --key <mk_key>',
        desc: 'Authenticates your workstation and binds 1 of 3 hardware seats.',
    },
    {
        cmd: 'whoami',
        desc: 'Displays active tier, account email, and 32-char Machine Seat ID.',
    },
    {
        cmd: 'logout',
        desc: 'Releases local session credentials on the current machine.',
    },
    {
        cmd: 'init-mcp [--oauth | --local]',
        desc: 'Registers Mito MCP for Cursor (default), VS Code (--vscode), or Claude (--claude).',
    },
    {
        cmd: 'scaffold list',
        desc: 'Lists all 15 workspace presets, 7 flagship modules, and 17 AI backend targets.',
    },
    {
        cmd: 'scaffold workspace <preset>',
        desc: 'Bootstraps an app preset (e.g., nextjs-vercel) wired with GlobalUIProvider.',
    },
    {
        cmd: 'scaffold component <Name>',
        desc: 'Generates multi-variant UI primitives or 3D coverflow showcases (--backend, --3d).',
    },
    {
        cmd: 'sportello --platform <ai>',
        desc: 'Scaffolds a streaming AISportello RAG console + SSE route (--design, --true-glass).',
    },
    {
        cmd: 'vectorsigma --mode schema',
        desc: 'Scaffolds a typed VectorSigma xFormSchema wizard (--display codex, --feature).',
    },
    {
        cmd: 'add <domain/Template>',
        desc: 'Hydrates server-gated backend blueprints across 14 domains (--dir ./src/server).',
    },
    {
        cmd: 'doctor <dir> [--strict]',
        desc: 'Audits TypeScript/TSX ASTs for prop mismatches and variant-encapsulation leaks.',
    },
    {
        cmd: 'doc <ComponentName>',
        desc: 'Prints AST-extracted TypeScript prop contracts and JSDoc usage notes in-terminal.',
    },
];

const MCP_TOOL_GROUPS = [
    {
        group: 'Catalog & Preset Discovery',
        detail: 'Enumerates 57+ React primitives, 4 design variants, 15 workspace presets, 17 AI targets, and 14 backend blueprint domains.',
    },
    {
        group: 'AST Contract & JSDoc Lookup',
        detail: 'Streams exact TypeScript prop interfaces, compound sub-component trees, and token rules into agent context to curb prop drift.',
    },
    {
        group: 'Flagship & Full-Stack Scaffolding',
        detail: 'Orchestrates AISportello streaming consoles, VectorSigma xFormSchema wizards, and paired BFF/webhook routes in one pass.',
    },
    {
        group: 'Static AST & WCAG Doctor Gates',
        detail: 'Validates agent-authored TSX against prop contracts, variant encapsulation, and WCAG 2.2 AA accessibility rules.',
    },
];

const FAQs = ({ darkMode: _darkMode }: { darkMode?: boolean }) => {
    const navigate = useNavigate();
    const [activeTier, setActiveTier] = useState<DeveloperTier>('all');
    const [openIds, setOpenIds] = useState<Record<string, boolean>>({
        'faq-01': true,
        'faq-05': true,
        'faq-09': true,
    });
    const [copiedId, setCopiedId] = useState<string | null>(null);

    const handleCopy = (text: string, id: string) => {
        navigator.clipboard?.writeText(text);
        setCopiedId(id);
        setTimeout(() => setCopiedId(null), 2000);
    };

    const toggleItem = (id: string) => {
        setOpenIds((prev) => ({ ...prev, [id]: !prev[id] }));
    };

    const faqItems: FaqItemData[] = useMemo(
        () => [
            // ------------------------------------------------------------------
            // BEGINNER TIER (01 - 04)
            // ------------------------------------------------------------------
            {
                id: 'faq-01',
                step: '01',
                tier: 'beginner',
                question: 'What are the runtime prerequisites, and when do I need @emeraldemperaur/mito-ui-mcp?',
                answer: (
                    <>
                        <p>
                            Mito UI targets <strong>Node.js &gt;= 20.0.0</strong>, <strong>React 18 or 19</strong>, and{' '}
                            <strong>TypeScript 5.x</strong> with dual ESM and CJS builds. Installing{' '}
                            <code>@emeraldemperaur/mito-ui</code> gives you all 57+ UI components, design tokens, and the bundled{' '}
                            <code>mito-ui</code> CLI. <br/><br/>You only need <code>@emeraldemperaur/mito-ui-mcp</code> if you run the offline Local{' '}
                            <code>stdio</code> MCP server. Remote Streamable HTTP MCP requires no extra npm dependency.
                        </p>
                        <CodeBlock
                            id="faq-install"
                            code={`# Core component library + bundled Mito CLI\nnpm install @emeraldemperaur/mito-ui\n\n# Optional: install only for offline Local stdio MCP\nnpm install -D @emeraldemperaur/mito-ui-mcp`}
                            copiedId={copiedId}
                            onCopy={handleCopy}
                        />
                    </>
                ),
            },
            {
                id: 'faq-02',
                step: '02',
                tier: 'beginner',
                question: 'How do I configure GlobalUIProvider and switch between the 4 design variants?',
                answer: (
                    <>
                        <p>
                            Wrap your root layout in <code>GlobalUIProvider</code> to coordinate light/dark mode state and brand tokens.
                            Individual primitives accept a <code>design</code> prop (<code>&quot;material&quot;</code>,{' '}
                            <code>&quot;outline&quot;</code>, <code>&quot;neumorphic&quot;</code>, or{' '}
                            <code>&quot;skeuomorphic&quot;</code>) along with tactile surface modifiers like <code>trueGlass</code> and{' '}
                            <code>tactile</code> while maintaining WCAG 2.2 AA contrast targets.
                        </p>
                        <CodeBlock
                            id="faq-provider"
                            code={`import { GlobalUIProvider, Card, CardHeader, CardTitle, CardBody } from '@emeraldemperaur/mito-ui';\n\nexport function AppShell() {\n  return (\n    <GlobalUIProvider defaultDarkMode={true} themeColors={{ light: '#2563eb', dark: '#38bdf8' }}>\n      <Card design="skeuomorphic" trueGlass tactile>\n        <CardHeader><CardTitle>Telemetry Node</CardTitle></CardHeader>\n        <CardBody>Ready for streaming payloads.</CardBody>\n      </Card>\n    </GlobalUIProvider>\n  );\n}`}
                            copiedId={copiedId}
                            onCopy={handleCopy}
                        />
                    </>
                ),
            },
            {
                id: 'faq-03',
                step: '03',
                tier: 'beginner',
                question: 'Who owns scaffolded code, and is Mito UI compatible with Next.js App Router (RSC) and Vite?',
                answer: (
                    <p>
                        You retain full ownership of every workspace, component, form schema, and backend gateway scaffolded by Mito CLI or
                        Mito MCP. Generated files live directly in your repository as standard TypeScript and React with no runtime lock-in.
                        Primitives are tree-shakeable across Vite, Next.js App Router, and Remix, with client boundary directives pre-applied
                        on interactive modules so React Server Components render cleanly.
                    </p>
                ),
            },
            {
                id: 'faq-04',
                step: '04',
                tier: 'beginner',
                question: 'How do workstation seats, Machine Seat IDs, and license key rotations work?',
                answer: (
                    <>
                        <p>
                            Each Mito UI Pro license supports up to <strong>3 concurrent hardware-bound workstation seats</strong>. Running{' '}
                            <code>login</code> generates a deterministic 32-character Machine Seat ID. You can inspect your active seat with{' '}
                            <code>whoami</code>, release a machine via <code>logout</code>, or rotate keys and reset seat bindings from the{' '}
                            <a
                                href="https://mito-ui.vercel.app/dashboard"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="faq-inline-anchor"
                            >
                                Zaibatsu License Portal ↗
                            </a>
                            .
                        </p>
                        <CodeBlock
                            id="faq-seats"
                            code={`npx @emeraldemperaur/mito-ui login --key <mk_your_license_key>\nnpx @emeraldemperaur/mito-ui whoami`}
                            copiedId={copiedId}
                            onCopy={handleCopy}
                        />
                    </>
                ),
            },

            // ------------------------------------------------------------------
            // INTERMEDIATE TIER (05 - 08)
            // ------------------------------------------------------------------
            {
                id: 'faq-05',
                step: '05',
                tier: 'intermediate',
                question: 'What is the complete Mito CLI command reference for daily workflows?',
                answer: (
                    <>
                        <p>
                            The <code>mito-ui</code> binary ships directly inside <code>@emeraldemperaur/mito-ui</code> and can be invoked via{' '}
                            <code>npx @emeraldemperaur/mito-ui &lt;command&gt;</code>:
                        </p>
                        <div className="faq-spec-grid" role="list" aria-label="Mito CLI command reference">
                            {CLI_COMMANDS_MATRIX.map((item) => (
                                <div key={item.cmd} className="faq-spec-card" role="listitem">
                                    <code className="faq-spec-cmd">{item.cmd}</code>
                                    <span className="faq-spec-desc">{item.desc}</span>
                                </div>
                            ))}
                        </div>
                        <CodeBlock
                            id="faq-cli-cheatsheet"
                            code={`# Inspect catalog & component JSDoc contracts directly in terminal\nnpx @emeraldemperaur/mito-ui scaffold list\nnpx @emeraldemperaur/mito-ui doc AISportello`}
                            copiedId={copiedId}
                            onCopy={handleCopy}
                        />
                    </>
                ),
            },
            {
                id: 'faq-06',
                step: '06',
                tier: 'intermediate',
                question: 'How do I scaffold flagship modules like AISportello, VectorSigma, and 3D ProductCard?',
                answer: (
                    <>
                        <p>
                            Dedicated CLI generators pair frontend primitives with strongly typed schemas or backend routes so you do not have
                            to wire streaming SSE parsing or multi-step validation by hand:
                        </p>
                        <CodeBlock
                            id="faq-flagships"
                            code={`# 1. Bootstrap a Next.js App Router workspace pre-wired with GlobalUIProvider\nnpx @emeraldemperaur/mito-ui scaffold workspace nextjs-vercel --dir ./apps/portal\n\n# 2. Streaming AISportello RAG console + Vercel AI SDK BFF route\nnpx @emeraldemperaur/mito-ui sportello --platform vercel-ai --feature SecurityCopilot --design skeuomorphic --true-glass\n\n# 3. Schema-driven VectorSigma wizard in codex mode with strictValidation\nnpx @emeraldemperaur/mito-ui vectorsigma --mode schema --display codex --feature OnboardingWizard --design skeuomorphic\n\n# 4. 3D Coverflow ProductCard showcase wired to Shopify\nnpx @emeraldemperaur/mito-ui scaffold component ProductCard --backend Shopify --layout showcase --carousel --3d`}
                            copiedId={copiedId}
                            onCopy={handleCopy}
                        />
                    </>
                ),
            },
            {
                id: 'faq-07',
                step: '07',
                tier: 'intermediate',
                question: 'How do I hydrate zero-trust backend templates into an existing monorepo or service?',
                answer: (
                    <>
                        <p>
                            Use <code>add &lt;domain/Template&gt;</code> with an optional <code>--dir</code> target to pull server-gated
                            TypeScript blueprints across 14 domains including AI (17 targets), Authentication, Billing, Communication, Data,
                            Ecommerce, Identity, Logging, Notifications, Security, Services, Storage, and Validation:
                        </p>
                        <CodeBlock
                            id="faq-backend-add"
                            code={`# Hydrate Vercel AI streaming gateway or ButterflyMX webhook relay\nnpx @emeraldemperaur/mito-ui add ai/VercelAI --dir ./src/server\nnpx @emeraldemperaur/mito-ui add communication/ButterflyMX --dir ./src/server`}
                            copiedId={copiedId}
                            onCopy={handleCopy}
                        />
                    </>
                ),
            },
            {
                id: 'faq-08',
                step: '08',
                tier: 'intermediate',
                question: 'What is variant encapsulation, and how do I customize styling without breaking themes?',
                answer: (
                    <p>
                        Each Mito primitive encapsulates its elevation, border highlights, and contrast math inside its variant contract (
                        <code>material</code>, <code>outline</code>, <code>neumorphic</code>, <code>skeuomorphic</code>). Rather than
                        overriding internal surface classes with ad-hoc CSS—which often causes contrast regressions when toggling light and
                        dark modes—pass brand colors through <code>GlobalUIProvider</code>, compose layout spacing on outer wrappers, and run{' '}
                        <code>npx @emeraldemperaur/mito-ui doctor src</code> to catch variant-encapsulation leaks early.
                    </p>
                ),
            },

            // ------------------------------------------------------------------
            // ADVANCED TIER (09 - 12)
            // ------------------------------------------------------------------
            {
                id: 'faq-09',
                step: '09',
                tier: 'advanced',
                question: 'What do the 12 AST-verified Mito UI MCP tools expose to IDE agents, and how should I prompt them?',
                answer: (
                    <>
                        <p>
                            Connecting Mito MCP to Cursor, VS Code Copilot, Claude Code, or Windsurf gives your IDE agent structured access
                            to 12 deterministic tools grouped across four workflows:
                        </p>
                        <div className="faq-spec-grid" role="list" aria-label="Mito MCP tool capabilities">
                            {MCP_TOOL_GROUPS.map((item) => (
                                <div key={item.group} className="faq-spec-card" role="listitem">
                                    <code className="faq-spec-cmd">{item.group}</code>
                                    <span className="faq-spec-desc">{item.detail}</span>
                                </div>
                            ))}
                        </div>
                        <p style={{ marginTop: '16px' }}>
                            <strong>High-signal prompting pattern:</strong> Reference the target flagship or primitive, desired design
                            variant, backend target, and ask the agent to verify output via the MCP doctor tool:
                        </p>
                        <CodeBlock
                            id="faq-mcp-prompt"
                            code={`Using the mito-ui MCP tools, inspect the prop contracts for AISportello and VectorSigma, scaffold a skeuomorphic trueGlass RAG console wired to Vercel AI plus a strict codex onboarding form, and run the Mito AST doctor check on the generated files.`}
                            copiedId={copiedId}
                            onCopy={handleCopy}
                        />
                    </>
                ),
            },
            {
                id: 'faq-10',
                step: '10',
                tier: 'advanced',
                question: 'When should I use Remote OAuth 2.1 + PKCE vs. Bearer Headers vs. Local stdio for Mito MCP?',
                answer: (
                    <>
                        <p>
                            Choose the transport that matches your security boundary:
                        </p>
                        <ul className="faq-bullet-list">
                            <li>
                                <strong>Remote Streamable HTTP + OAuth 2.1 PKCE (Recommended):</strong> Ideal for daily IDE workflows.
                                Authenticates via browser PKCE so plaintext license keys stay out of Git-tracked MCP config files.
                            </li>
                            <li>
                                <strong>Remote Streamable HTTP + Bearer Headers:</strong> Suited for automated cloud agents that do not
                                support interactive browser OAuth flows (requires <code>Authorization</code> and{' '}
                                <code>X-Mito-Machine-Id</code>).
                            </li>
                            <li>
                                <strong>Local stdio Engine:</strong> Built for air-gapped enterprise VPCs or offline development using{' '}
                                <code>@emeraldemperaur/mito-ui-mcp</code>.
                            </li>
                        </ul>
                        <CodeBlock
                            id="faq-mcp-transports"
                            code={`# Keyless Remote HTTP OAuth 2.1 + PKCE (Cursor, VS Code, Claude Code)\nnpx @emeraldemperaur/mito-ui init-mcp --oauth\nnpx @emeraldemperaur/mito-ui init-mcp --oauth --vscode\nnpx @emeraldemperaur/mito-ui init-mcp --oauth --claude\n\n# Air-gapped Local stdio registration\nnpx @emeraldemperaur/mito-ui init-mcp --local --claude`}
                            copiedId={copiedId}
                            onCopy={handleCopy}
                        />
                    </>
                ),
            },
            {
                id: 'faq-11',
                step: '11',
                tier: 'advanced',
                question: 'How do I enforce mito-ui doctor --strict and headless authentication in CI/CD pipelines?',
                answer: (
                    <>
                        <p>
                            Inject <code>MITO_UI_LICENSE_KEY</code> as an encrypted CI secret for non-interactive runs, and execute{' '}
                            <code>doctor src --strict</code> in pull requests to block unsupported props or variant violations generated by
                            unassisted edits:
                        </p>
                        <CodeBlock
                            id="faq-ci-gate"
                            code={`# .github/workflows/mito-audit.yml\n- name: Mito UI AST & Variant Contract Gate\n  env:\n    MITO_UI_LICENSE_KEY: \${{ secrets.MITO_UI_LICENSE_KEY }}\n  run: npx @emeraldemperaur/mito-ui doctor src --strict`}
                            copiedId={copiedId}
                            onCopy={handleCopy}
                        />
                    </>
                ),
            },
            {
                id: 'faq-12',
                step: '12',
                tier: 'advanced',
                question: 'How does Mito MCP handle source privacy, and how do I troubleshoot 401/seat-limit errors?',
                answer: (
                    <>
                        <p>
                            Mito MCP runs as a <strong>stateless, zero-telemetry context server</strong> over{' '}
                            <code>https://mito-ui-mcp.onrender.com/mcp</code>, your application repository is neither stored nor retained. If
                            an IDE reports an unauthorized lease or seat mismatch after switching hardware or rotating a key:
                        </p>
                        <CodeBlock
                            id="faq-troubleshoot"
                            code={`# 1. Confirm active seat binding & copy your 32-char Machine Seat ID\nnpx @emeraldemperaur/mito-ui whoami\n\n# 2. Refresh OAuth 2.1 PKCE registration in your IDE config\nnpx @emeraldemperaur/mito-ui init-mcp --oauth`}
                            copiedId={copiedId}
                            onCopy={handleCopy}
                        />
                    </>
                ),
            },
        ],
        [copiedId]
    );

    const visibleItems = useMemo(
        () => (activeTier === 'all' ? faqItems : faqItems.filter((item) => item.tier === activeTier)),
        [activeTier, faqItems]
    );

    const areAllVisibleOpen = visibleItems.every((item) => Boolean(openIds[item.id]));

    const handleToggleAllVisible = () => {
        const nextState = !areAllVisibleOpen;
        setOpenIds((prev) => {
            const updated = { ...prev };
            visibleItems.forEach((item) => {
                updated[item.id] = nextState;
            });
            return updated;
        });
    };

    const sections: Array<{
        tier: Exclude<DeveloperTier, 'all'>;
        eyebrow: string;
        heading: React.ReactNode;
        summary: string;
    }> = [
        {
            tier: 'beginner',
            eyebrow: '01 / Beginner Tier',
            heading: (
                <>
                    Foundations &amp;<br />Theme Setup
                </>
            ),
            summary:
                'Package prerequisites, GlobalUIProvider configuration, multi-variant aesthetics, IP ownership, and workstation seat licensing.',
        },
        {
            tier: 'intermediate',
            eyebrow: '02 / Intermediate Tier',
            heading: (
                <>
                    Mito CLI &amp;<br />Scaffolding
                </>
            ),
            summary:
                'Complete CLI command reference, flagship AISportello and VectorSigma generators, backend template hydration, and variant encapsulation.',
        },
        {
            tier: 'advanced',
            eyebrow: '03 / Advanced Tier',
            heading: (
                <>
                    Mito MCP Tools<br />&amp; CI Gates
                </>
            ),
            summary:
                '12 AST-verified MCP tools, high-signal agent prompting, OAuth 2.1 PKCE vs. Local stdio transports, and headless CI/CD doctor checks.',
        },
    ];

    const visibleSections =
        activeTier === 'all' ? sections : sections.filter((section) => section.tier === activeTier);

    return (
        <main className="maison-enterprise-layout">
            <style>{`
                .faq-controls-bar {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    flex-wrap: wrap;
                    gap: 14px;
                    margin-top: 32px;
                }
                .faq-controls-bar .gs-pkg-switcher {
                    margin-top: 0;
                    flex-wrap: wrap;
                    justify-content: center;
                    max-width: 100%;
                }
                .faq-expand-btn {
                    padding: 9px 16px;
                    border-radius: 10px;
                    border: 1px solid rgba(255, 255, 255, 0.1);
                    background: rgba(255, 255, 255, 0.04);
                    color: #cccccc;
                    font-family: 'Google Sans Code', ui-monospace, SFMono-Regular, Menlo, monospace;
                    font-size: 0.78rem;
                    font-weight: 600;
                    cursor: pointer;
                    transition: all 0.2s ease;
                    white-space: nowrap;
                }
                .faq-expand-btn:hover {
                    color: #ffffff;
                    border-color: rgba(122, 115, 255, 0.45);
                    background: rgba(122, 115, 255, 0.1);
                }
                .faq-spec-grid {
                    display: grid;
                    grid-template-columns: repeat(2, minmax(0, 1fr));
                    gap: 10px;
                    margin-top: 16px;
                    min-width: 0;
                }
                @media (max-width: 680px) {
                    .faq-spec-grid {
                        grid-template-columns: minmax(0, 1fr);
                    }
                }
                .faq-spec-card {
                    display: flex;
                    flex-direction: column;
                    gap: 6px;
                    padding: 12px 14px;
                    border-radius: 10px;
                    background: rgba(255, 255, 255, 0.03);
                    border: 1px solid rgba(255, 255, 255, 0.07);
                    min-width: 0;
                    box-sizing: border-box;
                }
                .faq-spec-card .faq-spec-cmd {
                    align-self: flex-start;
                    color: #7a73ff !important;
                    background: rgba(122, 115, 255, 0.1) !important;
                    border: 1px solid rgba(122, 115, 255, 0.2);
                    padding: 3px 8px !important;
                    border-radius: 6px !important;
                    font-size: 0.8rem !important;
                    font-weight: 600;
                    max-width: 100%;
                    overflow-wrap: anywhere;
                }
                .faq-spec-desc {
                    font-size: 0.88rem;
                    line-height: 1.5;
                    color: #999999;
                    overflow-wrap: break-word;
                }
                .faq-bullet-list {
                    margin: 12px 0 0 0;
                    padding-left: 20px;
                    display: flex;
                    flex-direction: column;
                    gap: 8px;
                }
                .faq-inline-anchor {
                    color: #ededed;
                    text-decoration: underline;
                    text-underline-offset: 3px;
                    transition: color 0.2s ease;
                }
                .faq-inline-anchor:hover {
                    color: #7a73ff;
                }
                @media (max-width: 600px) {
                    .final-cta-section .button-group {
                        flex-direction: column;
                        align-items: stretch;
                    }
                }
                body.light-mode .faq-expand-btn {
                    background: rgba(0, 0, 0, 0.04);
                    border-color: rgba(0, 0, 0, 0.1);
                    color: #444444;
                }
                body.light-mode .faq-expand-btn:hover {
                    color: #111111;
                    border-color: rgba(94, 92, 230, 0.45);
                    background: rgba(94, 92, 230, 0.08);
                }
                body.light-mode .faq-spec-card {
                    background: rgba(0, 0, 0, 0.025);
                    border-color: rgba(0, 0, 0, 0.08);
                }
                body.light-mode .faq-spec-card .faq-spec-cmd {
                    color: #5E5CE6 !important;
                    background: rgba(94, 92, 230, 0.08) !important;
                    border-color: rgba(94, 92, 230, 0.2);
                }
                body.light-mode .faq-spec-desc {
                    color: #555555;
                }
                body.light-mode .faq-inline-anchor {
                    color: #111111;
                }
                body.light-mode .faq-inline-anchor:hover {
                    color: #5E5CE6;
                }
            `}</style>

            <div className="maison-bg-canvas">
                <div className="ambient-orb orb-1"></div>
                <div className="ambient-orb orb-2"></div>
                <div className="ambient-orb orb-3"></div>
                <div className="sliding-perspective-grid"></div>
                <div className="noise-overlay"></div>
            </div>

            <div className="content-layer uic-page-container">
                <section className="uic-hero-section">
                    <h1 className="display-heading" style={{ marginTop: '24px' }}>
                        Developer FAQs<br />
                        <span className="text-muted">&amp; CLI / MCP Reference</span>
                    </h1>
                    <p className="uic-lead-text">
                        Technical answers covering core React setup, the complete Mito UI CLI command suite, and AST-verified Model Context
                        Protocol workflows. From first install to zero-trust CI pipelines.
                    </p>

                    <div className="gs-prereq-row" aria-label="Architecture summary">
                        <span className="gs-prereq-pill">
                            <i className="fa-solid fa-cubes"></i> 57+ Multi-Variant Primitives
                        </span>
                        <span className="gs-prereq-pill">
                            <i className="fa-solid fa-terminal"></i> 12 CLI Commands
                        </span>
                        <span className="gs-prereq-pill">
                            <i className="fa-solid fa-plug"></i> 12 AST-Verified MCP Tools
                        </span>
                    </div>

                    <div className="faq-controls-bar">
                        <div className="gs-pkg-switcher" role="tablist" aria-label="Filter FAQs by developer experience tier">
                            {(
                                [
                                    { id: 'all', label: 'All Tiers (12)' },
                                    { id: 'beginner', label: 'Beginner (4)' },
                                    { id: 'intermediate', label: 'Intermediate (4)' },
                                    { id: 'advanced', label: 'Advanced (4)' },
                                ] as Array<{ id: DeveloperTier; label: string }>
                            ).map((tab) => (
                                <button
                                    key={tab.id}
                                    type="button"
                                    role="tab"
                                    aria-selected={activeTier === tab.id}
                                    className={`gs-pkg-btn ${activeTier === tab.id ? 'active' : ''}`}
                                    onClick={() => setActiveTier(tab.id)}
                                >
                                    {tab.label}
                                </button>
                            ))}
                        </div>

                        <button
                            type="button"
                            className="faq-expand-btn"
                            onClick={handleToggleAllVisible}
                        >
                            {areAllVisibleOpen ? 'Collapse Visible' : 'Expand All'}
                        </button>
                    </div>
                </section>

                {visibleSections.map((section, sectionIdx) => {
                    const sectionItems = faqItems.filter((item) => item.tier === section.tier);
                    return (
                        <section
                            key={section.tier}
                            id={`faq-${section.tier}`}
                            className={`uic-split-section ${sectionIdx > 0 ? 'gs-bordered-section' : ''}`.trim()}
                        >
                            <div className="split-left">
                                <span className="gs-section-eyebrow">{section.eyebrow}</span>
                                <h2 className="display-heading" style={{ fontSize: '2.5rem' }}>
                                    {section.heading}
                                </h2>
                                <p
                                    className="text-muted"
                                    style={{ marginTop: '16px', fontSize: '1.05rem', lineHeight: 1.6 }}
                                >
                                    {section.summary}
                                </p>
                            </div>

                            <div className="split-right">
                                <div className="accordion-container">
                                    {sectionItems.map((item) => {
                                        const isOpen = Boolean(openIds[item.id]);
                                        return (
                                            <div
                                                key={item.id}
                                                className={`accordion-item ${isOpen ? 'open' : ''}`}
                                            >
                                                <div
                                                    className="accordion-header"
                                                    role="button"
                                                    tabIndex={0}
                                                    aria-expanded={isOpen}
                                                    onClick={() => toggleItem(item.id)}
                                                    onKeyDown={(e) => {
                                                        if (e.key === 'Enter' || e.key === ' ') {
                                                            e.preventDefault();
                                                            toggleItem(item.id);
                                                        }
                                                    }}
                                                >
                                                    <div className="gs-accordion-heading">
                                                        <span className="gs-step-index">{item.step}</span>
                                                        <h3 className="accordion-title">{item.question}</h3>
                                                    </div>
                                                    <span className="accordion-icon" aria-hidden="true">
                                                        {isOpen ? '×' : '+'}
                                                    </span>
                                                </div>
                                                <div
                                                    className="accordion-content-wrapper"
                                                    style={{ maxHeight: isOpen ? '2600px' : '0' }}
                                                >
                                                    <div className="accordion-content">{item.answer}</div>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        </section>
                    );
                })}

                <section id="next-steps" className="uic-grid-section">
                    <h2
                        className="display-heading text-center"
                        style={{ fontSize: '2.5rem', marginBottom: '64px' }}
                    >
                        Deepen Your Workflow
                    </h2>
                    <div className="component-grid">
                        <div className="component-card">
                            <div className="card-icon">
                                <i className="fa-solid fa-bolt"></i>
                            </div>
                            <h3>Step-by-Step Setup</h3>
                            <p>
                                Follow the guided workspace initialization for npm, pnpm, or yarn alongside IDE MCP registration.
                            </p>
                            <NavLink to="/getting-started" className="card-link">
                                Open Getting Started →
                            </NavLink>
                        </div>

                        <div className="component-card">
                            <div className="card-icon">
                                <i className="fa-solid fa-book-open"></i>
                            </div>
                            <h3>Interactive Storybook</h3>
                            <p>
                                Inspect live rendered multi-variant components, TypeScript prop tables, and theme states in real time.
                            </p>
                            <NavLink to="/documentation" className="card-link">
                                Launch Documentation →
                            </NavLink>
                        </div>

                        <div className="component-card">
                            <div className="card-icon">
                                <i className="fa-solid fa-terminal"></i>
                            </div>
                            <h3>Mito MCP Architecture</h3>
                            <p>
                                Explore remote Streamable HTTP OAuth 2.1 flows, local stdio execution, and full-stack agent blueprints.
                            </p>
                            <NavLink to="/mito-mcp" className="card-link">
                                Explore Mito MCP →
                            </NavLink>
                        </div>
                    </div>
                </section>

                <section className="final-cta-section" style={{ paddingTop: '40px', paddingBottom: '40px' }}>
                    <div className="final-cta-content">
                        <h2 className="massive-heading">
                            <span className="text-muted">Ready to build with precision?</span>
                            <br />
                            Initialize Mito UI Today.
                        </h2>
                        <div className="button-group">
                            <button
                                type="button"
                                className="btn-primary"
                                style={{ fontFamily: 'Quicksand' }}
                                onClick={() => navigate('/getting-started')}
                            >
                                Get Started
                            </button>
                            <button
                                type="button"
                                className="btn-secondary"
                                style={{ fontFamily: 'Quicksand' }}
                                onClick={() => {
                                    window.open('https://mito-ui.vercel.app/', '_blank', 'noopener,noreferrer');
                                }}
                            >
                                Get Mito UI License Key
                            </button>
                        </div>
                    </div>
                </section>
            </div>
        </main>
    );
};

export default FAQs;