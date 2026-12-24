import React, {
    useState,
    useEffect,
    useMemo,
    useCallback,
    memo,
    Suspense,
    lazy,
    Component,
    type ReactNode,
} from 'react';
import { useNavigate } from 'react-router-dom';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';
import {
    GlobalUIProvider,
    VectorSigma,
    ActionButton,
    Button,
    ButtonGroup,
    FloatingActionButton,
    FloatingOptionsButton,
    CheckboxGroupInput,
    ConditionalTrigger,
    CountrySelectInput,
    CreditCardInput,
    CurrencyInput,
    DatePickerInput,
    DropdownInput,
    FileInput,
    Input,
    NumberInput,
    PasswordInput,
    RadioGroupInput,
    SelectInput,
    SliderInput,
    StockInput,
    TextAreaInput,
    ToggleInput,
    type InputOption,
} from '@emeraldemperaur/mito-ui';
import BlobLogo from '../components/DripLogo';
import {
    VECTOR_SIGMA_USE_CASES,
    getUavLogoUri,
    type VectorSigmaUseCaseConfig,
    type VectorSigmaUseCaseId,
} from '../utils/vectorSigmaUseCases';
import netflixIcon from '../assets/netflix-icon.webp';
import butterflyMXIcon from '../assets/butterfly-mx-icon.png';
import wealthsimpleIcon from '../assets/wealthsimple-icon.jpg';
import aircanadaIcon from '../assets/aircanada-icon.png';
import coteDeAzurWallpaper from '../assets/le-negresco.jpg';
import '../styles/main.scss';
import '../styles/homePage.scss';
import '../styles/controlsComponents.scss';

type ControlDesignVariant = 'skeuomorphic' | 'neumorphic' | 'material' | 'outline';
type VectorSigmaDisplayMode = 'accordion' | 'codice' | 'codex' | 'dual';
type StudioViewMode = 'render' | 'code' | 'schema';
type TabletAppId = 'vectorsigma' | 'netflix' | 'butterflymx' | 'wealthsimple' | 'aircanada';

const VS_DISPLAY_MODES: readonly VectorSigmaDisplayMode[] = ['accordion', 'codice', 'codex', 'dual'];

const loadSyntaxHighlighter = () =>
    import('react-syntax-highlighter').then((module) => ({
        default: module.Prism,
    }));
const LazySyntaxHighlighter = lazy(loadSyntaxHighlighter);

const asMito = (Comp: unknown): React.ComponentType<Record<string, unknown>> =>
    Comp as React.ComponentType<Record<string, unknown>>;

const MitoActionButton = asMito(ActionButton);
const MitoButton = asMito(Button);
const MitoFAB = asMito(FloatingActionButton);
const MitoCheckboxGroup = asMito(CheckboxGroupInput);
const MitoConditionalTrigger = asMito(ConditionalTrigger);
const MitoCountrySelect = asMito(CountrySelectInput);
const MitoCreditCardInput = asMito(CreditCardInput);
const MitoCurrencyInput = asMito(CurrencyInput);
const MitoDatePicker = asMito(DatePickerInput);
const MitoDropdownInput = asMito(DropdownInput);
const MitoFileInput = asMito(FileInput);
const MitoInput = asMito(Input);
const MitoNumberInput = asMito(NumberInput);
const MitoPasswordInput = asMito(PasswordInput);
const MitoRadioGroup = asMito(RadioGroupInput);
const MitoSelectInput = asMito(SelectInput);
const MitoSliderInput = asMito(SliderInput);
const MitoStockInput = asMito(StockInput);
const MitoTextArea = asMito(TextAreaInput);
const MitoToggleInput = asMito(ToggleInput);

/* Scoped polish for ActionButton, Button, Display Mode switcher & Mito BlobLogo dock icon */
const SCOPED_ACTION_AND_BUTTON_POLISH = `
  .ctrl-category-band:hover,
  .ctrl-category-band:focus-within {
    z-index: 10;
  }
  .ctrl-action-btn-anchor .mito-ab-outline {
    border-width: 1.5px;
  }
  .ctrl-btn-anchor {
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }
  .ctrl-btn-anchor .mito-btn.mito-btn-outline:not(.mito-btn-dark) {
    background: transparent !important;
    border: 1.5px solid #1e293b !important;
    color: #0f172a !important;
    text-shadow: none !important;
  }
  .ctrl-btn-anchor .mito-btn.mito-btn-outline:not(.mito-btn-dark):hover:not(:disabled) {
    background: #1e293b !important;
    border-color: #1e293b !important;
    color: #ffffff !important;
  }
  .ctrl-btn-anchor .mito-btn.mito-btn-outline.mito-btn-dark {
    background: transparent !important;
    border: 1.5px solid #e2e8f0 !important;
    color: #f8fafc !important;
    text-shadow: none !important;
  }
  .ctrl-btn-anchor .mito-btn.mito-btn-outline.mito-btn-dark:hover:not(:disabled) {
    background: #e2e8f0 !important;
    border-color: #e2e8f0 !important;
    color: #0f172a !important;
  }
  .ctrl-btn-anchor .mito-btn.mito-btn-neumorphic:not(.mito-btn-dark) {
    background: #e0e5ec !important;
    color: #1e293b !important;
    border-color: transparent !important;
    box-shadow: 5px 5px 10px #bec3c9, -5px -5px 10px #ffffff !important;
    text-shadow: none !important;
  }
  .ctrl-btn-anchor .mito-btn.mito-btn-neumorphic.mito-btn-dark {
    background: #1b2130 !important;
    color: #f8fafc !important;
    border-color: transparent !important;
    box-shadow: 5px 5px 10px #121620, -5px -5px 10px #242c40 !important;
    text-shadow: none !important;
  }
  .ctrl-btn-anchor .mito-btn.mito-btn-skeuomorphic:not(.mito-btn-dark) {
    background-color: #f8fafc !important;
    background-image: linear-gradient(180deg, #ffffff 0%, #e4e9f2 100%) !important;
    color: #0f172a !important;
    border: 1px solid rgba(15, 23, 42, 0.18) !important;
    box-shadow:
      inset 0 1px 1px #ffffff,
      inset 0 -1px 2px rgba(15, 23, 42, 0.08),
      0 4px 10px rgba(15, 23, 42, 0.12),
      0 0 0 3px rgba(15, 23, 42, 0.05) !important;
    text-shadow: 0 1px 0 rgba(255, 255, 255, 0.9) !important;
  }
  .ctrl-btn-anchor .mito-btn.mito-btn-skeuomorphic:not(.mito-btn-dark):hover:not(:disabled) {
    background-image: linear-gradient(180deg, #ffffff 0%, #eef2f8 100%) !important;
    color: #4f46e5 !important;
    border-color: rgba(79, 70, 229, 0.35) !important;
    box-shadow:
      inset 0 1px 1px #ffffff,
      0 6px 14px rgba(15, 23, 42, 0.15),
      0 0 0 3px rgba(79, 70, 229, 0.12) !important;
  }
  .ctrl-btn-anchor .mito-btn.mito-btn-skeuomorphic:not(.mito-btn-dark):active:not(:disabled) {
    background-image: linear-gradient(180deg, #dde3ee 0%, #f1f5f9 100%) !important;
    box-shadow:
      inset 0 2px 5px rgba(15, 23, 42, 0.18),
      0 0 0 3px rgba(15, 23, 42, 0.05) !important;
    transform: translateY(1px);
  }
  .ctrl-btn-anchor .mito-btn.mito-btn-skeuomorphic.mito-btn-dark {
    background-color: #252c3d !important;
    background-image: linear-gradient(180deg, #2f374c 0%, #1c2231 100%) !important;
    color: #f8fafc !important;
    border: 1px solid rgba(255, 255, 255, 0.14) !important;
    box-shadow:
      inset 0 1px 1px rgba(255, 255, 255, 0.18),
      inset 0 -1px 2px rgba(0, 0, 0, 0.45),
      0 6px 14px rgba(0, 0, 0, 0.48),
      0 0 0 3px rgba(0, 0, 0, 0.28) !important;
    text-shadow: 0 -1px 0 rgba(0, 0, 0, 0.65) !important;
  }
  .ctrl-btn-anchor .mito-btn.mito-btn-skeuomorphic.mito-btn-dark:hover:not(:disabled) {
    background-image: linear-gradient(180deg, #364057 0%, #21283a 100%) !important;
    color: #ffffff !important;
    border-color: rgba(129, 140, 248, 0.45) !important;
    box-shadow:
      inset 0 1px 1px rgba(255, 255, 255, 0.22),
      0 8px 16px rgba(0, 0, 0, 0.55),
      0 0 0 3px rgba(129, 140, 248, 0.18) !important;
  }
  .ctrl-btn-anchor .mito-btn.mito-btn-skeuomorphic.mito-btn-dark:active:not(:disabled) {
    background-image: linear-gradient(180deg, #181d2a 0%, #252c3d 100%) !important;
    box-shadow:
      inset 0 2px 6px rgba(0, 0, 0, 0.65),
      0 0 0 3px rgba(0, 0, 0, 0.28) !important;
    transform: translateY(1px);
  }

  /* Compact VectorSigma Display Mode Switcher positioned above Tablet Frame */
  .vs-displaymode-bar {
    align-self: center;
    margin: -22px auto -22px auto;
    padding: 5px 6px 5px 14px;
    border-radius: 12px;
    background: var(--ctrl-card-bg);
    border: 1px solid var(--ctrl-card-border);
    box-shadow: 0 10px 24px rgba(0, 0, 0, 0.16);
    display: inline-flex;
    align-items: center;
    flex-wrap: wrap;
    justify-content: center;
    gap: 10px;
  }
  body.light-mode .vs-displaymode-bar {
    box-shadow: 0 6px 18px rgba(15, 23, 42, 0.06);
  }
  .vs-dm-label {
    font-family: 'Google Sans Code', ui-monospace, monospace;
    font-size: 0.69rem;
    font-weight: 700;
    letter-spacing: 0.07em;
    text-transform: uppercase;
    color: var(--ctrl-muted);
    user-select: none;
  }
  .vs-dm-tabs {
    display: inline-flex;
    align-items: center;
    gap: 3px;
    padding: 3px;
    border-radius: 9px;
    background: rgba(0, 0, 0, 0.3);
    border: 1px solid var(--ctrl-card-border);
  }
  body.light-mode .vs-dm-tabs {
    background: #e2e8f0;
  }
  .vs-dm-btn {
    padding: 5px 12px;
    border-radius: 7px;
    border: none;
    background: transparent;
    color: var(--ctrl-text);
    font-family: 'Google Sans Code', ui-monospace, monospace;
    font-size: 0.75rem;
    font-weight: 600;
    text-transform: capitalize;
    cursor: pointer;
    transition: background-color 0.18s ease, color 0.18s ease, box-shadow 0.18s ease;
  }
  .vs-dm-btn:hover {
    color: var(--ctrl-heading);
  }
  .vs-dm-btn.active {
    background: #ffffff;
    color: #0f172a;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
  }
  body.light-mode .vs-dm-btn.active {
    background: #0f172a;
    color: #ffffff;
  }
  @media (max-width: 520px) {
    .vs-displaymode-bar {
      padding: 8px 10px;
    }
  }

  /* First Dock Icon: White BlobLogo on Sleek Black App Squircle */
  .dock-icon.dock-icon-mito {
    background-color: #000000 !important;
    background-image: linear-gradient(180deg, #16181f 0%, #000000 100%) !important;
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;
    padding: 0 !important;
    color: #ffffff !important;
    overflow: hidden;
    box-shadow:
      inset 0 1px 1px rgba(255, 255, 255, 0.18),
      0 4px 10px rgba(0, 0, 0, 0.34) !important;
  }
  .dock-icon.dock-icon-mito svg {
    width: 54% !important;
    height: 54% !important;
    max-width: 28px;
    max-height: 28px;
    display: block;
    flex-shrink: 0;
  }

  /* Native CountrySelectInput Popover Preview Parity */
  .ctrl-sim-country-popover {
    position: absolute;
    top: calc(100% - 4px);
    left: 14px;
    right: 14px;
    z-index: 45;
    border-radius: 6px;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    pointer-events: none;
    animation: ctrlMenuReveal 0.18s cubic-bezier(0.16, 1, 0.3, 1);
    background-color: var(--country-pop-bg, #ffffff);
    border: 1px solid var(--country-pop-border, #d1d5db);
    box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.12), 0 4px 6px -2px rgba(0, 0, 0, 0.06);
  }
  .ctrl-sim-country-popover.is-dark {
    box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.55);
  }
  .ctrl-sim-country-search {
    position: relative;
    padding: 8px;
    border-bottom: 1px solid var(--country-pop-border, #d1d5db);
    background-color: var(--country-pop-bg, #ffffff);
  }
  .ctrl-sim-country-search svg {
    position: absolute;
    left: 18px;
    top: 50%;
    transform: translateY(-50%);
    color: var(--country-pop-placeholder, #9ca3af);
  }
  .ctrl-sim-country-search-box {
    width: 100%;
    box-sizing: border-box;
    padding: 6px 10px 6px 30px;
    border: 1px solid var(--country-pop-border, #d1d5db);
    border-radius: 4px;
    font-size: 0.8125rem;
    color: var(--country-pop-placeholder, #9ca3af);
    background: transparent;
  }
  .ctrl-sim-country-list {
    padding: 4px;
    display: flex;
    flex-direction: column;
    gap: 1px;
  }
  .ctrl-sim-country-item {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 7px 12px;
    border-radius: 4px;
    font-size: 0.84rem;
    font-weight: 400;
    color: var(--country-pop-text, #111827);
  }
  .ctrl-sim-country-item.selected {
    background-color: var(--country-pop-active, #4f46e5);
    color: #ffffff;
    font-weight: 600;
  }

  .content-layer:has(.ctrl-ribbon-bar) {
    z-index: 40 !important;
  }
  .ctrl-bands-stack {
    position: relative;
    z-index: 20 !important;
  }
  .vs-section-container {
    position: relative;
    z-index: 2 !important;
  }
`;

/* -------------------------------------------------------------------------- */
/* INLINE VECTOR ICONS                                                        */
/* -------------------------------------------------------------------------- */

const BoltSvg = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
    </svg>
);
const PlusSvg = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <line x1="12" y1="5" x2="12" y2="19" />
        <line x1="5" y1="12" x2="19" y2="12" />
    </svg>
);
const SparkleSvg = () => (
    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3l1.9 5.8a2 2 0 0 0 1.3 1.3L21 12l-5.8 1.9a2 2 0 0 0-1.3 1.3L12 21l-1.9-5.8a2 2 0 0 0-1.3-1.3L3 12l5.8-1.9a2 2 0 0 0 1.3-1.3L12 3z" />
    </svg>
);
const MailSvg = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect width="20" height="16" x="2" y="4" rx="2" />
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
);
const SettingsSvg = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="3" />
        <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.85 1 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
    </svg>
);
const UserSvg = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
        <circle cx="12" cy="7" r="4" />
    </svg>
);
const ToolSvg = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
    </svg>
);
const ShareSvg = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="18" cy="5" r="3" />
        <circle cx="6" cy="12" r="3" />
        <circle cx="18" cy="19" r="3" />
        <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
        <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
    </svg>
);

/* -------------------------------------------------------------------------- */
/* DEFENSIVE ERROR BOUNDARY & SMOOTH ORGANIC BUBBLE SEPARATOR                 */
/* -------------------------------------------------------------------------- */

class ControlCellBoundary extends Component<
    { label: string; resetKey: string; children: ReactNode },
    { hasError: boolean }
> {
    state = { hasError: false };
    static getDerivedStateFromError() {
        return { hasError: true };
    }
    componentDidUpdate(prevProps: { resetKey: string }) {
        if (prevProps.resetKey !== this.props.resetKey && this.state.hasError) {
            this.setState({ hasError: false });
        }
    }
    render() {
        if (this.state.hasError) {
            return (
                <div style={{ fontSize: '0.78rem', opacity: 0.8, textAlign: 'center', padding: '10px' }}>
                    <code>&lt;{this.props.label} /&gt;</code>
                </div>
            );
        }
        return this.props.children;
    }
}

const BubbleWaveSeparator = ({
    fromVar,
    toVar,
    flip = false,
}: {
    fromVar: string;
    toVar: string;
    flip?: boolean;
}) => (
    <div className="ctrl-bubble-separator" aria-hidden="true" style={{ backgroundColor: `var(${fromVar})` }}>
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none" style={{ transform: flip ? 'scaleX(-1)' : undefined }}>
            <path
                d="M0,48 C160,112 320,4 520,52 C720,100 890,14 1110,58 C1260,88 1365,42 1440,28 L1440,120 L0,120 Z"
                style={{ fill: `var(${toVar})`, opacity: 0.45 }}
            />
            <path
                d="M0,74 C210,18 410,114 650,66 C880,20 1090,108 1310,62 C1370,49 1410,58 1440,68 L1440,120 L0,120 Z"
                style={{ fill: `var(${toVar})` }}
            />
        </svg>
    </div>
);

/* -------------------------------------------------------------------------- */
/* ALL 22 @emeraldemperaur/mito-ui CONTROL PRIMITIVES                         */
/* -------------------------------------------------------------------------- */

type ControlKind =
    | 'ActionButton'
    | 'Button'
    | 'ButtonGroup'
    | 'FloatingActionButton'
    | 'FloatingOptionsButton'
    | 'Input'
    | 'PasswordInput'
    | 'TextAreaInput'
    | 'DatePickerInput'
    | 'FileInput'
    | 'NumberInput'
    | 'CurrencyInput'
    | 'CreditCardInput'
    | 'StockInput'
    | 'SliderInput'
    | 'ToggleInput'
    | 'ConditionalTrigger'
    | 'CheckboxGroupInput'
    | 'RadioGroupInput'
    | 'DropdownInput'
    | 'SelectInput'
    | 'CountrySelectInput';

interface ControlItemSpec {
    kind: ControlKind;
    desc: string;
    centered?: boolean;
}

type DropdownPreviewOption = InputOption & { flagSvg?: ReactNode };

const CONTROL_CATEGORIES: Array<{
    id: string;
    eyebrow: string;
    title: string;
    icon: string;
    description: string;
    items: ControlItemSpec[];
}> = [
    {
        id: 'ctrl-actions',
        eyebrow: '01 / Action Primitives',
        title: 'Tactile Triggers & Floating Docks',
        icon: 'fa-solid fa-hand-pointer',
        description:
            'High-contrast command buttons, compound segmented groups, and radial 4-quadrant speed-dial clusters calibrated across all four surface variants.',
        items: [
            { kind: 'ActionButton', desc: 'Icon action trigger with active telemetry feedback.', centered: true },
            { kind: 'Button', desc: 'Primary tactile button with commit state transitions.', centered: true },
            { kind: 'ButtonGroup', desc: 'Compound ButtonGroup.Root & Item segmented control.', centered: true },
            { kind: 'FloatingActionButton', desc: 'Centered quick-action FAB across all 3D variants.', centered: true },
            { kind: 'FloatingOptionsButton', desc: 'Symmetric 4-quadrant radial FloatingOptionsButton.Root.', centered: true },
        ],
    },
    {
        id: 'ctrl-text-temporal',
        eyebrow: '02 / Text, Secret & File Capture',
        title: 'String, Temporal & Artifact Inputs',
        icon: 'fa-solid fa-keyboard',
        description:
            'Formik-bound string inputs, masked credential fields, soft-wrapping textareas, calendar pickers, and validated file dropzones.',
        items: [
            { kind: 'Input', desc: 'Typed email/text field with leading icon & alias binding.' },
            { kind: 'PasswordInput', desc: 'Masked credential input with lock & visibility toggle.' },
            { kind: 'TextAreaInput', desc: 'Multi-line soft-wrapping guardrail & system prompt input.' },
            { kind: 'DatePickerInput', desc: 'SSR-safe calendar date/time selector.' },
            { kind: 'FileInput', desc: 'Validated local schema & artifact attachment input.' },
        ],
    },
    {
        id: 'ctrl-quantitative',
        eyebrow: '03 / Quantitative & Financial',
        title: 'Numeric, Payment & Market Telemetry',
        icon: 'fa-solid fa-credit-card',
        description:
            'Bounded concurrency steppers, ISO currency fields, real-time card-network validators, market ticker inputs, and range sliders.',
        items: [
            { kind: 'NumberInput', desc: 'Bounded numeric stepper for worker concurrency.' },
            { kind: 'CurrencyInput', desc: 'Precision monetary field with ISO currency prefix.' },
            { kind: 'CreditCardInput', desc: 'Live Luhn & card-network detector (Visa / Amex / MC).' },
            { kind: 'StockInput', desc: 'Market ticker & equity price input primitive.' },
            { kind: 'SliderInput', desc: 'Continuous range scrubber with step snapping.' },
        ],
    },
    {
        id: 'ctrl-selection-logic',
        eyebrow: '04 / Selection & Conditional Logic',
        title: 'Boolean Gates, Menus & Taxonomies',
        icon: 'fa-solid fa-sliders',
        description:
            'Boolean policy switches, predicate-driven conditional revealers, metadata-enriched dropdown popovers, and ISO-3166 country selectors.',
        items: [
            { kind: 'ToggleInput', desc: 'Tactile boolean switch for instant policy mutation.' },
            { kind: 'ConditionalTrigger', desc: 'Reveals dependent child fields when predicate matches.' },
            { kind: 'CheckboxGroupInput', desc: 'Multi-select permission and security scope matrix.' },
            { kind: 'RadioGroupInput', desc: 'Mutually exclusive MCP transport protocol selector.' },
            { kind: 'DropdownInput', desc: 'Searchable popover menu with live option preview.' },
            { kind: 'SelectInput', desc: 'Single/multi option selector with tag & score metadata.' },
            { kind: 'CountrySelectInput', desc: 'ISO-3166 sovereign jurisdiction & flag selector.' },
        ],
    },
];

const SCOPE_OPTIONS: InputOption[] = [
    { optionid: 1, optionvalue: 'tls13', text: 'TLS 1.3' },
    { optionid: 2, optionvalue: 'pkce', text: 'OAuth PKCE' },
    { optionid: 3, optionvalue: 'rbac', text: 'Strict RBAC' },
];

const TRANSPORT_OPTIONS: InputOption[] = [
    { optionid: 1, optionvalue: 'stdio', text: 'Local stdio' },
    { optionid: 2, optionvalue: 'oauth', text: 'HTTP + PKCE' },
    { optionid: 3, optionvalue: 'bearer', text: 'Bearer Key' },
];

const ADAPTER_OPTIONS: DropdownPreviewOption[] = [
    { optionid: 1, optionvalue: 'vercel-ai', text: 'Vercel AI SDK', tag: 'EDGE' },
    { optionid: 2, optionvalue: 'aws-bedrock', text: 'AWS Bedrock Nova', tag: 'VPC' },
    { optionid: 3, optionvalue: 'anthropic', text: 'Anthropic SSE', tag: 'MCP' },
];

const MODEL_SELECT_OPTIONS: DropdownPreviewOption[] = [
    { optionid: 1, optionvalue: 'claude4', text: 'Claude 4 Sonnet', tag: 'FAST' },
    { optionid: 2, optionvalue: 'gpt4o', text: 'GPT-4 Omni', tag: 'FLAGSHIP' },
    { optionid: 3, optionvalue: 'nova-pro', text: 'Amazon Nova Pro', tag: 'BEDROCK' },
];

const COUNTRY_PREVIEW_OPTIONS: DropdownPreviewOption[] = [
    {
        optionid: 1,
        optionvalue: 'CA',
        text: 'Canada',
        flagSvg: (
            <svg width="18" height="13" viewBox="0 0 16 12" style={{ borderRadius: '2px', flexShrink: 0 }} aria-hidden="true">
                <rect width="16" height="12" fill="#ffffff" />
                <rect width="4" height="12" x="0" fill="#dc2626" />
                <rect width="4" height="12" x="12" fill="#dc2626" />
                <path d="M8 2.8l1.1 2.1 1.7-.4-1 1.8 1.2.9-1.9.3-.3 1.9h-1.6l-.3-1.9-1.9-.3 1.2-.9-1-1.8 1.7.4z" fill="#dc2626" />
            </svg>
        ),
    },
    {
        optionid: 2,
        optionvalue: 'NG',
        text: 'Nigeria',
        flagSvg: (
            <svg width="18" height="13" viewBox="0 0 16 12" style={{ borderRadius: '2px', flexShrink: 0 }} aria-hidden="true">
                <rect width="16" height="12" fill="#ffffff" />
                <rect width="5.34" height="12" x="0" fill="#008751" />
                <rect width="5.34" height="12" x="10.66" fill="#008751" />
            </svg>
        ),
    },
    {
        optionid: 3,
        optionvalue: 'US',
        text: 'United States',
        flagSvg: (
            <svg width="18" height="13" viewBox="0 0 16 12" style={{ borderRadius: '2px', flexShrink: 0 }} aria-hidden="true">
                <rect width="16" height="12" fill="#ffffff" />
                <rect width="16" height="1.7" y="0" fill="#dc2626" />
                <rect width="16" height="1.7" y="3.4" fill="#dc2626" />
                <rect width="16" height="1.7" y="6.8" fill="#dc2626" />
                <rect width="16" height="1.9" y="10.1" fill="#dc2626" />
                <rect width="7" height="6.8" x="0" y="0" fill="#1e3a8a" />
            </svg>
        ),
    },
    {
        optionid: 4,
        optionvalue: 'FR',
        text: 'France',
        flagSvg: (
            <svg width="18" height="13" viewBox="0 0 16 12" style={{ borderRadius: '2px', flexShrink: 0 }} aria-hidden="true">
                <rect width="5.34" height="12" x="0" fill="#1d4ed8" />
                <rect width="5.33" height="12" x="5.33" fill="#ffffff" />
                <rect width="5.34" height="12" x="10.66" fill="#dc2626" />
            </svg>
        ),
    },
    {
        optionid: 5,
        optionvalue: 'JP',
        text: 'Japan',
        flagSvg: (
            <svg
                width="18"
                height="13"
                viewBox="0 0 16 12"
                style={{ borderRadius: '2px', flexShrink: 0, boxShadow: 'inset 0 0 0 0.75px rgba(148,163,184,0.45)' }}
                aria-hidden="true"
            >
                <rect width="16" height="12" fill="#ffffff" />
                <circle cx="8" cy="6" r="3.1" fill="#dc2626" />
            </svg>
        ),
    },
];

const STOCK_SNAPSHOTS: Array<{ symbol: string; price: string }> = [
    { symbol: 'NVDA', price: '144.25' },
    { symbol: 'MSFT', price: '468.90' },
    { symbol: 'AAPL', price: '249.10' },
];

const ControlShowcaseCell = memo(
    ({
        spec,
        design,
        darkMode,
    }: {
        spec: ControlItemSpec;
        design: ControlDesignVariant;
        darkMode: boolean;
    }) => {
        const [isSimulating, setIsSimulating] = useState(false);
        const [userClickedMenu, setUserClickedMenu] = useState(false);
        const [tick, setTick] = useState(0);

        const [groupVal, setGroupVal] = useState<string>('edge');
        const [fobVal, setFobVal] = useState<string>('settings');
        const [textVal, setTextVal] = useState('name@enterprise.com');
        const [passVal, setPassVal] = useState('ZeroTrust#2026!');
        const [areaVal, setAreaVal] = useState(
            'Enforce strict xFormSchema validation & zero-trust BFF headers.'
        );
        const [numVal, setNumVal] = useState<number>(8);
        const [currVal, setCurrVal] = useState<string>('2450.00');
        const [cardVal, setCardVal] = useState<string>('4532 0151 1283 0366');
        const [stockIdx, setStockIdx] = useState<number>(0);
        const [stockPrice, setStockPrice] = useState<string>('144.25');
        const [sliderVal, setSliderVal] = useState<number>(65);
        const [toggleVal, setToggleVal] = useState<boolean>(true);
        const [condOpen, setCondOpen] = useState<boolean>(true);
        const [checkedVals, setCheckedVals] = useState<string[]>(['tls13', 'pkce']);
        const [radioVal, setRadioVal] = useState<string>('oauth');
        const [dropVal, setDropVal] = useState<string>('vercel-ai');
        const [selectVal, setSelectVal] = useState<string>('claude4');
        const [countryVal, setCountryVal] = useState<string>('CA');
        const [dateVal, setDateVal] = useState<Date>(new Date(2026, 11, 23));

        useEffect(() => {
            if (!isSimulating) {
                setUserClickedMenu(false);
                return;
            }
            if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
                return;
            }
            const isTypewriter = spec.kind === 'Input' || spec.kind === 'TextAreaInput' || spec.kind === 'PasswordInput';
            const timer = setInterval(() => setTick((t) => t + 1), isTypewriter ? 105 : 950);
            return () => clearInterval(timer);
        }, [isSimulating, spec.kind]);

        useEffect(() => {
            if (!isSimulating || tick === 0) return;
            switch (spec.kind) {
                case 'ButtonGroup':
                    setGroupVal(['edge', 'vpc', 'airgap'][tick % 3]);
                    break;
                case 'FloatingOptionsButton':
                    setFobVal(['settings', 'user', 'tools', 'share'][tick % 4]);
                    break;
                case 'Input': {
                    const sample = 'architect@mito-ui.dev';
                    setTextVal(sample.slice(0, (tick % sample.length) + 1));
                    break;
                }
                case 'PasswordInput': {
                    const secret = 'Vanguard#PKCE!2026';
                    setPassVal(secret.slice(0, (tick % secret.length) + 1));
                    break;
                }
                case 'TextAreaInput': {
                    const msg = 'Enforce strict xFormSchema validation & zero-trust BFF headers.';
                    setAreaVal(msg.slice(0, Math.min(msg.length, ((tick * 3) % (msg.length + 10)) + 8)));
                    break;
                }
                case 'NumberInput':
                    setNumVal([4, 8, 16, 32, 64][tick % 5]);
                    break;
                case 'CurrencyInput':
                    setCurrVal(['2450.00', '14800.00', '49900.00', '199.00'][tick % 4]);
                    break;
                case 'CreditCardInput':
                    setCardVal(
                        [
                            '4532 0151 1283 0366',
                            '3782 822463 10005',
                            '5425 2334 3010 9903',
                        ][tick % 3]
                    );
                    break;
                case 'StockInput': {
                    const nextIdx = tick % STOCK_SNAPSHOTS.length;
                    setStockIdx(nextIdx);
                    setStockPrice(STOCK_SNAPSHOTS[nextIdx].price);
                    break;
                }
                case 'SliderInput':
                    setSliderVal([30, 55, 80, 95, 45][tick % 5]);
                    break;
                case 'ToggleInput':
                    setToggleVal((v) => !v);
                    break;
                case 'ConditionalTrigger':
                    setCondOpen((v) => !v);
                    break;
                case 'CheckboxGroupInput':
                    setCheckedVals([['tls13'], ['tls13', 'pkce'], ['tls13', 'pkce', 'rbac']][tick % 3]);
                    break;
                case 'RadioGroupInput':
                    setRadioVal(['stdio', 'oauth', 'bearer'][tick % 3]);
                    break;
                case 'DropdownInput':
                    setDropVal(['vercel-ai', 'aws-bedrock', 'anthropic'][tick % 3]);
                    break;
                case 'SelectInput':
                    setSelectVal(['claude4', 'gpt4o', 'nova-pro'][tick % 3]);
                    break;
                case 'CountrySelectInput':
                    setCountryVal(['CA', 'NG', 'US', 'FR', 'JP'][tick % 5]);
                    break;
                case 'DatePickerInput':
                    setDateVal([new Date(2026, 11, 23), new Date(2027, 0, 15), new Date(2027, 1, 10)][tick % 3]);
                    break;
                default:
                    break;
            }
        }, [tick, isSimulating, spec.kind]);

        const resolvedInputBg =
            design === 'neumorphic'
                ? darkMode
                    ? '#1b2130'
                    : '#e0e5ec'
                : design === 'skeuomorphic'
                ? darkMode
                    ? '#121723'
                    : '#eef2f7'
                : darkMode
                ? '#1a2132'
                : '#ffffff';

        const resolvedInputText = darkMode ? '#f8fafc' : '#0f172a';
        const accentHex = darkMode ? '#818cf8' : '#4f46e5';
        const activeStock = STOCK_SNAPSHOTS[stockIdx];

        const inputThemeProps = {
            design,
            darkMode,
            backgroundColor: resolvedInputBg,
            darkBackgroundColor: resolvedInputBg,
            textColor: resolvedInputText,
            darkTextColor: resolvedInputText,
            activeColor: accentHex,
            width: 12,
        };

        const resolvedBtnPalette =
            design === 'outline'
                ? {
                      backgroundColor: darkMode ? '#e2e8f0' : '#1e293b',
                      darkBackgroundColor: '#e2e8f0',
                      textColor: darkMode ? '#f8fafc' : '#0f172a',
                      darkTextColor: '#f8fafc',
                      hoverColor: darkMode ? '#e2e8f0' : '#1e293b',
                      darkHoverColor: '#e2e8f0',
                      hoverTextColor: darkMode ? '#0f172a' : '#ffffff',
                      darkHoverTextColor: '#0f172a',
                  }
                : design === 'material'
                ? {
                      backgroundColor: darkMode ? '#6366f1' : '#4f46e5',
                      darkBackgroundColor: '#6366f1',
                      textColor: '#ffffff',
                      darkTextColor: '#ffffff',
                      hoverColor: '#4338ca',
                      darkHoverColor: '#4f46e5',
                  }
                : design === 'neumorphic'
                ? {
                      backgroundColor: darkMode ? '#1b2130' : '#e0e5ec',
                      darkBackgroundColor: '#1b2130',
                      textColor: darkMode ? '#f8fafc' : '#1e293b',
                      darkTextColor: '#f8fafc',
                  }
                : {
                      backgroundColor: darkMode ? '#252c3d' : '#ffffff',
                      darkBackgroundColor: '#252c3d',
                      textColor: darkMode ? '#f8fafc' : '#1e293b',
                      darkTextColor: '#f8fafc',
                  };

        const resolvedActionButtonProps =
            design === 'outline'
                ? {
                      backgroundColor: 'transparent',
                      darkBackgroundColor: 'transparent',
                      borderColor: darkMode ? '#e2e8f0' : '#1e293b',
                      textColor: '#0f172a',
                      darkTextColor: '#f8fafc',
                      hoverBackgroundColor: darkMode ? '#e2e8f0' : '#1e293b',
                      hoverTextColor: darkMode ? '#0f172a' : '#ffffff',
                  }
                : design === 'material'
                ? {
                      backgroundColor: '#4f46e5',
                      darkBackgroundColor: '#6366f1',
                      textColor: '#ffffff',
                      darkTextColor: '#ffffff',
                      hoverBackgroundColor: darkMode ? '#4f46e5' : '#4338ca',
                      hoverTextColor: '#ffffff',
                  }
                : design === 'neumorphic'
                ? {
                      backgroundColor: darkMode ? '#1b2130' : '#e0e5ec',
                      darkBackgroundColor: '#1b2130',
                      textColor: '#1e293b',
                      darkTextColor: '#f8fafc',
                      hoverTextColor: darkMode ? '#818cf8' : '#4f46e5',
                  }
                : {
                      backgroundColor: darkMode ? '#252c3d' : '#ffffff',
                      darkBackgroundColor: '#252c3d',
                      textColor: '#0f172a',
                      darkTextColor: '#f8fafc',
                      hoverTextColor: darkMode ? '#ffffff' : '#4f46e5',
                  };

        const resolvedPrimaryButtonProps =
            design === 'outline'
                ? {
                      backgroundColor: darkMode ? '#e2e8f0' : '#1e293b',
                      darkBackgroundColor: darkMode ? '#e2e8f0' : '#1e293b',
                      textColor: darkMode ? '#f8fafc' : '#0f172a',
                      darkTextColor: darkMode ? '#f8fafc' : '#0f172a',
                      hoverColor: darkMode ? '#e2e8f0' : '#1e293b',
                      darkHoverColor: darkMode ? '#e2e8f0' : '#1e293b',
                      hoverTextColor: darkMode ? '#0f172a' : '#ffffff',
                      darkHoverTextColor: darkMode ? '#0f172a' : '#ffffff',
                  }
                : design === 'material'
                ? {
                      backgroundColor: darkMode ? '#6366f1' : '#4f46e5',
                      darkBackgroundColor: darkMode ? '#6366f1' : '#4f46e5',
                      textColor: '#ffffff',
                      darkTextColor: '#ffffff',
                      hoverColor: darkMode ? '#4f46e5' : '#4338ca',
                      darkHoverColor: darkMode ? '#4f46e5' : '#4338ca',
                      hoverTextColor: '#ffffff',
                      darkHoverTextColor: '#ffffff',
                  }
                : design === 'neumorphic'
                ? {
                      backgroundColor: darkMode ? '#1b2130' : '#e0e5ec',
                      darkBackgroundColor: darkMode ? '#1b2130' : '#e0e5ec',
                      textColor: darkMode ? '#f8fafc' : '#1e293b',
                      darkTextColor: darkMode ? '#f8fafc' : '#1e293b',
                  }
                : {
                      backgroundColor: darkMode ? '#252c3d' : '#f8fafc',
                      darkBackgroundColor: darkMode ? '#252c3d' : '#f8fafc',
                      textColor: darkMode ? '#f8fafc' : '#0f172a',
                      darkTextColor: darkMode ? '#f8fafc' : '#0f172a',
                  };

        const renderControl = () => {
            switch (spec.kind) {
                case 'ActionButton':
                    return (
                        <div className="ctrl-action-btn-anchor">
                            <MitoActionButton
                                design={design}
                                darkMode={darkMode}
                                tactile={design !== 'neumorphic'}
                                {...resolvedActionButtonProps}
                                icon={isSimulating && tick % 2 === 1 ? <SparkleSvg /> : <BoltSvg />}
                                aria-label="Run AST Doctor"
                                onClick={() => setTick((t) => t + 1)}
                            />
                        </div>
                    );
                case 'Button': {
                    const labels = ['Commit Blueprint', 'Deploying Edge...', '✓ Deployed'];
                    return (
                        <div className="ctrl-btn-anchor">
                            <MitoButton
                                variant={design}
                                darkMode={darkMode}
                                {...resolvedPrimaryButtonProps}
                                onClick={() => setTick((t) => t + 1)}
                            >
                                {labels[isSimulating ? tick % 3 : 0]}
                            </MitoButton>
                        </div>
                    );
                }
                case 'ButtonGroup':
                    return (
                        <ButtonGroup.Root
                            alias="topologyGroup"
                            design={design}
                            darkMode={darkMode}
                            borderRadius="8px"
                            value={groupVal}
                            onChange={(val: unknown) => {
                                if (typeof val === 'string') setGroupVal(val);
                            }}
                            {...resolvedBtnPalette}
                        >
                            <ButtonGroup.Item value="edge">Edge</ButtonGroup.Item>
                            <ButtonGroup.Item value="vpc">VPC</ButtonGroup.Item>
                            <ButtonGroup.Item value="airgap">Air-Gap</ButtonGroup.Item>
                        </ButtonGroup.Root>
                    );
                case 'FloatingActionButton':
                    return (
                        <div className="ctrl-fab-anchor">
                            <MitoFAB
                                alias="quickScaffoldFab"
                                design={design}
                                variant={design}
                                darkMode={darkMode}
                                isDarkMode={darkMode}
                                offset={0}
                                {...resolvedBtnPalette}
                                icon={isSimulating && tick % 2 === 1 ? <SparkleSvg /> : <PlusSvg />}
                                aria-label="Quick Scaffold Action"
                                onClick={() => setTick((t) => t + 1)}
                            />
                        </div>
                    );
                case 'FloatingOptionsButton':
                    return (
                        <div className="ctrl-fab-anchor">
                            <FloatingOptionsButton.Root
                                alias="radialTools"
                                design={design}
                                darkMode={darkMode}
                                width={94}
                                height={94}
                                offset={0}
                                value={fobVal}
                                onChange={(val: unknown) => {
                                    if (typeof val === 'string') setFobVal(val);
                                }}
                                {...resolvedBtnPalette}
                            >
                                <FloatingOptionsButton.Item value="settings">
                                    <SettingsSvg />
                                </FloatingOptionsButton.Item>
                                <FloatingOptionsButton.Item value="user">
                                    <UserSvg />
                                </FloatingOptionsButton.Item>
                                <FloatingOptionsButton.Item value="tools">
                                    <ToolSvg />
                                </FloatingOptionsButton.Item>
                                <FloatingOptionsButton.Item value="share">
                                    <ShareSvg />
                                </FloatingOptionsButton.Item>
                            </FloatingOptionsButton.Root>
                        </div>
                    );
                case 'Input':
                    return (
                        <MitoInput
                            {...inputThemeProps}
                            alias="workEmail"
                            type="email"
                            inputLabel="Work Email"
                            placeholder="name@enterprise.com"
                            icon={<MailSvg />}
                            value={textVal}
                            onChange={(v: unknown) => typeof v === 'string' && setTextVal(v)}
                        />
                    );
                case 'PasswordInput':
                    return (
                        <MitoPasswordInput
                            {...inputThemeProps}
                            alias="accountPassword"
                            inputLabel="Account Password"
                            placeholder="••••••••••••"
                            value={passVal}
                            onChange={(v: unknown) => typeof v === 'string' && setPassVal(v)}
                        />
                    );
                case 'TextAreaInput':
                    return (
                        <MitoTextArea
                            {...inputThemeProps}
                            alias="guardrailPrompt"
                            inputLabel="System Guardrail"
                            rows={2}
                            wrap="soft"
                            value={areaVal}
                            onChange={(v: unknown) => typeof v === 'string' && setAreaVal(v)}
                        />
                    );
                case 'DatePickerInput':
                    return (
                        <MitoDatePicker
                            {...inputThemeProps}
                            alias="cutoverDate"
                            inputLabel="Release Cutover"
                            mode="date"
                            value={dateVal}
                            onChange={(d: unknown) => d instanceof Date && setDateVal(d)}
                        />
                    );
                case 'FileInput':
                    return (
                        <MitoFileInput
                            {...inputThemeProps}
                            alias="xformArtifact"
                            inputLabel={isSimulating && tick % 2 === 1 ? 'Staged: schema.json' : 'Attach Schema'}
                            accept=".json,.ts,.pdf"
                        />
                    );
                case 'NumberInput':
                    return (
                        <MitoNumberInput
                            {...inputThemeProps}
                            alias="workerSlots"
                            inputLabel="Worker Concurrency"
                            min={1}
                            max={64}
                            step={1}
                            value={numVal}
                            onChange={(v: unknown) => typeof v === 'number' && setNumVal(v)}
                        />
                    );
                case 'CurrencyInput':
                    return (
                        <MitoCurrencyInput
                            {...inputThemeProps}
                            alias="computeBudget"
                            inputLabel="Monthly Quota"
                            currency="USD"
                            defaultCurrency="USD"
                            value={currVal}
                            onChange={(v: unknown) =>
                                (typeof v === 'string' || typeof v === 'number') && setCurrVal(String(v))
                            }
                        />
                    );
                case 'CreditCardInput':
                    return (
                        <MitoCreditCardInput
                            {...inputThemeProps}
                            alias="corporateCard"
                            inputLabel="Settlement Card"
                            value={cardVal}
                            onChange={(v: unknown) => typeof v === 'string' && setCardVal(v)}
                        />
                    );
                case 'StockInput':
                    return (
                        <MitoStockInput
                            {...inputThemeProps}
                            alias="marketTicker"
                            inputLabel={`Equity (${activeStock.symbol})`}
                            symbol={activeStock.symbol}
                            defaultStock={activeStock.symbol}
                            value={stockPrice}
                            onChange={(v: unknown) =>
                                (typeof v === 'string' || typeof v === 'number') && setStockPrice(String(v))
                            }
                        />
                    );
                case 'SliderInput':
                    return (
                        <MitoSliderInput
                            {...inputThemeProps}
                            alias="ragThreshold"
                            inputLabel={`RAG Recall (${sliderVal}%)`}
                            min={0}
                            max={100}
                            step={5}
                            value={sliderVal}
                            onChange={(v: unknown) => typeof v === 'number' && setSliderVal(v)}
                        />
                    );
                case 'ToggleInput':
                    return (
                        <MitoToggleInput
                            {...inputThemeProps}
                            alias="strictAstGate"
                            inputLabel={toggleVal ? 'Strict AST Gate: ON' : 'Strict AST Gate: OFF'}
                            checked={toggleVal}
                            value={toggleVal}
                            onChange={(v: unknown) => setToggleVal(typeof v === 'boolean' ? v : !toggleVal)}
                        />
                    );
                case 'ConditionalTrigger':
                    return (
                        <MitoConditionalTrigger
                            {...inputThemeProps}
                            alias="hitlGate"
                            inputLabel="Require HITL Gate?"
                            triggerValue={true}
                            checked={condOpen}
                            value={condOpen}
                            onChange={(v: unknown) => setCondOpen(typeof v === 'boolean' ? v : !condOpen)}
                        >
                            <div
                                style={{
                                    gridColumn: '1 / -1',
                                    width: '100%',
                                    boxSizing: 'border-box',
                                    padding: '7px 11px',
                                    borderRadius: '8px',
                                    fontSize: '0.78rem',
                                    background: darkMode
                                        ? 'rgba(129, 140, 248, 0.18)'
                                        : 'rgba(79, 70, 229, 0.12)',
                                    color: resolvedInputText,
                                }}
                            >
                                Escalation Pod: <strong>SecOps-L2</strong>
                            </div>
                        </MitoConditionalTrigger>
                    );
                case 'CheckboxGroupInput':
                    return (
                        <MitoCheckboxGroup
                            {...inputThemeProps}
                            alias="securityScopes"
                            inputLabel="Zero-Trust Scopes"
                            options={SCOPE_OPTIONS}
                            inputOptions={SCOPE_OPTIONS}
                            value={checkedVals}
                            onChange={(next: unknown) => Array.isArray(next) && setCheckedVals(next as string[])}
                        />
                    );
                case 'RadioGroupInput':
                    return (
                        <MitoRadioGroup
                            {...inputThemeProps}
                            alias="mcpTransport"
                            inputLabel="MCP Transport"
                            options={TRANSPORT_OPTIONS}
                            inputOptions={TRANSPORT_OPTIONS}
                            value={radioVal}
                            onChange={(v: unknown) => typeof v === 'string' && setRadioVal(v)}
                        />
                    );
                case 'DropdownInput':
                    return (
                        <MitoDropdownInput
                            {...inputThemeProps}
                            alias="streamingAdapter"
                            inputLabel="Streaming Adapter"
                            placeholder="Select adapter..."
                            options={ADAPTER_OPTIONS}
                            inputOptions={ADAPTER_OPTIONS}
                            value={dropVal}
                            onChange={(v: unknown) => typeof v === 'string' && setDropVal(v)}
                        />
                    );
                case 'SelectInput':
                    return (
                        <MitoSelectInput
                            {...inputThemeProps}
                            alias="foundationModel"
                            inputLabel="Inference Model"
                            placeholder="Select model..."
                            options={MODEL_SELECT_OPTIONS}
                            value={selectVal}
                            onChange={(v: unknown) => typeof v === 'string' && setSelectVal(v)}
                        />
                    );
                case 'CountrySelectInput':
                    return (
                        <MitoCountrySelect
                            {...inputThemeProps}
                            alias="dataResidency"
                            inputLabel="Data Residency"
                            enableSearch={true}
                            value={countryVal}
                            onChange={(v: unknown) => typeof v === 'string' && setCountryVal(v)}
                        />
                    );
            }
        };

        const dropdownPreviewItems: DropdownPreviewOption[] | null =
            spec.kind === 'SelectInput'
                ? MODEL_SELECT_OPTIONS
                : spec.kind === 'DropdownInput'
                ? ADAPTER_OPTIONS
                : spec.kind === 'CountrySelectInput'
                ? COUNTRY_PREVIEW_OPTIONS
                : null;

        const activeDropdownVal =
            spec.kind === 'SelectInput'
                ? selectVal
                : spec.kind === 'DropdownInput'
                ? dropVal
                : countryVal;

        const stageVariantClass =
            design === 'neumorphic'
                ? 'stage-neumorphic'
                : design === 'skeuomorphic'
                ? 'stage-skeuomorphic'
                : '';
        const resetKey = `${spec.kind}-${design}-${darkMode ? 'dark' : 'light'}`;

        return (
            <div
                className={`ctrl-neu-card ${isSimulating ? 'is-simulating' : ''}`}
                tabIndex={0}
                onMouseEnter={() => setIsSimulating(true)}
                onMouseLeave={() => setIsSimulating(false)}
                onFocus={() => setIsSimulating(true)}
                onBlur={(e) => {
                    if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
                        setIsSimulating(false);
                    }
                }}
                onPointerDown={() => {
                    if (dropdownPreviewItems) setUserClickedMenu(true);
                }}
            >
                <div className="ctrl-card-top">
                    <h3 className="ctrl-comp-name">&lt;{spec.kind} /&gt;</h3>
                    <span className={`ctrl-sim-badge ${isSimulating ? 'live' : ''}`}>
                        {isSimulating ? '● Live' : design}
                    </span>
                </div>
                <p className="ctrl-comp-desc">{spec.desc}</p>
                <div
                    className={`ctrl-stage-well ${stageVariantClass} ${
                        spec.centered ? 'center-stage' : ''
                    }`.trim()}
                >
                    <div key={resetKey} className="ctrl-mount-scope">
                        <ControlCellBoundary label={spec.kind} resetKey={resetKey}>
                            {renderControl()}
                        </ControlCellBoundary>
                    </div>

                    {isSimulating && !userClickedMenu && dropdownPreviewItems && (
                        spec.kind === 'CountrySelectInput' ? (
                            <div
                                className={`ctrl-sim-country-popover ${darkMode ? 'is-dark' : ''}`}
                                aria-hidden="true"
                                style={
                                    {
                                        '--country-pop-bg': darkMode ? '#1e2436' : '#ffffff',
                                        '--country-pop-border': darkMode ? '#4b5563' : '#d1d5db',
                                        '--country-pop-text': resolvedInputText,
                                        '--country-pop-placeholder': darkMode ? '#6b7280' : '#9ca3af',
                                        '--country-pop-active': accentHex,
                                    } as React.CSSProperties
                                }
                            >
                                <div className="ctrl-sim-country-search">
                                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                                        <circle cx="11" cy="11" r="8" />
                                        <path d="m21 21-4.3-4.3" />
                                    </svg>
                                    <div className="ctrl-sim-country-search-box">Search countries...</div>
                                </div>
                                <div className="ctrl-sim-country-list">
                                    {dropdownPreviewItems.map((opt) => {
                                        const isSelected = String(opt.optionvalue) === activeDropdownVal;
                                        return (
                                            <div
                                                key={opt.optionid}
                                                className={`ctrl-sim-country-item ${isSelected ? 'selected' : ''}`}
                                            >
                                                {opt.flagSvg}
                                                <span>{opt.text}</span>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        ) : (
                            <div className="ctrl-sim-dropdown-tray" aria-hidden="true">
                                {dropdownPreviewItems.map((opt) => (
                                    <div
                                        key={opt.optionid}
                                        className={`ctrl-sim-dropdown-item ${
                                            String(opt.optionvalue) === activeDropdownVal ? 'active' : ''
                                        }`}
                                    >
                                        <span>{opt.text}</span>
                                        {opt.tag && <span className="ctrl-opt-tag">{opt.tag}</span>}
                                    </div>
                                ))}
                            </div>
                        )
                    )}
                </div>
            </div>
        );
    }
);
ControlShowcaseCell.displayName = 'ControlShowcaseCell';

/* -------------------------------------------------------------------------- */
/* VECTORSIGMA CLASS ORCHESTRATOR & PERFORMANT TABLET BROWSER                 */
/* -------------------------------------------------------------------------- */

const IPadVectorSigmaCanvas = memo(
    ({
        useCase,
        design,
        displayMode,
        onDispatched,
    }: {
        useCase: VectorSigmaUseCaseConfig;
        design: ControlDesignVariant;
        displayMode: VectorSigmaDisplayMode;
        onDispatched: (msg: string) => void;
    }) => {
        const builder = useMemo(
            () => new VectorSigma(useCase.schema as unknown as ConstructorParameters<typeof VectorSigma>[0]),
            [useCase.schema]
        );

        const isFlatVariant = design === 'material' || design === 'outline';
        const resetKey = `${useCase.id}-${design}-${displayMode}`;

        return (
            <GlobalUIProvider themeColors={{ light: useCase.brandColor, dark: useCase.brandColor }}>
                <div className={`ipad-form-surface ${design === 'neumorphic' ? 'is-neumorphic-canvas' : ''}`.trim()}>
                    <ControlCellBoundary key={resetKey} label="VectorSigma" resetKey={resetKey}>
                        {builder.transform({
                            displayMode,
                            design,
                            readOnlyMode: false,
                            brandColor: useCase.brandColor,
                            logoPosition: useCase.schema.logoPosition,
                            ...(isFlatVariant
                                ? {
                                      stepButtonColor: useCase.brandColor,
                                      stepButtonTextColor: '#ffffff',
                                      submitButtonColor: useCase.brandColor,
                                      submitButtonTextColor: '#ffffff',
                                  }
                                : {}),
                            onSubmit: async (_values, actions, instance) => {
                                const elapsed = instance?.timeCreated
                                    ? (((instance.timeSubmitted ?? Date.now()) - instance.timeCreated) / 1000).toFixed(1)
                                    : '1.1';
                                onDispatched(
                                    `✓ Dispatched ${useCase.shortLabel} payload (${useCase.protocolBadge}) in ${elapsed}s`
                                );
                                actions?.setSubmitting?.(false);
                                actions?.resetForm?.();
                            },
                        })}
                    </ControlCellBoundary>
                </div>
            </GlobalUIProvider>
        );
    }
);
IPadVectorSigmaCanvas.displayName = 'IPadVectorSigmaCanvas';

const TABLET_BROWSER_SITES: Record<
    Exclude<TabletAppId, 'vectorsigma'>,
    {
        domain: string;
        url: string;
        badge: string;
        title: string;
        subtitle: string;
        gradient: string;
        metrics: Array<[string, string]>;
    }
> = {
    netflix: {
        domain: 'netflix.com',
        url: 'https://www.netflix.com',
        badge: 'NETFLIX • 4K HDR STREAMING',
        title: 'Unlimited Movies, Autonomous Sci-Fi & Originals.',
        subtitle:
            'Adaptive bitrate edge playback, personalized discovery rails, and low-latency multi-device profile continuity.',
        gradient: 'linear-gradient(135deg, #991b1b 0%, #111827 78%)',
        metrics: [
            ['Edge Codec', 'AV1 • Dolby Vision'],
            ['Global CDN', 'Open Connect PoPs'],
            ['Playback Start', '< 180ms P95'],
        ],
    },
    butterflymx: {
        domain: 'butterflymx.com',
        url: 'https://butterflymx.com',
        badge: 'BUTTERFLYMX • SMART ACCESS',
        title: 'Cloud-Connected Video Intercoms & Keyless Entry.',
        subtitle:
            'Manage visitor PINs, elevator access controls, and WebRTC lobby video verification from any tablet or mobile device.',
        gradient: 'linear-gradient(135deg, #0284c7 0%, #0f172a 80%)',
        metrics: [
            ['Access Mode', 'WebRTC Video + QR Pass'],
            ['Audit Trail', 'Encrypted Cloud Log'],
            ['Properties', '15,000+ Buildings'],
        ],
    },
    wealthsimple: {
        domain: 'wealthsimple.com',
        url: 'https://www.wealthsimple.com',
        badge: 'WEALTHSIMPLE • FINTECH SUITE',
        title: 'Automated Investing, Cash Yield & Fractional Equities.',
        subtitle:
            'Tax-loss harvesting, instant CAD/USD settlement, and real-time portfolio rebalancing engineered for modern investors.',
        gradient: 'linear-gradient(135deg, #334155 0%, #090d16 80%)',
        metrics: [
            ['Managed Portfolio', 'Auto-Rebalanced ETFs'],
            ['Settlement', 'Real-Time Fractional'],
            ['Security', 'CIPF & CDIC Protected'],
        ],
    },
    aircanada: {
        domain: 'aircanada.com',
        url: 'https://www.aircanada.com',
        badge: 'AIR CANADA • AEROPLAN FLIGHT DECK',
        title: 'Global Flight Booking, Live Gate Telemetry & Aeroplan.',
        subtitle:
            'Search international itineraries, manage digital boarding passes, and track real-time fleet departures across 190+ destinations.',
        gradient: 'linear-gradient(135deg, #be123c 0%, #0f172a 80%)',
        metrics: [
            ['Hub Network', 'YYZ • YVR • YUL'],
            ['Cabin Connectivity', 'High-Speed Gate-to-Gate'],
            ['Loyalty Sync', 'Aeroplan Star Alliance'],
        ],
    },
};

const IPadTabletBrowser = ({
    appId,
    onBackToVectorSigma,
}: {
    appId: Exclude<TabletAppId, 'vectorsigma'>;
    onBackToVectorSigma: () => void;
}) => {
    const site = TABLET_BROWSER_SITES[appId];
    return (
        <div className="tablet-browser-shell">
            <div className="tablet-browser-chrome">
                <div className="tb-nav-btns">
                    <button type="button" onClick={onBackToVectorSigma} title="Switch to VectorSigma">
                        VΣ
                    </button>
                </div>
                <div className="tb-url-pill">
                    <i className="fa-solid fa-lock" aria-hidden="true" />
                    <span>{site.domain}</span>
                </div>
                <a href={site.url} target="_blank" rel="noopener noreferrer" className="tb-ext-link">
                    Open Site ↗
                </a>
            </div>

            <div className="tablet-browser-viewport">
                <div className="tb-hero-card" style={{ background: site.gradient }}>
                    <span className="tb-badge">{site.badge}</span>
                    <h3>{site.title}</h3>
                    <p>{site.subtitle}</p>
                </div>

                <div className="tb-metrics-grid">
                    {site.metrics.map(([label, val]) => (
                        <div key={label} className="tb-metric-tile">
                            <span>{label}</span>
                            <strong>{val}</strong>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

/* -------------------------------------------------------------------------- */
/* MAIN CONTROLSCOMPONENTS PAGE                                               */
/* -------------------------------------------------------------------------- */

const ControlsComponents = ({ darkMode }: { darkMode?: boolean }) => {
    const navigate = useNavigate();
    const [bodyDark, setBodyDark] = useState<boolean>(() =>
        typeof document !== 'undefined' ? !document.body.classList.contains('light-mode') : true
    );
    const [designVariant, setDesignVariant] = useState<ControlDesignVariant>('skeuomorphic');

    const [activeUseCaseId, setActiveUseCaseId] = useState<VectorSigmaUseCaseId>('n8n');
    const [vsDisplayMode, setVsDisplayMode] = useState<VectorSigmaDisplayMode>('codex');
    const [studioViewMode, setStudioViewMode] = useState<StudioViewMode>('render');
    const [activeTabletApp, setActiveTabletApp] = useState<TabletAppId | null>(null);
    const [isAwake, setIsAwake] = useState(false);
    const [isUnlocked, setIsUnlocked] = useState(false);
    const [currentTime, setCurrentTime] = useState('');
    const [currentDate, setCurrentDate] = useState('');
    const [dispatchToast, setDispatchToast] = useState<string | null>(null);
    const [copiedId, setCopiedId] = useState<string | null>(null);

    useEffect(() => {
        loadSyntaxHighlighter();
    }, []);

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

    useEffect(() => {
        const updateClock = () => {
            const now = new Date();
            const hrs = now.getHours() % 12 || 12;
            const mins = now.getMinutes().toString().padStart(2, '0');
            setCurrentTime(`${hrs}:${mins}`);
            setCurrentDate(now.toLocaleDateString([], { weekday: 'long', month: 'long', day: 'numeric' }));
        };
        updateClock();
        const interval = setInterval(updateClock, 15000);
        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        const timer = setTimeout(() => setIsAwake(true), 700);
        return () => clearTimeout(timer);
    }, []);

    const isDarkMode = darkMode !== undefined ? darkMode : bodyDark;
    const activeUseCase =
        VECTOR_SIGMA_USE_CASES.find((u) => u.id === activeUseCaseId) || VECTOR_SIGMA_USE_CASES[2];

    const formattedSchemaJson = useMemo(
        () => JSON.stringify(activeUseCase.schema, null, 2),
        [activeUseCase.schema]
    );

    const activeCodeSnippet = useMemo(
        () =>
            activeUseCase.codeSnippet.replace(
                "displayMode: 'codex'",
                `displayMode: '${vsDisplayMode}'`
            ),
        [activeUseCase.codeSnippet, vsDisplayMode]
    );

    const handleSelectUseCase = useCallback((id: VectorSigmaUseCaseId) => {
        setActiveUseCaseId(id);
        setDispatchToast(null);
        setIsAwake(true);
        setIsUnlocked(true);
        setActiveTabletApp('vectorsigma');
    }, []);

    const handleSelectDisplayMode = useCallback((mode: VectorSigmaDisplayMode) => {
        setVsDisplayMode(mode);
        setStudioViewMode('render');
        setIsAwake(true);
        setIsUnlocked(true);
        setActiveTabletApp('vectorsigma');
    }, []);

    const handleDispatchedToast = useCallback((msg: string) => {
        setDispatchToast(msg);
    }, []);

    const launchDockApp = useCallback((app: TabletAppId) => {
        setDispatchToast(null);
        setActiveTabletApp(app);
    }, []);

    const handlePowerClick = () => {
        if (isAwake) {
            setIsAwake(false);
            setIsUnlocked(false);
            setActiveTabletApp(null);
        } else {
            setIsAwake(true);
        }
    };

    const handleCopy = useCallback((text: string, id: string) => {
        navigator.clipboard?.writeText(text);
        setCopiedId(id);
        setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 1800);
    }, []);

    const isAppOpen = activeTabletApp !== null;
    const isBrowserDark = activeTabletApp !== null && activeTabletApp !== 'vectorsigma';
    const isInspectorFlipped = studioViewMode !== 'render';
    const inspectorContent =
        studioViewMode === 'schema' ? formattedSchemaJson : activeCodeSnippet;
    const inspectorFilename =
        studioViewMode === 'schema'
            ? `${activeUseCase.shortLabel.replace(/\s+/g, '')}.xform.json`
            : `VectorSigma_${activeUseCase.shortLabel.replace(/\s+/g, '')}.tsx`;

    return (
        <GlobalUIProvider themeColors={{ light: '#4f46e5', dark: '#818cf8' }}>
            <main className="maison-enterprise-layout controls-page-wrapper">
                <style dangerouslySetInnerHTML={{ __html: SCOPED_ACTION_AND_BUTTON_POLISH }} />

                <div className="maison-bg-canvas">
                    <div className="ambient-orb orb-1"></div>
                    <div className="ambient-orb orb-2"></div>
                    <div className="ambient-orb orb-3"></div>
                    <div className="sliding-perspective-grid"></div>
                    <div className="noise-overlay"></div>
                </div>

                <div className="content-layer controls-page-container">
                    <section className="controls-hero-section">
                        <h1 className="display-heading" style={{ marginTop: '24px' }}>
                            Deterministic UI Controls<br />
                            <span className="text-muted">&amp; VectorSigma xForms</span>
                        </h1>
                        <p className="controls-lead-text">
                            22 strongly typed, Formik-compatible interface controls and the{' '}
                            <strong>VectorSigma</strong> dynamic form engine from{' '}
                            <code>@emeraldemperaur/mito-ui</code>—engineered across Skeuomorphic,
                            Neumorphic, Material, and Outline variants for high-integrity enterprise
                            and agentic workflows.
                        </p>

                        <div className="ctrl-pill-row" aria-label="Control suite highlights">
                            <span className="ctrl-meta-pill">
                                <i className="fa-solid fa-sliders"></i> 22 Typed Control Primitives
                            </span>
                            <span className="ctrl-meta-pill">
                                <i className="fa-solid fa-swatchbook"></i> 4 Surface Variants
                            </span>
                            <span className="ctrl-meta-pill">
                                <i className="fa-solid fa-network-wired"></i> VectorSigma Codex Engine
                            </span>
                            <span className="ctrl-meta-pill">
                                <i className="fa-solid fa-shield-halved"></i> Zero-Config Validation
                            </span>
                        </div>
                    </section>

                    <section className="controls-feature-grid">
                        <div className="ctrl-arch-card wide-card highlight-card">
                            <div className="card-icon">
                                <i className="fa-solid fa-network-wired"></i>
                            </div>
                            <div>
                                <h3>VectorSigma: Dynamic Form Engine</h3>
                                <p>
                                    Instantiate <code>new VectorSigma(schema).transform(&#123;...&#125;)</code>{' '}
                                    from <code>@emeraldemperaur/mito-ui</code> to compile multi-section
                                    enterprise wizards from declarative <code>XFormType</code> schemas or
                                    fluent builder chains with built-in Yup validation and completion telemetry.
                                </p>
                            </div>
                        </div>

                        <div className="ctrl-arch-card">
                            <div className="card-icon">
                                <i className="fa-solid fa-compass"></i>
                            </div>
                            <h3>Luminance-Calibrated Variants</h3>
                            <p>
                                Every button, radial dock, selector, and input calibrates surface contrast
                                and shadow depth across <code>skeuomorphic</code>, <code>neumorphic</code>,{' '}
                                <code>material</code>, and <code>outline</code> designs with full{' '}
                                <code>darkMode</code> parity.
                            </p>
                        </div>

                        <div className="ctrl-arch-card">
                            <div className="card-icon">
                                <i className="fa-solid fa-code-branch"></i>
                            </div>
                            <h3>Hybrid Formik &amp; Standalone State</h3>
                            <p>
                                Bind fields automatically to nested state trees via <code>alias</code> and{' '}
                                <code>formikContext</code>, enrich menus with typed <code>inputOptions</code>{' '}
                                (<code>tag</code>, <code>score</code>, <code>note</code>), or drive controls
                                standalone via typed <code>value</code> and <code>onChange</code> handlers.
                            </p>
                        </div>
                    </section>
                </div>

                <div className="content-layer" style={{ padding: '0 16px' }}>
                    <div className="ctrl-ribbon-bar">
                        <div className="ctrl-cat-jumps" role="navigation" aria-label="Control categories">
                            {CONTROL_CATEGORIES.map((cat) => (
                                <button
                                    key={cat.id}
                                    type="button"
                                    className="ctrl-jump-chip"
                                    onClick={() =>
                                        document
                                            .getElementById(cat.id)
                                            ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                                    }
                                >
                                    <i className={cat.icon} aria-hidden="true" />
                                    <span>{cat.title.split('&')[0].trim()}</span>
                                </button>
                            ))}
                        </div>

                        <div className="ctrl-variant-switcher" role="tablist" aria-label="Select control design variant">
                            {(['skeuomorphic', 'neumorphic', 'material', 'outline'] as ControlDesignVariant[]).map(
                                (v) => (
                                    <button
                                        key={v}
                                        type="button"
                                        role="tab"
                                        aria-selected={designVariant === v}
                                        className={`ctrl-variant-btn ${designVariant === v ? 'active' : ''}`}
                                        onClick={() => setDesignVariant(v)}
                                    >
                                        {v}
                                    </button>
                                )
                            )}
                        </div>
                    </div>
                </div>

                <div className="content-layer ctrl-bands-stack">
                    <BubbleWaveSeparator fromVar="--ctrl-band-base" toVar="--ctrl-band-alt" />

                    {CONTROL_CATEGORIES.map((category, idx) => {
                        const isAlt = idx % 2 === 0;
                        const currentVar = isAlt ? '--ctrl-band-alt' : '--ctrl-band-base';
                        const nextVar = isAlt ? '--ctrl-band-base' : '--ctrl-band-alt';

                        return (
                            <React.Fragment key={category.id}>
                                <section
                                    id={category.id}
                                    className={`ctrl-category-band ${isAlt ? 'theme-alt' : 'theme-base'}`}
                                >
                                    <div className="ctrl-band-inner">
                                        <div className="ctrl-band-header">
                                            <span className="ctrl-eyebrow">{category.eyebrow}</span>
                                            <h2>{category.title}</h2>
                                            <p>{category.description}</p>
                                        </div>

                                        <div className="ctrl-showcase-grid">
                                            {category.items.map((item) => (
                                                <ControlShowcaseCell
                                                    key={item.kind}
                                                    spec={item}
                                                    design={designVariant}
                                                    darkMode={isDarkMode}
                                                />
                                            ))}
                                        </div>
                                    </div>
                                </section>

                                {idx < CONTROL_CATEGORIES.length - 1 && (
                                    <BubbleWaveSeparator fromVar={currentVar} toVar={nextVar} flip={idx % 2 === 1} />
                                )}
                            </React.Fragment>
                        );
                    })}
                </div>

                <section id="vectorsigma-engine" className="content-layer vs-section-container">
                    <div className="vs-overview-split">
                        <div>
                            <span className="ctrl-eyebrow">05 / Flagship Form Engine</span>
                            <h2 className="display-heading" style={{ fontSize: '2.5rem', marginBottom: '16px' }}>
                                VectorSigma<br />
                                <span className="text-muted">Integration Studio</span>
                            </h2>
                            <p style={{ color: 'var(--ctrl-text)', fontSize: '1.05rem', lineHeight: 1.65, margin: 0, textAlign: 'justify'}}>
                                Switch across six production domain integrations below to re-hydrate{' '}
                                <code>VectorSigma</code> inside the <code>{vsDisplayMode}</code> tablet
                                canvas, or inspect the active TypeScript implementation and raw{' '}
                                <code>XFormType</code> JSON schema. Unlock the tablet to launch{' '}
                                <strong>Mito VΣ</strong> from the dock.
                            </p>
                        </div>

                        <div className="vs-cli-card">
                            <span className="ctrl-eyebrow" style={{ marginBottom: 0 }}>
                                Mito Pro CLI • VectorSigma Generator ({activeUseCase.shortLabel})
                            </span>
                            <div className="vs-code-box">
                                <button
                                    type="button"
                                    className="vs-copy-btn"
                                    onClick={() => handleCopy(activeUseCase.cliCommand, 'vs-cli')}
                                    title="Copy CLI command"
                                    aria-label="Copy VectorSigma CLI command"
                                >
                                    {copiedId === 'vs-cli' ? (
                                        <i className="fa-solid fa-check" style={{ color: '#27c93f' }} />
                                    ) : (
                                        <i className="fa-regular fa-copy" />
                                    )}
                                </button>
                                <code>{`${activeUseCase.cliCommand}\n\n# Audit VectorSigma prop & variant contracts in CI\nnpx @emeraldemperaur/mito-ui doctor src --strict`}</code>
                            </div>
                        </div>
                    </div>

                    <div className="vs-usecase-bar" role="tablist" aria-label="VectorSigma integration use cases">
                        {VECTOR_SIGMA_USE_CASES.map((uc) => (
                            <button
                                key={uc.id}
                                type="button"
                                role="tab"
                                aria-selected={activeUseCaseId === uc.id}
                                className={`vs-usecase-tab ${activeUseCaseId === uc.id ? 'active' : ''}`}
                                onClick={() => handleSelectUseCase(uc.id)}
                            >
                                <div className="vs-tab-top">
                                    <img src={uc.id === 'uav-robotics' ? getUavLogoUri(isDarkMode) : uc.logoImg}
                                     alt={`${uc.label} icon`} className="vs-tab-logo" />
                                    <span className="vs-tab-proto">{uc.protocolBadge}</span>
                                </div>
                                <span className="vs-tab-title">{uc.label}</span>
                            </button>
                        ))}
                    </div>

                    <div className="vs-active-meta-strip">
                        <p>
                            <strong style={{ color: 'var(--ctrl-heading)' }}>{activeUseCase.label}:</strong>{' '}
                            {activeUseCase.summary}
                        </p>

                        <div className="vs-render-toggle" role="tablist" aria-label="Render, TSX Code, or Schema view">
                            <button
                                type="button"
                                className={studioViewMode === 'render' ? 'active' : ''}
                                onClick={() => setStudioViewMode('render')}
                            >
                                <i className="fa-solid fa-tablet-screen-button" />
                                &nbsp; Render
                            </button>
                            <button
                                type="button"
                                className={studioViewMode === 'code' ? 'active' : ''}
                                onClick={() => setStudioViewMode('code')}
                            >
                                <i className="fa-solid fa-code" />
                                &nbsp; TSX Code
                            </button>
                            <button
                                type="button"
                                className={studioViewMode === 'schema' ? 'active' : ''}
                                onClick={() => setStudioViewMode('schema')}
                            >
                                <i className="fa-solid fa-diagram-project" />
                                &nbsp; Schema
                            </button>
                        </div>
                    </div>

                    <div className="vs-displaymode-bar" role="group" aria-label="VectorSigma display mode">
                        <span className="vs-dm-label">Display Mode</span>
                        <div className="vs-dm-tabs" role="tablist">
                            {VS_DISPLAY_MODES.map((mode) => (
                                <button
                                    key={mode}
                                    type="button"
                                    role="tab"
                                    aria-selected={vsDisplayMode === mode}
                                    className={`vs-dm-btn ${vsDisplayMode === mode ? 'active' : ''}`}
                                    onClick={() => handleSelectDisplayMode(mode)}
                                >
                                    {mode}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="vs-flip-container">
                        <div className={`vs-flipper ${isInspectorFlipped ? 'show-code' : ''}`}>
                            <div className="vs-face-front">
                                <div className="ipad-body">
                                    <div className="btn-power" onClick={handlePowerClick} title="Toggle Sleep / Wake" />
                                    <div className="btn-vol-up" />
                                    <div className="btn-vol-down" />

                                    <div className="ipad-bezel">
                                        <div
                                            className={`ipad-screen ${isAppOpen ? 'app-open' : ''} ${
                                                isBrowserDark ? 'browser-dark' : ''
                                            }`}
                                        >
                                            <div
                                                className={`ipad-wallpaper ${isAwake ? 'awake' : ''} ${
                                                    isAppOpen || !isUnlocked ? 'blurred' : ''
                                                }`}
                                                style={{ backgroundImage: `url(${coteDeAzurWallpaper})` }}
                                            />

                                            {isAwake && (
                                                <div className="ipad-status-bar">
                                                    <span>{currentTime}&nbsp;&nbsp;MitoUI</span>
                                                    <span>
                                                        <i className="fa-solid fa-wifi" /> &nbsp;100%{' '}
                                                        <i className="fa-solid fa-battery-full" />
                                                    </span>
                                                </div>
                                            )}

                                            {isAwake && (
                                                <div
                                                    className={`lock-screen ${isUnlocked ? 'unlocked' : ''}`}
                                                    onClick={() => setIsUnlocked(true)}
                                                >
                                                    <i className="fa-solid fa-lock lock-glyph" aria-hidden="true" />
                                                    <div className="lock-time">{currentTime}</div>
                                                    <div className="lock-date">{currentDate}</div>
                                                    <div className="swipe-hint">Click to unlock MitoUI</div>
                                                </div>
                                            )}

                                            {isAwake && (
                                                <div className={`dock-wrapper ${!isUnlocked || isAppOpen ? 'hidden' : ''}`}>
                                                    <button
                                                        type="button"
                                                        className="dock-icon dock-icon-mito"
                                                        onClick={() => launchDockApp('vectorsigma')}
                                                        title="Launch VectorSigma VΣ"
                                                        aria-label="Launch VectorSigma"
                                                    >
                                                        <BlobLogo width="28px" height="28px" color="#ffffff" />
                                                    </button>
                                                    <button
                                                        type="button"
                                                        className="dock-icon"
                                                        style={{ backgroundImage: `url(${netflixIcon})` }}
                                                        onClick={() => launchDockApp('netflix')}
                                                        title="Open Netflix in Tablet Browser"
                                                        aria-label="Open Netflix"
                                                    />
                                                    <button
                                                        type="button"
                                                        className="dock-icon"
                                                        style={{ backgroundImage: `url(${butterflyMXIcon})` }}
                                                        onClick={() => launchDockApp('butterflymx')}
                                                        title="Open ButterflyMX in Tablet Browser"
                                                        aria-label="Open ButterflyMX"
                                                    />
                                                    <button
                                                        type="button"
                                                        className="dock-icon"
                                                        style={{ backgroundImage: `url(${wealthsimpleIcon})` }}
                                                        onClick={() => launchDockApp('wealthsimple')}
                                                        title="Open Wealthsimple in Tablet Browser"
                                                        aria-label="Open Wealthsimple"
                                                    />
                                                    <button
                                                        type="button"
                                                        className="dock-icon"
                                                        style={{ backgroundImage: `url(${aircanadaIcon})` }}
                                                        onClick={() => launchDockApp('aircanada')}
                                                        title="Open Air Canada in Tablet Browser"
                                                        aria-label="Open Air Canada"
                                                    />
                                                </div>
                                            )}

                                            <div className={`ipad-app-layer ${isAppOpen ? 'open' : ''}`}>
                                                {activeTabletApp === 'vectorsigma' ? (
                                                    <div className="ipad-app-scroll">
                                                        <div
                                                            className="ipad-app-banner"
                                                            style={{ backgroundColor: activeUseCase.brandColor }}
                                                        >
                                                            <h4>{activeUseCase.appBannerTitle}</h4>
                                                            <p>{activeUseCase.appBannerSubtitle}</p>
                                                        </div>

                                                        {dispatchToast && (
                                                            <div className="ipad-toast-banner" role="status">
                                                                <span>{dispatchToast}</span>
                                                                <button
                                                                    type="button"
                                                                    style={{
                                                                        border: 'none',
                                                                        background: 'transparent',
                                                                        cursor: 'pointer',
                                                                        color: '#065f46',
                                                                        fontWeight: 700,
                                                                    }}
                                                                    onClick={() => setDispatchToast(null)}
                                                                >
                                                                    ✕
                                                                </button>
                                                            </div>
                                                        )}

                                                        <IPadVectorSigmaCanvas
                                                            key={activeUseCase.id}
                                                            useCase={activeUseCase}
                                                            design={designVariant}
                                                            displayMode={vsDisplayMode}
                                                            onDispatched={handleDispatchedToast}
                                                        />
                                                    </div>
                                                ) : activeTabletApp ? (
                                                    <IPadTabletBrowser
                                                        appId={activeTabletApp}
                                                        onBackToVectorSigma={() => setActiveTabletApp('vectorsigma')}
                                                    />
                                                ) : null}
                                            </div>

                                            {isAwake && isUnlocked && (
                                                <div
                                                    className="home-indicator"
                                                    onClick={() => setActiveTabletApp(null)}
                                                    title="Return to MitoUI Home Screen"
                                                />
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="vs-face-back">
                                <div className="vs-mac-header">
                                    <div className="vs-mac-dots">
                                        <span
                                            className="vs-mac-btn close"
                                            onClick={() => setStudioViewMode('render')}
                                            title="Return to Tablet Render"
                                        />
                                        <span className="vs-mac-btn min" />
                                        <span className="vs-mac-btn max" />
                                        <span className="vs-mac-filename">{inspectorFilename}</span>
                                    </div>

                                    <div className="vs-mac-actions">
                                        <button
                                            type="button"
                                            className="vs-copy-btn"
                                            style={{
                                                position: 'static',
                                                width: 'auto',
                                                padding: '0 10px',
                                                opacity: studioViewMode === 'code' ? 1 : 0.65,
                                            }}
                                            onClick={() => setStudioViewMode('code')}
                                        >
                                            <span style={{ fontSize: '0.73rem' }}>TSX</span>
                                        </button>
                                        <button
                                            type="button"
                                            className="vs-copy-btn"
                                            style={{
                                                position: 'static',
                                                width: 'auto',
                                                padding: '0 10px',
                                                opacity: studioViewMode === 'schema' ? 1 : 0.65,
                                            }}
                                            onClick={() => setStudioViewMode('schema')}
                                        >
                                            <span style={{ fontSize: '0.73rem' }}>Schema</span>
                                        </button>
                                        <button
                                            type="button"
                                            className="vs-copy-btn"
                                            style={{ position: 'static', width: 'auto', padding: '0 12px', gap: '6px' }}
                                            onClick={() => handleCopy(inspectorContent, 'vs-inspector')}
                                        >
                                            {copiedId === 'vs-inspector' ? (
                                                <>
                                                    <i className="fa-solid fa-check" style={{ color: '#27c93f' }} />
                                                    <span style={{ fontSize: '0.74rem' }}>Copied</span>
                                                </>
                                            ) : (
                                                <>
                                                    <i className="fa-regular fa-copy" />
                                                    <span style={{ fontSize: '0.74rem' }}>
                                                        Copy {studioViewMode === 'schema' ? 'JSON' : 'TSX'}
                                                    </span>
                                                </>
                                            )}
                                        </button>
                                    </div>
                                </div>

                                <div className="vs-mac-body">
                                    <Suspense
                                        fallback={
                                            <span style={{ color: '#94a3b8', fontSize: '0.85rem' }}>
                                                Loading syntax engine...
                                            </span>
                                        }
                                    >
                                        <LazySyntaxHighlighter
                                            language={studioViewMode === 'schema' ? 'json' : 'tsx'}
                                            style={vscDarkPlus}
                                            customStyle={{
                                                margin: 0,
                                                padding: 0,
                                                background: 'transparent',
                                                fontSize: '13px',
                                                fontFamily:
                                                    "'Google Sans Code', ui-monospace, SFMono-Regular, monospace",
                                            }}
                                        >
                                            {inspectorContent}
                                        </LazySyntaxHighlighter>
                                    </Suspense>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="final-cta-section" style={{ paddingTop: '24px', paddingBottom: '0' }}>
                        <div className="final-cta-content">
                            <h2 className="massive-heading">
                                <span className="text-muted">Deterministic forms, zero boilerplate.</span>
                                <br />
                                Scaffold VectorSigma Today.
                            </h2>
                            <div className="button-group">
                                <button
                                    type="button"
                                    className="btn-primary"
                                    style={{ fontFamily: 'Quicksand' }}
                                    onClick={() => navigate('/documentation')}
                                >
                                    Explore in Storybook
                                </button>
                                <button
                                    type="button"
                                    className="btn-secondary"
                                    style={{ fontFamily: 'Quicksand' }}
                                    onClick={() => navigate('/getting-started')}
                                >
                                    CLI &amp; MCP Setup
                                </button>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
        </GlobalUIProvider>
    );
};

export default ControlsComponents;