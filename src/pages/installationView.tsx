import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import '../styles/main.scss';
import '../styles/homePage.scss';
import '../styles/uiComponents.scss';
import '../styles/gettingStarted.scss';

type PackageManager = 'npm' | 'pnpm' | 'yarn';

interface AccordionItemProps {
    step?: string;
    title: string;
    children: React.ReactNode;
    isOpen: boolean;
    onClick: () => void;
}

const AccordionItem = ({ step, title, children, isOpen, onClick }: AccordionItemProps) => {
    return (
        <div className={`accordion-item ${isOpen ? 'open' : ''}`}>
            <div className="accordion-header" onClick={onClick}>
                <div className="gs-accordion-heading">
                    {step && <span className="gs-step-index">{step}</span>}
                    <h3 className="accordion-title">{title}</h3>
                </div>
                <span className="accordion-icon">{isOpen ? '×' : '+'}</span>
            </div>
            <div className="accordion-content-wrapper" style={{ maxHeight: isOpen ? '1200px' : '0' }}>
                <div className="accordion-content">{children}</div>
            </div>
        </div>
    );
};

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

const GettingStarted = ({ darkMode: _darkMode }: { darkMode?: boolean }) => {
    const navigate = useNavigate();
    const [pkgManager, setPkgManager] = useState<PackageManager>('npm');
    const [openCoreId, setOpenCoreId] = useState<number | null>(0);
    const [openCliId, setOpenCliId] = useState<number | null>(0);
    const [openMcpId, setOpenMcpId] = useState<number | null>(0);
    const [copiedId, setCopiedId] = useState<string | null>(null);

    const handleCopy = (text: string, id: string) => {
        navigator.clipboard?.writeText(text);
        setCopiedId(id);
        setTimeout(() => setCopiedId(null), 2000);
    };

    const installUiCmd: Record<PackageManager, string> = {
        npm: 'npm install @emeraldemperaur/mito-ui',
        pnpm: 'pnpm add @emeraldemperaur/mito-ui',
        yarn: 'yarn add @emeraldemperaur/mito-ui',
    };

    const installLocalMcpCmd: Record<PackageManager, string> = {
        npm: 'npm install -D @emeraldemperaur/mito-ui-mcp',
        pnpm: 'pnpm add -D @emeraldemperaur/mito-ui-mcp',
        yarn: 'yarn add -D @emeraldemperaur/mito-ui-mcp',
    };

    const providerSnippet = `import { GlobalUIProvider } from '@emeraldemperaur/mito-ui';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <GlobalUIProvider
      defaultDarkMode={true}
      themeColors={{ light: '#2563eb', dark: '#38bdf8' }}
    >
      {children}
    </GlobalUIProvider>
  );
}`;

    const componentSnippet = `import {
  Card,
  CardHeader,
  CardTitle,
  CardBody,
  AISportello,
} from '@emeraldemperaur/mito-ui';

export function SecurityConsole() {
  return (
    <Card design="skeuomorphic" trueGlass tactile>
      <CardHeader>
        <CardTitle>Autonomous Security Desk</CardTitle>
      </CardHeader>
      <CardBody>
        <AISportello endpoint="/api/sportello" />
      </CardBody>
    </Card>
  );
}`;

    const typographySnippet = `<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link
  href="https://fonts.googleapis.com/css2?family=Google+Sans+Code:wght@400;600&family=Inter:wght@400;500;600&family=Quicksand:wght@300;400;500;600&display=swap"
  rel="stylesheet"
/>`;

    const cliLoginSnippet = `# Authenticate your workstation (binds 1 of 3 hardware device seats)
npx @emeraldemperaur/mito-ui login --key <mk_your_license_key>

# Verify active tier, account email & 32-char Machine Seat ID
npx @emeraldemperaur/mito-ui whoami`;

    const cliScaffoldSnippet = `# Inspect all 15 workspace presets, 7 flagship modules & 17 AI targets
npx @emeraldemperaur/mito-ui scaffold list

# Bootstrap a Next.js App Router workspace pre-wired with GlobalUIProvider
npx @emeraldemperaur/mito-ui scaffold workspace nextjs-vercel --dir ./my-portal

# Scaffold a streaming AISportello RAG console + Vercel AI SDK route
npx @emeraldemperaur/mito-ui sportello --platform vercel-ai --design skeuomorphic --true-glass

# Scaffold a typed VectorSigma xFormSchema wizard
npx @emeraldemperaur/mito-ui vectorsigma --mode schema --display codex --feature OnboardingWizard`;

    const cliAuditSnippet = `# Hydrate a server-gated backend blueprint locally
npx @emeraldemperaur/mito-ui add ai/VercelAI

# Run AST prop-contract & variant-encapsulation checks in CI/CD
npx @emeraldemperaur/mito-ui doctor src --strict`;

    const localMcpJsonSnippet = `{
  "mcpServers": {
    "mito-ui": {
      "command": "npx",
      "args": [
        "-y",
        "@emeraldemperaur/mito-ui-mcp",
        "--local",
        "--key",
        "<mk_your_license_key>"
      ]
    }
  }
}`;

    const localMcpCliSnippet = `# Auto-register local stdio MCP after installing @emeraldemperaur/mito-ui-mcp
npx @emeraldemperaur/mito-ui init-mcp --local           # Cursor (.cursor/mcp.json)
npx @emeraldemperaur/mito-ui init-mcp --local --vscode  # VS Code (.vscode/mcp.json)
npx @emeraldemperaur/mito-ui init-mcp --local --claude  # Claude Code (.mcp.json)`;

    const remoteOauthCliSnippet = `# Recommended: Keyless OAuth 2.1 + PKCE setup (keeps license keys out of Git)
npx @emeraldemperaur/mito-ui init-mcp --oauth           # Cursor (.cursor/mcp.json)
npx @emeraldemperaur/mito-ui init-mcp --oauth --vscode  # VS Code (.vscode/mcp.json)
npx @emeraldemperaur/mito-ui init-mcp --oauth --claude  # Claude Code (.mcp.json)`;

    const remoteOauthJsonSnippet = `{
  "mcpServers": {
    "mito-ui": {
      "url": "https://mito-ui-mcp.onrender.com/mcp"
    }
  }
}`;

    const remoteBearerJsonSnippet = `{
  "mcpServers": {
    "mito-ui": {
      "url": "https://mito-ui-mcp.onrender.com/mcp",
      "headers": {
        "Authorization": "Bearer <mk_your_license_key>",
        "X-Mito-Machine-Id": "<your_32_char_machine_id>"
      }
    }
  }
}`;

    return (
        <main className="maison-enterprise-layout">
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
                        Initialize Your<br />
                        <span className="text-muted">Vanguard Workspace</span>
                    </h1>
                    <p className="uic-lead-text">
                        Install the TypeScript-first React component library in seconds, then connect the Mito UI CLI and Model Context Protocol (MCP) server to unlock AST-verified scaffolding inside your AI IDE.
                    </p>

                    <div className="gs-prereq-row" aria-label="System prerequisites">
                        <span className="gs-prereq-pill">
                            <i className="fa-brands fa-node-js"></i> Node.js &gt;= 20.0.0
                        </span>
                        <span className="gs-prereq-pill">
                            <i className="fa-brands fa-react"></i> React 18 / 19
                        </span>
                        <span className="gs-prereq-pill">
                            <i className="fa-solid fa-code"></i> TypeScript 5.x (ESM &amp; CJS)
                        </span>
                    </div>
                </section>

                <section id="ui-installation" className="uic-split-section">
                    <div className="split-left">
                        <span className="gs-section-eyebrow">01 / Core Package</span>
                        <h2 className="display-heading" style={{ fontSize: '2.5rem' }}>
                            UI Component<br />Library
                        </h2>
                        <p className="text-muted" style={{ marginTop: '16px', fontSize: '1.05rem', lineHeight: 1.6 }}>
                            Tree-shakeable ESM and CJS primitives across Material, Outline, Neumorphic, and Skeuomorphic variants.
                        </p>

                        <div className="gs-pkg-switcher" role="tablist" aria-label="Select package manager">
                            {(['npm', 'pnpm', 'yarn'] as PackageManager[]).map((pm) => (
                                <button
                                    key={pm}
                                    type="button"
                                    role="tab"
                                    aria-selected={pkgManager === pm}
                                    className={`gs-pkg-btn ${pkgManager === pm ? 'active' : ''}`}
                                    onClick={() => setPkgManager(pm)}
                                >
                                    {pm}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="split-right">
                        <div className="accordion-container">
                            <AccordionItem
                                step="01"
                                title="Install @emeraldemperaur/mito-ui"
                                isOpen={openCoreId === 0}
                                onClick={() => setOpenCoreId(openCoreId === 0 ? null : 0)}
                            >
                                <p>
                                    Add the core component package to your React, Next.js, or Vite workspace using{' '}
                                    <strong>{pkgManager}</strong>. Styles and component tokens are bundled directly with each primitive.
                                </p>
                                <CodeBlock
                                    id="core-install"
                                    code={installUiCmd[pkgManager]}
                                    copiedId={copiedId}
                                    onCopy={handleCopy}
                                />
                            </AccordionItem>

                            <AccordionItem
                                step="02"
                                title="Configure GlobalUIProvider & Theme Context"
                                isOpen={openCoreId === 1}
                                onClick={() => setOpenCoreId(openCoreId === 1 ? null : 1)}
                            >
                                <p>
                                    Wrap your application root in <code>GlobalUIProvider</code> to coordinate light/dark mode transitions, dynamic brand tokens, and surface contrast across nested components.
                                </p>
                                <CodeBlock
                                    id="core-provider"
                                    code={providerSnippet}
                                    copiedId={copiedId}
                                    onCopy={handleCopy}
                                />
                            </AccordionItem>

                            <AccordionItem
                                step="03"
                                title="Import Named TypeScript Modules"
                                isOpen={openCoreId === 2}
                                onClick={() => setOpenCoreId(openCoreId === 2 ? null : 2)}
                            >
                                <p>
                                    Import individual tree-shakeable primitives and compound sub-components with full JSDoc prop contracts and IDE autocomplete.
                                </p>
                                <CodeBlock
                                    id="core-usage"
                                    code={componentSnippet}
                                    copiedId={copiedId}
                                    onCopy={handleCopy}
                                />
                            </AccordionItem>

                            <AccordionItem
                                step="04"
                                title="Optional: Vanguard Typography Fonts"
                                isOpen={openCoreId === 3}
                                onClick={() => setOpenCoreId(openCoreId === 3 ? null : 3)}
                            >
                                <p>
                                    To match the typography used across Mito UI reference layouts, embed the Google Fonts stylesheet inside your document <code>&lt;head&gt;</code>.
                                </p>
                                <CodeBlock
                                    id="core-fonts"
                                    code={typographySnippet}
                                    copiedId={copiedId}
                                    onCopy={handleCopy}
                                />
                            </AccordionItem>
                        </div>
                    </div>
                </section>

                {/* SECTION 2: MITO PRO CLI */}
                <section
                    id="pro-cli"
                    className="uic-split-section gs-bordered-section"
                >
                    <div className="split-left">
                        <span className="gs-section-eyebrow">02 / Pro Automation</span>
                        <h2 className="display-heading" style={{ fontSize: '2.5rem' }}>
                            Command Line Interface
                        </h2>
                        <p className="text-muted" style={{ marginTop: '16px', fontSize: '1.05rem', lineHeight: 1.6 }}>
                            Bundled inside <code>@emeraldemperaur/mito-ui</code> for zero-install scaffolding, gated backend template hydration, and AST code audits.
                        </p>
                    </div>

                    <div className="split-right">
                        <div className="accordion-container">
                            <AccordionItem
                                step="01"
                                title="Authenticate Workstation Seat"
                                isOpen={openCliId === 0}
                                onClick={() => setOpenCliId(openCliId === 0 ? null : 0)}
                            >
                                <p>
                                    Log in once with your Mito UI license key from the <a style={{textDecoration: 'none', color: 'inherit'}} href="https://mito-ui.vercel.app/dashboard" target="_blank" rel="noopener noreferrer">Zaibatsu dashboard</a>. Each license supports up to 3 concurrent workstation seats (or headless CI runs via <code>MITO_UI_LICENSE_KEY</code>).
                                </p>
                                <CodeBlock
                                    id="cli-login"
                                    code={cliLoginSnippet}
                                    copiedId={copiedId}
                                    onCopy={handleCopy}
                                />
                            </AccordionItem>

                            <AccordionItem
                                step="02"
                                title="Scaffold Workspaces, AI Workbenches & xForms"
                                isOpen={openCliId === 1}
                                onClick={() => setOpenCliId(openCliId === 1 ? null : 1)}
                            >
                                <p>
                                    Generate full-stack application workspaces, streaming <code>AISportello</code> consoles across 17 AI targets, and schema-driven <code>VectorSigma</code> forms.
                                </p>
                                <CodeBlock
                                    id="cli-scaffold"
                                    code={cliScaffoldSnippet}
                                    copiedId={copiedId}
                                    onCopy={handleCopy}
                                />
                            </AccordionItem>

                            <AccordionItem
                                step="03"
                                title="Hydrate Backend Templates & Run CI Doctor Audits"
                                isOpen={openCliId === 2}
                                onClick={() => setOpenCliId(openCliId === 2 ? null : 2)}
                            >
                                <p>
                                    Pull licensed zero-trust backend blueprints on demand with <code>add</code> and enforce prop/variant contracts in pull requests with <code>doctor</code>.
                                </p>
                                <CodeBlock
                                    id="cli-audit"
                                    code={cliAuditSnippet}
                                    copiedId={copiedId}
                                    onCopy={handleCopy}
                                />
                            </AccordionItem>
                        </div>
                    </div>
                </section>

                {/* SECTION 3: MODEL CONTEXT PROTOCOL (MCP) SERVER */}
                <section
                    id="mcp-setup"
                    className="uic-split-section gs-bordered-section"
                >
                    <div className="split-left">
                        <span className="gs-section-eyebrow">03 / Agentic IDE Bridge</span>
                        <h2 className="display-heading" style={{ fontSize: '2.5rem' }}>
                            Mito UI MCP<br />Server
                        </h2>
                        <p className="text-muted" style={{ marginTop: '16px', fontSize: '1.05rem', lineHeight: 1.6 }}>
                            Connect Cursor, VS Code Copilot, Claude Code, or Windsurf to 12 AST-verified tools via Local <code>stdio</code> or Remote Streamable HTTP.
                        </p>
                    </div>

                    <div className="split-right">
                        <div className="accordion-container">
                            <AccordionItem
                                step="01"
                                title="Local MCP (stdio) — Install @emeraldemperaur/mito-ui-mcp"
                                isOpen={openMcpId === 0}
                                onClick={() => setOpenMcpId(openMcpId === 0 ? null : 0)}
                            >
                                <p>
                                    Local <code>stdio</code> execution requires installing <code>@emeraldemperaur/mito-ui-mcp</code> in your project (or globally) so your IDE can spawn the local context engine directly:
                                </p>
                                <CodeBlock
                                    id="mcp-local-install"
                                    code={installLocalMcpCmd[pkgManager]}
                                    copiedId={copiedId}
                                    onCopy={handleCopy}
                                />
                                <p style={{ marginTop: '16px' }}>
                                    Then register the local server automatically with the Pro CLI, or add the JSON configuration to <code>.cursor/mcp.json</code> / <code>.mcp.json</code>:
                                </p>
                                <CodeBlock
                                    id="mcp-local-cli"
                                    code={localMcpCliSnippet}
                                    copiedId={copiedId}
                                    onCopy={handleCopy}
                                />
                                <CodeBlock
                                    id="mcp-local-json"
                                    code={localMcpJsonSnippet}
                                    copiedId={copiedId}
                                    onCopy={handleCopy}
                                />
                            </AccordionItem>

                            <AccordionItem
                                step="02"
                                title="Remote MCP (Streamable HTTP) — Keyless OAuth 2.1 + PKCE"
                                isOpen={openMcpId === 1}
                                onClick={() => setOpenMcpId(openMcpId === 1 ? null : 1)}
                            >
                                <p>
                                    Connect to the hosted MCP endpoint without installing the local MCP package or committing plaintext license keys into Git repositories:
                                </p>
                                <CodeBlock
                                    id="mcp-oauth-cli"
                                    code={remoteOauthCliSnippet}
                                    copiedId={copiedId}
                                    onCopy={handleCopy}
                                />
                                <CodeBlock
                                    id="mcp-oauth-json"
                                    code={remoteOauthJsonSnippet}
                                    copiedId={copiedId}
                                    onCopy={handleCopy}
                                />
                            </AccordionItem>

                            <AccordionItem
                                step="03"
                                title="Remote MCP (Streamable HTTP) — Bearer Key + Machine Seat ID"
                                isOpen={openMcpId === 2}
                                onClick={() => setOpenMcpId(openMcpId === 2 ? null : 2)}
                            >
                                <p>
                                    For headless agents or MCP clients without browser OAuth flows, pass your Bearer license key alongside the 32-character Machine Seat ID from <code>npx @emeraldemperaur/mito-ui whoami</code>:
                                </p>
                                <CodeBlock
                                    id="mcp-bearer-json"
                                    code={remoteBearerJsonSnippet}
                                    copiedId={copiedId}
                                    onCopy={handleCopy}
                                />
                            </AccordionItem>
                        </div>
                    </div>
                </section>

                {/* SECTION 4: NEXT STEPS ARCHITECTURE CARDS */}
                <section id="next-steps" className="uic-grid-section">
                    <h2 className="display-heading text-center" style={{ fontSize: '2.5rem', marginBottom: '64px' }}>
                        Continue Building
                    </h2>
                    <div className="component-grid">
                        <div className="component-card">
                            <div className="card-icon">
                                <i className="fa-solid fa-cubes"></i>
                            </div>
                            <h3>Component Suite</h3>
                            <p>
                                Explore 57+ multi-variant React primitives, streaming AI consoles, and zero-trust backend templates.
                            </p>
                            <NavLink to="/components" className="card-link">
                                Browse Components →
                            </NavLink>
                        </div>

                        <div className="component-card">
                            <div className="card-icon">
                                <i className="fa-solid fa-terminal"></i>
                            </div>
                            <h3>Mito MCP Reference</h3>
                            <p>
                                Deep-dive into all 12 AST-verified MCP tools, live blueprint resources, and full-stack agent prompts.
                            </p>
                            <NavLink to="/mito-mcp" className="card-link">
                                Explore Mito MCP →
                            </NavLink>
                        </div>

                        <div className="component-card">
                            <div className="card-icon">
                                <i className="fa-solid fa-key"></i>
                            </div>
                            <h3>Zaibatsu License Portal</h3>
                            <p>
                                Purchase a lifetime Pro key, inspect active workstation seat bindings, or rotate keys in one click.
                            </p>
                            <a
                                href="https://mito-ui.vercel.app/dashboard"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="card-link"
                            >
                                Open License Dashboard ↗
                            </a>
                        </div>
                    </div>
                </section>

                <section className="final-cta-section" style={{ paddingTop: '40px', paddingBottom: '40px' }}>
                    <div className="final-cta-content">
                        <h2 className="massive-heading">
                            <span className="text-muted">Ready to ship faster?</span>
                            <br />
                            Unlock Mito UI CLI &amp; MCP.
                        </h2>
                        <div className="button-group">
                            <button
                                type="button"
                                className="btn-primary"
                                style={{ fontFamily: 'Quicksand' }}
                                onClick={() => navigate('/components')}
                            >
                                Explore Components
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

export default GettingStarted;