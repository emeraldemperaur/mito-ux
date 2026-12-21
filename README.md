# Mito UI
## Vanguard React Component Ecosystem, Command Lne Interface, MCP Server and Zaibatsu (Enterprise User & API License Key Management System)

[![Storybook Docs](https://img.shields.io/badge/docs-mitoui.netlify.app-FF4785?style=flat-square&logo=storybook&logoColor=white)](https://mitoui.netlify.app/documentation)
[![NPM UI Library](https://img.shields.io/npm/v/@emeraldemperaur/mito-ui.svg?style=flat-square&label=%40emeraldemperaur%2Fmito-ui)](https://www.npmjs.com/package/@emeraldemperaur/mito-ui)
[![NPM MCP Server](https://img.shields.io/npm/v/@emeraldemperaur/mito-ui-mcp.svg?style=flat-square&label=%40emeraldemperaur%2Fmito-ui-mcp)](https://www.npmjs.com/package/@emeraldemperaur/mito-ui-mcp)
[![Node.js](https://img.shields.io/badge/node-%3E%3D20.0.0-339933?style=flat-square&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
![Changesets](https://img.shields.io/badge/maintained%20with-changesets-176de3?style=flat-square&logo=changesets&logoColor=white)

<p align="justify"><strong>Mito UI</strong> is a TypeScript-first React component framework, full-stack scaffolding CLI, and Model Context Protocol (MCP) platform built for modern web applications and AI-assisted software engineering. By pairing multi-variant UI primitives <em>(streaming RAG workbenches, schema-driven xForms, smart-building VoIP consoles, ambient media stages, and 3D commerce surfaces)</em> with AST-verified contracts and zero-trust backend blueprints, Mito UI keeps autonomous coding agents grounded in production-tested architecture.</p>

## Official Links & Documentation 🌐
<ul>
  <li><strong>Interactive Documentation &amp; Guides:</strong> <a href="https://mitoui.netlify.app/" target="_blank">mitoui.netlify.app</a></li>
  <li><strong>Enterprise User &amp; API License Key Management System:</strong> <a href="https://mito-ui.vercel.app/dashboard" target="_blank">mito-ui.vercel.app/dashboard</a></li>
  <li><strong>NPM Packages:</strong> <a href="https://www.npmjs.com/package/@emeraldemperaur/mito-ui" target="_blank"><code>@emeraldemperaur/mito-ui</code></a> &bull; <a href="https://www.npmjs.com/package/@emeraldemperaur/mito-ui-mcp" target="_blank"><code>@emeraldemperaur/mito-ui-mcp</code></a></li>
</ul>

## Private Monorepository (Request Access) 🔐
Core implementation repositories are maintained inside a private monorepo with restricted collaborator access:
<ul>
  <li><a href="https://github.com/emeraldemperaur/mito-ui" target="_blank"><strong>Mito UI Monorepo Root</strong> (<code>emeraldemperaur/mito-ui</code>)</a></li>
  <li><a href="https://github.com/emeraldemperaur/mito-ui/tree/HEAD/apps/web" target="_blank"><strong>Zaibatsu</strong> (<code>mito-ui-web</code> — Enterprise User &amp; API License Key Management System)</a></li>
  <li><a href="https://github.com/emeraldemperaur/mito-ui/tree/HEAD/packages/ui-components" target="_blank"><strong>UI Components &amp; Command Line Interface</strong> (<code>mito-ui</code> — React Component Library &amp; Full-Stack Scaffolder)</a></li>
  <li><a href="https://github.com/emeraldemperaur/mito-ui/tree/HEAD/packages/mcp-server" target="_blank"><strong>MCP Server</strong> (<code>mito-ui-mcp</code> — Streamable HTTP &amp; Local Stdio AI Context Engine)</a></li>
</ul>

---

## Unified System Architecture

The Mito UI platform coordinates four specialized subsystems across local workstations, CI pipelines, and cloud infrastructure:

<table>
  <thead>
    <tr>
      <th>Subsystem</th>
      <th>Package / Runtime</th>
      <th>Architectural Role</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>1. UI Component Library</strong></td>
      <td><code>@emeraldemperaur/mito-ui</code></td>
      <td>57+ named-export React/TypeScript primitives and compound flagship modules across 4 architectural surface variants (<code>material</code>, <code>outline</code>, <code>neumorphic</code>, <code>skeuomorphic</code>) plus frosted <code>trueGlass</code> optics.</td>
    </tr>
    <tr>
      <td><strong>2. CLI &amp; Scaffolder</strong></td>
      <td><code>npx @emeraldemperaur/mito-ui &lt;cmd&gt;</code></td>
      <td>Workstation authentication, one-command IDE MCP setup (<code>init-mcp</code>), AST source code auditing (<code>doctor</code>), gated backend template hydration (<code>add</code>), and full-stack scaffolding (<code>scaffold</code>, <code>vectorsigma</code>, <code>sportello</code>).</td>
    </tr>
    <tr>
      <td><strong>3. Dedicated MCP Server</strong></td>
      <td><code>@emeraldemperaur/mito-ui-mcp</code></td>
      <td>Node.js MCP server exposing 12 specialized tools, 2 dynamic component resources, and 1 orchestrated architect prompt over Remote Streamable HTTP (OAuth 2.1 + PKCE or Bearer) and Local <code>stdio</code>.</td>
    </tr>
    <tr>
      <td><strong>4. Zaibatsu Control Plane</strong></td>
      <td><code>@emeraldemperaur/mito-ui-web</code></td>
      <td>Next.js App Router platform orchestrating Clerk identity &amp; OAuth 2.1 discovery, Stripe one-time Pro licensing, 3-seat hardware fingerprint unification, and gated <code>/api/v1</code> blueprint delivery.</td>
    </tr>
  </tbody>
</table>

### Ecosystem Topology

```text
  ┌─────────────────────────────────────────────────────────────────────────────┐
  │                        DEVELOPER WORKSTATION / CI                           │
  │                                                                             │
  │  ┌──────────────────────────────┐       ┌────────────────────────────────┐  │
  │  │ AI IDE (Cursor / VS Code /   │       │ Terminal / CI Runner           │  │
  │  │ Claude Code / Windsurf)      │       │ npx @emeraldemperaur/mito-ui   │  │
  │  └──────┬────────────────┬──────┘       └───────────────┬────────────────┘  │
  └─────────┼────────────────┼──────────────────────────────┼───────────────────┘
            │                │                              │
   Streamable HTTP      Local stdio                HTTPS /api/v1 Gate
  (OAuth 2.1 / mk_)   (Offline Bundle)          (login / add / templates)
            │                │                              │
            ▼                ▼                              ▼
  ┌──────────────────────────────────┐      ┌───────────────────────────────────┐
  │   @emeraldemperaur/mito-ui-mcp   │      │  Zaibatsu (@mito-ui-web)          │
  │  • 12 MCP Tools & TSX Validator  │◄────►│  • Next.js App Router Control API │
  │  • 88 AST Specs (registry.json)  │ Seat │  • Clerk Auth & OAuth 2.1 Broker  │
  │  • Offline Storybook Manifests   │ Sync │  • Stripe One-Time Pro Licensing  │
  │  • 7 Flagship Module Generators  │      │  • 3-Seat SHA-256 Machine Quotas  │
  └──────────────────────────────────┘      │  • Gated Backend Template Vault   │
                                            └───────────────────────────────────┘
```

---

## Quick Start

### 1. Install the Core React UI Library (Free)
```bash
npm install @emeraldemperaur/mito-ui
# or
pnpm add @emeraldemperaur/mito-ui
```

### 2. Authenticate & Connect CLI + IDE MCP
A single one-time Pro license key from the <a href="https://mito-ui.vercel.app/dashboard" target="_blank">Mito UI Dashboard</a> unlocks both the  Command Line Interface and the MCP Server across up to 3 hardware workstation seats.

> **Tip:** Run `npx @emeraldemperaur/mito-ui <command>` anywhere for zero-install execution, or `pnpm exec mito-ui <command>` inside projects where the package is installed.

```bash
# 1. Authenticate your workstation (caches a 24-hour lease & binds 1 of 3 seats)
npx @emeraldemperaur/mito-ui login --key <mk_your_license_key>

# 2. Register Keyless Remote HTTP MCP (OAuth 2.1 + PKCE — recommended for Git repos)
npx @emeraldemperaur/mito-ui init-mcp --oauth --cursor   # writes .cursor/mcp.json
npx @emeraldemperaur/mito-ui init-mcp --oauth --vscode   # writes .vscode/mcp.json
npx @emeraldemperaur/mito-ui init-mcp --oauth --claude   # writes .mcp.json

# Offline / Air-Gapped Alternative: Register Local stdio MCP
npx @emeraldemperaur/mito-ui init-mcp --local --cursor
```

---

## CLI Reference (`@emeraldemperaur/mito-ui`)

### Everyday Inspection, AST Audits & Blueprint Hydration
```bash
npx @emeraldemperaur/mito-ui whoami                    # Check active tier, email & 32-char Machine Seat ID
npx @emeraldemperaur/mito-ui list                      # List registered components & JSDoc coverage
npx @emeraldemperaur/mito-ui list --templates          # List server-gated Pro backend templates
npx @emeraldemperaur/mito-ui doc AISportello           # Print full prop contract, slots & ref methods
npx @emeraldemperaur/mito-ui doc VectorSigma --json    # Machine-readable JSON schema output
npx @emeraldemperaur/mito-ui add ai/VercelAI           # Hydrate a licensed backend template into your repo
npx @emeraldemperaur/mito-ui doctor src --strict       # Run AST & variant-encapsulation audit (exits 1 on errors)
```

### Full-Stack Scaffolding Suite
Inspect every available workspace preset, component target, and AI streaming backend via `scaffold list`. All scaffolding commands support `--dir <path>`, `--feature <Name>`, `--design <material|outline|neumorphic|skeuomorphic>`, `--true-glass`, `--light`, `--no-backend`, `--dry-run`, `--force`, `--yes`, and `--json`.

```bash
# List all 15 workspace presets, 7 flagship components & 17 AI platform targets
npx @emeraldemperaur/mito-ui scaffold list

# 1. Flagship Component + Backend Integration Scaffolds
npx @emeraldemperaur/mito-ui scaffold component Intercom --backend ButterflyMX --layout console --design skeuomorphic --true-glass
npx @emeraldemperaur/mito-ui scaffold component AuthenticationUI --backend Cognito --layout chaimara --otp
npx @emeraldemperaur/mito-ui scaffold component ProductCard --backend Shopify --layout showcase --carousel --3d
npx @emeraldemperaur/mito-ui scaffold component MediaPlayer --backend S3 --design skeuomorphic
npx @emeraldemperaur/mito-ui scaffold component UserProfileCard --backend StripeAPI --design material

# 2. Dedicated VectorSigma Form Scaffolder (fluent chain or typed xFormSchema)
npx @emeraldemperaur/mito-ui vectorsigma --mode chain --display dual --feature TelemetryConfigForm --design material
npx @emeraldemperaur/mito-ui vectorsigma --mode schema --display codex --feature FlightManifestWizard --design skeuomorphic

# 3. Dedicated AISportello AI Workbench Scaffolder (17 AI platforms)
npx @emeraldemperaur/mito-ui sportello --platform vercel-ai --feature SecurityCopilot --design neumorphic --true-glass
npx @emeraldemperaur/mito-ui sportello --platform aws-bedrock --bubble vanguard
npx @emeraldemperaur/mito-ui sportello --platform python-fastapi --dir ./apps/ai-desk

# 4. Full Workspace & Infrastructure Presets
npx @emeraldemperaur/mito-ui scaffold workspace nextjs-vercel --dir ./my-portal
npx @emeraldemperaur/mito-ui scaffold workspace logger-grafana
npx @emeraldemperaur/mito-ui scaffold workspace shopify --dir ./my-store --run-cli
```

#### Workspace Presets (`scaffold workspace`)

| Preset ID | Aliases | Generated Stack |
| :--- | :--- | :--- |
| `nextjs-vercel` | `nextjs`, `next`, `vercel` | Next.js 15 App Router + `GlobalUIProvider` + `transpilePackages` + `/api/health` + `vercel.json`. |
| `react-vite-netlify` | `vite`, `netlify` | React 19 + Vite 6 + `GlobalUIProvider` + Netlify Functions + `netlify.toml`. |
| `node-blank` | `node`, `nodejs` | Node.js 22+ TypeScript ESM service with `tsx` and native `node --test`. |
| `express` | `express-api` | Express 5 TypeScript API with `helmet`, `cors`, `zod`, `X-Request-Id`, and graceful shutdown. |
| `electron` | `desktop` | Sandboxed Electron shell (`contextIsolation: true`, `nodeIntegration: false`) + Vite + `electron-builder.yml`. |
| `logger-grafana` | `logger`, `grafana`, `loki` | PII-redacting `EnterpriseLogger`, `GrafanaLokiTransport`, HTTP SIEM sink, and Grafana/Loki Compose stack. |
| `docker` | `container`, `compose` | Multi-stage Node 22 Alpine `Dockerfile` (non-root UID 1001), `.dockerignore`, and `docker-compose.yml`. |
| `playwright` | `pw` | Multi-browser Playwright E2E + `@axe-core/playwright` WCAG 2.2 AA accessibility suite. |
| `cypress` | `cy` | Cypress E2E configuration, `cy.getByTestId` helper, and smoke spec. |
| `storybook` | `sb` | Storybook 8.5+ (`@storybook/react-vite`) with Mito UI variant and dark-mode toolbar decorator. |
| `amplify` | `aws-amplify`, `amplify-gen2` | AWS Amplify Gen 2 `auth/resource.ts`, `data/resource.ts` (Bedrock AI), and `backend.ts`. |
| `github-actions` | `gha`, `ci` | `.github/workflows/ci.yml` (pnpm cache) and OIDC provenance npm publish workflow. |
| `terraform` | `tf`, `iac` | Modular AWS ECS Fargate + CloudWatch Terraform configuration under `infra/terraform/`. |
| `shopify` | `shopify-app` | Shopify gateway + `<ProductCard.Carousel coverflow3D>` catalog + optional `--run-cli` (`shopify app init`). |
| `bigcommerce` | `stencil`, `bc` | `node-bigcommerce` OAuth adapter + stock-aware `<ProductCard />` grid + optional `--run-cli` (`stencil-cli init`). |

#### Supported `sportello --platform` Targets (17)
`vercel-ai`, `aws-bedrock`, `amplify-ai`, `openai`, `anthropic`, `gemini`, `xai`, `n8n`, `huggingface`, `ollama`, `langchain`, `sagemaker`, `watsonx`, `adacx`, `python-fastapi`, `node-backend`, `dotnet-webapi`.

#### Headless CI/CD Audits
Provide `MITO_UI_LICENSE_KEY` in CI runners or ephemeral containers to execute Mito UI CLI checks without interactive login or disk credential writes:

```yaml
- name: Audit Mito UI Usage
  env:
    MITO_UI_LICENSE_KEY: ${{ secrets.MITO_UI_LICENSE_KEY }}
  run: npx @emeraldemperaur/mito-ui doctor src --strict
```

---

## Model Context Protocol Server (`@emeraldemperaur/mito-ui-mcp`)

### MCP Knowledge Graph & Dual-Transport Runtime Design

```text
  packages/ui-components (TypeScript AST + JSDoc + Storybook MDX/CSF)
         │
         ▼  Build-Time Compilation (`build:registry`)
  ┌──────────────────────────────────────────────────────────────────┐
  │  Bundled Offline Knowledge Artifacts                             │
  │  • registry.json (88 registered AST component/sub-module specs)  │
  │  • manifests/*   (Offline Storybook docs & live story examples)  │
  │  • cliCatalog & integrationCatalog (7 full-stack module engines) │
  └──────────────────────────────┬───────────────────────────────────┘
                                 │
                                 ▼
  ┌──────────────────────────────────────────────────────────────────┐
  │  @emeraldemperaur/mito-ui-mcp Runtime (Node.js >= 20 ESM)        │
  │  • 12 Production Tools  • 2 Dynamic Resources  • 1 Guided Prompt │
  ├──────────────────────────────┬───────────────────────────────────┤
  │  Remote Streamable HTTP      │  Local Stdio Transport            │
  │  POST / GET /mcp             │  `mito-ui-mcp --local`            │
  │  • OAuth 2.1 + PKCE (Clerk)  │  • Offline registry & manifests   │
  │  • Bearer `mk_` + Machine ID │  • Startup license/seat handshake │
  │  • RFC 9728 Protected Meta   │                                   │
  └──────────────────────────────┴───────────────────────────────────┘
```

### Manual IDE MCP Configuration

**Option A — Remote Streamable HTTP via OAuth 2.1 + PKCE (Git-Safe):**
```json
{
  "mcpServers": {
    "mito-ui": {
      "url": "[https://mito-ui-mcp.onrender.com/mcp](https://mito-ui-mcp.onrender.com/mcp)"
    }
  }
}
```
*(For VS Code `.vscode/mcp.json`, use top-level `"servers"` with `"type": "http"` and `"url": "https://mito-ui-mcp.onrender.com/mcp"`.)*

**Option B — Remote Streamable HTTP via Bearer License Key:**
```json
{
  "mcpServers": {
    "mito-ui": {
      "url": "[https://mito-ui-mcp.onrender.com/mcp](https://mito-ui-mcp.onrender.com/mcp)",
      "headers": {
        "Authorization": "Bearer <mk_your_license_key>",
        "X-Mito-Machine-Id": "<your_32_char_machine_id>"
      }
    }
  }
}
```

**Option C — Local Execution (`stdio`):**
```json
{
  "mcpServers": {
    "mito-ui": {
      "command": "npx",
      "args": ["-y", "@emeraldemperaur/mito-ui-mcp", "--local", "--key", "<mk_your_license_key>"]
    }
  }
}
```

<ul>
  <li><a href="https://docs.cursor.com/context/model-context-protocol" target="_blank">Cursor MCP Setup Guide</a></li>
  <li><a href="https://code.visualstudio.com/docs/copilot/chat/mcp-servers" target="_blank">VS Code Copilot MCP Setup Guide</a></li>
  <li><a href="https://modelcontextprotocol.io/docs/develop/connect-remote-servers" target="_blank">Claude MCP Setup Guide</a></li>
  <li><a href="https://docs.windsurf.com/windsurf/cascade/mcp" target="_blank">Windsurf MCP Setup Guide</a></li>
</ul>

### Production Tool Catalog (12 MCP Tools)

| Category | Tool / Module | Purpose in Agent Workflows |
| :--- | :--- | :--- |
| **CLI Guidance** | `consult_cli_guide` | Synthesizes exact `npx @emeraldemperaur/mito-ui` commands, flags, seat rules, and troubleshooting steps. |
| **Discovery & Docs** | `storybook_docs` | Queries bundled offline Storybook manifests (`docs-list` &rarr; `docs-show` &rarr; `docs-show-story`) for verified story code. |
| **Discovery & Docs** | `search_components` | Searches all 57+ `@emeraldemperaur/mito-ui` exports and domain categories by keyword. |
| **Schema & Contracts** | `inspect_component_schema` | Returns AST-extracted TypeScript prop contracts, composite slots, and imperative `ref` handle methods. |
| **Static Verification** | `validate_mito_usage` | Statically checks generated TSX for non-existent components, deprecated props (`enableColorChecker` vs `enableChromaChecker`), and class misuse (`<VectorSigma />`). |
| **Full-Stack Scaffolding** | `scaffold_feature` | Generates multi-file React + BFF/IPC projects for all 7 flagship modules across `turnkey`, `slot-overrides`, and `compound-root` tiers. |
| **Architecture** | `consult_solutions_architect` | Recommends monorepo topologies, ORM/database wiring, and BFF boundaries for Mito UI apps. |
| **Architecture** | `analyze_component_backend_pairing` | Maps UI workflows (`data-heavy-table`, `auth-and-billing`, `forms-and-mutations`, `realtime-notifications`) to Next.js, Remix, or Vite runtimes. |
| **Design System** | `consult_design_system_principles` | Enforces 4px/8px spatial grids, `material` / `outline` / `neumorphic` / `skeuomorphic` + `trueGlass` rules, and WCAG 2.2 AA contrast. |
| **Design System** | `GenerateThemeTokensTool` | Computes accessible light/dark CSS variables and `GlobalUIProvider` `themeColors` palettes from a brand hex color. |
| **Reference Blueprints** | `ReferenceDemoTemplatesTool` | Supplies verified multi-component screen layouts (CRUD admin tables, auth portals, analytics dashboards). |
| **DevOps & CI** | `DevOpsHelperTool` | Emits GitHub Actions workflows, Dockerfiles, and deployment configs tuned for Mito UI workspaces. |

### MCP Resources & Guided Prompt

| Primitive | Identifier | Description |
| :--- | :--- | :--- |
| **Resource** | `mito://components/{name}/status` | Stability tier, version, and deprecation metadata for any registered component. |
| **Resource** | `mito://components/{name}/blueprint` | Complete JSON prop schema, usage examples, and MDX guidelines for a component. |
| **Prompt** | `mito_architect_feature` | End-to-end orchestration loop: plans architecture &rarr; scaffolds flagship modules &rarr; inspects AST/Storybook contracts &rarr; checks design system rules &rarr; verifies TSX via `validate_mito_usage`. |

---

## Production-Ready Backend Templates & Compatible Components

Licensed server blueprints pair Mito UI frontend components with OAuth/PKCE flows, webhook handlers, streaming BFF routes, and cloud SDK adapters:

| Domain | Backend Templates (`add`) | Compatible Mito UI Components | Fastest CLI Scaffold |
| :--- | :--- | :--- | :--- |
| **AI, RAG & Agents** | `ai/VercelAI`, `ai/AmazonBedrock`, `ai/AmplifyAI`, `ai/xAI`, `ai/LangChain`, `ai/AmazonSagemaker`, `ai/Watsonx`, `ai/AdaCX`, `services/N8NAPI` | `AISportello`, `Codex`, `Loader`, `ErrorBoundary` | `npx @emeraldemperaur/mito-ui sportello --platform vercel-ai` |
| **Authentication & Identity** | `authentication/Cognito`, `authentication/Firebase`, `authentication/AWSAmplify`, `authentication/Passkey`, `authentication/Federated`, `authentication/Biometrics`, `authentication/CryptoWallet`, `identity/Clerk` | `AuthenticationUI`, `OTPAuthentication`, `UserProfileCard`, `BusinessCard`, `PasswordInput` | `npx @emeraldemperaur/mito-ui scaffold component AuthenticationUI --backend Cognito --otp` |
| **Billing & Subscriptions** | `billing/StripeAPI` | `UserProfileCard`, `CurrencyInput`, `CreditCardInput`, `Card`, `PillCard` | `npx @emeraldemperaur/mito-ui scaffold component UserProfileCard --backend StripeAPI` |
| **E-Commerce & Storefronts** | `e-commerce/Shopify`, `e-commerce/BigCommerce`, `e-commerce/ShoppingCarts` | `ProductCard`, `ProductCard.Carousel`, `SearchRibbon`, `Modal`, `CurrencyConfig` | `npx @emeraldemperaur/mito-ui scaffold component ProductCard --backend Shopify --carousel --3d` |
| **Smart Communications & VoIP** | `communication/ButterflyMX`, `communication/Twilio` | `Intercom`, `BusinessCard`, `ErrorBoundary` | `npx @emeraldemperaur/mito-ui scaffold component Intercom --backend ButterflyMX --layout console` |
| **Cloud Storage & Multimedia** | `storage/S3` | `MediaPlayer`, `MediaCard`, `MediaControls`, `FileInput`, `Loader` | `npx @emeraldemperaur/mito-ui scaffold component MediaPlayer --backend S3` |
| **Schema-Driven Forms (xForm)** | Pure TypeScript / Formik / Yup / Zod | `VectorSigma`, `Teletraan1`, `ConditionalTrigger`, `Codex`, `Accordion` | `npx @emeraldemperaur/mito-ui vectorsigma --mode schema --display codex` |
| **Observability & Operations** | Grafana Loki, SIEM HTTP sinks, Docker, Terraform, GitHub Actions (`scaffold workspace`) | `GlobalUIProvider`, `DataTable`, `SearchRibbon`, `NumberCounter`, `LoaderGate` | `npx @emeraldemperaur/mito-ui scaffold workspace logger-grafana` |

---

## Zaibatsu: Enterprise User & API License Key Management System (`@emeraldemperaur/mito-ui-web`)

**Zaibatsu** powers commercial entitlement, OAuth 2.1 identity federation, and hardware seat governance across the Mito UI developer ecosystem:

<ul>
  <li><strong>Clerk Identity &amp; Keyless OAuth 2.1 + PKCE:</strong> Authenticates developer dashboard sessions and brokers browser-based OAuth 2.1 tokens for MCP clients so teams can work without storing plaintext license keys in repository files.</li>
  <li><strong>Stripe One-Time Pro Licensing:</strong> Orchestrates authenticated checkout sessions and verifies cryptographic Stripe webhooks to mint high-entropy <code>mk_</code> Pro license keys on completion.</li>
  <li><strong>Unified 3-Seat Hardware Quota:</strong> Standard Pro licenses support 3 concurrent workstation seats shared across the CLI, local <code>stdio</code> MCP, and remote HTTP MCP. Workstations derive a deterministic 32-character SHA-256 machine fingerprint (<code>platform | arch | hostname | username</code>) so local CLI sessions and remote MCP requests with <code>X-Mito-Machine-Id</code> bind to the same seat.</li>
  <li><strong>Self-Service Key Rotation &amp; Seat Reset:</strong> Developers can rotate a compromised key or clear occupied workstation bindings directly from <a href="https://mito-ui.vercel.app/dashboard" target="_blank"><code>/dashboard</code></a> in a single atomic operation.</li>
</ul>

### Entitlement & Workstation Seat Lifecycle

```text
  [Developer Browser]
         │
         ▼  1. Sign in via Clerk & complete Stripe Checkout
  [Zaibatsu Next.js App] ◄──── 2. Signed Stripe Webhook (checkout.session.completed)
         │                        Mints `mk_...` key & initializes maxSeats = 3
         ▼
  [Developer Dashboard (/dashboard)]
   • Displays masked/copyable `mk_` key & active seat bindings (e.g. 2 / 3 seats)
   • Self-service "Rotate Key & Reset Seats" atomic revocation + re-issuance
         │
         ├───────────────────────────────┬───────────────────────────────┐
         ▼                               ▼                               ▼
  [Mito UI CLI]             [Local Stdio MCP]              [Remote HTTP MCP]
  `mito-ui login / add`         `mito-ui-mcp --local`          `OAuth 2.1` or `Bearer mk_`
         │                               │                               │
         └───────────────►  /api/v1 License & Seat Gate  ◄───────────────┘
                         (Unifies seat via 32-char Machine ID)
```

---

## Design System Tenets
<ul>
  <li><strong>Multi-Variant Surface Architecture:</strong> Cohesive rendering across <code>material</code>, <code>outline</code>, <code>neumorphic</code>, and <code>skeuomorphic</code> variants, combinable with frosted <code>trueGlass</code> optics and 3D tactile depth.</li>
  <li><strong>Lean Runtime Performance:</strong> Tree-shakeable ESM and CJS bundles compiled with Rollup for fast hydration and minimal bundle overhead.</li>
  <li><strong>Accessible by Construction:</strong> WAI-ARIA roles, keyboard navigation, focus management, and WCAG 2.2 AA contrast guardrails built into core primitives.</li>
  <li><strong>First-Class Light &amp; Dark Mode:</strong> Variant-encapsulated styling managed globally through <code>GlobalUIProvider</code> or overridden per component tree.</li>
  <li><strong>Agentic AI Determinism:</strong> Strongly typed TypeScript interfaces, compound sub-component namespaces, imperative <code>ref</code> handles, and rich JSDoc contracts structured for AST extraction.</li>
</ul>

---

## Technology Stack

### 🎨 Frontend & Design Architecture
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![SCSS](https://img.shields.io/badge/SCSS-CC6699?style=for-the-badge&logo=sass&logoColor=white)
![Radix UI](https://img.shields.io/badge/Radix_UI-161618?style=for-the-badge&logo=radixui&logoColor=white)
![Three.js](https://img.shields.io/badge/Three.js-000000?style=for-the-badge&logo=threedotjs&logoColor=white)
![D3.js](https://img.shields.io/badge/D3.js-F9A03C?style=for-the-badge&logo=d3dotjs&logoColor=white)

### 🛠 CLI, Bundling & Quality Tooling
![PNPM Workspace](https://img.shields.io/badge/PNPM%20Workspace-222222?style=for-the-badge&logo=pnpm&logoColor=F69220)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Rollup](https://img.shields.io/badge/Rollup-EC4A3F?style=for-the-badge&logo=rollupdotjs&logoColor=white)
![Vitest](https://img.shields.io/badge/Vitest-6E9F18?style=for-the-badge&logo=vitest&logoColor=white)
![Husky](https://img.shields.io/badge/Husky-000000?style=for-the-badge&logo=git&logoColor=white)

### 🖥️ Documentation & Visual Regression Deployment
![Storybook](https://img.shields.io/badge/Storybook-FF4785?style=for-the-badge&logo=storybook&logoColor=white)
![Chromatic](https://img.shields.io/badge/Chromatic-FC521F?style=for-the-badge&logo=chromatic&logoColor=white)
![Netlify](https://img.shields.io/badge/Netlify-00C7B7?style=for-the-badge&logo=netlify&logoColor=white)
![GitHub Actions](https://img.shields.io/badge/GitHub_Actions-2088FF?style=for-the-badge&logo=githubactions&logoColor=white)

### ☁️ Backend Blueprints & Ecosystem Integrations
![OAuth](https://img.shields.io/badge/OAuth_2.1-000000?style=for-the-badge)
![Prisma ORM](https://img.shields.io/badge/Prisma%20ORM-2D3748?style=for-the-badge&logo=prisma&logoColor=white)
![AWS](https://img.shields.io/badge/AWS_Bedrock_%26_S3-232F3E?style=for-the-badge&logo=amazonwebservices&logoColor=white)
![Vercel AI SDK](https://img.shields.io/badge/Vercel%20AI%20SDK-000000?style=for-the-badge&logo=vercel&logoColor=white)
![Hugging Face](https://img.shields.io/badge/Hugging%20Face-FFD21E?style=for-the-badge&logo=huggingface&logoColor=black)
![Shopify](https://img.shields.io/badge/Shopify-7AB55C?style=for-the-badge&logo=shopify&logoColor=white)
![BigCommerce](https://img.shields.io/badge/BigCommerce-121118?style=for-the-badge&logo=bigcommerce&logoColor=white)
![Twilio](https://img.shields.io/badge/Twilio-F22F46?style=for-the-badge&logo=twilio&logoColor=white)
![Stripe](https://img.shields.io/badge/Stripe-626CD9?style=for-the-badge&logo=Stripe&logoColor=white)
![Flutterwave](https://img.shields.io/badge/Flutterwave-FB9129?style=for-the-badge)
![Jumio](https://img.shields.io/badge/Jumio-00A453?style=for-the-badge)
![Trulioo](https://img.shields.io/badge/Trulioo-1CE8A8?style=for-the-badge&logoColor=black)
![Ada CX](https://img.shields.io/badge/Ada%20CX-0A0B0C?style=for-the-badge)
![Grafana Loki](https://img.shields.io/badge/Grafana%20Loki-F46800?style=for-the-badge&logo=grafana&logoColor=white)
![Datadog](https://img.shields.io/badge/Datadog-632CA6?style=for-the-badge&logo=datadog&logoColor=white)

### 📡 Cloud Licensing Control Plane & MCP Hosting
![Next.js](https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)
![Render](https://img.shields.io/badge/Render-46E3B7?style=for-the-badge&logo=render&logoColor=black)
![Clerk](https://img.shields.io/badge/Clerk-6C47FF?style=for-the-badge&logo=clerk&logoColor=white)
![Zod](https://img.shields.io/badge/Zod-3E67B1?style=for-the-badge&logo=zod&logoColor=white)

---

## Troubleshooting Quick Reference

| Symptom | Cause | Resolution |
| :--- | :--- | :--- |
| `npm error E404 ... /mito-ui` | Ran unscoped `npx mito-ui` outside a project with `@emeraldemperaur/mito-ui` installed. | Run `npx @emeraldemperaur/mito-ui <command>` instead. |
| `[dry-run] Would write ...` with no files created | `--dry-run` flag was included in the command. | Re-run without `--dry-run` to write files to disk. |
| `HTTP 401 / 403` License rejected | License key was rotated or revoked in the dashboard. | Run `npx @emeraldemperaur/mito-ui login --key <NEW_KEY>` or update `MITO_UI_LICENSE_KEY`. |
| `HTTP 429` Seat limit reached | All 3 workstation seats are currently bound. | Open `https://mito-ui.vercel.app/dashboard` and select **Rotate Key & Reset Seats**. |
| `Non-interactive terminal detected` | `login` ran without `--key` in a headless CI environment. | Set `MITO_UI_LICENSE_KEY` as an environment variable or pass `--key <mk_...>`. |