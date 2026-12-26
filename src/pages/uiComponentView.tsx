import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { getLogo } from '../utils/artificer';
import '../styles/main.scss';
import '../styles/homePage.scss';
import '../styles/uiComponents.scss';

const AccordionItem = ({
    title,
    children,
    isOpen,
    onClick,
}: {
    title: string;
    children: React.ReactNode;
    isOpen: boolean;
    onClick: () => void;
}) => {
    return (
        <div className={`accordion-item ${isOpen ? 'open' : ''}`}>
            <div className="accordion-header" onClick={onClick}>
                <h3 className="accordion-title">{title}</h3>
                <span className="accordion-icon">{isOpen ? '×' : '+'}</span>
            </div>
            <div className="accordion-content-wrapper" style={{ maxHeight: isOpen ? '1200px' : '0' }}>
                <div className="accordion-content">{children}</div>
            </div>
        </div>
    );
};

const UIComponents = ({ darkMode }: { darkMode: boolean }) => {
    const [openInstallId, setOpenInstallId] = useState<number | null>(0);
    const [openBackendId, setOpenBackendId] = useState<number | null>(null);
    const [copiedId, setCopiedId] = useState<number | null>(null);

    const toggleInstall = (id: number) => setOpenInstallId(openInstallId === id ? null : id);
    const toggleBackend = (id: number) => setOpenBackendId(openBackendId === id ? null : id);

    const handleCopy = (text: string, id: number) => {
        navigator.clipboard?.writeText(text);
        setCopiedId(id);
        setTimeout(() => setCopiedId(null), 2000);
    };

    const installSnippet = `# Core UI component library & bundled Mito UI CLI
npm install @emeraldemperaur/mito-ui

# Optional: only required for offline Local stdio MCP execution
npm install -D @emeraldemperaur/mito-ui-mcp`;

    const localMcpSnippet = `# Auto-register Cursor (.cursor/mcp.json), VS Code (--vscode), or Claude (--claude)
npx @emeraldemperaur/mito-ui init-mcp --local

# Or add manually to your IDE MCP config:
{
  "mcpServers": {
    "mito-ui": {
      "command": "npx",
      "args": ["-y", "@emeraldemperaur/mito-ui-mcp", "--local", "--key", "<mk_your_license_key>"]
    }
  }
}`;

    const remoteMcpSnippet = `# Recommended: Keyless OAuth 2.1 + PKCE (keeps license keys out of Git)
npx @emeraldemperaur/mito-ui init-mcp --oauth

# Hosted Streamable HTTP endpoint configuration:
{
  "mcpServers": {
    "mito-ui": {
      "url": "https://mito-ui-mcp.onrender.com/mcp"
    }
  }
}`;

    const backendTemplates = [
        { cat: 'AI', tech: 'AdaCX, Amazon Bedrock, Amazon Sagemaker, Amplify AI, LangChain, Vercel AI, Watsonx, SpaceXSI' },
        { cat: 'Authentication', tech: 'AWS Amplify, Biometrics, Cognito, Crypto Wallet, OpenID Federated, Firebase, Passkey' },
        { cat: 'Billing', tech: 'Flutterwave, Flutterwave Webhooks, Paystack, Paystack Webhooks, Stripe, Stripe Webhooks' },
        { cat: 'Communication', tech: 'Mailchimp, Mailer Lite, SMTP Transporter, Twilio' },
        { cat: 'Data', tech: 'Airflow, AppSync, DynamoDB, MongoDB, PostgreSQL, Redis, Snowflake' },
        { cat: 'Ecommerce', tech: 'Big Commerce, Merchant, Orders, Rentals, Reviews, Shopify, Shopping Carts, Wishlists' },
        { cat: 'Error Handling', tech: 'Database Errors, HTTP Errors' },
        { cat: 'Identity', tech: 'Amazon Rekognition, Clerk, Cognito, Jumio, Plaid, Trulioo' },
        { cat: 'Logging', tech: 'CloudWatch, Datadog, Dynatrace, Grafana, Logger, Splunk' },
        { cat: 'Notifications', tech: 'Amazon Event Bridge, Amazon SNS, Amazon SQS, Apache Kafka, RabbitMQ' },
        { cat: 'Security', tech: 'JWT, OAuth, OTP, Passport.js' },
        { cat: 'Services', tech: 'Atlassian, ButterflyMX, n8n, Notion, OpenTable, Salesforce, Zapier' },
        { cat: 'Storage', tech: 'Airtable, Firebase, S3, S3 Vectors' },
        { cat: 'Validation', tech: 'Credit Card, Date, Email, IRD, NINO, NIR, North America, RICN, SPI, TFN, WestAfrican NIN' },
    ];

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
                        The Architect&apos;s<br />
                        <span className="text-muted">Component Suite</span>
                    </h1>
                    <p className="uic-lead-text">
                        57+ TypeScript-first React primitives across Material, Outline, Neumorphic, and Skeuomorphic variants—paired with streaming AI workbenches, schema-driven forms, and server-gated backend blueprints built for the Mito UI CLI &amp; MCP server.
                    </p>
                </section>

                <section id="getting-started" className="uic-split-section">
                    <div className="split-left">
                        <h2 className="display-heading" style={{ fontSize: '2.5rem' }}>
                            Quick Setup
                        </h2>
                        <p className="text-muted" style={{ marginTop: '16px', fontSize: '1.05rem', lineHeight: 1.6 }}>
                            Install the ESM/CJS package and connect Cursor, VS Code Copilot, Claude Code, or Windsurf to 12 AST-verified MCP tools.
                        </p>
                        <NavLink to="/getting-started" className="uic-inline-link">
                            View Full Installation Guide →
                        </NavLink>
                    </div>
                    <div className="split-right">
                        <div className="accordion-container">
                            <AccordionItem
                                title="Package Installation (Core UI & Optional Local MCP)"
                                isOpen={openInstallId === 0}
                                onClick={() => toggleInstall(0)}
                            >
                                <p>
                                    Install <code>@emeraldemperaur/mito-ui</code> in any Node.js &gt;= 20 React 18/19 workspace. Component tokens, styles, and the Pro CLI are bundled directly inside the core package.
                                </p>
                                <div className="code-block">
                                    <button
                                        type="button"
                                        className="copy-btn"
                                        onClick={() => handleCopy(installSnippet, 0)}
                                        title="Copy to clipboard"
                                        aria-label="Copy installation commands"
                                    >
                                        {copiedId === 0 ? (
                                            <i className="fa-solid fa-check" style={{ color: '#27c93f' }}></i>
                                        ) : (
                                            <i className="fa-regular fa-copy"></i>
                                        )}
                                    </button>
                                    <code>{installSnippet}</code>
                                </div>
                            </AccordionItem>

                            <AccordionItem
                                title="Mito MCP: Local (stdio) Setup"
                                isOpen={openInstallId === 1}
                                onClick={() => toggleInstall(1)}
                            >
                                <p>
                                    Run the local context engine directly from your IDE over standard I/O for air-gapped or local-first agentic scaffolding.
                                </p>
                                <div className="code-block">
                                    <button
                                        type="button"
                                        className="copy-btn"
                                        onClick={() => handleCopy(localMcpSnippet, 1)}
                                        title="Copy to clipboard"
                                        aria-label="Copy local MCP setup"
                                    >
                                        {copiedId === 1 ? (
                                            <i className="fa-solid fa-check" style={{ color: '#27c93f' }}></i>
                                        ) : (
                                            <i className="fa-regular fa-copy"></i>
                                        )}
                                    </button>
                                    <code>{localMcpSnippet}</code>
                                </div>
                            </AccordionItem>

                            <AccordionItem
                                title="Mito MCP: Remote (Streamable HTTP + OAuth 2.1 PKCE)"
                                isOpen={openInstallId === 2}
                                onClick={() => toggleInstall(2)}
                            >
                                <p>
                                    Connect directly to the hosted Streamable HTTP MCP server without installing the local MCP package or committing plaintext license keys into Git.
                                </p>
                                <div className="code-block">
                                    <button
                                        type="button"
                                        className="copy-btn"
                                        onClick={() => handleCopy(remoteMcpSnippet, 2)}
                                        title="Copy to clipboard"
                                        aria-label="Copy remote MCP setup"
                                    >
                                        {copiedId === 2 ? (
                                            <i className="fa-solid fa-check" style={{ color: '#27c93f' }}></i>
                                        ) : (
                                            <i className="fa-regular fa-copy"></i>
                                        )}
                                    </button>
                                    <code>{remoteMcpSnippet}</code>
                                </div>
                            </AccordionItem>
                        </div>
                    </div>
                </section>

                <section id="frontend-components" className="uic-grid-section">
                    <h2 className="display-heading text-center" style={{ fontSize: '2.5rem', marginBottom: '64px' }}>
                        Frontend Architecture
                    </h2>
                    <div className="component-grid">
                        <div className="component-card">
                            <div className="card-icon">
                                <i className="fa-solid fa-microchip"></i>
                            </div>
                            <h3>AI Components</h3>
                            <p style={{textAlign: 'justify'}}>
                                Streaming <code>AISportello</code> RAG consoles, prompt workbenches, and SSE handlers across 17 AI provider targets.
                            </p>
                            <NavLink to="/components/ai" className="card-link">
                                Explore AI Components →
                            </NavLink>
                        </div>

                        <div className="component-card">
                            <div className="card-icon">
                                <i className="fa-solid fa-sliders"></i>
                            </div>
                            <h3>UI Controls</h3>
                            <p style={{textAlign: 'justify'}}>
                                Multi-variant inputs, schema-driven <code>VectorSigma</code> xForms, and tactile enterprise controls with WCAG 2.2 AA focus states.
                            </p>
                            <NavLink to="/components/controls" className="card-link">
                                Browse Controls →
                            </NavLink>
                        </div>

                        <div className="component-card">
                            <div className="card-icon">
                                <i className="fa-solid fa-photo-film"></i>
                            </div>
                            <h3>Multimedia Controls</h3>
                            <p style={{textAlign: 'justify'}}>
                                4K cinema and lossless audio <code>MediaPlayer</code> stages, standalone transport decks, Plex/Jellyfin catalog cards, and VoIP <code>Intercom</code> consoles.
                            </p>
                            <NavLink to="/components/multimedia" className="card-link">
                                View Multimedia →
                            </NavLink>
                        </div>

                        <div className="component-card">
                            <div className="card-icon">
                                <i className="fa-solid fa-layer-group"></i>
                            </div>
                            <h3>Modals &amp; Information</h3>
                            <p style={{textAlign: 'justify'}}>
                                Context-aware dialogs, glassmorphic drawers, telemetry badges, and transient feedback overlays wired to <code>GlobalUIProvider</code>.
                            </p>
                            <NavLink to="/components/modals" className="card-link">
                                Explore Modals →
                            </NavLink>
                        </div>

                        <div className="component-card">
                            <div className="card-icon">
                                <i className="fa-solid fa-chart-pie"></i>
                            </div>
                            <h3>Data Visualization</h3>
                            <p style={{textAlign: 'justify'}}>
                                High-throughput data tables, temporal analytics views, and strictly typed telemetry primitives built for operational scale.
                            </p>
                            <NavLink to="/components/data" className="card-link">
                                View Data Comps →
                            </NavLink>
                        </div>

                        <div className="component-card">
                            <div className="card-icon">
                                <i className="fa-solid fa-fingerprint"></i>
                            </div>
                            <h3>Authentication</h3>
                            <p style={{textAlign: 'justify'}}>
                                Zero-trust sign-in surfaces, passkey &amp; biometric triggers, and federated identity flows ready for enterprise auth providers.
                            </p>
                            <NavLink to="/components/authentication" className="card-link">
                                Explore Auth →
                            </NavLink>
                        </div>
                    </div>
                </section>

                <section
                    id="backend-templates"
                    className="uic-split-section"
                    style={{ borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '120px' }}
                >
                    <div className="split-left">
                        <h2 className="display-heading" style={{ fontSize: '2.5rem' }}>
                            Backend<br />Templates
                        </h2>
                        <p className="text-muted" style={{ marginTop: '16px', fontSize: '1.05rem', lineHeight: 1.6 }}>
                            Server-gated, zero-trust TypeScript backend blueprints hydrated directly into your repository via <code>npx @emeraldemperaur/mito-ui add</code> or Mito MCP.
                        </p>
                    </div>
                    <div className="split-right">
                        <div className="accordion-container">
                            {backendTemplates.map((template, idx) => (
                                <AccordionItem
                                    key={idx}
                                    title={template.cat}
                                    isOpen={openBackendId === idx}
                                    onClick={() => toggleBackend(idx)}
                                >
                                    <div className="template-tech-grid">
                                        {template.tech.split(', ').map((tool, i) => (
                                            <div key={i} className="tech-logo-item">
                                                <img src={getLogo(tool, darkMode)} alt={`${tool} logo`} className="tech-logo" />
                                                <span>{tool}</span>
                                            </div>
                                        ))}
                                    </div>
                                </AccordionItem>
                            ))}
                        </div>
                    </div>
                </section>
            </div>
        </main>
    );
};

export default UIComponents;