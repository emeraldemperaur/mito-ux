import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import BlobLogo from '../components/DripLogo';
import '../styles/main.scss';
import '../styles/homePage.scss';
import '../styles/aiComponents.scss';

type SportelloDesignVariant = 'skeuomorphic' | 'neumorphic' | 'material' | 'outline';
type BubbleGeometry = 'vanguard' | 'standard' | 'comic';
type SimViewMode = 'preview' | 'code';

const SPORTELLO_DESIGN_VARIANTS: readonly SportelloDesignVariant[] = [
    'skeuomorphic',
    'neumorphic',
    'material',
    'outline',
];

interface SimCitation {
    id: string;
    label: string;
    type: 'code' | 'document';
    score: number;
    uri: string;
    language: string;
    content: string;
}

interface SimMessage {
    id: string;
    role: 'USER' | 'ASSISTANT';
    senderName: string;
    agentRole?: string;
    time: string;
    tokens?: number;
    content: string;
    codeSnippet?: {
        lang: string;
        filename: string;
        code: string;
    };
    attachedFiles?: string[];
    attachedLinks?: string[];
    hitlTool?: string;
    citations?: SimCitation[];
    isStreaming?: boolean;
}

interface PresetScenario {
    id: string;
    label: string;
    description: string;
    prompt: string;
    stagedFile: string;
    stagedLink: string;
    toolName: string;
    thoughtLog: string;
    responseMarkdown: string;
    codeSnippet: {
        lang: string;
        filename: string;
        code: string;
    };
    hitlTool: string;
    tokens: number;
    citations: SimCitation[];
}

const RAG_SCENARIOS: PresetScenario[] = [
    {
        id: 'bff-rag',
        label: 'Scaffold BFF Streaming Route',
        description: 'Ground Vercel AI SSE route in VectorSigma schema',
        prompt: 'Synthesize a strict BFF streaming route grounded in onboarding.schema.ts.',
        stagedFile: 'onboarding.schema.ts',
        stagedLink: 'https://docs.mito-ui.dev/sportello/sse',
        toolName: 'rag_hybrid_retrieve',
        thoughtLog: 'Indexing <vanguard_system_context> & matching AST prop contracts (top_k=4)...',
        responseMarkdown:
            'Validated `onboarding.schema.ts` against strict `xFormSchema` constraints. Generated an edge-ready SSE handler pairing `streamText` with zero-trust header verification:',
        codeSnippet: {
            lang: 'ts',
            filename: 'src/app/api/sportello/route.ts',
            code: `import { streamText } from 'ai';
import { anthropic } from '@ai-sdk/anthropic';
import { onboardingSchema } from '@/schemas/onboarding.schema';

export async function POST(req: Request) {
  const { prompt, hiddenSystemContext } = await req.json();
  const result = streamText({
    model: anthropic('claude-sonnet-4-20250514'),
    system: \`Enforce schema contract: \${onboardingSchema.id}\\n\${hiddenSystemContext ?? ''}\`,
    prompt,
  });
  return result.toTextStreamResponse();
}`,
        },
        hitlTool: 'register_edge_route',
        tokens: 684,
        citations: [
            {
                id: 'cit-schema',
                label: 'onboarding.schema.ts',
                type: 'code',
                score: 0.98,
                uri: 'workspace://src/schemas/onboarding.schema.ts',
                language: 'typescript',
                content: `import type { xFormSchema } from '@emeraldemperaur/mito-ui';

export const onboardingSchema: xFormSchema = {
  id: 'enterprise-onboarding-v2',
  strictValidation: true,
  display: 'codex',
  steps: [
    { key: 'tenantId', type: 'text', label: 'Tenant Slug', required: true },
    { key: 'region', type: 'select', label: 'VPC Region', options: ['us-east-1', 'eu-central-1'] },
  ],
};`,
            },
            {
                id: 'cit-policy',
                label: 'zero-trust-sse.md',
                type: 'document',
                score: 0.95,
                uri: 'kb://architecture/zero-trust-sse.md',
                language: 'markdown',
                content: `# AISportello Stream Security Policy
- Hidden <vanguard_system_context> blocks remain server-bound and are stripped from persisted UI transcripts.
- Privileged mutations emit <vanguard_auth_request> tags requiring explicit operator HITL approval.`,
            },
        ],
    },
    {
        id: 'bedrock-rag',
        label: 'AWS Bedrock Knowledge Base',
        description: 'Wire Amazon Nova Pro converse-stream adapter',
        prompt: 'Configure AISportello for AWS Bedrock Nova Pro with citation scoring.',
        stagedFile: 'bedrock-kb.json',
        stagedLink: 'https://docs.mito-ui.dev/adapters/aws-bedrock',
        toolName: 'ast_contract_lookup',
        thoughtLog: 'Resolving SportelloAdapterResponse & Bedrock ConverseStream mapping...',
        responseMarkdown:
            'Configured native `aws-bedrock` streaming with `SportelloAdapterResponse` citation mapping and automatic `AbortController` stream cancellation:',
        codeSnippet: {
            lang: 'tsx',
            filename: 'src/components/BedrockCopilot.tsx',
            code: `<AISportello
  design="skeuomorphic"
  bubbleStyle="vanguard"
  provider="aws-bedrock"
  endpoint="/api/bedrock/converse"
  modelId="us.amazon.nova-pro-v1:0"
  persistKey="secops-rag-session"
  onToolApproval={(tool, ok) => auditSecurityGate(tool, ok)}
/>`,
        },
        hitlTool: 'bind_iam_kb_policy',
        tokens: 590,
        citations: [
            {
                id: 'cit-bedrock',
                label: 'bedrock-kb.json',
                type: 'code',
                score: 0.97,
                uri: 'workspace://infra/bedrock-kb.json',
                language: 'json',
                content: `{
  "knowledgeBaseId": "KB-MITO-94A8C",
  "retrievalConfiguration": {
    "vectorSearchConfiguration": { "numberOfResults": 4, "overrideSearchType": "HYBRID" }
  }
}`,
            },
        ],
    },
    {
        id: 'hitl-audit',
        label: 'Verify AST & WCAG Doctor Gate',
        description: 'Audit variant encapsulation across generated TSX',
        prompt: 'Audit our AISportello composite layout for variant encapsulation leaks.',
        stagedFile: 'SecurityDesk.tsx',
        stagedLink: 'https://docs.mito-ui.dev/cli/doctor',
        toolName: 'mito_ast_doctor',
        thoughtLog: 'Scanning JSX AST nodes for prop contract & WCAG 2.2 AA compliance...',
        responseMarkdown:
            'Completed static AST audit across `SecurityDesk.tsx`: **0 hallucinated props** and **0 variant-encapsulation leaks** detected across dark/light luminance tokens.',
        codeSnippet: {
            lang: 'bash',
            filename: 'ci-doctor-gate.sh',
            code: `npx @emeraldemperaur/mito-ui doctor src/components --strict
# ✓ Audited 18 TSX files • 0 variant violations • WCAG 2.2 AA verified`,
        },
        hitlTool: 'merge_release_branch',
        tokens: 460,
        citations: [
            {
                id: 'cit-desk',
                label: 'SecurityDesk.tsx',
                type: 'code',
                score: 0.99,
                uri: 'workspace://src/components/SecurityDesk.tsx',
                language: 'tsx',
                content: `export const SecurityDesk = () => (
  <AISportello.Root design="skeuomorphic" trueGlass provider="vercel-ai" endpoint="/api/chat">
    <AISportello.Header title="SecOps Desk" statusBadge="ZERO-TRUST" />
    <AISportello.Window />
    <AISportello.TerminalConsole />
  </AISportello.Root>
);`,
            },
        ],
    },
];

const AGENT_TOOL_OPTIONS = [
    { id: 'rag_hybrid_retrieve', label: 'rag_hybrid_retrieve', description: 'Hybrid vector + AST schema retrieval' },
    { id: 'mito_ast_doctor', label: 'mito_ast_doctor', description: 'Static TSX prop & variant verifier' },
    { id: 'webhook_hmac_guard', label: 'webhook_hmac_guard', description: 'Zero-trust signature validator' },
];

const buildCompositeJsxCode = (
    design: SportelloDesignVariant,
    bubbleStyle: BubbleGeometry
): string => `import { AISportello } from '@emeraldemperaur/mito-ui';
import BlobLogo from './components/DripLogo';

export function EnterpriseRagWorkbench({ darkMode }: { darkMode: boolean }) {
  const brandLogo = (
    <BlobLogo width="24px" height="24px" color={darkMode ? '#f8fafc' : '#0f172a'} />
  );

  return (
    <AISportello.Root
      design="${design}"
      bubbleStyle="${bubbleStyle}"
      darkMode={darkMode}
      provider="vercel-ai"
      endpoint="/api/sportello"
      modelId="claude-sonnet-4"
      persistKey="mito-enterprise-rag"
      initialPageSize={25}
      assistantAvatar={brandLogo}
      promptOptions={RAG_PROMPT_TEMPLATES}
      toolOptions={MCP_AGENT_TOOLS}
      onToolApproval={(toolName, approved) => recordAuditLog(toolName, approved)}
    >
      <AISportello.Header
        title="Prometheus"
        statusBadge="RAG • ONLINE"
        logo={brandLogo}
        logoPosition="left"
        showTokenCounter
        showExportButton
      />

      <AISportello.Window
        preFlightTitle="Ready to Synthesize"
        preFlightDescription="Attach schemas or link live docs to ground responses."
      />

      <AISportello.TerminalConsole
        placeholder="Ask AISportello a question or attach context..."
        toolbarSlot={
          <>
            <AISportello.PromptDropdown label="Prompt Options" options={RAG_PROMPT_TEMPLATES} mode="prompt" />
            <AISportello.PromptDropdown label="Tools" options={MCP_AGENT_TOOLS} mode="tool" />
            <AISportello.FileAttach accept=".ts,.tsx,.md,.json,.csv" />
            <AISportello.LinkAttach />
          </>
        }
      />
    </AISportello.Root>
  );
}`;

const INITIAL_ASSISTANT_MESSAGE: SimMessage = {
    id: 'init-welcome',
    role: 'ASSISTANT',
    senderName: 'SPORTELLO AI',
    agentRole: 'RAG ENGINE',
    time: 'Just now',
    tokens: 148,
    content:
        'Vector index `mito-vanguard-ast` mounted (**57** component contracts, **14** backend domains). Stage local files or web links to inject hidden `<vanguard_system_context>` blocks.',
};

const UserAvatarSvg = () => (
    <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
    >
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
        <circle cx="12" cy="7" r="4" />
    </svg>
);

const renderSimpleMarkdown = (text: string): React.ReactNode[] => {
    const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
    return parts.map((seg, idx) => {
        if (seg.startsWith('**') && seg.endsWith('**')) {
            return <strong key={idx}>{seg.slice(2, -2)}</strong>;
        }
        if (seg.startsWith('`') && seg.endsWith('`')) {
            return (
                <code key={idx} className="sp-sim-inline-code">
                    {seg.slice(1, -1)}
                </code>
            );
        }
        return <React.Fragment key={idx}>{seg}</React.Fragment>;
    });
};

/* -------------------------------------------------------------------------- */
/* INTERACTIVE MULTI-VARIANT AISPORTELLO RAG SIMULATION                       */
/* -------------------------------------------------------------------------- */

const SportelloRagSimulation: React.FC<{
    darkMode: boolean;
    design: SportelloDesignVariant;
}> = ({ darkMode, design }) => {
    const [viewMode, setViewMode] = useState<SimViewMode>('preview');
    const [bubbleStyle, setBubbleStyle] = useState<BubbleGeometry>('vanguard');
    const [messages, setMessages] = useState<SimMessage[]>([INITIAL_ASSISTANT_MESSAGE]);
    const [inputValue, setInputValue] = useState<string>('');
    const [stagedFiles, setStagedFiles] = useState<string[]>([RAG_SCENARIOS[0].stagedFile]);
    const [hyperlinks, setHyperlinks] = useState<string[]>([RAG_SCENARIOS[0].stagedLink]);
    const [activeToolId, setActiveToolId] = useState<string>('rag_hybrid_retrieve');

    const [isThinking, setIsThinking] = useState<boolean>(false);
    const [activeActivity, setActiveActivity] = useState<{ tool: string; log: string } | null>(null);
    const [isSimTypingInput, setIsSimTypingInput] = useState<boolean>(false);

    const [openPopover, setOpenPopover] = useState<'prompts' | 'tools' | 'links' | null>(null);
    const [linkDraft, setLinkDraft] = useState<string>('');
    const [hitlDecisions, setHitlDecisions] = useState<Record<string, 'approved' | 'denied'>>({});
    const [feedbackMap, setFeedbackMap] = useState<Record<string, 'up' | 'down'>>({});
    const [copiedToken, setCopiedToken] = useState<string | null>(null);
    const [inspectedArtifact, setInspectedArtifact] = useState<SimCitation | null>(null);
    const [exportedToast, setExportedToast] = useState<boolean>(false);

    const viewportRef = useRef<HTMLDivElement | null>(null);
    const timersRef = useRef<Array<ReturnType<typeof setTimeout>>>([]);
    const manualTakeoverRef = useRef<boolean>(false);

    const compositeJsxCode = useMemo(
        () => buildCompositeJsxCode(design, bubbleStyle),
        [design, bubbleStyle]
    );

    const clearAllTimers = useCallback(() => {
        timersRef.current.forEach((t) => clearTimeout(t));
        timersRef.current = [];
    }, []);

    const scheduleTimer = useCallback((fn: () => void, ms: number) => {
        const id = setTimeout(fn, ms);
        timersRef.current.push(id);
        return id;
    }, []);

    const scrollWindowToBottom = useCallback((behavior: ScrollBehavior = 'smooth') => {
        const el = viewportRef.current;
        if (!el) return;
        el.scrollTo({ top: el.scrollHeight, behavior });
    }, []);

    const handleCopyText = useCallback((text: string, token: string) => {
        navigator.clipboard?.writeText(text);
        setCopiedToken(token);
        setTimeout(() => {
            setCopiedToken((prev) => (prev === token ? null : prev));
        }, 1700);
    }, []);

    const runScenarioSimulation = useCallback(
        (scenario: PresetScenario, skipInputTypewriter = false) => {
            clearAllTimers();
            setOpenPopover(null);
            setInspectedArtifact(null);
            setIsThinking(false);
            setActiveActivity(null);

            const targetPrompt = scenario.prompt;
            const filesForTurn = [scenario.stagedFile];
            const linksForTurn = [scenario.stagedLink];

            setStagedFiles(filesForTurn);
            setHyperlinks(linksForTurn);
            setActiveToolId(scenario.toolName);

            const executeTurnAfterTyping = () => {
                setIsSimTypingInput(false);
                setInputValue('');
                setStagedFiles([]);

                const nowLabel = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
                const userMsg: SimMessage = {
                    id: `usr-${Date.now()}`,
                    role: 'USER',
                    senderName: 'ME',
                    time: nowLabel,
                    content: targetPrompt,
                    attachedFiles: filesForTurn,
                    attachedLinks: linksForTurn,
                };

                setMessages((prev) => [...prev, userMsg]);
                setIsThinking(true);
                setActiveActivity({ tool: scenario.toolName, log: scenario.thoughtLog });

                scheduleTimer(() => scrollWindowToBottom('smooth'), 40);

                // Transition from thinking telemetry to token streaming
                scheduleTimer(() => {
                    setIsThinking(false);
                    setActiveActivity(null);

                    const aiMsgId = `ai-${Date.now()}`;
                    const fullResponse = scenario.responseMarkdown;
                    const words = fullResponse.split(' ');

                    setMessages((prev) => [
                        ...prev,
                        {
                            id: aiMsgId,
                            role: 'ASSISTANT',
                            senderName: 'SPORTELLO AI',
                            agentRole: 'ORCHESTRATOR',
                            time: nowLabel,
                            content: '',
                            isStreaming: true,
                        },
                    ]);

                    let wordIdx = 0;
                    const streamNextChunk = () => {
                        wordIdx = Math.min(wordIdx + 2, words.length);
                        const partial = words.slice(0, wordIdx).join(' ');
                        const done = wordIdx >= words.length;

                        setMessages((prev) =>
                            prev.map((m) =>
                                m.id === aiMsgId
                                    ? {
                                          ...m,
                                          content: partial,
                                          isStreaming: !done,
                                          ...(done
                                              ? {
                                                    tokens: scenario.tokens,
                                                    codeSnippet: scenario.codeSnippet,
                                                    hitlTool: scenario.hitlTool,
                                                    citations: scenario.citations,
                                                }
                                              : {}),
                                      }
                                    : m
                            )
                        );

                        scrollWindowToBottom('smooth');

                        if (!done) {
                            scheduleTimer(streamNextChunk, 48);
                        }
                    };

                    streamNextChunk();
                }, 1150);
            };

            if (skipInputTypewriter) {
                executeTurnAfterTyping();
                return;
            }

            setIsSimTypingInput(true);
            setInputValue('');
            let charIdx = 0;

            const typeNextChar = () => {
                charIdx += 1;
                setInputValue(targetPrompt.slice(0, charIdx));
                if (charIdx < targetPrompt.length) {
                    scheduleTimer(typeNextChar, 24);
                } else {
                    scheduleTimer(executeTurnAfterTyping, 360);
                }
            };

            scheduleTimer(typeNextChar, 420);
        },
        [clearAllTimers, scheduleTimer, scrollWindowToBottom]
    );

    // Auto-start flagship RAG simulation on initial mount
    useEffect(() => {
        if (
            typeof window !== 'undefined' &&
            window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
        ) {
            const sc = RAG_SCENARIOS[0];
            setStagedFiles([]);
            setMessages([
                INITIAL_ASSISTANT_MESSAGE,
                {
                    id: 'usr-static',
                    role: 'USER',
                    senderName: 'YOU',
                    time: '14:02',
                    content: sc.prompt,
                    attachedFiles: [sc.stagedFile],
                    attachedLinks: [sc.stagedLink],
                },
                {
                    id: 'ai-static',
                    role: 'ASSISTANT',
                    senderName: 'SPORTELLO AI',
                    agentRole: 'ORCHESTRATOR',
                    time: '14:02',
                    tokens: sc.tokens,
                    content: sc.responseMarkdown,
                    codeSnippet: sc.codeSnippet,
                    hitlTool: sc.hitlTool,
                    citations: sc.citations,
                },
            ]);
            return;
        }

        runScenarioSimulation(RAG_SCENARIOS[0], false);
        return () => clearAllTimers();
    }, [clearAllTimers, runScenarioSimulation]);

    const handleUserManualInterrupt = () => {
        if (isSimTypingInput) {
            clearAllTimers();
            manualTakeoverRef.current = true;
            setIsSimTypingInput(false);
            setInputValue('');
        }
    };

    const handleManualSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const trimmed = inputValue.trim();
        if ((!trimmed && stagedFiles.length === 0) || isThinking) return;

        clearAllTimers();
        setIsSimTypingInput(false);

        const matchedPreset = RAG_SCENARIOS.find(
            (s) => s.prompt.toLowerCase() === trimmed.toLowerCase()
        );
        if (matchedPreset) {
            runScenarioSimulation(matchedPreset, true);
            return;
        }

        const nowLabel = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        const currentFiles = [...stagedFiles];
        const currentLinks = [...hyperlinks];

        setInputValue('');
        setStagedFiles([]);

        setMessages((prev) => [
            ...prev,
            {
                id: `usr-${Date.now()}`,
                role: 'USER',
                senderName: 'YOU',
                time: nowLabel,
                content: trimmed || `Analyze ${currentFiles.length} staged context file(s).`,
                attachedFiles: currentFiles.length > 0 ? currentFiles : undefined,
                attachedLinks: currentLinks.length > 0 ? currentLinks : undefined,
            },
        ]);

        setIsThinking(true);
        setActiveActivity({
            tool: activeToolId || 'rag_hybrid_retrieve',
            log: `Executing ${activeToolId || 'rag_hybrid_retrieve'} with <vanguard_system_context>...`,
        });
        scheduleTimer(() => scrollWindowToBottom('smooth'), 40);

        scheduleTimer(() => {
            setIsThinking(false);
            setActiveActivity(null);
            setMessages((prev) => [
                ...prev,
                {
                    id: `ai-${Date.now()}`,
                    role: 'ASSISTANT',
                    senderName: 'SPORTELLO AI',
                    agentRole: 'ORCHESTRATOR',
                    time: nowLabel,
                    tokens: 312,
                    content:
                        `Processed query via **AISportello** (\`${design}\` variant • \`${bubbleStyle}\` geometry)` +
                        (currentFiles.length || currentLinks.length
                            ? ` with **${currentFiles.length}** staged file(s) and **${currentLinks.length}** web link(s) serialized into \`<vanguard_system_context>\`.`
                            : `. Connect \`provider="vercel-ai"\`, \`"aws-bedrock"\`, or \`onSendMessage\` to stream live production tokens.`),
                    citations: [RAG_SCENARIOS[0].citations[0]],
                },
            ]);
            scheduleTimer(() => scrollWindowToBottom('smooth'), 40);
        }, 850);
    };

    const handleStopStream = () => {
        clearAllTimers();
        setIsSimTypingInput(false);
        setIsThinking(false);
        setActiveActivity(null);
        setMessages((prev) => prev.map((m) => (m.isStreaming ? { ...m, isStreaming: false } : m)));
    };

    const handleReplay = () => {
        manualTakeoverRef.current = false;
        setViewMode('preview');
        setHitlDecisions({});
        setMessages([INITIAL_ASSISTANT_MESSAGE]);
        runScenarioSimulation(RAG_SCENARIOS[0], false);
    };

    const handleExportTranscript = () => {
        const md = messages
            .map((m) => `### ${m.senderName} (${m.time})\n${m.content}`)
            .join('\n\n---\n\n');
        navigator.clipboard?.writeText(md);
        setExportedToast(true);
        setTimeout(() => setExportedToast(false), 1800);
    };

    const handleDownloadArtifact = (cit: SimCitation) => {
        try {
            const blob = new Blob([cit.content], { type: 'text/plain;charset=utf-8' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = cit.label;
            a.click();
            URL.revokeObjectURL(url);
        } catch {
            handleCopyText(cit.content, `dl-${cit.id}`);
        }
    };

    const totalTokens = useMemo(
        () => messages.reduce((acc, m) => acc + (m.tokens || 0), 0),
        [messages]
    );

    const isStreamingNow = isThinking || messages.some((m) => m.isStreaming);
    const logoColor = darkMode ? '#f8fafc' : '#0f172a';
    const designTitle = design.charAt(0).toUpperCase() + design.slice(1);

    return (
        <div className={`sp-sim-root ${darkMode ? 'is-dark' : 'is-light'} design-${design}`}>
            {/* AISportello.Header */}
            <header className="sp-sim-header">
                <div className="sp-sim-brand">
                    <div className="sp-sim-logo-well" aria-hidden="true">
                        <BlobLogo width="24px" height="24px" color={logoColor} />
                    </div>
                    <div className="sp-sim-titles">
                        <div className="sp-sim-title-row">
                            <h3 className="sp-sim-title">Prometheus</h3>
                            <span className={`sp-sim-status-pill ${isStreamingNow ? 'is-live' : ''}`}>
                                <span className="sp-sim-led" />
                                {isStreamingNow ? 'STREAMING' : 'RAG • ONLINE'}
                            </span>
                        </div>
                        <div className="sp-sim-subtitle">
                            Engine: <span className="sp-sim-engine">VERCEL-AI • claude-sonnet-4</span>
                        </div>
                    </div>
                </div>

                <div className="sp-sim-header-actions">
                    <span className="sp-sim-token-pill" title="Cumulative Session Tokens">
                        {totalTokens.toLocaleString()} tok
                    </span>

                    <div className="sp-sim-segmented" role="group" aria-label="Bubble geometry">
                        {(['vanguard', 'standard', 'comic'] as BubbleGeometry[]).map((geo) => (
                            <button
                                key={geo}
                                type="button"
                                className={`sp-sim-seg-btn ${bubbleStyle === geo ? 'active' : ''}`}
                                onClick={() => {
                                    setViewMode('preview');
                                    setBubbleStyle(geo);
                                }}
                                title={`Switch to ${geo} bubbleStyle`}
                            >
                                {geo}
                            </button>
                        ))}
                    </div>

                    <button
                        type="button"
                        className="sp-sim-tactile-btn"
                        onClick={handleExportTranscript}
                        title="Copy Markdown Transcript"
                    >
                        {exportedToast ? '✓ Exported' : 'Export'}
                    </button>

                    <button
                        type="button"
                        className="sp-sim-tactile-btn"
                        onClick={handleReplay}
                        title="Replay RAG Simulation"
                    >
                        ↻ Replay
                    </button>

                    <div className="sp-sim-segmented" role="tablist" aria-label="View mode">
                        <button
                            type="button"
                            role="tab"
                            aria-selected={viewMode === 'preview'}
                            className={`sp-sim-seg-btn ${viewMode === 'preview' ? 'active' : ''}`}
                            onClick={() => setViewMode('preview')}
                        >
                            Preview
                        </button>
                        <button
                            type="button"
                            role="tab"
                            aria-selected={viewMode === 'code'}
                            className={`sp-sim-seg-btn ${viewMode === 'code' ? 'active' : ''}`}
                            onClick={() => setViewMode('code')}
                        >
                            JSX
                        </button>
                    </div>
                </div>
            </header>

            {/* AISportello.Window OR Compound JSX View */}
            {viewMode === 'code' ? (
                <div className="sp-sim-jsx-pane">
                    <div className="sp-sim-jsx-bar">
                        <span>AISportello Compound Composition ({designTitle} + BlobLogo)</span>
                        <button
                            type="button"
                            className="sp-sim-tactile-btn"
                            onClick={() => handleCopyText(compositeJsxCode, 'jsx-root')}
                        >
                            {copiedToken === 'jsx-root' ? '✓ Copied JSX' : 'Copy JSX'}
                        </button>
                    </div>
                    <pre className="sp-sim-jsx-pre">
                        <code>{compositeJsxCode}</code>
                    </pre>
                </div>
            ) : (
                <>
                    <div
                        ref={viewportRef}
                        className="sp-sim-window"
                        role="log"
                        aria-live="polite"
                        aria-label="AISportello RAG Simulation Viewport"
                    >
                        {messages.map((msg) => {
                            const isUser = msg.role === 'USER';
                            const hitlState = hitlDecisions[msg.id];
                            const fbState = feedbackMap[msg.id];

                            return (
                                <div
                                    key={msg.id}
                                    className={`sp-sim-msg-row ${isUser ? 'is-user' : 'is-ai'} bstyle-${bubbleStyle}`}
                                >
                                    {!isUser && (
                                        <div className="sp-sim-avatar is-ai" aria-hidden="true">
                                            <BlobLogo width="20px" height="20px" color={logoColor} />
                                        </div>
                                    )}

                                    <div className="sp-sim-bubble">
                                        <div className="sp-sim-bubble-meta">
                                            <span>{msg.senderName}</span>
                                            <span>• {msg.time}</span>
                                            {!isUser && msg.agentRole && (
                                                <span className="sp-sim-role-tag">{msg.agentRole}</span>
                                            )}
                                            {typeof msg.tokens === 'number' && (
                                                <span>• {msg.tokens} tok</span>
                                            )}
                                        </div>

                                        {(msg.attachedFiles?.length || msg.attachedLinks?.length) ? (
                                            <div className="sp-sim-context-pills">
                                                {msg.attachedFiles?.map((fn, idx) => (
                                                    <span key={`f-${idx}`} className="sp-sim-mini-pill">
                                                        🖇️ {fn}
                                                    </span>
                                                ))}
                                                {msg.attachedLinks?.map((lnk, idx) => (
                                                    <span key={`l-${idx}`} className="sp-sim-mini-pill" title={lnk}>
                                                        🔗 {lnk.replace(/^https?:\/\/(www\.)?/, '').split('/')[0]}
                                                    </span>
                                                ))}
                                            </div>
                                        ) : null}

                                        <div className="sp-sim-bubble-body">
                                            <p className="sp-sim-p">{renderSimpleMarkdown(msg.content)}</p>
                                            {msg.isStreaming && <span className="sp-sim-cursor" aria-hidden="true" />}
                                        </div>

                                        {msg.codeSnippet && (
                                            <div className="sp-sim-code-card">
                                                <div className="sp-sim-code-header">
                                                    <span className="sp-sim-code-title">
                                                        {msg.codeSnippet.lang.toUpperCase()} • {msg.codeSnippet.filename}
                                                    </span>
                                                    <div className="sp-sim-code-btns">
                                                        <button
                                                            type="button"
                                                            onClick={() =>
                                                                setInspectedArtifact({
                                                                    id: `${msg.id}-code`,
                                                                    label: msg.codeSnippet!.filename,
                                                                    type: 'code',
                                                                    score: 1,
                                                                    uri: `artifact://${msg.codeSnippet!.filename}`,
                                                                    language: msg.codeSnippet!.lang,
                                                                    content: msg.codeSnippet!.code,
                                                                })
                                                            }
                                                        >
                                                            Expand
                                                        </button>
                                                        <button
                                                            type="button"
                                                            onClick={() =>
                                                                handleCopyText(
                                                                    msg.codeSnippet!.code,
                                                                    `code-${msg.id}`
                                                                )
                                                            }
                                                        >
                                                            {copiedToken === `code-${msg.id}` ? 'Copied' : 'Copy'}
                                                        </button>
                                                    </div>
                                                </div>
                                                <pre className="sp-sim-code-pre">
                                                    <code>{msg.codeSnippet.code}</code>
                                                </pre>
                                            </div>
                                        )}

                                        {msg.hitlTool && !isUser && (
                                            <div className="sp-sim-hitl-box">
                                                {hitlState === 'approved' ? (
                                                    <span className="sp-sim-hitl-ok">
                                                        ✓ Action Approved: {msg.hitlTool}
                                                    </span>
                                                ) : hitlState === 'denied' ? (
                                                    <span className="sp-sim-hitl-no">
                                                        ✕ Action Declined: {msg.hitlTool}
                                                    </span>
                                                ) : (
                                                    <div className="sp-sim-hitl-prompt">
                                                        <span>
                                                            Authorize execution of <strong>{msg.hitlTool}</strong>?
                                                        </span>
                                                        <div className="sp-sim-hitl-actions">
                                                            <button
                                                                type="button"
                                                                className="approve"
                                                                onClick={() =>
                                                                    setHitlDecisions((p) => ({
                                                                        ...p,
                                                                        [msg.id]: 'approved',
                                                                    }))
                                                                }
                                                            >
                                                                Approve
                                                            </button>
                                                            <button
                                                                type="button"
                                                                className="deny"
                                                                onClick={() =>
                                                                    setHitlDecisions((p) => ({
                                                                        ...p,
                                                                        [msg.id]: 'denied',
                                                                    }))
                                                                }
                                                            >
                                                                Deny
                                                            </button>
                                                        </div>
                                                    </div>
                                                )}
                                            </div>
                                        )}

                                        {msg.citations && msg.citations.length > 0 && (
                                            <div className="sp-sim-citations">
                                                <span className="sp-sim-citations-label">
                                                    Retrieved Sources &amp; Artifacts
                                                </span>
                                                <div className="sp-sim-citations-grid">
                                                    {msg.citations.map((cit, cIdx) => (
                                                        <div key={cit.id} className="sp-sim-citation-chip">
                                                            <button
                                                                type="button"
                                                                className="sp-sim-cit-open"
                                                                onClick={() => setInspectedArtifact(cit)}
                                                                title={`Inspect ${cit.label}`}
                                                            >
                                                                <span className="sp-sim-cit-idx">{cIdx + 1}</span>
                                                                <span className="sp-sim-cit-name">{cit.label}</span>
                                                                <span className="sp-sim-cit-score">
                                                                    {Math.round(cit.score * 100)}%
                                                                </span>
                                                            </button>
                                                            <button
                                                                type="button"
                                                                className="sp-sim-cit-dl"
                                                                onClick={() => handleDownloadArtifact(cit)}
                                                                title={`Download ${cit.label}`}
                                                                aria-label={`Download ${cit.label}`}
                                                            >
                                                                ↓
                                                            </button>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        )}

                                        {!isUser && !msg.isStreaming && (
                                            <div className="sp-sim-micro-bar">
                                                <button
                                                    type="button"
                                                    onClick={() => handleCopyText(msg.content, `msg-${msg.id}`)}
                                                >
                                                    {copiedToken === `msg-${msg.id}` ? 'Copied' : 'Copy'}
                                                </button>
                                                <button
                                                    type="button"
                                                    className={fbState === 'up' ? 'selected' : ''}
                                                    aria-label="Helpful response"
                                                    onClick={() =>
                                                        setFeedbackMap((p) => ({ ...p, [msg.id]: 'up' }))
                                                    }
                                                >
                                                    👍
                                                </button>
                                                <button
                                                    type="button"
                                                    className={fbState === 'down' ? 'selected' : ''}
                                                    aria-label="Unhelpful response"
                                                    onClick={() =>
                                                        setFeedbackMap((p) => ({ ...p, [msg.id]: 'down' }))
                                                    }
                                                >
                                                    👎
                                                </button>
                                            </div>
                                        )}
                                    </div>

                                    {isUser && (
                                        <div className="sp-sim-avatar is-user" aria-hidden="true">
                                            <UserAvatarSvg />
                                        </div>
                                    )}
                                </div>
                            );
                        })}

                        {isThinking && (
                            <div className="sp-sim-thinking-stack" role="status">
                                <div className="sp-sim-thinking-pill">
                                    <span className="sp-sim-dots" aria-hidden="true">
                                        <i />
                                        <i />
                                        <i />
                                    </span>
                                    <span>Synthesizing multimodal context...</span>
                                </div>
                                {activeActivity && (
                                    <div className="sp-sim-activity-card">
                                        <span className="sp-sim-activity-dot" />
                                        <div className="sp-sim-activity-meta">
                                            <strong>Action: {activeActivity.tool}</strong>
                                            <span>{activeActivity.log}</span>
                                        </div>
                                    </div>
                                )}
                            </div>
                        )}
                    </div>

                    {/* Inline Artifact Viewer Modal (AISportello.FullScreenModal / DocumentViewer preview) */}
                    {inspectedArtifact && (
                        <div className="sp-sim-modal-backdrop" onClick={() => setInspectedArtifact(null)}>
                            <div
                                className="sp-sim-modal-card"
                                role="dialog"
                                aria-label={`Inspect ${inspectedArtifact.label}`}
                                onClick={(e) => e.stopPropagation()}
                            >
                                <div className="sp-sim-modal-header">
                                    <div style={{ minWidth: 0 }}>
                                        <strong>{inspectedArtifact.label}</strong>
                                        <span className="sp-sim-modal-uri">{inspectedArtifact.uri}</span>
                                    </div>
                                    <div className="sp-sim-modal-actions">
                                        <button
                                            type="button"
                                            className="sp-sim-tactile-btn"
                                            onClick={() =>
                                                handleCopyText(
                                                    inspectedArtifact.content,
                                                    `art-${inspectedArtifact.id}`
                                                )
                                            }
                                        >
                                            {copiedToken === `art-${inspectedArtifact.id}` ? '✓ Copied' : 'Copy'}
                                        </button>
                                        <button
                                            type="button"
                                            className="sp-sim-tactile-btn"
                                            onClick={() => handleDownloadArtifact(inspectedArtifact)}
                                        >
                                            Save ↓
                                        </button>
                                        <button
                                            type="button"
                                            className="sp-sim-tactile-btn"
                                            onClick={() => setInspectedArtifact(null)}
                                        >
                                            ✕
                                        </button>
                                    </div>
                                </div>
                                <pre className="sp-sim-modal-pre">
                                    <code>{inspectedArtifact.content}</code>
                                </pre>
                            </div>
                        </div>
                    )}

                    {/* AISportello.TerminalConsole */}
                    <div className="sp-sim-console">
                        {stagedFiles.length > 0 && (
                            <div className="sp-sim-staged-row">
                                {stagedFiles.map((fn) => (
                                    <span key={fn} className="sp-sim-file-chip">
                                        🖇️ {fn}
                                        <button
                                            type="button"
                                            aria-label={`Remove ${fn}`}
                                            onClick={() =>
                                                setStagedFiles((prev) => prev.filter((item) => item !== fn))
                                            }
                                        >
                                            ✕
                                        </button>
                                    </span>
                                ))}
                            </div>
                        )}

                        <div className="sp-sim-dock-toolbar">
                            {/* AISportello.PromptDropdown (mode="prompt") */}
                            <div className="sp-sim-popover-wrap">
                                <button
                                    type="button"
                                    className={`sp-sim-dock-btn is-pill ${openPopover === 'prompts' ? 'active' : ''}`}
                                    onClick={() =>
                                        setOpenPopover((p) => (p === 'prompts' ? null : 'prompts'))
                                    }
                                >
                                    <i className="fa-solid fa-wand-magic-sparkles" aria-hidden="true" />
                                    <span>Prompt Options</span>
                                </button>
                                {openPopover === 'prompts' && (
                                    <div className="sp-sim-popover" role="menu">
                                        {RAG_SCENARIOS.map((sc) => (
                                            <button
                                                key={sc.id}
                                                type="button"
                                                role="menuitem"
                                                className="sp-sim-pop-item"
                                                onClick={() => runScenarioSimulation(sc, true)}
                                            >
                                                <strong>{sc.label}</strong>
                                                <span>{sc.description}</span>
                                            </button>
                                        ))}
                                    </div>
                                )}
                            </div>

                            {/* AISportello.PromptDropdown (mode="tool") */}
                            <div className="sp-sim-popover-wrap">
                                <button
                                    type="button"
                                    className={`sp-sim-dock-btn is-pill ${openPopover === 'tools' || activeToolId ? 'active' : ''}`}
                                    onClick={() =>
                                        setOpenPopover((p) => (p === 'tools' ? null : 'tools'))
                                    }
                                >
                                    <i className="fa-solid fa-screwdriver-wrench" aria-hidden="true" />
                                    <span>{activeToolId || 'Tools'}</span>
                                </button>
                                {openPopover === 'tools' && (
                                    <div className="sp-sim-popover" role="menu">
                                        {AGENT_TOOL_OPTIONS.map((tool) => (
                                            <button
                                                key={tool.id}
                                                type="button"
                                                role="menuitem"
                                                className={`sp-sim-pop-item ${activeToolId === tool.id ? 'selected' : ''}`}
                                                onClick={() => {
                                                    setActiveToolId(tool.id);
                                                    setOpenPopover(null);
                                                }}
                                            >
                                                <strong>{tool.label}</strong>
                                                <span>{tool.description}</span>
                                            </button>
                                        ))}
                                    </div>
                                )}
                            </div>

                            {/* AISportello.FileAttach */}
                            <button
                                type="button"
                                className={`sp-sim-dock-btn ${stagedFiles.length > 0 ? 'active' : ''}`}
                                title="Stage Schema File into <vanguard_system_context>"
                                onClick={() => {
                                    const sampleFiles = ['vectorSigma.schema.ts', 'auth-policy.md', 'metrics.csv'];
                                    const nextFile =
                                        sampleFiles.find((f) => !stagedFiles.includes(f)) || sampleFiles[0];
                                    if (!stagedFiles.includes(nextFile)) {
                                        setStagedFiles((prev) => [...prev, nextFile]);
                                    }
                                }}
                            >
                                <i className="fa-solid fa-paperclip" aria-hidden="true" />
                                {stagedFiles.length > 0 && (
                                    <span className="sp-sim-badge">{stagedFiles.length}</span>
                                )}
                            </button>

                            {/* AISportello.LinkAttach */}
                            <div className="sp-sim-popover-wrap">
                                <button
                                    type="button"
                                    className={`sp-sim-dock-btn ${openPopover === 'links' || hyperlinks.length > 0 ? 'active' : ''}`}
                                    title="Manage Web Context URLs"
                                    onClick={() =>
                                        setOpenPopover((p) => (p === 'links' ? null : 'links'))
                                    }
                                >
                                    <i className="fa-solid fa-link" aria-hidden="true" />
                                    {hyperlinks.length > 0 && (
                                        <span className="sp-sim-badge">{hyperlinks.length}</span>
                                    )}
                                </button>
                                {openPopover === 'links' && (
                                    <div className="sp-sim-popover is-links">
                                        <div className="sp-sim-links-head">
                                            <span>Web Context ({hyperlinks.length}/20)</span>
                                            {hyperlinks.length > 0 && (
                                                <button type="button" onClick={() => setHyperlinks([])}>
                                                    Clear
                                                </button>
                                            )}
                                        </div>
                                        <div className="sp-sim-links-add">
                                            <input
                                                type="url"
                                                placeholder="https://docs.mito-ui.dev"
                                                value={linkDraft}
                                                onChange={(e) => setLinkDraft(e.target.value)}
                                            />
                                            <button
                                                type="button"
                                                onClick={() => {
                                                    const trimmed = linkDraft.trim();
                                                    if (/^https?:\/\/.+/i.test(trimmed) && !hyperlinks.includes(trimmed)) {
                                                        setHyperlinks((p) => [...p, trimmed]);
                                                        setLinkDraft('');
                                                    }
                                                }}
                                            >
                                                +
                                            </button>
                                        </div>
                                        <div className="sp-sim-links-list">
                                            {hyperlinks.map((url, idx) => (
                                                <div key={url} className="sp-sim-link-item">
                                                    <span title={url}>{url}</span>
                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            setHyperlinks((p) => p.filter((_, i) => i !== idx))
                                                        }
                                                    >
                                                        ✕
                                                    </button>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>

                            {(stagedFiles.length > 0 || hyperlinks.length > 0) && (
                                <span className="sp-sim-context-armed">
                                    Context Armed ({stagedFiles.length} file{stagedFiles.length === 1 ? '' : 's'},{' '}
                                    {hyperlinks.length} link{hyperlinks.length === 1 ? '' : 's'})
                                </span>
                            )}
                        </div>

                        <form className="sp-sim-input-row" onSubmit={handleManualSubmit}>
                            <input
                                type="text"
                                className="sp-sim-input"
                                value={inputValue}
                                onFocus={handleUserManualInterrupt}
                                onChange={(e) => {
                                    handleUserManualInterrupt();
                                    setInputValue(e.target.value);
                                }}
                                placeholder="Ask AISportello a question or select a Prompt Option..."
                                aria-label="AISportello simulation prompt input"
                            />
                            {isStreamingNow ? (
                                <button
                                    type="button"
                                    className="sp-sim-send-btn is-stop"
                                    onClick={handleStopStream}
                                    title="Abort Active Stream"
                                    aria-label="Stop Generation"
                                >
                                    ■
                                </button>
                            ) : (
                                <button
                                    type="submit"
                                    className="sp-sim-send-btn"
                                    disabled={!inputValue.trim() && stagedFiles.length === 0}
                                    aria-label="Send Prompt"
                                >
                                    <i className="fa-solid fa-paper-plane" aria-hidden="true" />
                                </button>
                            )}
                        </form>
                    </div>
                </>
            )}
        </div>
    );
};

/* -------------------------------------------------------------------------- */
/* MAIN AICOMPONENTS PAGE VIEW                                                */
/* -------------------------------------------------------------------------- */

const FRONTEND_FRAMEWORKS = [
    { name: 'React 18 & 19', detail: 'Client boundary-safe ("use client") for RSC & concurrent rendering', icon: 'fa-brands fa-react' },
    { name: 'Next.js 14 / 15', detail: 'App Router & Route Handlers SSE streaming presets', icon: 'fa-solid fa-layer-group' },
    { name: 'Vite & Remix', detail: 'Tree-shakeable dual ESM / CJS builds with zero global CSS leaks', icon: 'fa-solid fa-bolt' },
    { name: 'TypeScript 5.x', detail: 'Strict AST-verified prop contracts & AISportelloHandle refs', icon: 'fa-solid fa-code' },
];

const NATIVE_AI_PLATFORMS = [
    'Vercel AI SDK (streamText)',
    'AWS Bedrock (Nova & Claude)',
    'OpenAI Responses / Chat',
    'Anthropic Messages SSE',
    'Google Gemini',
    'n8n Agent Webhooks',
    'LangChain',
    'Amazon SageMaker',
    'AWS Amplify AI',
    'IBM watsonx',
    'AdaCX',
    'SpaceXSI',
    'Custom AsyncIterable / BFF',
];

const AIC_SECTION_JUMPS = [
    { id: 'aic-workbench', label: 'RAG Workbench', icon: 'fa-solid fa-terminal' },
    { id: 'aic-composite', label: 'Composite API', icon: 'fa-solid fa-cubes' },
    { id: 'aic-capabilities', label: 'Capabilities', icon: 'fa-solid fa-shield-halved' },
    { id: 'aic-ecosystem', label: 'Ecosystem', icon: 'fa-solid fa-plug' },
] as const;

const AIComponents = ({ darkMode }: { darkMode?: boolean }) => {
    const navigate = useNavigate();
    const [bodyDark, setBodyDark] = useState<boolean>(() =>
        typeof document !== 'undefined' ? !document.body.classList.contains('light-mode') : true
    );
    const [designVariant, setDesignVariant] = useState<SportelloDesignVariant>('skeuomorphic');
    const [copiedCli, setCopiedCli] = useState<boolean>(false);

    useEffect(() => {
        if (typeof document === 'undefined') return;
        const sync = () => setBodyDark(!document.body.classList.contains('light-mode'));
        sync();

        const observer = new MutationObserver((mutations) => {
            for (const m of mutations) {
                if (m.attributeName === 'class') sync();
            }
        });
        observer.observe(document.body, { attributes: true });
        return () => observer.disconnect();
    }, []);

    const isDarkMode = darkMode !== undefined ? darkMode : bodyDark;

    const cliSportelloCmd = `# Scaffold an AISportello (${designVariant}) RAG console + paired Vercel AI SDK route
npx @emeraldemperaur/mito-ui sportello --platform vercel-ai --feature SecurityCopilot --design ${designVariant} --true-glass`;

    const handleCopyCli = () => {
        navigator.clipboard?.writeText(cliSportelloCmd);
        setCopiedCli(true);
        setTimeout(() => setCopiedCli(false), 1800);
    };

    return (
        <main className="maison-enterprise-layout">
            <style>{`
                /* Anchor scroll offset below fixed navbar */
                #aic-workbench,
                #aic-composite,
                #aic-capabilities,
                #aic-ecosystem {
                    scroll-margin-top: 92px;
                }

                /* Ensure full-bleed showcase stacks vertically & includes padding inside 100vw */
                .aic-page-container > section.aic-showcase-section {
                    box-sizing: border-box !important;
                    flex-direction: column !important;
                    align-items: center !important;
                }

                /* Hero Pills & Section Eyebrows (Aligned with GettingStarted.tsx) */
                .aic-pill-row {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    flex-wrap: wrap;
                    gap: 12px;
                    margin-top: 32px;
                }
                .aic-meta-pill {
                    display: inline-flex;
                    align-items: center;
                    gap: 8px;
                    padding: 8px 16px;
                    border-radius: 999px;
                    font-size: 0.85rem;
                    font-weight: 500;
                    color: #cccccc;
                    background: rgba(255, 255, 255, 0.04);
                    border: 1px solid rgba(255, 255, 255, 0.09);
                    backdrop-filter: blur(8px);
                }
                .aic-meta-pill i { color: #888888; }

                .aic-eyebrow {
                    display: inline-block;
                    margin-bottom: 12px;
                    font-family: 'Google Sans Code', ui-monospace, SFMono-Regular, Menlo, monospace;
                    font-size: 0.78rem;
                    font-weight: 600;
                    letter-spacing: 0.08em;
                    text-transform: uppercase;
                    color: #888888;
                }

                /* =========================================================
                   VARIANT DESIGN TAB SWITCHER RIBBON (ControlsComponents Parity)
                   ========================================================= */
                .aic-ribbon-bar {
                    position: relative;
                    z-index: 5;
                    width: 100%;
                    margin: 0;
                    padding: 12px 18px;
                    box-sizing: border-box;
                    border-radius: 18px;
                    background: rgba(15, 19, 29, 0.88);
                    border: 1px solid rgba(255, 255, 255, 0.12);
                    backdrop-filter: blur(18px);
                    -webkit-backdrop-filter: blur(18px);
                    box-shadow: 0 16px 36px rgba(0, 0, 0, 0.35);
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    flex-wrap: wrap;
                    gap: 14px;
                }
                .aic-cat-jumps {
                    display: flex;
                    align-items: center;
                    flex-wrap: wrap;
                    gap: 8px;
                }
                .aic-jump-chip {
                    display: inline-flex;
                    align-items: center;
                    gap: 7px;
                    padding: 7px 13px;
                    border-radius: 999px;
                    border: 1px solid transparent;
                    background: rgba(128, 128, 128, 0.12);
                    color: #cbd5e1;
                    font-size: 0.8rem;
                    font-weight: 600;
                    cursor: pointer;
                    transition: all 0.2s ease;
                }
                .aic-jump-chip i {
                    color: #818cf8;
                    font-size: 0.78rem;
                }
                .aic-jump-chip:hover {
                    color: #f8fafc;
                    border-color: #818cf8;
                }
                .aic-variant-switcher {
                    display: inline-flex;
                    align-items: center;
                    flex-wrap: wrap;
                    gap: 4px;
                    padding: 4px;
                    border-radius: 11px;
                    background: rgba(0, 0, 0, 0.34);
                    border: 1px solid rgba(255, 255, 255, 0.08);
                    box-sizing: border-box;
                }
                .aic-variant-btn {
                    padding: 6px 13px;
                    border-radius: 8px;
                    border: none;
                    background: transparent;
                    color: #cbd5e1;
                    font-family: 'Google Sans Code', ui-monospace, monospace;
                    font-size: 0.76rem;
                    font-weight: 600;
                    text-transform: capitalize;
                    cursor: pointer;
                    transition: all 0.18s ease;
                }
                .aic-variant-btn:hover {
                    color: #ffffff;
                }
                .aic-variant-btn.active {
                    background: #ffffff;
                    color: #0f172a;
                    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.22);
                }

                /* Machined Skeuomorphic Icon Wells across all AIComponents cards */
                .aic-page-container .feature-card {
                    min-width: 0;
                    transition: border-color 0.3s ease, box-shadow 0.3s ease, transform 0.3s ease;
                }
                .aic-page-container .feature-card code,
                .aic-value-card code,
                .aic-platform-split code {
                    font-family: 'Google Sans Code', ui-monospace, SFMono-Regular, Menlo, monospace;
                    font-size: 0.84em;
                    color: #dedede;
                    background: rgba(255, 255, 255, 0.06);
                    padding: 2px 6px;
                    border-radius: 4px;
                }
                .aic-page-container .feature-card .card-icon,
                .aic-value-card .card-icon {
                    width: 54px;
                    height: 54px;
                    flex-shrink: 0;
                    border-radius: 14px;
                    display: inline-flex;
                    align-items: center;
                    justify-content: center;
                    margin-bottom: 24px;
                    position: relative;
                    background: linear-gradient(180deg, #272b34 0%, #171a21 58%, #101218 100%);
                    border: 1px solid rgba(0, 0, 0, 0.85);
                    border-top-color: rgba(255, 255, 255, 0.18);
                    box-shadow:
                        inset 0 1px 0 rgba(255, 255, 255, 0.16),
                        inset 0 -2px 3px rgba(0, 0, 0, 0.7),
                        0 0 0 4px rgba(0, 0, 0, 0.42),
                        0 1px 0 4px rgba(255, 255, 255, 0.06),
                        0 10px 22px rgba(0, 0, 0, 0.55);
                    transition: transform 0.25s cubic-bezier(0.22, 1, 0.36, 1),
                        box-shadow 0.25s ease,
                        border-top-color 0.25s ease;
                }
                .aic-page-container .feature-card .card-icon i,
                .aic-value-card .card-icon i {
                    font-size: 1.25rem;
                    color: #e2e8f0;
                    filter: drop-shadow(0 -1px 0 rgba(0, 0, 0, 0.9));
                    transition: color 0.25s ease, filter 0.25s ease;
                }
                .aic-page-container .feature-card:hover .card-icon,
                .aic-value-card:hover .card-icon {
                    transform: translateY(-2px);
                    border-top-color: rgba(122, 115, 255, 0.45);
                    box-shadow:
                        inset 0 1px 0 rgba(255, 255, 255, 0.24),
                        inset 0 -2px 3px rgba(0, 0, 0, 0.75),
                        0 0 0 4px rgba(0, 0, 0, 0.48),
                        0 1px 0 4px rgba(122, 115, 255, 0.16),
                        0 14px 26px rgba(0, 0, 0, 0.65);
                }
                .aic-page-container .feature-card:hover .card-icon i,
                .aic-value-card:hover .card-icon i {
                    color: #ffffff;
                    filter: drop-shadow(0 0 8px rgba(122, 115, 255, 0.55));
                }

                /* Convenience & Value-Driven Grid */
                .aic-bordered-section {
                    border-top: 1px solid rgba(255, 255, 255, 0.06);
                    padding-top: 110px;
                }
                .aic-value-grid {
                    display: grid;
                    grid-template-columns: repeat(2, minmax(0, 1fr));
                    gap: 24px;
                    margin-top: 48px;
                }
                @media (max-width: 860px) {
                    .aic-value-grid { grid-template-columns: minmax(0, 1fr); }
                }
                .aic-value-card {
                    background: rgba(20, 20, 20, 0.4);
                    border: 1px solid rgba(255, 255, 255, 0.05);
                    border-radius: 16px;
                    padding: 36px 32px;
                    backdrop-filter: blur(12px);
                    display: flex;
                    flex-direction: column;
                    min-width: 0;
                    transition: border-color 0.3s ease, transform 0.3s ease, box-shadow 0.3s ease;
                }
                .aic-value-card:hover {
                    border-color: rgba(122, 115, 255, 0.3);
                    transform: translateY(-3px);
                    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
                }
                .aic-value-card h3 {
                    font-size: 1.25rem;
                    font-weight: 600;
                    color: #ffffff;
                    margin: 0 0 12px 0;
                }
                .aic-value-card p {
                    color: #888888;
                    line-height: 1.65;
                    margin: 0;
                }

                /* Supported Frameworks & 17 AI Platforms Split Section */
                .aic-platform-split {
                    display: flex;
                    gap: 72px;
                    min-width: 0;
                }
                @media (max-width: 920px) {
                    .aic-platform-split { flex-direction: column; gap: 40px; }
                }
                .aic-platform-left {
                    flex: 0 0 340px;
                    min-width: 0;
                }
                @media (max-width: 920px) {
                    .aic-platform-left { flex: 1 1 auto; }
                }
                .aic-platform-right {
                    flex: 1;
                    min-width: 0;
                    display: flex;
                    flex-direction: column;
                    gap: 28px;
                }
                .aic-fw-grid {
                    display: grid;
                    grid-template-columns: repeat(2, minmax(0, 1fr));
                    gap: 14px;
                }
                @media (max-width: 640px) {
                    .aic-fw-grid { grid-template-columns: minmax(0, 1fr); }
                }
                .aic-fw-card {
                    padding: 18px 20px;
                    border-radius: 14px;
                    background: rgba(255, 255, 255, 0.03);
                    border: 1px solid rgba(255, 255, 255, 0.07);
                    display: flex;
                    align-items: flex-start;
                    gap: 14px;
                    min-width: 0;
                }
                .aic-fw-card i {
                    font-size: 1.2rem;
                    color: #7a73ff;
                    margin-top: 2px;
                    flex-shrink: 0;
                }
                .aic-fw-card strong {
                    display: block;
                    color: #ffffff;
                    font-size: 0.98rem;
                    margin-bottom: 4px;
                }
                .aic-fw-card span {
                    display: block;
                    color: #888888;
                    font-size: 0.86rem;
                    line-height: 1.5;
                }
                .aic-provider-cloud {
                    display: flex;
                    flex-wrap: wrap;
                    gap: 10px;
                }
                .aic-provider-chip {
                    padding: 7px 14px;
                    border-radius: 999px;
                    font-family: 'Google Sans Code', ui-monospace, SFMono-Regular, Menlo, monospace;
                    font-size: 0.78rem;
                    font-weight: 500;
                    color: #dedede;
                    background: rgba(255, 255, 255, 0.035);
                    border: 1px solid rgba(255, 255, 255, 0.09);
                }
                .aic-cli-box {
                    position: relative;
                    background: rgba(0, 0, 0, 0.45);
                    border: 1px solid rgba(255, 255, 255, 0.07);
                    border-radius: 12px;
                    padding: 18px 54px 18px 18px;
                    box-sizing: border-box;
                    max-width: 100%;
                }
                .aic-cli-box code {
                    display: block;
                    background: transparent !important;
                    padding: 0 !important;
                    color: #7a73ff !important;
                    font-size: 0.85rem;
                    line-height: 1.6;
                    white-space: pre-wrap;
                    overflow-wrap: anywhere;
                }
                .aic-cli-copy {
                    position: absolute;
                    top: 12px;
                    right: 12px;
                    width: 34px;
                    height: 34px;
                    border-radius: 8px;
                    border: 1px solid rgba(255, 255, 255, 0.14);
                    background: rgba(255, 255, 255, 0.06);
                    color: #aaaaaa;
                    cursor: pointer;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    transition: all 0.2s ease;
                }
                .aic-cli-copy:hover {
                    color: #ffffff;
                    border-color: rgba(122, 115, 255, 0.5);
                }
                .aic-inline-nav {
                    display: inline-block;
                    margin-top: 20px;
                    color: #ffffff;
                    text-decoration: none;
                    font-weight: 600;
                    font-size: 0.95rem;
                    transition: color 0.2s ease;
                }
                .aic-inline-nav:hover { color: #7a73ff; }

                /* =========================================================
                   AISPORTELLO MULTI-VARIANT SIMULATION STYLES
                   ========================================================= */
                .aic-sportello-stage {
                    position: relative;
                    z-index: 2;
                    width: 100%;
                    max-width: 1060px;
                    margin: 0 auto;
                    min-width: 0;
                    display: flex;
                    flex-direction: column;
                    gap: 20px;
                }
                .sp-sim-root, .sp-sim-root *, .sp-sim-root *::before, .sp-sim-root *::after {
                    box-sizing: border-box;
                }
                .sp-sim-root {
                    position: relative;
                    width: 100%;
                    min-width: 0;
                    display: flex;
                    flex-direction: column;
                    border-radius: 22px;
                    overflow: hidden;
                    font-family: 'Quicksand', -apple-system, BlinkMacSystemFont, sans-serif;
                    transition: background-color 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease, border-radius 0.3s ease;
                }

                /* Variant 1 (Default): Skeuomorphic */
                .sp-sim-root.is-dark {
                    --sp-bg: #10131b;
                    --sp-text: #f8fafc;
                    --sp-muted: rgba(255, 255, 255, 0.58);
                    --sp-accent: #6366f1;
                    --sp-border: rgba(255, 255, 255, 0.11);
                    --sp-ai-bg: rgba(28, 33, 46, 0.85);
                    --sp-ai-solid: #1b202d;
                    color: var(--sp-text);
                    background-color: var(--sp-bg);
                    background-image: linear-gradient(
                        180deg,
                        rgba(255, 255, 255, 0.11) 0%,
                        rgba(255, 255, 255, 0.02) 18%,
                        rgba(0, 0, 0, 0.24) 76%,
                        rgba(0, 0, 0, 0.48) 100%
                    );
                    border: 1px solid rgba(0, 0, 0, 0.78);
                    border-top: 1px solid rgba(255, 255, 255, 0.2);
                    box-shadow:
                        inset 0 1px 1px rgba(255, 255, 255, 0.16),
                        0 0 0 5px rgba(0, 0, 0, 0.38),
                        0 28px 64px rgba(0, 0, 0, 0.7);
                }
                .sp-sim-root.is-light {
                    --sp-bg: #eef2f8;
                    --sp-text: #0f172a;
                    --sp-muted: #526075;
                    --sp-accent: #5E5CE6;
                    --sp-border: rgba(15, 23, 42, 0.12);
                    --sp-ai-bg: rgba(255, 255, 255, 0.94);
                    --sp-ai-solid: #ffffff;
                    color: var(--sp-text);
                    background-color: var(--sp-bg);
                    background-image: linear-gradient(
                        180deg,
                        rgba(255, 255, 255, 0.88) 0%,
                        rgba(255, 255, 255, 0.35) 18%,
                        rgba(15, 23, 42, 0.02) 76%,
                        rgba(15, 23, 42, 0.08) 100%
                    );
                    border: 1px solid rgba(15, 23, 42, 0.22);
                    border-top: 1px solid rgba(255, 255, 255, 0.96);
                    box-shadow:
                        inset 0 1px 1px rgba(255, 255, 255, 0.95),
                        0 0 0 5px rgba(15, 23, 42, 0.04),
                        0 24px 52px rgba(15, 23, 42, 0.15);
                }

                /* SportelloHeader */
                .sp-sim-header {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    flex-wrap: wrap;
                    gap: 12px;
                    padding: 14px 20px;
                    border-bottom: 1px solid var(--sp-border);
                    background: rgba(0, 0, 0, 0.16);
                }
                .sp-sim-root.is-light .sp-sim-header {
                    background: rgba(255, 255, 255, 0.55);
                }
                .sp-sim-brand {
                    display: flex;
                    align-items: center;
                    gap: 13px;
                    min-width: 0;
                }
                .sp-sim-titles {
                    min-width: 0;
                }
                .sp-sim-logo-well {
                    width: 40px;
                    height: 40px;
                    border-radius: 11px;
                    display: inline-flex;
                    align-items: center;
                    justify-content: center;
                    flex-shrink: 0;
                    background: linear-gradient(180deg, #282d39 0%, #161922 100%);
                    border: 1px solid rgba(0, 0, 0, 0.85);
                    border-top-color: rgba(255, 255, 255, 0.2);
                    box-shadow:
                        inset 0 1px 0 rgba(255, 255, 255, 0.16),
                        0 3px 8px rgba(0, 0, 0, 0.45);
                }
                .sp-sim-root.is-light .sp-sim-logo-well {
                    background: linear-gradient(180deg, #ffffff 0%, #e4eaf3 100%);
                    border: 1px solid rgba(15, 23, 42, 0.16);
                    border-top-color: #ffffff;
                    box-shadow:
                        inset 0 1px 0 #ffffff,
                        0 3px 8px rgba(15, 23, 42, 0.08);
                }
                .sp-sim-title-row {
                    display: flex;
                    align-items: center;
                    gap: 8px;
                    flex-wrap: wrap;
                }
                .sp-sim-title {
                    margin: 0;
                    font-size: 1.02rem;
                    font-weight: 700;
                    letter-spacing: -0.01em;
                }
                .sp-sim-status-pill {
                    display: inline-flex;
                    align-items: center;
                    gap: 5px;
                    font-family: 'Google Sans Code', ui-monospace, monospace;
                    font-size: 0.64rem;
                    font-weight: 700;
                    letter-spacing: 0.06em;
                    padding: 2px 8px;
                    border-radius: 999px;
                    background: rgba(16, 185, 129, 0.14);
                    color: #10b981;
                    border: 1px solid rgba(16, 185, 129, 0.32);
                }
                .sp-sim-led {
                    width: 6px;
                    height: 6px;
                    border-radius: 50%;
                    background: #10b981;
                    box-shadow: 0 0 6px #10b981;
                }
                .sp-sim-subtitle {
                    font-size: 0.75rem;
                    color: var(--sp-muted);
                    margin-top: 2px;
                }
                .sp-sim-engine {
                    font-family: 'Google Sans Code', ui-monospace, monospace;
                    color: var(--sp-accent);
                    font-weight: 600;
                }
                .sp-sim-header-actions {
                    display: flex;
                    align-items: center;
                    flex-wrap: wrap;
                    gap: 7px;
                }
                .sp-sim-token-pill {
                    font-family: 'Google Sans Code', ui-monospace, monospace;
                    font-size: 0.71rem;
                    padding: 4px 9px;
                    border-radius: 8px;
                    background: rgba(0, 0, 0, 0.25);
                    border: 1px solid var(--sp-border);
                    color: var(--sp-muted);
                }
                .sp-sim-root.is-light .sp-sim-token-pill {
                    background: rgba(15, 23, 42, 0.05);
                }
                .sp-sim-segmented {
                    display: inline-flex;
                    padding: 2px;
                    border-radius: 9px;
                    background: rgba(0, 0, 0, 0.32);
                    border: 1px solid var(--sp-border);
                    box-shadow: inset 0 1px 3px rgba(0, 0, 0, 0.45);
                }
                .sp-sim-root.is-light .sp-sim-segmented {
                    background: rgba(15, 23, 42, 0.06);
                    box-shadow: inset 0 1px 2px rgba(15, 23, 42, 0.1);
                }
                .sp-sim-seg-btn {
                    border: none;
                    background: transparent;
                    color: var(--sp-muted);
                    font-family: 'Google Sans Code', ui-monospace, monospace;
                    font-size: 0.69rem;
                    font-weight: 600;
                    text-transform: capitalize;
                    padding: 4px 9px;
                    border-radius: 7px;
                    cursor: pointer;
                    transition: all 0.15s ease;
                }
                .sp-sim-seg-btn.active {
                    background: linear-gradient(180deg, #32394a 0%, #222736 100%);
                    color: #ffffff;
                    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.15);
                }
                .sp-sim-root.is-light .sp-sim-seg-btn.active {
                    background: linear-gradient(180deg, #ffffff 0%, #eef2f7 100%);
                    color: #0f172a;
                    box-shadow: 0 1px 3px rgba(15, 23, 42, 0.12), inset 0 1px 0 #ffffff;
                }
                .sp-sim-tactile-btn {
                    padding: 5px 10px;
                    border-radius: 8px;
                    font-family: 'Google Sans Code', ui-monospace, monospace;
                    font-size: 0.71rem;
                    font-weight: 600;
                    cursor: pointer;
                    color: var(--sp-text);
                    background: linear-gradient(180deg, #2a3142 0%, #1c2230 100%);
                    border: 1px solid rgba(0, 0, 0, 0.7);
                    border-top-color: rgba(255, 255, 255, 0.16);
                    box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.1), 0 2px 4px rgba(0, 0, 0, 0.35);
                    transition: transform 0.12s ease, border-color 0.15s ease;
                }
                .sp-sim-root.is-light .sp-sim-tactile-btn {
                    background: linear-gradient(180deg, #ffffff 0%, #e7ecf4 100%);
                    border: 1px solid rgba(15, 23, 42, 0.18);
                    border-top-color: #ffffff;
                    box-shadow: inset 0 1px 0 #ffffff, 0 2px 4px rgba(15, 23, 42, 0.07);
                }
                .sp-sim-tactile-btn:hover {
                    border-color: var(--sp-accent);
                    transform: translateY(-0.5px);
                }

                /* SportelloWindow & Variant-Aware macOS Scrollbar */
                .sp-sim-window {
                    height: 500px;
                    overflow-y: auto;
                    overflow-x: hidden;
                    padding: 22px;
                    display: flex;
                    flex-direction: column;
                    gap: 20px;
                    background: radial-gradient(120% 80% at 50% 0%, rgba(99, 102, 241, 0.07) 0%, transparent 72%);
                    scrollbar-width: thin;
                    scrollbar-color: rgba(120, 128, 142, 0.45) transparent;
                }
                .sp-sim-window::-webkit-scrollbar {
                    width: 8px !important;
                    height: 8px !important;
                }
                .sp-sim-window::-webkit-scrollbar-track {
                    background: transparent !important;
                    margin: 6px;
                }
                .sp-sim-window::-webkit-scrollbar-thumb {
                    background-color: rgba(110, 118, 132, 0.48) !important;
                    border-radius: 999px;
                    border: 2px solid transparent;
                    background-clip: padding-box;
                }
                .sp-sim-window::-webkit-scrollbar-thumb:hover {
                    background-color: var(--sp-accent) !important;
                }

                @keyframes spBubbleIn {
                    from { opacity: 0; transform: translateY(10px) scale(0.99); }
                    to { opacity: 1; transform: translateY(0) scale(1); }
                }
                .sp-sim-msg-row {
                    display: flex;
                    gap: 12px;
                    min-width: 0;
                    max-width: min(88%, 780px);
                    animation: spBubbleIn 0.32s cubic-bezier(0.16, 1, 0.3, 1) forwards;
                }
                .sp-sim-msg-row.is-ai { align-self: flex-start; align-items: flex-end; }
                .sp-sim-msg-row.is-user { align-self: flex-end; align-items: flex-end; }

                /* Machined Avatar Wells with BlobLogo */
                .sp-sim-avatar {
                    width: 36px;
                    height: 36px;
                    border-radius: 12px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    flex-shrink: 0;
                    background: linear-gradient(180deg, #272c38 0%, #161922 100%);
                    border: 1px solid var(--sp-border);
                    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.28), inset 0 1px 0 rgba(255, 255, 255, 0.16);
                }
                .sp-sim-root.is-light .sp-sim-avatar.is-ai {
                    background: linear-gradient(180deg, #ffffff 0%, #e4eaf3 100%);
                    box-shadow: 0 4px 10px rgba(15, 23, 42, 0.08), inset 0 1px 0 #ffffff;
                }
                .sp-sim-avatar.is-user {
                    background: linear-gradient(145deg, #7275f8 0%, var(--sp-accent) 100%);
                    color: #ffffff;
                    border-color: rgba(255, 255, 255, 0.35);
                }

                .sp-sim-bubble {
                    position: relative;
                    padding: 14px 18px;
                    border-radius: 18px;
                    background: var(--sp-ai-bg);
                    color: var(--sp-text);
                    border: 1px solid var(--sp-border);
                    box-shadow: 0 10px 26px rgba(0, 0, 0, 0.22), inset 0 1px 0 rgba(255, 255, 255, 0.1);
                    min-width: 0;
                    flex: 1;
                }
                .sp-sim-root.is-light .sp-sim-bubble {
                    box-shadow: 0 8px 22px rgba(15, 23, 42, 0.06), inset 0 1px 0 #ffffff;
                }
                .sp-sim-msg-row.is-user .sp-sim-bubble {
                    background: linear-gradient(145deg, #6e71f5 0%, var(--sp-accent) 100%);
                    color: #ffffff;
                    border-color: rgba(255, 255, 255, 0.28);
                    box-shadow: 0 10px 24px rgba(94, 92, 230, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.28);
                }

                /* 3 AISportello Bubble Geometries (Standard, Comic with Speech Tail, Vanguard) */
                .sp-sim-msg-row.bstyle-standard.is-ai .sp-sim-bubble { border-bottom-left-radius: 5px; }
                .sp-sim-msg-row.bstyle-standard.is-user .sp-sim-bubble { border-bottom-right-radius: 5px; }

                .sp-sim-msg-row.bstyle-comic {
                    align-items: flex-start !important;
                }
                .sp-sim-msg-row.bstyle-comic .sp-sim-avatar {
                    margin-top: 6px;
                    border-radius: 50%;
                    border-width: 1.5px;
                }
                .sp-sim-msg-row.bstyle-comic .sp-sim-bubble {
                    border-width: 1.5px;
                    border-radius: 16px;
                }
                .sp-sim-msg-row.bstyle-comic.is-ai .sp-sim-bubble {
                    background: var(--sp-ai-solid);
                }
                .sp-sim-msg-row.bstyle-comic.is-ai .sp-sim-bubble::before {
                    content: "";
                    position: absolute;
                    top: 16px;
                    left: -8px;
                    width: 14px;
                    height: 14px;
                    background: var(--sp-ai-solid);
                    border-left: 1.5px solid var(--sp-border);
                    border-bottom: 1.5px solid var(--sp-border);
                    transform: rotate(45deg);
                    border-bottom-left-radius: 3px;
                }
                .sp-sim-msg-row.bstyle-comic.is-user .sp-sim-bubble::before {
                    content: "";
                    position: absolute;
                    top: 16px;
                    right: -8px;
                    width: 14px;
                    height: 14px;
                    background: var(--sp-accent);
                    border-right: 1.5px solid rgba(255, 255, 255, 0.32);
                    border-top: 1.5px solid rgba(255, 255, 255, 0.32);
                    transform: rotate(45deg);
                    border-top-right-radius: 3px;
                }

                .sp-sim-msg-row.bstyle-vanguard {
                    align-items: flex-start !important;
                    gap: 0 !important;
                    padding-top: 8px;
                }
                .sp-sim-msg-row.bstyle-vanguard .sp-sim-avatar {
                    position: relative;
                    z-index: 3;
                    width: 38px;
                    height: 38px;
                    margin-top: -10px;
                    border: 2px solid var(--sp-accent);
                }
                .sp-sim-msg-row.bstyle-vanguard.is-ai .sp-sim-avatar { margin-right: -13px; }
                .sp-sim-msg-row.bstyle-vanguard.is-user .sp-sim-avatar { margin-left: -13px; }
                .sp-sim-msg-row.bstyle-vanguard.is-ai .sp-sim-bubble {
                    padding-left: 24px;
                    border-top-left-radius: 6px;
                    border-top: 2px solid var(--sp-accent);
                }
                .sp-sim-msg-row.bstyle-vanguard.is-user .sp-sim-bubble {
                    padding-right: 24px;
                    border-top-right-radius: 6px;
                    border-top: 2px solid rgba(255, 255, 255, 0.5);
                }

                .sp-sim-bubble-meta {
                    display: flex;
                    align-items: center;
                    flex-wrap: wrap;
                    gap: 6px;
                    margin-bottom: 7px;
                    font-family: 'Google Sans Code', ui-monospace, monospace;
                    font-size: 0.66rem;
                    font-weight: 600;
                    letter-spacing: 0.05em;
                    text-transform: uppercase;
                    opacity: 0.76;
                }
                .sp-sim-role-tag {
                    padding: 1px 6px;
                    border-radius: 5px;
                    font-size: 0.6rem;
                    background: rgba(99, 102, 241, 0.18);
                    border: 1px solid rgba(99, 102, 241, 0.42);
                }
                .sp-sim-context-pills {
                    display: flex;
                    flex-wrap: wrap;
                    gap: 6px;
                    margin-bottom: 8px;
                }
                .sp-sim-mini-pill {
                    font-family: 'Google Sans Code', ui-monospace, monospace;
                    font-size: 0.68rem;
                    padding: 2px 8px;
                    border-radius: 6px;
                    background: rgba(0, 0, 0, 0.22);
                }
                .sp-sim-p {
                    margin: 0;
                    font-size: 0.92rem;
                    line-height: 1.6;
                    overflow-wrap: break-word;
                }
                .sp-sim-inline-code {
                    font-family: 'Google Sans Code', ui-monospace, monospace;
                    font-size: 0.83em;
                    padding: 2px 6px;
                    border-radius: 5px;
                    background: rgba(128, 128, 128, 0.18);
                }
                .sp-sim-cursor {
                    display: inline-block;
                    width: 7px;
                    height: 15px;
                    margin-left: 4px;
                    vertical-align: text-bottom;
                    background: var(--sp-accent);
                    border-radius: 2px;
                    animation: spBlink 0.9s steps(2, start) infinite;
                }
                @keyframes spBlink { to { visibility: hidden; } }

                /* Code Artifact Card */
                .sp-sim-code-card {
                    margin-top: 11px;
                    border-radius: 11px;
                    overflow: hidden;
                    border: 1px solid rgba(255, 255, 255, 0.12);
                    background: #090c14;
                    color: #e2e8f0;
                    max-width: 100%;
                    min-width: 0;
                }
                .sp-sim-code-header {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    gap: 8px;
                    padding: 6px 11px;
                    background: rgba(255, 255, 255, 0.05);
                    border-bottom: 1px solid rgba(255, 255, 255, 0.08);
                    font-family: 'Google Sans Code', ui-monospace, monospace;
                    font-size: 0.68rem;
                    color: #94a3b8;
                    min-width: 0;
                }
                .sp-sim-code-title {
                    min-width: 0;
                    overflow: hidden;
                    text-overflow: ellipsis;
                    white-space: nowrap;
                }
                .sp-sim-code-btns { display: flex; gap: 6px; flex-shrink: 0; }
                .sp-sim-code-btns button {
                    background: rgba(255, 255, 255, 0.08);
                    border: 1px solid rgba(255, 255, 255, 0.15);
                    color: #f8fafc;
                    border-radius: 5px;
                    padding: 2px 8px;
                    font-family: 'Google Sans Code', ui-monospace, monospace;
                    font-size: 0.67rem;
                    cursor: pointer;
                }
                .sp-sim-code-btns button:hover {
                    background: var(--sp-accent);
                    border-color: var(--sp-accent);
                }
                .sp-sim-code-pre {
                    margin: 0;
                    padding: 12px;
                    width: 100%;
                    max-width: 100%;
                    overflow-x: auto;
                    font-family: 'Google Sans Code', ui-monospace, monospace;
                    font-size: 0.78rem;
                    line-height: 1.52;
                    color: #c7d2fe;
                }

                /* HITL Authorization Gate */
                .sp-sim-hitl-box {
                    margin-top: 11px;
                    padding: 10px 12px;
                    border-radius: 10px;
                    border: 1px solid var(--sp-border);
                    background: rgba(128, 128, 128, 0.08);
                    font-size: 0.8rem;
                }
                .sp-sim-hitl-prompt {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    flex-wrap: wrap;
                    gap: 10px;
                }
                .sp-sim-hitl-actions { display: flex; gap: 6px; }
                .sp-sim-hitl-actions button {
                    border: none;
                    border-radius: 6px;
                    padding: 4px 11px;
                    font-size: 0.73rem;
                    font-weight: 600;
                    color: #ffffff;
                    cursor: pointer;
                }
                .sp-sim-hitl-actions button.approve { background: #10b981; }
                .sp-sim-hitl-actions button.deny { background: #ef4444; }
                .sp-sim-hitl-ok { color: #10b981; font-weight: 600; font-family: 'Google Sans Code', monospace; font-size: 0.76rem; }
                .sp-sim-hitl-no { color: #ef4444; font-weight: 600; font-family: 'Google Sans Code', monospace; font-size: 0.76rem; }

                /* RAG Citations */
                .sp-sim-citations {
                    margin-top: 12px;
                    padding-top: 10px;
                    border-top: 1px solid var(--sp-border);
                }
                .sp-sim-citations-label {
                    display: block;
                    font-family: 'Google Sans Code', ui-monospace, monospace;
                    font-size: 0.64rem;
                    font-weight: 700;
                    letter-spacing: 0.07em;
                    text-transform: uppercase;
                    opacity: 0.72;
                    margin-bottom: 7px;
                }
                .sp-sim-citations-grid { display: flex; flex-wrap: wrap; gap: 7px; }
                .sp-sim-citation-chip {
                    display: inline-flex;
                    align-items: stretch;
                    max-width: 100%;
                    min-width: 0;
                    border-radius: 9px;
                    border: 1px solid var(--sp-border);
                    background: rgba(128, 128, 128, 0.09);
                    overflow: hidden;
                    transition: border-color 0.2s ease, transform 0.15s ease;
                }
                .sp-sim-citation-chip:hover {
                    border-color: var(--sp-accent);
                    transform: translateY(-1px);
                }
                .sp-sim-cit-open {
                    display: inline-flex;
                    align-items: center;
                    gap: 6px;
                    min-width: 0;
                    padding: 5px 9px;
                    border: none;
                    background: none;
                    color: inherit;
                    font-family: 'Google Sans Code', ui-monospace, monospace;
                    font-size: 0.71rem;
                    cursor: pointer;
                }
                .sp-sim-cit-name {
                    overflow: hidden;
                    text-overflow: ellipsis;
                    white-space: nowrap;
                    min-width: 0;
                }
                .sp-sim-cit-idx {
                    display: inline-flex;
                    align-items: center;
                    justify-content: center;
                    min-width: 16px;
                    height: 16px;
                    padding: 0 4px;
                    border-radius: 4px;
                    background: var(--sp-accent);
                    color: #ffffff;
                    font-size: 0.63rem;
                    font-weight: 700;
                    flex-shrink: 0;
                }
                .sp-sim-cit-score { opacity: 0.68; font-size: 0.65rem; flex-shrink: 0; }
                .sp-sim-cit-dl {
                    border: none;
                    border-left: 1px solid var(--sp-border);
                    background: rgba(128, 128, 128, 0.06);
                    color: inherit;
                    padding: 0 8px;
                    cursor: pointer;
                    font-size: 0.74rem;
                    flex-shrink: 0;
                }
                .sp-sim-cit-dl:hover { background: var(--sp-accent); color: #ffffff; }

                .sp-sim-micro-bar {
                    display: flex;
                    align-items: center;
                    gap: 6px;
                    margin-top: 9px;
                    opacity: 0.75;
                }
                .sp-sim-micro-bar button {
                    background: none;
                    border: 1px solid transparent;
                    border-radius: 5px;
                    padding: 2px 7px;
                    color: inherit;
                    font-family: 'Google Sans Code', ui-monospace, monospace;
                    font-size: 0.67rem;
                    cursor: pointer;
                }
                .sp-sim-micro-bar button:hover,
                .sp-sim-micro-bar button.selected {
                    border-color: var(--sp-border);
                    background: rgba(128, 128, 128, 0.12);
                }

                /* Thinking & Agent Activity Stack */
                .sp-sim-thinking-stack {
                    align-self: flex-start;
                    display: flex;
                    flex-direction: column;
                    gap: 8px;
                    margin-left: 36px;
                }
                .sp-sim-thinking-pill {
                    display: inline-flex;
                    align-items: center;
                    gap: 9px;
                    padding: 9px 14px;
                    border-radius: 13px;
                    border: 1px solid var(--sp-border);
                    background: var(--sp-ai-bg);
                    font-family: 'Google Sans Code', ui-monospace, monospace;
                    font-size: 0.76rem;
                    color: var(--sp-muted);
                }
                .sp-sim-dots { display: inline-flex; gap: 3px; flex-shrink: 0; }
                .sp-sim-dots i {
                    width: 5px;
                    height: 5px;
                    border-radius: 50%;
                    background: var(--sp-accent);
                    animation: spDotPulse 1.2s infinite ease-in-out;
                }
                .sp-sim-dots i:nth-child(2) { animation-delay: 0.18s; }
                .sp-sim-dots i:nth-child(3) { animation-delay: 0.36s; }
                @keyframes spDotPulse {
                    0%, 80%, 100% { transform: scale(0.6); opacity: 0.4; }
                    40% { transform: scale(1); opacity: 1; }
                }
                .sp-sim-activity-card {
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    padding: 8px 12px;
                    border-radius: 10px;
                    border: 1px solid var(--sp-border);
                    background: rgba(128, 128, 128, 0.07);
                    font-family: 'Google Sans Code', ui-monospace, monospace;
                    font-size: 0.71rem;
                }
                .sp-sim-activity-dot {
                    width: 8px;
                    height: 8px;
                    border-radius: 50%;
                    background: #10b981;
                    box-shadow: 0 0 8px #10b981;
                    flex-shrink: 0;
                }
                .sp-sim-activity-meta { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
                .sp-sim-activity-meta strong { color: var(--sp-accent); }
                .sp-sim-activity-meta span { color: var(--sp-muted); }

                /* Artifact Inspector Overlay Modal */
                .sp-sim-modal-backdrop {
                    position: absolute;
                    inset: 0;
                    z-index: 40;
                    background: rgba(5, 8, 15, 0.72);
                    backdrop-filter: blur(8px);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    padding: 20px;
                }
                .sp-sim-modal-card {
                    width: 100%;
                    max-width: 680px;
                    max-height: 82%;
                    display: flex;
                    flex-direction: column;
                    border-radius: 16px;
                    overflow: hidden;
                    background: #0d111a;
                    color: #f8fafc;
                    border: 1px solid rgba(255, 255, 255, 0.16);
                    box-shadow: 0 24px 60px rgba(0, 0, 0, 0.75);
                }
                .sp-sim-modal-header {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    gap: 12px;
                    padding: 12px 16px;
                    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
                    background: rgba(255, 255, 255, 0.04);
                    font-family: 'Google Sans Code', ui-monospace, monospace;
                    font-size: 0.78rem;
                }
                .sp-sim-modal-uri {
                    display: block;
                    font-size: 0.68rem;
                    color: #94a3b8;
                    margin-top: 2px;
                }
                .sp-sim-modal-actions { display: flex; gap: 6px; flex-shrink: 0; }
                .sp-sim-modal-pre {
                    margin: 0;
                    padding: 16px;
                    overflow: auto;
                    font-family: 'Google Sans Code', ui-monospace, monospace;
                    font-size: 0.8rem;
                    line-height: 1.55;
                    color: #c7d2fe;
                }

                /* Compound JSX View Pane */
                .sp-sim-jsx-pane {
                    height: 586px;
                    display: flex;
                    flex-direction: column;
                    background: #090d16;
                    color: #e2e8f0;
                }
                .sp-sim-jsx-bar {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    gap: 12px;
                    padding: 10px 18px;
                    border-bottom: 1px solid rgba(255, 255, 255, 0.08);
                    font-family: 'Google Sans Code', ui-monospace, monospace;
                    font-size: 0.75rem;
                    color: #94a3b8;
                }
                .sp-sim-jsx-pre {
                    margin: 0;
                    padding: 20px;
                    overflow: auto;
                    flex: 1;
                    font-family: 'Google Sans Code', ui-monospace, monospace;
                    font-size: 0.8rem;
                    line-height: 1.58;
                    color: #a5b4fc;
                }

                /* TerminalConsole Dock */
                .sp-sim-console {
                    position: relative;
                    z-index: 10;
                    padding: 13px 18px 16px;
                    border-top: 1px solid var(--sp-border);
                    background: rgba(0, 0, 0, 0.18);
                    display: flex;
                    flex-direction: column;
                    gap: 9px;
                }
                .sp-sim-root.is-light .sp-sim-console {
                    background: rgba(255, 255, 255, 0.6);
                }
                .sp-sim-staged-row { display: flex; flex-wrap: wrap; gap: 6px; }
                .sp-sim-file-chip {
                    display: inline-flex;
                    align-items: center;
                    gap: 6px;
                    padding: 3px 9px;
                    border-radius: 7px;
                    border: 1px solid var(--sp-border);
                    background: rgba(128, 128, 128, 0.12);
                    font-family: 'Google Sans Code', ui-monospace, monospace;
                    font-size: 0.71rem;
                }
                .sp-sim-file-chip button {
                    border: none;
                    background: none;
                    color: var(--sp-accent);
                    cursor: pointer;
                    padding: 0;
                }
                .sp-sim-dock-toolbar {
                    display: flex;
                    align-items: center;
                    flex-wrap: wrap;
                    gap: 7px;
                }
                .sp-sim-popover-wrap { position: relative; }
                .sp-sim-dock-btn {
                    position: relative;
                    height: 32px;
                    min-width: 32px;
                    padding: 0 9px;
                    border-radius: 9px;
                    font-family: 'Google Sans Code', ui-monospace, monospace;
                    font-size: 0.72rem;
                    font-weight: 600;
                    color: var(--sp-text);
                    background: linear-gradient(180deg, #262c3b 0%, #191e2a 100%);
                    border: 1px solid rgba(0, 0, 0, 0.72);
                    border-top-color: rgba(255, 255, 255, 0.15);
                    box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.1), 0 2px 4px rgba(0, 0, 0, 0.3);
                    display: inline-flex;
                    align-items: center;
                    justify-content: center;
                    gap: 6px;
                    cursor: pointer;
                    transition: border-color 0.15s ease, color 0.15s ease, box-shadow 0.15s ease;
                }
                .sp-sim-root.is-light .sp-sim-dock-btn {
                    background: linear-gradient(180deg, #ffffff 0%, #e7ecf4 100%);
                    border: 1px solid rgba(15, 23, 42, 0.16);
                    border-top-color: #ffffff;
                    box-shadow: inset 0 1px 0 #ffffff, 0 2px 4px rgba(15, 23, 42, 0.06);
                }
                .sp-sim-dock-btn.is-pill { padding: 0 11px; }
                .sp-sim-dock-btn:hover,
                .sp-sim-dock-btn.active {
                    border-color: var(--sp-accent);
                    color: var(--sp-accent);
                }
                .sp-sim-badge {
                    position: absolute;
                    top: -5px;
                    right: -5px;
                    min-width: 16px;
                    height: 16px;
                    padding: 0 4px;
                    border-radius: 999px;
                    background: var(--sp-accent);
                    color: #ffffff;
                    font-size: 0.61rem;
                    font-weight: 700;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }
                .sp-sim-context-armed {
                    margin-left: auto;
                    font-family: 'Google Sans Code', ui-monospace, monospace;
                    font-size: 0.68rem;
                    color: var(--sp-accent);
                }

                /* Console Popovers */
                .sp-sim-popover {
                    position: absolute;
                    bottom: calc(100% + 8px);
                    left: 0;
                    width: 275px;
                    padding: 7px;
                    border-radius: 13px;
                    background: var(--sp-bg);
                    border: 1px solid var(--sp-border);
                    box-shadow: 0 16px 40px rgba(0, 0, 0, 0.45);
                    z-index: 35;
                    display: flex;
                    flex-direction: column;
                    gap: 4px;
                }
                .sp-sim-pop-item {
                    text-align: left;
                    padding: 8px 10px;
                    border-radius: 8px;
                    border: none;
                    background: transparent;
                    color: var(--sp-text);
                    cursor: pointer;
                    display: flex;
                    flex-direction: column;
                    gap: 2px;
                }
                .sp-sim-pop-item:hover,
                .sp-sim-pop-item.selected {
                    background: rgba(99, 102, 241, 0.14);
                }
                .sp-sim-pop-item strong { font-size: 0.78rem; }
                .sp-sim-pop-item span { font-size: 0.7rem; color: var(--sp-muted); }

                .sp-sim-popover.is-links { width: 290px; padding: 11px; gap: 8px; }
                .sp-sim-links-head {
                    display: flex;
                    justify-content: space-between;
                    font-family: 'Google Sans Code', ui-monospace, monospace;
                    font-size: 0.71rem;
                    font-weight: 700;
                }
                .sp-sim-links-head button {
                    border: none;
                    background: none;
                    color: #ef4444;
                    font-size: 0.7rem;
                    cursor: pointer;
                }
                .sp-sim-links-add { display: flex; gap: 5px; }
                .sp-sim-links-add input {
                    flex: 1;
                    min-width: 0;
                    padding: 5px 8px;
                    border-radius: 7px;
                    border: 1px solid var(--sp-border);
                    background: rgba(128, 128, 128, 0.08);
                    color: var(--sp-text);
                    font-family: 'Google Sans Code', ui-monospace, monospace;
                    font-size: 0.72rem;
                }
                .sp-sim-links-add button {
                    padding: 0 10px;
                    border-radius: 7px;
                    border: none;
                    background: var(--sp-accent);
                    color: #ffffff;
                    font-weight: 700;
                    cursor: pointer;
                }
                .sp-sim-links-list { display: flex; flex-direction: column; gap: 4px; }
                .sp-sim-link-item {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    gap: 6px;
                    padding: 4px 7px;
                    border-radius: 6px;
                    background: rgba(128, 128, 128, 0.09);
                    font-family: 'Google Sans Code', ui-monospace, monospace;
                    font-size: 0.69rem;
                }
                .sp-sim-link-item span {
                    overflow: hidden;
                    text-overflow: ellipsis;
                    white-space: nowrap;
                    flex: 1;
                }
                .sp-sim-link-item button {
                    border: none;
                    background: none;
                    color: #ef4444;
                    cursor: pointer;
                }

                /* Prompt Input Row */
                .sp-sim-input-row {
                    display: flex;
                    align-items: center;
                    gap: 10px;
                }
                .sp-sim-input {
                    flex: 1;
                    min-width: 0;
                    width: 100%;
                    height: 44px;
                    padding: 0 14px;
                    border-radius: 12px;
                    border: 1.5px solid var(--sp-border);
                    background: rgba(0, 0, 0, 0.38);
                    color: var(--sp-text);
                    font-family: 'Google Sans Code', ui-monospace, monospace;
                    font-size: 0.84rem;
                    outline: none;
                    box-shadow:
                        inset 0 2px 6px rgba(0, 0, 0, 0.62),
                        0 1px 0 rgba(255, 255, 255, 0.08);
                    transition: border-color 0.2s ease, box-shadow 0.2s ease;
                }
                .sp-sim-root.is-light .sp-sim-input {
                    background: rgba(15, 23, 42, 0.045);
                    box-shadow:
                        inset 0 2px 5px rgba(15, 23, 42, 0.12),
                        0 1px 0 rgba(255, 255, 255, 0.85);
                }
                .sp-sim-input:focus {
                    border-color: var(--sp-accent);
                }
                .sp-sim-send-btn {
                    height: 44px;
                    min-width: 48px;
                    padding: 0 15px;
                    border-radius: 12px;
                    border: 1px solid rgba(0, 0, 0, 0.5);
                    border-top-color: rgba(255, 255, 255, 0.35);
                    background: linear-gradient(180deg, #7477fa 0%, var(--sp-accent) 100%);
                    color: #ffffff;
                    font-size: 0.92rem;
                    cursor: pointer;
                    flex-shrink: 0;
                    box-shadow:
                        inset 0 1px 0 rgba(255, 255, 255, 0.32),
                        0 6px 16px rgba(94, 92, 230, 0.36);
                    transition: transform 0.15s ease, opacity 0.2s ease, background-color 0.2s ease, color 0.2s ease;
                }
                .sp-sim-send-btn:hover:not(:disabled) { transform: translateY(-1px); }
                .sp-sim-send-btn:disabled { opacity: 0.42; cursor: not-allowed; box-shadow: none; }
                .sp-sim-send-btn.is-stop {
                    background: linear-gradient(180deg, #f87171 0%, #ef4444 100%);
                    box-shadow: 0 6px 14px rgba(239, 68, 68, 0.35);
                }

                /* =========================================================
                   AISPORTELLO.TSX PARITY: NEUMORPHIC, MATERIAL & OUTLINE
                   ========================================================= */

                /* Variant 2: Neumorphic */
                .sp-sim-root.is-dark.design-neumorphic {
                    --sp-bg: #161a24;
                    --sp-env-bg: #161a24;
                    --sp-shadow-dark: #0b0d13;
                    --sp-shadow-light: #222837;
                    --sp-ai-bg: #161a24;
                    --sp-ai-solid: #161a24;
                    --sp-border: rgba(255, 255, 255, 0.06);
                    background-color: var(--sp-env-bg);
                    background-image: none;
                    border-radius: 26px;
                    border: 1px solid rgba(255, 255, 255, 0.06);
                    box-shadow: 10px 10px 22px rgba(0, 0, 0, 0.58), -8px -8px 18px rgba(255, 255, 255, 0.04);
                }
                .sp-sim-root.is-light.design-neumorphic {
                    --sp-bg: #e4ebf5;
                    --sp-env-bg: #e4ebf5;
                    --sp-shadow-dark: #c3cad6;
                    --sp-shadow-light: #ffffff;
                    --sp-ai-bg: #e4ebf5;
                    --sp-ai-solid: #e4ebf5;
                    --sp-border: rgba(15, 23, 42, 0.09);
                    background-color: var(--sp-env-bg);
                    background-image: none;
                    border-radius: 26px;
                    border: 1px solid rgba(255, 255, 255, 0.78);
                    box-shadow: 10px 10px 22px rgba(163, 177, 198, 0.55), -10px -10px 22px rgba(255, 255, 255, 0.9);
                }
                .sp-sim-root.design-neumorphic .sp-sim-header,
                .sp-sim-root.design-neumorphic .sp-sim-console {
                    background: var(--sp-env-bg);
                    border-color: transparent;
                }
                .sp-sim-root.design-neumorphic .sp-sim-logo-well,
                .sp-sim-root.design-neumorphic .sp-sim-avatar.is-ai {
                    background: var(--sp-env-bg);
                    border: 1px solid var(--sp-border);
                    box-shadow: 3px 3px 7px var(--sp-shadow-dark), -3px -3px 7px var(--sp-shadow-light);
                }
                .sp-sim-root.design-neumorphic .sp-sim-msg-row.bstyle-vanguard .sp-sim-avatar {
                    border: 2px solid var(--sp-accent);
                }
                .sp-sim-root.design-neumorphic .sp-sim-window {
                    width: auto;
                    margin: 12px 16px 0 16px;
                    border-radius: 18px;
                    background: var(--sp-env-bg);
                    box-shadow:
                        inset 5px 5px 11px var(--sp-shadow-dark),
                        inset -5px -5px 11px var(--sp-shadow-light);
                }
                .sp-sim-root.design-neumorphic .sp-sim-window::-webkit-scrollbar-track {
                    background: rgba(0, 0, 0, 0.04) !important;
                    border-radius: 999px;
                    box-shadow: inset 1px 1px 2px var(--sp-shadow-dark);
                }
                .sp-sim-root.design-neumorphic .sp-sim-msg-row.is-ai .sp-sim-bubble,
                .sp-sim-root.design-neumorphic .sp-sim-thinking-pill {
                    background: var(--sp-env-bg);
                    border-color: var(--sp-border);
                    box-shadow: 5px 5px 11px var(--sp-shadow-dark), -5px -5px 11px var(--sp-shadow-light);
                }
                .sp-sim-root.design-neumorphic .sp-sim-msg-row.bstyle-vanguard.is-ai .sp-sim-bubble {
                    border-top: 2px solid var(--sp-accent);
                }
                .sp-sim-root.design-neumorphic .sp-sim-token-pill,
                .sp-sim-root.design-neumorphic .sp-sim-segmented {
                    background: var(--sp-env-bg);
                    border-color: transparent;
                    box-shadow:
                        inset 2px 2px 5px var(--sp-shadow-dark),
                        inset -2px -2px 5px var(--sp-shadow-light);
                }
                .sp-sim-root.design-neumorphic .sp-sim-seg-btn.active {
                    background: var(--sp-env-bg);
                    color: var(--sp-accent);
                    box-shadow: 2px 2px 5px var(--sp-shadow-dark), -2px -2px 5px var(--sp-shadow-light);
                }
                .sp-sim-root.design-neumorphic .sp-sim-tactile-btn,
                .sp-sim-root.design-neumorphic .sp-sim-dock-btn {
                    background: var(--sp-env-bg);
                    border: none;
                    box-shadow: 3px 3px 6px var(--sp-shadow-dark), -3px -3px 6px var(--sp-shadow-light);
                }
                .sp-sim-root.design-neumorphic .sp-sim-dock-btn.active,
                .sp-sim-root.design-neumorphic .sp-sim-dock-btn:active,
                .sp-sim-root.design-neumorphic .sp-sim-tactile-btn:active {
                    color: var(--sp-accent);
                    box-shadow:
                        inset 2px 2px 4px var(--sp-shadow-dark),
                        inset -2px -2px 4px var(--sp-shadow-light);
                }
                .sp-sim-root.design-neumorphic .sp-sim-input {
                    background: var(--sp-env-bg);
                    border-color: transparent;
                    box-shadow:
                        inset 3px 3px 7px var(--sp-shadow-dark),
                        inset -3px -3px 7px var(--sp-shadow-light);
                }
                .sp-sim-root.design-neumorphic .sp-sim-input:focus {
                    border-color: var(--sp-accent);
                }
                .sp-sim-root.design-neumorphic .sp-sim-send-btn {
                    background: var(--sp-accent);
                    border: none;
                }

                /* Variant 3: Material */
                .sp-sim-root.is-dark.design-material {
                    --sp-bg: #0d1017;
                    --sp-ai-bg: rgba(30, 35, 48, 0.82);
                    --sp-ai-solid: #1b202e;
                    --sp-border: rgba(255, 255, 255, 0.11);
                    background-color: var(--sp-bg);
                    background-image: none;
                    border: 1px solid var(--sp-border);
                    box-shadow: 0 22px 50px rgba(0, 0, 0, 0.55);
                }
                .sp-sim-root.is-light.design-material {
                    --sp-bg: #ffffff;
                    --sp-ai-bg: #f8fafc;
                    --sp-ai-solid: #f8fafc;
                    --sp-border: rgba(15, 23, 42, 0.1);
                    background-color: var(--sp-bg);
                    background-image: none;
                    border: 1px solid var(--sp-border);
                    box-shadow: 0 18px 42px rgba(15, 23, 42, 0.1);
                }
                .sp-sim-root.design-material .sp-sim-header,
                .sp-sim-root.design-material .sp-sim-console {
                    background: color-mix(in srgb, var(--sp-bg) 88%, transparent);
                    backdrop-filter: blur(14px);
                }
                .sp-sim-root.design-material .sp-sim-logo-well,
                .sp-sim-root.design-material .sp-sim-avatar.is-ai {
                    background: rgba(128, 128, 128, 0.08);
                    border: 1px solid var(--sp-border);
                    box-shadow: none;
                }
                .sp-sim-root.design-material .sp-sim-msg-row.bstyle-vanguard .sp-sim-avatar {
                    border: 2px solid var(--sp-accent);
                }
                .sp-sim-root.design-material .sp-sim-token-pill,
                .sp-sim-root.design-material .sp-sim-segmented {
                    background: rgba(128, 128, 128, 0.08);
                    border: 1px solid var(--sp-border);
                    box-shadow: none;
                }
                .sp-sim-root.design-material .sp-sim-seg-btn.active {
                    background: var(--sp-accent);
                    color: #ffffff;
                    box-shadow: 0 2px 6px color-mix(in srgb, var(--sp-accent) 32%, transparent);
                }
                .sp-sim-root.design-material .sp-sim-tactile-btn,
                .sp-sim-root.design-material .sp-sim-dock-btn {
                    background: rgba(128, 128, 128, 0.07);
                    border: 1px solid var(--sp-border);
                    box-shadow: none;
                }
                .sp-sim-root.design-material .sp-sim-dock-btn:hover,
                .sp-sim-root.design-material .sp-sim-dock-btn.active,
                .sp-sim-root.design-material .sp-sim-tactile-btn:hover {
                    background: color-mix(in srgb, var(--sp-accent) 12%, transparent);
                    border-color: var(--sp-accent);
                    color: var(--sp-accent);
                }
                .sp-sim-root.design-material .sp-sim-bubble {
                    box-shadow: 0 8px 22px rgba(0, 0, 0, 0.08);
                }
                .sp-sim-root.is-dark.design-material .sp-sim-bubble {
                    box-shadow: 0 10px 26px rgba(0, 0, 0, 0.26);
                }
                .sp-sim-root.design-material .sp-sim-input {
                    background: rgba(128, 128, 128, 0.05);
                    box-shadow: none;
                }
                .sp-sim-root.design-material .sp-sim-input:focus {
                    border-color: var(--sp-accent);
                    box-shadow: 0 0 0 3px color-mix(in srgb, var(--sp-accent) 20%, transparent);
                }
                .sp-sim-root.design-material .sp-sim-send-btn {
                    background: var(--sp-accent);
                    border: none;
                    box-shadow: 0 4px 12px color-mix(in srgb, var(--sp-accent) 28%, transparent);
                }

                /* Variant 4: Outline */
                .sp-sim-root.is-dark.design-outline {
                    --sp-bg: #0b0d14;
                    --sp-ai-bg: #0b0d14;
                    --sp-ai-solid: #0b0d14;
                    --sp-border: rgba(255, 255, 255, 0.2);
                    background-color: var(--sp-bg);
                    background-image: none;
                    border: 1.5px solid var(--sp-border);
                    box-shadow: none;
                }
                .sp-sim-root.is-light.design-outline {
                    --sp-bg: #ffffff;
                    --sp-ai-bg: #ffffff;
                    --sp-ai-solid: #ffffff;
                    --sp-border: rgba(15, 23, 42, 0.2);
                    background-color: var(--sp-bg);
                    background-image: none;
                    border: 1.5px solid var(--sp-border);
                    box-shadow: none;
                }
                .sp-sim-root.design-outline .sp-sim-header,
                .sp-sim-root.design-outline .sp-sim-console {
                    background: transparent;
                    border-width: 1.5px;
                }
                .sp-sim-root.design-outline .sp-sim-window {
                    background: transparent;
                }
                .sp-sim-root.design-outline .sp-sim-logo-well,
                .sp-sim-root.design-outline .sp-sim-avatar.is-ai {
                    background: var(--sp-bg);
                    border: 1.5px solid var(--sp-border);
                    box-shadow: none;
                }
                .sp-sim-root.design-outline .sp-sim-avatar.is-user {
                    background: var(--sp-bg);
                    color: var(--sp-accent);
                    border: 1.5px solid var(--sp-accent);
                    box-shadow: none;
                }
                .sp-sim-root.design-outline .sp-sim-msg-row.bstyle-vanguard .sp-sim-avatar {
                    border: 2px solid var(--sp-accent);
                }
                .sp-sim-root.design-outline .sp-sim-token-pill,
                .sp-sim-root.design-outline .sp-sim-segmented,
                .sp-sim-root.design-outline .sp-sim-tactile-btn,
                .sp-sim-root.design-outline .sp-sim-dock-btn {
                    background: transparent;
                    border: 1.5px solid var(--sp-border);
                    box-shadow: none;
                }
                .sp-sim-root.design-outline .sp-sim-seg-btn.active {
                    background: transparent;
                    color: var(--sp-accent);
                    box-shadow: inset 0 0 0 1.5px var(--sp-accent);
                }
                .sp-sim-root.design-outline .sp-sim-dock-btn:hover,
                .sp-sim-root.design-outline .sp-sim-dock-btn.active,
                .sp-sim-root.design-outline .sp-sim-tactile-btn:hover {
                    border-color: var(--sp-accent);
                    color: var(--sp-accent);
                }
                .sp-sim-root.design-outline .sp-sim-bubble,
                .sp-sim-root.design-outline .sp-sim-thinking-pill {
                    background: var(--sp-bg);
                    border: 1.5px solid var(--sp-border);
                    box-shadow: none;
                }
                .sp-sim-root.design-outline .sp-sim-msg-row.is-user .sp-sim-bubble {
                    background: color-mix(in srgb, var(--sp-accent) 12%, var(--sp-bg));
                    color: var(--sp-text);
                    border: 1.5px solid var(--sp-accent);
                    box-shadow: none;
                }
                .sp-sim-root.design-outline .sp-sim-msg-row.bstyle-vanguard.is-ai .sp-sim-bubble,
                .sp-sim-root.design-outline .sp-sim-msg-row.bstyle-vanguard.is-user .sp-sim-bubble {
                    border-top: 2px solid var(--sp-accent);
                }
                .sp-sim-root.design-outline .sp-sim-msg-row.bstyle-comic.is-user .sp-sim-bubble::before {
                    background: color-mix(in srgb, var(--sp-accent) 12%, var(--sp-bg));
                    border-right: 1.5px solid var(--sp-accent);
                    border-top: 1.5px solid var(--sp-accent);
                }
                .sp-sim-root.design-outline .sp-sim-msg-row.is-user .sp-sim-mini-pill {
                    background: color-mix(in srgb, var(--sp-accent) 16%, transparent);
                    border: 1px solid color-mix(in srgb, var(--sp-accent) 38%, transparent);
                    color: var(--sp-text);
                }
                .sp-sim-root.design-outline .sp-sim-input {
                    background: transparent;
                    border: 1.5px solid var(--sp-border);
                    box-shadow: none;
                }
                .sp-sim-root.design-outline .sp-sim-input:focus {
                    border-color: var(--sp-accent);
                }
                .sp-sim-root.design-outline .sp-sim-send-btn {
                    background: transparent;
                    color: var(--sp-accent);
                    border: 1.5px solid var(--sp-accent);
                    box-shadow: none;
                }
                .sp-sim-root.design-outline .sp-sim-send-btn:hover:not(:disabled) {
                    background: var(--sp-accent);
                    color: #ffffff;
                }
                .sp-sim-root.design-outline .sp-sim-send-btn.is-stop {
                    background: transparent;
                    color: #ef4444;
                    border-color: #ef4444;
                }

                /* =========================================================
                   MOBILE-ONLY VIEWPORT CONTAINMENT (<= 640px)
                   ========================================================= */
                @media (max-width: 640px) {
                    main.maison-enterprise-layout {
                        overflow-x: clip;
                    }
                    main.maison-enterprise-layout .aic-page-container {
                        box-sizing: border-box !important;
                        width: 100% !important;
                        max-width: 100% !important;
                        padding-left: 14px !important;
                        padding-right: 14px !important;
                    }
                    /* Neutralize full-bleed 100vw / left: 50% / -50vw breakout on mobile */
                    main.maison-enterprise-layout .aic-page-container > section.aic-showcase-section {
                        box-sizing: border-box !important;
                        position: relative !important;
                        left: 0 !important;
                        right: 0 !important;
                        inset-inline: 0 !important;
                        transform: none !important;
                        width: 100% !important;
                        max-width: 100% !important;
                        margin-left: 0 !important;
                        margin-right: 0 !important;
                        padding-left: 4px !important;
                        padding-right: 4px !important;
                        overflow-x: hidden !important;
                    }
                    main.maison-enterprise-layout .aic-sportello-stage {
                        box-sizing: border-box !important;
                        width: 100% !important;
                        max-width: 100% !important;
                        margin: 0 auto !important;
                        padding: 0 !important;
                        gap: 14px;
                    }
                    .aic-meta-pill {
                        max-width: 100%;
                        text-align: center;
                    }
                    .aic-value-card {
                        padding: 26px 22px;
                    }

                    /* Mobile Ribbon Bar & 2x2 Variant Grid */
                    .aic-ribbon-bar {
                        padding: 10px 12px;
                        border-radius: 16px;
                        gap: 10px;
                    }
                    .aic-cat-jumps {
                        width: 100%;
                        gap: 6px;
                    }
                    .aic-jump-chip {
                        padding: 5px 10px;
                        font-size: 0.73rem;
                    }
                    .aic-variant-switcher {
                        width: 100%;
                        display: grid;
                        grid-template-columns: repeat(2, minmax(0, 1fr));
                        gap: 4px;
                    }
                    .aic-variant-btn {
                        width: 100%;
                        text-align: center;
                        padding: 6px 8px;
                        font-size: 0.72rem;
                    }

                    .sp-sim-root {
                        width: 100%;
                        max-width: 100%;
                        border-radius: 18px;
                    }
                    .sp-sim-root.is-dark.design-skeuomorphic {
                        box-shadow:
                            inset 0 1px 1px rgba(255, 255, 255, 0.16),
                            0 0 0 3px rgba(0, 0, 0, 0.35),
                            0 20px 44px rgba(0, 0, 0, 0.62);
                    }
                    .sp-sim-root.is-light.design-skeuomorphic {
                        box-shadow:
                            inset 0 1px 1px rgba(255, 255, 255, 0.95),
                            0 0 0 3px rgba(15, 23, 42, 0.04),
                            0 18px 38px rgba(15, 23, 42, 0.13);
                    }
                    .sp-sim-root.is-dark.design-neumorphic {
                        border-radius: 20px;
                        box-shadow: 5px 5px 14px rgba(0, 0, 0, 0.55), -4px -4px 12px rgba(255, 255, 255, 0.035);
                    }
                    .sp-sim-root.is-light.design-neumorphic {
                        border-radius: 20px;
                        box-shadow: 5px 5px 14px rgba(163, 177, 198, 0.5), -4px -4px 12px rgba(255, 255, 255, 0.85);
                    }
                    .sp-sim-root.design-neumorphic .sp-sim-window {
                        margin: 8px 10px 0 10px;
                        border-radius: 14px;
                    }

                    .sp-sim-header {
                        padding: 12px 13px;
                        gap: 10px;
                    }
                    .sp-sim-brand {
                        gap: 10px;
                        width: 100%;
                    }
                    .sp-sim-logo-well {
                        width: 36px;
                        height: 36px;
                    }
                    .sp-sim-title {
                        font-size: 0.95rem;
                    }
                    .sp-sim-subtitle {
                        font-size: 0.7rem;
                        overflow-wrap: anywhere;
                    }
                    .sp-sim-header-actions {
                        width: 100%;
                        gap: 5px;
                    }
                    .sp-sim-token-pill {
                        font-size: 0.66rem;
                        padding: 3px 7px;
                    }
                    .sp-sim-seg-btn {
                        font-size: 0.65rem;
                        padding: 4px 7px;
                    }
                    .sp-sim-tactile-btn {
                        font-size: 0.66rem;
                        padding: 4px 8px;
                    }

                    .sp-sim-window {
                        height: 430px;
                        padding: 14px 12px;
                        gap: 15px;
                    }
                    .sp-sim-msg-row {
                        max-width: 95%;
                        gap: 8px;
                    }
                    .sp-sim-avatar {
                        width: 30px;
                        height: 30px;
                        border-radius: 10px;
                    }
                    .sp-sim-bubble {
                        max-width: 100%;
                        padding: 12px 13px;
                        border-radius: 15px;
                    }
                    .sp-sim-msg-row.bstyle-vanguard .sp-sim-avatar {
                        width: 32px;
                        height: 32px;
                        margin-top: -8px;
                    }
                    .sp-sim-msg-row.bstyle-vanguard.is-ai .sp-sim-avatar {
                        margin-right: -10px;
                    }
                    .sp-sim-msg-row.bstyle-vanguard.is-user .sp-sim-avatar {
                        margin-left: -10px;
                    }
                    .sp-sim-msg-row.bstyle-vanguard.is-ai .sp-sim-bubble {
                        padding-left: 18px;
                    }
                    .sp-sim-msg-row.bstyle-vanguard.is-user .sp-sim-bubble {
                        padding-right: 18px;
                    }
                    .sp-sim-p {
                        font-size: 0.86rem;
                        line-height: 1.55;
                    }
                    .sp-sim-inline-code {
                        overflow-wrap: anywhere;
                        word-break: break-word;
                    }
                    .sp-sim-mini-pill {
                        max-width: 100%;
                        overflow: hidden;
                        text-overflow: ellipsis;
                        white-space: nowrap;
                    }
                    .sp-sim-code-header {
                        flex-wrap: wrap;
                    }
                    .sp-sim-code-pre {
                        padding: 10px;
                        font-size: 0.72rem;
                    }
                    .sp-sim-thinking-stack {
                        margin-left: 6px;
                        max-width: calc(100% - 6px);
                    }
                    .sp-sim-thinking-pill,
                    .sp-sim-activity-card {
                        max-width: 100%;
                    }
                    .sp-sim-activity-meta {
                        overflow-wrap: anywhere;
                    }
                    .sp-sim-modal-backdrop {
                        padding: 12px;
                    }
                    .sp-sim-modal-header {
                        flex-wrap: wrap;
                    }
                    .sp-sim-modal-uri {
                        overflow-wrap: anywhere;
                    }
                    .sp-sim-jsx-pane {
                        height: 460px;
                    }
                    .sp-sim-jsx-bar {
                        flex-wrap: wrap;
                        padding: 10px 12px;
                        font-size: 0.7rem;
                    }
                    .sp-sim-jsx-pre {
                        padding: 14px;
                        font-size: 0.73rem;
                    }

                    .sp-sim-console {
                        padding: 11px 12px 13px;
                        gap: 8px;
                    }
                    .sp-sim-dock-toolbar {
                        position: relative;
                        gap: 5px;
                    }
                    .sp-sim-popover-wrap {
                        position: static;
                    }
                    .sp-sim-popover,
                    .sp-sim-popover.is-links {
                        left: 0;
                        right: 0;
                        width: auto;
                        max-width: 100%;
                    }
                    .sp-sim-dock-btn {
                        height: 30px;
                        min-width: 30px;
                        font-size: 0.66rem;
                        padding: 0 7px;
                        gap: 5px;
                    }
                    .sp-sim-dock-btn.is-pill {
                        padding: 0 8px;
                    }
                    .sp-sim-dock-btn.is-pill span {
                        max-width: 106px;
                        overflow: hidden;
                        text-overflow: ellipsis;
                        white-space: nowrap;
                    }
                    .sp-sim-context-armed {
                        width: 100%;
                        margin-left: 0;
                        font-size: 0.65rem;
                    }
                    .sp-sim-input-row {
                        gap: 8px;
                    }
                    /* 16px prevents iOS Safari automatic zoom-in on focus */
                    .sp-sim-input,
                    .sp-sim-links-add input {
                        font-size: 16px;
                    }
                    .sp-sim-input {
                        height: 42px;
                        padding: 0 11px;
                    }
                    .sp-sim-send-btn {
                        height: 42px;
                        min-width: 44px;
                        padding: 0 12px;
                    }
                }

                @media (max-width: 600px) {
                    .final-cta-section .button-group {
                        flex-direction: column;
                        align-items: stretch;
                    }
                }

                /* =========================================================
                   LIGHT MODE OVERRIDES (RIBBON & SKEUOMORPHIC WELLS)
                   ========================================================= */
                body.light-mode .aic-ribbon-bar {
                    background: rgba(255, 255, 255, 0.94);
                    border-color: rgba(15, 23, 42, 0.12);
                    box-shadow: 0 12px 28px rgba(15, 23, 42, 0.08);
                }
                body.light-mode .aic-jump-chip {
                    background: rgba(15, 23, 42, 0.05);
                    color: #334155;
                }
                body.light-mode .aic-jump-chip i {
                    color: #4f46e5;
                }
                body.light-mode .aic-jump-chip:hover {
                    color: #0f172a;
                    border-color: #4f46e5;
                }
                body.light-mode .aic-variant-switcher {
                    background: #e2e8f0;
                    border-color: rgba(15, 23, 42, 0.08);
                }
                body.light-mode .aic-variant-btn {
                    color: #334155;
                }
                body.light-mode .aic-variant-btn:hover {
                    color: #0f172a;
                }
                body.light-mode .aic-variant-btn.active {
                    background: #0f172a;
                    color: #ffffff;
                }

                body.light-mode .aic-meta-pill {
                    color: #333333;
                    background: rgba(0, 0, 0, 0.03);
                    border-color: rgba(0, 0, 0, 0.1);
                }
                body.light-mode .aic-meta-pill i { color: #555555; }
                body.light-mode .aic-eyebrow { color: #666666; }
                body.light-mode .aic-bordered-section { border-top-color: rgba(0, 0, 0, 0.1); }

                body.light-mode .aic-page-container .feature-card code,
                body.light-mode .aic-value-card code,
                body.light-mode .aic-platform-split code {
                    color: #222222;
                    background: rgba(0, 0, 0, 0.06);
                }
                body.light-mode .aic-page-container .feature-card .card-icon,
                body.light-mode .aic-value-card .card-icon {
                    background: linear-gradient(180deg, #ffffff 0%, #eff3f8 58%, #dfe6f0 100%);
                    border: 1px solid rgba(15, 23, 42, 0.16);
                    border-top-color: rgba(255, 255, 255, 0.98);
                    box-shadow:
                        inset 0 1px 1px rgba(255, 255, 255, 0.96),
                        inset 0 -2px 3px rgba(15, 23, 42, 0.08),
                        0 0 0 4px rgba(15, 23, 42, 0.045),
                        0 1px 0 4px rgba(255, 255, 255, 0.9),
                        0 8px 18px rgba(15, 23, 42, 0.1);
                }
                body.light-mode .aic-page-container .feature-card .card-icon i,
                body.light-mode .aic-value-card .card-icon i {
                    color: #1e293b;
                    filter: drop-shadow(0 1px 0 rgba(255, 255, 255, 0.95));
                }
                body.light-mode .aic-page-container .feature-card:hover .card-icon,
                body.light-mode .aic-value-card:hover .card-icon {
                    border-top-color: #ffffff;
                    box-shadow:
                        inset 0 1px 1px #ffffff,
                        inset 0 -2px 3px rgba(15, 23, 42, 0.1),
                        0 0 0 4px rgba(94, 92, 230, 0.08),
                        0 1px 0 4px rgba(255, 255, 255, 0.95),
                        0 12px 22px rgba(15, 23, 42, 0.14);
                }
                body.light-mode .aic-page-container .feature-card:hover .card-icon i,
                body.light-mode .aic-value-card:hover .card-icon i {
                    color: #5E5CE6;
                    filter: drop-shadow(0 1px 0 rgba(255, 255, 255, 0.95));
                }

                body.light-mode .aic-value-card {
                    background: rgba(255, 255, 255, 0.65);
                    border-color: rgba(0, 0, 0, 0.08);
                }
                body.light-mode .aic-value-card h3 { color: #111111; }
                body.light-mode .aic-value-card p { color: #555555; }
                body.light-mode .aic-value-card:hover {
                    border-color: rgba(122, 115, 255, 0.4);
                    box-shadow: 0 15px 35px rgba(0, 0, 0, 0.05);
                }

                body.light-mode .aic-fw-card {
                    background: rgba(255, 255, 255, 0.7);
                    border-color: rgba(0, 0, 0, 0.08);
                }
                body.light-mode .aic-fw-card i { color: #5E5CE6; }
                body.light-mode .aic-fw-card strong { color: #111111; }
                body.light-mode .aic-fw-card span { color: #555555; }

                body.light-mode .aic-provider-chip {
                    color: #333333;
                    background: rgba(0, 0, 0, 0.035);
                    border-color: rgba(0, 0, 0, 0.1);
                }
                body.light-mode .aic-cli-box {
                    background: rgba(0, 0, 0, 0.03);
                    border-color: rgba(0, 0, 0, 0.09);
                }
                body.light-mode .aic-cli-box code { color: #5E5CE6 !important; }
                body.light-mode .aic-cli-copy {
                    background: rgba(0, 0, 0, 0.05);
                    border-color: rgba(0, 0, 0, 0.12);
                    color: #555555;
                }
                body.light-mode .aic-cli-copy:hover { color: #111111; }
                body.light-mode .aic-inline-nav { color: #111111; }
                body.light-mode .aic-inline-nav:hover { color: #5E5CE6; }
            `}</style>

            <div className="maison-bg-canvas">
                <div className="ambient-orb orb-1"></div>
                <div className="ambient-orb orb-2"></div>
                <div className="ambient-orb orb-3"></div>
                <div className="sliding-perspective-grid"></div>
                <div className="noise-overlay"></div>
            </div>

            <div className="content-layer aic-page-container">
                {/* HERO SECTION */}
                <section className="aic-hero-section">
                    <h1 className="display-heading" style={{ marginTop: '24px' }}>
                        AISportello &amp; Agentic<br />
                        <span className="text-muted">RAG Workbenches</span>
                    </h1>
                    <p className="aic-lead-text">
                        Mito UI&apos;s flagship conversational terminal engineered for token streaming, multimodal Retrieval-Augmented
                        Generation (RAG), hidden system context injection, and human-in-the-loop tool governance. Incorporates turnkey
                        declarative props and full Radix <code>asChild</code> compound extensibility.
                    </p>

                    <div className="aic-pill-row" aria-label="AISportello architectural capabilities">
                        <span className="aic-meta-pill">
                            <i className="fa-solid fa-cubes"></i> Turnkey + Compound API
                        </span>
                        <span className="aic-meta-pill">
                            <i className="fa-brands fa-react"></i> React 18 / 19 • RSC Safe
                        </span>
                        <span className="aic-meta-pill">
                            <i className="fa-solid fa-plug"></i> 17 AI Platform Targets
                        </span>
                        <span className="aic-meta-pill">
                            <i className="fa-solid fa-sliders"></i> Skeuomorphic • Neumorphic • Material • Outline
                        </span>
                    </div>
                </section>

                {/* VARIANT SWITCHER RIBBON + INTERACTIVE AISPORTELLO RAG SIMULATION */}
                <section id="aic-workbench" className="aic-showcase-section">
                    <div className="showcase-sliding-bg"></div>

                    <div className="aic-sportello-stage">
                        <div className="aic-ribbon-bar">
                            <div className="aic-cat-jumps" role="navigation" aria-label="AI component sections">
                                {AIC_SECTION_JUMPS.map((sec) => (
                                    <button
                                        key={sec.id}
                                        type="button"
                                        className="aic-jump-chip"
                                        onClick={() =>
                                            document
                                                .getElementById(sec.id)
                                                ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                                        }
                                    >
                                        <i className={sec.icon} aria-hidden="true" />
                                        <span>{sec.label}</span>
                                    </button>
                                ))}
                            </div>

                            <div
                                className="aic-variant-switcher"
                                role="tablist"
                                aria-label="Select AISportello design variant"
                            >
                                {SPORTELLO_DESIGN_VARIANTS.map((v) => (
                                    <button
                                        key={v}
                                        type="button"
                                        role="tab"
                                        aria-selected={designVariant === v}
                                        className={`aic-variant-btn ${designVariant === v ? 'active' : ''}`}
                                        onClick={() => setDesignVariant(v)}
                                    >
                                        {v}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <SportelloRagSimulation darkMode={isDarkMode} design={designVariant} />
                    </div>
                </section>

                {/* SECTION 1: COMPOSITE STRUCTURE & EXTENSIBILITY FOR VANGUARD DX */}
                <section id="aic-composite" className="aic-spotlight-section">
                    <div className="spotlight-header">
                        <span className="spotlight-badge">01 / Composite Architecture</span>
                        <h2 className="display-heading" style={{ fontSize: '2.5rem', marginBottom: '16px' }}>
                            Compound Primitives &amp; Vanguard DX
                        </h2>
                        <p className="text-muted" style={{ fontSize: '1.125rem', maxWidth: '940px', margin: '0 auto' }}>
                            Mount <code>&lt;AISportello /&gt;</code> as a single declarative tag for rapid scaffolding, or compose{' '}
                            <code>&lt;AISportello.Root&gt;</code> subcomponents with <code>useSportelloContext()</code> and imperative{' '}
                            <code>AISportelloHandle</code> refs when building bespoke multi-agent consoles.
                        </p>
                    </div>

                    <div className="aic-feature-grid">
                        <div className="feature-card">
                            <div className="card-icon">
                                <i className="fa-solid fa-window-maximize"></i>
                            </div>
                            <h3>AISportello.Header</h3>
                            <p>
                                Executive session chrome supporting 4-way <code>logoPosition</code> placement, active provider and{' '}
                                <code>modelId</code> telemetry, cumulative session token counters, 1-click Markdown/JSON transcript export,
                                and custom <code>headerActions</code> slots.
                            </p>
                        </div>

                        <div className="feature-card">
                            <div className="card-icon">
                                <i className="fa-regular fa-comments"></i>
                            </div>
                            <h3>AISportello.Window &amp; Message</h3>
                            <p>
                                Paginated ARIA <code>role=&quot;log&quot;</code> viewport rendering <code>vanguard</code>,{' '}
                                <code>standard</code>, and <code>comic</code> bubble geometries, live <code>agentActivity</code> tool logs,
                                scored <strong>RAG citation chips</strong>, and zero-dependency Markdown/code cards.
                            </p>
                        </div>

                        <div className="feature-card">
                            <div className="card-icon">
                                <i className="fa-solid fa-terminal"></i>
                            </div>
                            <h3>AISportello.TerminalConsole</h3>
                            <p>
                                Tactile command dock combining <code>PromptDropdown</code> (<code>prompt</code> &amp; <code>tool</code>{' '}
                                modes), <code>FileAttach</code>, <code>LinkAttach</code>, and badged <code>ActionButton</code> primitives
                                with drag-and-drop staging and <code>AbortController</code> stream cancellation.
                            </p>
                        </div>

                        <div className="feature-card wide-card">
                            <div className="card-icon">
                                <i className="fa-solid fa-code-branch"></i>
                            </div>
                            <div className="card-content">
                                <h3>Artifact Viewers, Context Hooks &amp; Imperative Handle Control</h3>
                                <p>
                                    Every subcomponent reads from an HMR-safe context boundary and exposes clean extension seams for custom
                                    enterprise workflows:
                                </p>
                                <ul className="feature-list">
                                    <li>
                                        <strong>Inline &amp; Fullscreen Artifact Modals:</strong> Built-in{' '}
                                        <code>AISportello.FullScreenModal</code>, <code>WebViewer</code>, and <code>DocumentViewer</code>{' '}
                                        inspect sandboxed HTML/SVG previews, CSV datasets, and code outputs in place.
                                    </li>
                                    <li>
                                        <strong>Imperative Ref API (<code>AISportelloHandle</code>):</strong> Trigger{' '}
                                        <code>sendMessage()</code>, <code>stopGeneration()</code>, <code>injectHyperlinks()</code>,{' '}
                                        <code>exportTranscript()</code>, and <code>getArtifacts()</code> programmatically from external UI.
                                    </li>
                                    <li>
                                        <strong>Radix Slot &amp; Custom Renderers:</strong> Pass <code>asChild</code> on layout nodes,
                                        override message formatting via <code>renderMarkdown</code>, or stream tokens from any{' '}
                                        <code>AsyncIterable&lt;string&gt;</code> in <code>onSendMessage</code>.
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </section>

                <section id="aic-capabilities" className="aic-bordered-section">
                    <div style={{ textAlign: 'center', maxWidth: '880px', margin: '0 auto' }}>
                        <span className="aic-eyebrow">02 / Built-In Production Plumbing</span>
                        <h2 className="display-heading" style={{ fontSize: '2.5rem', marginBottom: '16px' }}>
                            Value-Driven Capabilities Out of the Box
                        </h2>
                        <p className="text-muted" style={{ fontSize: '1.1rem', lineHeight: 1.6 }}>
                            Eliminate weeks of fragile streaming state, context serialization, and contrast calibration with production
                            safeguards engineered directly into the component core.
                        </p>
                    </div>

                    <div className="aic-value-grid">
                        <div className="aic-value-card">
                            <div className="card-icon">
                                <i className="fa-solid fa-file-shield"></i>
                            </div>
                            <h3>Hidden System Context Injection</h3>
                            <p style={{ textAlign: 'justify' }}>
                                Extracts text from staged local files (with <code>maxFileSizeMB</code> guards or custom{' '}
                                <code>onUploadFiles</code> pipelines) and validates web URLs, serializing them into customizable hidden{' '}
                                <code>&lt;vanguard_system_context&gt;</code> prompt blocks while keeping visible chat bubbles clean.
                            </p>
                        </div>

                        <div className="aic-value-card">
                            <div className="card-icon">
                                <i className="fa-solid fa-user-check"></i>
                            </div>
                            <h3>Human-in-the-Loop (HITL) Tool Gates</h3>
                            <p style={{ textAlign: 'justify' }}>
                                Automatically intercepts extensible <code>&lt;vanguard_auth_request&gt;</code> tags in assistant responses to render
                                inline <strong>Approve / Deny</strong> authorization controls wired to <code>onToolApproval</code> before
                                undertaking critical actions.
                            </p>
                        </div>

                        <div className="aic-value-card">
                            <div className="card-icon">
                                <i className="fa-solid fa-rotate"></i>
                            </div>
                            <h3>Session Persistence &amp; Transcript Export</h3>
                            <p style={{ textAlign: 'justify' }}>
                                Rehydrates multi-turn histories and armed URLs automatically via <code>persistKey</code>, forwards{' '}
                                <code>ephemeralSecrets</code> without persisting credentials, and exports clean Markdown or JSON transcripts
                                in one click.
                            </p>
                        </div>

                        <div className="aic-value-card">
                            <div className="card-icon">
                                <i className="fa-solid fa-swatchbook"></i>
                            </div>
                            <h3>Luminance-Guarded Multi-Variant Surfaces</h3>
                            <p style={{ textAlign: 'justify' }}>
                                Switch seamlessly across <code>skeuomorphic</code>, <code>neumorphic</code>, <code>material</code>, and{' '}
                                <code>outline</code> variants plus <code>trueGlass</code> optics calibrated dynamically against parent
                                surfaces via luminance math and <code>GlobalUIProvider</code>.
                            </p>
                        </div>
                    </div>
                </section>

                <section id="aic-ecosystem" className="aic-bordered-section aic-platform-split">
                    <div className="aic-platform-left">
                        <span className="aic-eyebrow">03 / Ecosystem Compatibility</span>
                        <h2 className="display-heading" style={{ fontSize: '2.5rem' }}>
                            Frameworks &amp;<br />AI Platforms
                        </h2>
                        <p className="text-muted" style={{ marginTop: '16px', fontSize: '1.05rem', lineHeight: 1.65 }}>
                            Engineered for modern React runtimes and pre-wired for 17 AI providers and agentic backend targets via native{' '}
                            <code>provider</code> adapters, Mito CLI, and Mito MCP.
                        </p>
                        <NavLink to="/getting-started" className="aic-inline-nav">
                            View Full CLI &amp; MCP Setup →
                        </NavLink>
                    </div>

                    <div className="aic-platform-right">
                        <div className="aic-fw-grid">
                            {FRONTEND_FRAMEWORKS.map((fw) => (
                                <div key={fw.name} className="aic-fw-card">
                                    <i className={fw.icon} aria-hidden="true" />
                                    <div>
                                        <strong>{fw.name}</strong>
                                        <span>{fw.detail}</span>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div>
                            <span className="aic-eyebrow" style={{ marginBottom: '10px' }}>
                                Native Streaming Adapters &amp; CLI Blueprint Targets
                            </span>
                            <div className="aic-provider-cloud">
                                {NATIVE_AI_PLATFORMS.map((plat) => (
                                    <span key={plat} className="aic-provider-chip">
                                        {plat}
                                    </span>
                                ))}
                            </div>
                        </div>

                        <div className="aic-cli-box">
                            <button
                                type="button"
                                className="aic-cli-copy"
                                onClick={handleCopyCli}
                                title="Copy Mito CLI command"
                                aria-label="Copy Mito CLI command"
                            >
                                {copiedCli ? (
                                    <i className="fa-solid fa-check" style={{ color: '#27c93f' }} />
                                ) : (
                                    <i className="fa-regular fa-copy" />
                                )}
                            </button>
                            <code>{cliSportelloCmd}</code>
                        </div>
                    </div>
                </section>

                {/* FINAL CTA */}
                <section className="final-cta-section" style={{ paddingTop: '20px', paddingBottom: '20px' }}>
                    <div className="final-cta-content">
                        <h2 className="massive-heading">
                            <span className="text-muted">Skip custom chat plumbing.</span>
                            <br />
                            Ship AISportello in minutes.
                        </h2>
                        <div className="button-group">
                            <button
                                type="button"
                                className="btn-primary"
                                style={{ fontFamily: 'Quicksand' }}
                                onClick={() => navigate('/documentation')}
                            >
                                Inspect in Storybook
                            </button>
                            <button
                                type="button"
                                className="btn-secondary"
                                style={{ fontFamily: 'Quicksand' }}
                                onClick={() => navigate('/mito-mcp')}
                            >
                                Connect Mito MCP
                            </button>
                        </div>
                    </div>
                </section>
            </div>
        </main>
    );
};

export default AIComponents;