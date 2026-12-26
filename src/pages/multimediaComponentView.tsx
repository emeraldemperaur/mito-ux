import {
    useState,
    useEffect,
    useMemo,
    useCallback,
    memo,
    Suspense,
    lazy,
    Component,
    type SyntheticEvent,
    type ReactNode,
} from 'react';
import { useNavigate } from 'react-router-dom';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';
import {
    GlobalUIProvider,
    MediaPlayer,
    MediaControls,
    MediaPlayPauseButton,
    MediaRewindButton,
    MediaStopButton,
    MediaForwardButton,
    MediaProgressTrack,
    MediaCurrentTime,
    MediaTotalTime,
    MediaCard,
    normalizePlexMedia,
    normalizeJellyfinMedia,
    Intercom,
    formatMediaTime,
    type MediaPlayerMode,
    type MediaControlsVisibilityMode,
    type MediaPlaylistSchema,
    type MediaControlsLayout,
    type MediaChapter,
    type MediaCardLayout,
    type IntercomLayout,
    type IntercomContact,
    type IntercomNotification,
    type IntercomProviderType,
} from '@emeraldemperaur/mito-ui';
import BlobLogo from '../components/DripLogo';
import hal9000 from '../assets/hal9000.webp';
import butterflyMXIcon from '../assets/butterfly-mx-icon.png';
import smartHomeWallpaper from '../assets/monaco-view.jpg';
import '../styles/main.scss';
import '../styles/homePage.scss';
import '../styles/multimediaComponents.scss';

type MultimediaDesignVariant = 'skeuomorphic' | 'neumorphic' | 'material' | 'outline';
type MediaPlayerInspectorTab = 'player' | 'code' | 'schema';
type MediaPlayerVideoSource = 'direct4k' | 'yt-trailer';
type MediaCardInspectorTab = 'card' | 'code' | 'schema';
type IntercomFootprintOption = IntercomLayout | 'dialpad';
type StudioViewMode = 'render' | 'code' | 'schema';
type SmartHomeAppId = 'intercom' | 'plex' | 'butterflymx' | 'homeassistant' | 'tesla';
type IntercomScenarioId = 'butterflymx' | 'twilio' | 'http-pager' | 'home-assistant';
type MediaCardSourceId = 'plex' | 'cinema' | 'jellyfin';

const DESIGN_VARIANTS: readonly MultimediaDesignVariant[] = [
    'skeuomorphic',
    'neumorphic',
    'material',
    'outline',
];
const PLAYER_MODES: readonly MediaPlayerMode[] = ['video', 'audio', 'playlist', 'stream'];
const CONTROLS_LAYOUTS: readonly MediaControlsLayout[] = ['stacked', 'inline', 'minimal'];
const CARD_LAYOUTS: readonly MediaCardLayout[] = ['cinematic', 'poster', 'banner', 'compact'];
const INTERCOM_FOOTPRINTS: readonly IntercomFootprintOption[] = [
    'console',
    'handset',
    'kiosk',
    'compact',
    'dialpad',
];

const loadSyntaxHighlighter = () =>
    import('react-syntax-highlighter').then((module) => ({
        default: module.Prism,
    }));
const LazySyntaxHighlighter = lazy(loadSyntaxHighlighter);

/* Scoped styles for TSX/Schema Inspectors, Time Telemetry Pills & ButterflyMX VoIP Note */
const SCOPED_MULTIMEDIA_POLISH = `
  .mm-schema-window {
    width: 100%;
    max-width: 940px;
    border-radius: 16px;
    overflow: hidden;
    background: #0d1117;
    border: 1px solid rgba(255, 255, 255, 0.14);
    box-shadow: 0 20px 44px rgba(0, 0, 0, 0.36);
    display: flex;
    flex-direction: column;
  }
  .mm-schema-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 10px;
    padding: 11px 16px;
    background: #161b22;
    border-bottom: 1px solid rgba(255, 255, 255, 0.08);
    color: #e2e8f0;
  }
  .mm-schema-dots {
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
  }
  .mm-schema-dot {
    width: 12px;
    height: 12px;
    border-radius: 50%;
    cursor: pointer;
    flex-shrink: 0;
  }
  .mm-schema-dot.close { background: #ff5f56; }
  .mm-schema-dot.min { background: #ffbd2e; }
  .mm-schema-dot.max { background: #27c93f; }
  .mm-schema-filename {
    margin-left: 8px;
    font-family: 'Google Sans Code', ui-monospace, monospace;
    font-size: 0.77rem;
    color: #cbd5e1;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .mm-schema-body {
    max-height: 460px;
    overflow: auto;
    padding: 16px 18px;
    background: #0d1117;
  }
  .mm-topbar-right {
    display: inline-flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 8px;
  }
  .mm-time-sim-cluster {
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }
  .mm-time-pill-btn {
    padding: 4px 10px;
    border-radius: 999px;
    border: 1px solid var(--mm-card-border);
    background: rgba(129, 140, 248, 0.1);
    color: var(--mm-heading);
    font-family: 'Google Sans Code', ui-monospace, monospace;
    font-size: 0.72rem;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    gap: 6px;
    transition: border-color 0.18s ease, background-color 0.18s ease;
  }
  .mm-time-pill-btn:hover {
    border-color: var(--mm-accent);
  }
  .mm-time-pill-btn.is-playing {
    border-color: rgba(16, 185, 129, 0.5);
    background: rgba(16, 185, 129, 0.12);
  }
  .mm-sim-dot {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: #94a3b8;
    flex-shrink: 0;
  }
  .mm-sim-dot.live {
    background: #10b981;
    box-shadow: 0 0 8px rgba(16, 185, 129, 0.75);
  }
  .mm-lm-divider {
    width: 1px;
    height: 20px;
    background: var(--mm-card-border);
    margin: 0 2px;
  }
  .mm-glass-toggle {
    padding: 6px 13px;
    border-radius: 9px;
    border: 1px solid var(--mm-card-border);
    background: rgba(129, 140, 248, 0.08);
    color: var(--mm-text);
    font-family: 'Google Sans Code', ui-monospace, monospace;
    font-size: 0.75rem;
    font-weight: 700;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    gap: 6px;
    transition: all 0.2s ease;
  }
  .mm-glass-toggle:hover {
    color: var(--mm-heading);
    border-color: var(--mm-accent);
  }
  .mm-glass-toggle.active {
    background: linear-gradient(135deg, rgba(16, 185, 129, 0.22) 0%, rgba(56, 189, 248, 0.24) 100%);
    border-color: #10b981;
    color: var(--mm-heading);
    box-shadow: 0 0 0 1px rgba(16, 185, 129, 0.28);
  }
  .mm-ipad-app-layer.has-trueglass-aura {
    background:
      radial-gradient(circle at 18% 22%, rgba(16, 185, 129, 0.34) 0%, transparent 46%),
      radial-gradient(circle at 82% 78%, rgba(56, 189, 248, 0.28) 0%, transparent 48%),
      #070a12;
  }
  .mm-ipad-app-layer.is-light-app.has-trueglass-aura {
    background: linear-gradient(135deg, #ccfbf1 0%, #eef2ff 50%, #e0f2fe 100%);
  }
  .mm-voip-disclaimer {
    margin: -6px 0 18px 0;
    padding: 8px 13px;
    border-radius: 10px;
    border: 1px solid var(--mm-card-border);
    background: rgba(148, 163, 184, 0.05);
    color: var(--mm-muted);
    font-size: 0.76rem;
    line-height: 1.48;
    display: flex;
    align-items: baseline;
    gap: 8px;
  }
  .mm-voip-disclaimer i {
    font-size: 0.74rem;
    opacity: 0.8;
    flex-shrink: 0;
  }
  .mm-voip-inline-link {
    border: none;
    background: none;
    padding: 0;
    margin: 0;
    color: var(--mm-heading);
    font-family: inherit;
    font-size: inherit;
    font-weight: 600;
    text-decoration: underline;
    text-underline-offset: 2px;
    cursor: pointer;
  }
  .mm-voip-inline-link:hover {
    color: var(--mm-accent);
  }
`;

/* -------------------------------------------------------------------------- */
/* DEFENSIVE ERROR BOUNDARY & SMOOTH ORGANIC BUBBLE SEPARATOR                 */
/* -------------------------------------------------------------------------- */

class MultimediaCellBoundary extends Component<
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
                <div style={{ fontSize: '0.82rem', opacity: 0.8, textAlign: 'center', padding: '16px' }}>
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
    <div className="mm-bubble-separator" aria-hidden="true" style={{ backgroundColor: `var(${fromVar})` }}>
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
/* VERIFIED THEATRICAL / IMDB CATALOG ARTWORK & SYNTHESIZED AUDIO             */
/* -------------------------------------------------------------------------- */

const svgUri = (svg: string) => `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;

/* Authentic Theatrical Cover Art & Widescreen Stills for IMDb Catalog Titles */
const IMDB_CATALOG_ART = {
    tenet: {
        imdbId: 'tt6723592',
        poster: 'https://image.tmdb.org/t/p/w500/k68nPLbIST6NP96JmTxmZijEvCA.jpg',
        backdrop: 'https://image.tmdb.org/t/p/w1280/wzJRB4MKi3yK138bJyuL9nx47y6.jpg',
        trailerUrl: 'https://www.youtube.com/watch?v=LdOM0x0XDMo',
    },
    casinoRoyale: {
        imdbId: 'tt0381061',
        poster: 'https://image.tmdb.org/t/p/w500/lMrxYKKhd4lqRzwUHAy5gcx9PSO.jpg',
        backdrop: 'https://image.tmdb.org/t/p/w1280/xq6hXdBpDPIXWjtmvbFmtLvBFJt.jpg',
    },
    the100: {
        imdbId: 'tt2661044',
        poster: 'https://image.tmdb.org/t/p/w500/wcaDIAG1QdXQLRaj4vC1EFdBT2.jpg',
        backdrop: 'https://image.tmdb.org/t/p/w1280/hTExot1sfn7dHZjGrk0Aiwpntxt.jpg',
    },
    fringe: {
        imdbId: 'tt1119644',
        poster: 'https://image.tmdb.org/t/p/w500/sY9hg5dLJ93RJOyKEiu1nAtBRND.jpg',
        backdropFallback: 'https://image.tmdb.org/t/p/w1280/hTExot1sfn7dHZjGrk0Aiwpntxt.jpg',
    },
} as const;

/** Resolves official widescreen TV fanart for Fringe from TVMaze while starting immediately with verified photography */
const useFringeVerifiedBackdrop = (): string => {
    const [backdrop, setBackdrop] = useState<string>(IMDB_CATALOG_ART.fringe.poster);

    useEffect(() => {
        let cancelled = false;
        fetch('https://api.tvmaze.com/singlesearch/shows?q=Fringe&embed=images')
            .then((r) => (r.ok ? r.json() : null))
            .then((json) => {
                if (cancelled || !json) return;
                const images: Array<Record<string, unknown>> =
                    (json?._embedded as { images?: Array<Record<string, unknown>> })?.images || [];
                const bgEntry = images.find((im) => im.type === 'background') as
                    | { resolutions?: { original?: { url?: string } } }
                    | undefined;
                const url = bgEntry?.resolutions?.original?.url;
                if (url) setBackdrop(url);
            })
            .catch(() => {
                // Keep initial verified poster if offline
            });
        return () => {
            cancelled = true;
        };
    }, []);

    return backdrop;
};

/** Resolves official HTTPS actor portraits from TVMaze so Jellyfin/Plex mock LAN URLs never render broken images */
const useTvShowCastPortraits = (showQuery: string): Record<string, string> => {
    const [portraits, setPortraits] = useState<Record<string, string>>({});

    useEffect(() => {
        let cancelled = false;
        fetch(`https://api.tvmaze.com/singlesearch/shows?q=${encodeURIComponent(showQuery)}&embed=cast`)
            .then((r) => (r.ok ? r.json() : null))
            .then((json) => {
                if (cancelled || !json) return;
                const castEntries: Array<{
                    person?: { name?: string; image?: { medium?: string; original?: string } };
                }> = (json?._embedded as { cast?: Array<Record<string, unknown>> })?.cast || [];
                const nextMap: Record<string, string> = {};
                for (const entry of castEntries) {
                    const actorName = entry.person?.name?.trim().toLowerCase();
                    const img = entry.person?.image?.medium || entry.person?.image?.original;
                    if (actorName && img) {
                        nextMap[actorName] = img.replace(/^http:\/\//i, 'https://');
                    }
                }
                if (Object.keys(nextMap).length > 0) setPortraits(nextMap);
            })
            .catch(() => {
                // Gracefully retain clean initial avatars if offline
            });
        return () => {
            cancelled = true;
        };
    }, [showQuery]);

    return portraits;
};

const makeCameraHudUri = (camLabel: string, zone: string, accent: string): string =>
    svgUri(`<svg xmlns="http://www.w3.org/2000/svg" width="640" height="400" viewBox="0 0 640 400">
      <defs>
        <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#0b1324"/>
          <stop offset="100%" stop-color="#05070e"/>
        </linearGradient>
      </defs>
      <rect width="640" height="400" fill="url(#bg)"/>
      <g stroke="rgba(255,255,255,0.18)" stroke-width="1.5" fill="none">
        <path d="M36 68 V36 H68 M572 36 H604 V68 M36 332 V364 H68 M572 364 H604 V332"/>
        <circle cx="320" cy="188" r="60" stroke="${accent}" stroke-opacity="0.6" stroke-dasharray="8 6"/>
      </g>
      <circle cx="58" cy="54" r="6" fill="#ef4444"/>
      <text x="74" y="59" fill="#f8fafc" font-family="ui-monospace, monospace" font-weight="700" font-size="14" letter-spacing="2">LIVE • ${camLabel}</text>
      <text x="320" y="318" fill="#ffffff" font-family="system-ui, sans-serif" font-weight="700" font-size="21" text-anchor="middle" letter-spacing="2">${zone}</text>
      <text x="320" y="344" fill="rgba(255,255,255,0.68)" font-family="ui-monospace, monospace" font-size="13" text-anchor="middle" letter-spacing="2">1080P60 • WEBRTC INTERCOM RELAY</text>
    </svg>`);

const createSciFiSynthWavUri = (): string => {
    if (typeof btoa !== 'function') return '';
    const sampleRate = 11025;
    const durationSec = 12;
    const numSamples = sampleRate * durationSec;
    const buffer = new ArrayBuffer(44 + numSamples * 2);
    const view = new DataView(buffer);
    const writeStr = (offset: number, str: string) => {
        for (let i = 0; i < str.length; i++) view.setUint8(offset + i, str.charCodeAt(i));
    };

    writeStr(0, 'RIFF');
    view.setUint32(4, 36 + numSamples * 2, true);
    writeStr(8, 'WAVE');
    writeStr(12, 'fmt ');
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true);
    view.setUint16(22, 1, true);
    view.setUint32(24, sampleRate, true);
    view.setUint32(28, sampleRate * 2, true);
    view.setUint16(32, 2, true);
    view.setUint16(34, 16, true);
    writeStr(36, 'data');
    view.setUint32(40, numSamples * 2, true);

    const chords = [
        [110.0, 220.0, 261.63, 329.63],
        [87.31, 174.61, 220.0, 261.63],
        [130.81, 196.0, 246.94, 329.63],
    ];

    for (let i = 0; i < numSamples; i++) {
        const t = i / sampleRate;
        const chord = chords[Math.min(2, Math.floor(t / 4))];
        const localT = t % 4;
        const env = Math.min(1, localT / 0.3) * Math.min(1, (4 - localT) / 0.4);
        let pad = 0;
        for (let c = 0; c < chord.length; c++) {
            pad += Math.sin(2 * Math.PI * chord[c] * t) * 0.13;
        }
        const arpFreq = chord[Math.floor((t * 4) % chord.length)] * 2;
        const arp = Math.sin(2 * Math.PI * arpFreq * t) * Math.exp(-((t * 4) % 1) * 5.2) * 0.16;
        const pcm = Math.max(-1, Math.min(1, pad * env + arp));
        view.setInt16(44 + i * 2, pcm * 32767, true);
    }

    let binary = '';
    const bytes = new Uint8Array(buffer);
    for (let i = 0; i < bytes.byteLength; i++) binary += String.fromCharCode(bytes[i]);
    return `data:audio/wav;base64,${btoa(binary)}`;
};

const createTwoToneChimeUri = (): string => {
    if (typeof btoa !== 'function') return '';
    const sampleRate = 8000;
    const numSamples = Math.floor(sampleRate * 2.0);
    const buffer = new ArrayBuffer(44 + numSamples * 2);
    const view = new DataView(buffer);
    const writeStr = (offset: number, str: string) => {
        for (let i = 0; i < str.length; i++) view.setUint8(offset + i, str.charCodeAt(i));
    };

    writeStr(0, 'RIFF');
    view.setUint32(4, 36 + numSamples * 2, true);
    writeStr(8, 'WAVE');
    writeStr(12, 'fmt ');
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true);
    view.setUint16(22, 1, true);
    view.setUint32(24, sampleRate, true);
    view.setUint32(28, sampleRate * 2, true);
    view.setUint16(32, 2, true);
    view.setUint16(34, 16, true);
    writeStr(36, 'data');
    view.setUint32(40, numSamples * 2, true);

    for (let i = 0; i < numSamples; i++) {
        const t = i / sampleRate;
        const first = t < 0.85;
        const lt = first ? t : t - 0.85;
        const freq = first ? 659.25 : 523.25;
        const sample = Math.sin(2 * Math.PI * freq * lt) * Math.exp(-lt * 3.4) * 0.45;
        view.setInt16(44 + i * 2, Math.max(-1, Math.min(1, sample)) * 32767, true);
    }

    let binary = '';
    const bytes = new Uint8Array(buffer);
    for (let i = 0; i < bytes.byteLength; i++) binary += String.fromCharCode(bytes[i]);
    return `data:audio/wav;base64,${btoa(binary)}`;
};

/* Smart Home Dock & Provider Brand Logos */
const PLEX_DOCK_LOGO = svgUri(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
      <defs>
        <linearGradient id="pbg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#282a2d"/>
          <stop offset="100%" stop-color="#111315"/>
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="14" fill="url(#pbg)"/>
      <path d="M23 15h11.5L47 32 34.5 49H23l12.5-17L23 15z" fill="#E5A00D"/>
    </svg>`
);

const HOME_ASSISTANT_DOCK_LOGO = svgUri(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
      <defs>
        <linearGradient id="habg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#18BCF2"/>
          <stop offset="100%" stop-color="#0486B8"/>
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="14" fill="url(#habg)"/>
      <path d="M32 13L13 30h6v20h26V30h6L32 13z" fill="#ffffff"/>
      <path d="M32 23v21M32 37l-6-6M32 33l6-6" stroke="#0486B8" stroke-width="2.8" stroke-linecap="round"/>
      <circle cx="32" cy="23" r="2.4" fill="#0486B8"/>
      <circle cx="26" cy="31" r="2.4" fill="#0486B8"/>
      <circle cx="38" cy="27" r="2.4" fill="#0486B8"/>
    </svg>`
);

const TESLA_DOCK_LOGO = svgUri(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
      <defs>
        <linearGradient id="tbg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#E82127"/>
          <stop offset="100%" stop-color="#991116"/>
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="14" fill="url(#tbg)"/>
      <path d="M16 17.5c9.8-2.6 22.2-2.6 32 0l-2 3.2c-8.8-2-19.2-2-28 0l-2-3.2z" fill="#ffffff"/>
      <path d="M18.5 23.2c4.4-.9 9-.9 13.5 1.8 4.5-2.7 9.1-2.7 13.5-1.8l-3.4 4.1c-2.6-.4-5.4-.1-7.4 1.6L32 50.5 29.3 28.9c-2-1.7-4.8-2-7.4-1.6l-3.4-4.1z" fill="#ffffff"/>
    </svg>`
);

const TWILIO_PROVIDER_LOGO = svgUri(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40">
      <rect width="40" height="40" rx="10" fill="#F22F46"/>
      <circle cx="20" cy="20" r="11" fill="none" stroke="#ffffff" stroke-width="2.6"/>
      <circle cx="16.2" cy="16.2" r="2.5" fill="#ffffff"/>
      <circle cx="23.8" cy="16.2" r="2.5" fill="#ffffff"/>
      <circle cx="16.2" cy="23.8" r="2.5" fill="#ffffff"/>
      <circle cx="23.8" cy="23.8" r="2.5" fill="#ffffff"/>
    </svg>`
);

const HTTP_PAGER_PROVIDER_LOGO = svgUri(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40">
      <rect width="40" height="40" rx="10" fill="#0F766E"/>
      <rect x="15" y="9" width="10" height="15" rx="5" fill="#ffffff"/>
      <path d="M11 19a9 9 0 0 0 18 0M20 28v4M15 32h10" fill="none" stroke="#5EEAD4" stroke-width="2.4" stroke-linecap="round"/>
    </svg>`
);

const TEARS_OF_STEEL_MP4 =
    'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4';
const FOR_BIGGER_BLAZES_MP4 =
    'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4';

const EN_SUBTITLES_VTT = `data:text/vtt;charset=utf-8,${encodeURIComponent(`WEBVTT

00:00.000 --> 00:05.000
[WebVTT Track • English (CC) — Direct Play HEVC Stream]

00:05.000 --> 00:12.000
MediaPlayer: Synchronized captions, chapter markers, and transport telemetry active.`)}`;

const FR_SUBTITLES_VTT = `data:text/vtt;charset=utf-8,${encodeURIComponent(`WEBVTT

00:00.000 --> 00:05.000
[Piste WebVTT • Français — Flux Direct Play HEVC]

00:05.000 --> 00:12.000
MediaPlayer : Sous-titres synchronisés, chapitres et télémétrie actifs.`)}`;

const TENET_PLAYER_CHAPTERS: MediaChapter[] = [
    { id: 'ch-1', title: 'I. Direct Play Stream Init', startTimeSeconds: 0 },
    { id: 'ch-2', title: 'II. Adaptive Bitrate & HDR10+', startTimeSeconds: 240 },
    { id: 'ch-3', title: 'III. Multi-Channel Audio Sync', startTimeSeconds: 510 },
];

const CONTROLS_DECK_CHAPTERS: MediaChapter[] = [
    { id: 'ch-1', title: 'I. MediaRef Transport Bind', startTimeSeconds: 0 },
    { id: 'ch-2', title: 'II. Chapter Marker Scrub', startTimeSeconds: 615 },
    { id: 'ch-3', title: 'III. Playback Rate & Seek', startTimeSeconds: 1420 },
];

/* Clean DX MediaPlaylistSchema JSON Reference Template (Copy-Paste Ready) */
const MEDIA_PLAYLIST_SCHEMA_TEMPLATE = JSON.stringify(
    {
        id: 'mito-imdb-home-cinema-queue',
        title: 'Home Theater & Lossless Queue',
        description:
            'Mixed-modality MediaPlaylistSchema combining 4K HDR cinema, YouTube trailer embeds, 24-bit FLAC soundtrack audio, and live HLS broadcast streams.',
        coverArt: IMDB_CATALOG_ART.tenet.poster,
        initialTrackIndex: 0,
        items: [
            {
                id: 'imdb-tt6723592-4k',
                mediaType: 'video',
                src: IMDB_CATALOG_ART.tenet.trailerUrl,
                mimeType: 'video/mp4',
                title: 'Tenet',
                movieName: 'Tenet',
                artist: 'Christopher Nolan',
                year: 2020,
                contentRating: 'PG-13',
                rating: 7.3,
                totalTime: '2:30:00',
                durationSeconds: 9000,
                coverArt: IMDB_CATALOG_ART.tenet.poster,
                backdropUrl: IMDB_CATALOG_ART.tenet.backdrop,
                synopsis:
                    'Armed with only one word—Tenet—and fighting for the survival of the entire world, the Protagonist journeys through a twilight world of international espionage on a mission that unfolds beyond real time.',
                genres: ['Action', 'Sci-Fi', 'Thriller'],
                cast: [
                    { name: 'John David Washington', role: 'The Protagonist' },
                    { name: 'Robert Pattinson', role: 'Neil' },
                    { name: 'Elizabeth Debicki', role: 'Kat' },
                    { name: 'Kenneth Branagh', role: 'Andrei Sator' },
                ],
                subtitles: [
                    {
                        id: 'en',
                        src: '/subtitles/tenet.en.vtt',
                        srclang: 'en',
                        label: 'English (CC)',
                        default: true,
                    },
                    {
                        id: 'fr',
                        src: '/subtitles/tenet.fr.vtt',
                        srclang: 'fr',
                        label: 'Français',
                    },
                ],
                chapters: [
                    { id: 'ch-1', title: 'I. Direct Play Stream Init', startTimeSeconds: 0 },
                    { id: 'ch-2', title: 'II. Adaptive Bitrate & HDR10+', startTimeSeconds: 2640 },
                    { id: 'ch-3', title: 'III. Multi-Channel Audio Sync', startTimeSeconds: 5580 },
                ],
                streamSpecs: {
                    codec: 'HEVC',
                    resolution: '4K IMAX',
                    spatialOrHdr: 'HDR10+ • DTS-HD MA',
                    bitrateOrMode: 'Direct Play',
                },
            },
            {
                id: 'imdb-tt0381061-ost',
                mediaType: 'audio',
                src: 'https://cdn.home-server.lan/music/casino-royale-ost-you-know-my-name.flac',
                mimeType: 'audio/flac',
                title: 'You Know My Name (Casino Royale OST)',
                songTitle: 'You Know My Name',
                artist: 'Chris Cornell & David Arnold',
                album: 'Casino Royale (Original Motion Picture Soundtrack)',
                year: 2006,
                rating: 8.0,
                totalTime: '04:02',
                durationSeconds: 242,
                coverArt: IMDB_CATALOG_ART.casinoRoyale.poster,
                streamSpecs: {
                    codec: 'FLAC',
                    resolution: '24-bit / 96kHz',
                    bitrateOrMode: 'Direct Play',
                },
            },
            {
                id: 'imdb-tt2661044-live',
                mediaType: 'stream',
                src: 'https://edge-relay.home-server.lan/live/ark-station-telemetry.m3u8',
                mimeType: 'application/vnd.apple.mpegurl',
                title: 'The 100 — Ark Orbital Downlink',
                showName: 'The 100',
                seasonEpisode: 'LIVE • CH-04',
                artist: 'Plex DVR / HLS Adaptive Relay',
                totalTime: 'LIVE',
                isLive: true,
                coverArt: IMDB_CATALOG_ART.the100.poster,
                backdropUrl: IMDB_CATALOG_ART.the100.backdrop,
                streamSpecs: {
                    codec: 'HLS / HEVC',
                    resolution: '1080p60',
                    bitrateOrMode: 'Adaptive Bitrate',
                },
            },
        ],
    },
    null,
    2
);

/** Builds the MediaPlayer TSX reference demonstrating direct association with mediaPlaylist.schema.json */
const buildMediaPlayerTsxSnippet = (
    mode: MediaPlayerMode,
    design: MultimediaDesignVariant,
    dockBehavior: MediaControlsVisibilityMode,
    trueGlass: boolean,
    videoSource: MediaPlayerVideoSource
): string => {
    const activeIndex = mode === 'audio' ? 1 : mode === 'stream' ? 2 : 0;
    const isPlaylist = mode === 'playlist';
    const srcExpr =
        mode === 'video' && videoSource === 'yt-trailer'
            ? `"${IMDB_CATALOG_ART.tenet.trailerUrl}"`
            : 'primaryTrack.src';

    return `import React, { useState } from 'react';
import {
  MediaPlayer,
  formatMediaTime,
  type MediaPlaylistSchema,
} from '@emeraldemperaur/mito-ui';
import cinemaPlaylistJson from './mediaPlaylist.schema.json';

const cinemaQueue = cinemaPlaylistJson as MediaPlaylistSchema;
const primaryTrack = cinemaQueue.items[${activeIndex}];

export const HomeCinemaPlayer = () => {
  const [status, setStatus] = useState<string>('Ready');

  return (
    <MediaPlayer
      mode="${mode}"
      design="${design}"
      trueGlass={${trueGlass}}
      darkMode
      controlsBehavior="${mode === 'audio' ? 'static' : dockBehavior}"
      transparentControls={${mode !== 'audio'}}
      enableChromaChecker
      ${
          isPlaylist
              ? `mediaPlaylist={cinemaQueue}`
              : `src={${srcExpr}}
      mimeType={primaryTrack.mimeType}
      title={primaryTrack.title}
      movieName={primaryTrack.movieName}
      artist={primaryTrack.artist}
      year={primaryTrack.year}
      contentRating={primaryTrack.contentRating}
      rating={primaryTrack.rating}
      durationSeconds={primaryTrack.durationSeconds}
      totalTime={primaryTrack.totalTime}
      coverArt={primaryTrack.coverArt}
      backdropUrl={primaryTrack.backdropUrl}
      synopsis={primaryTrack.synopsis}
      genres={primaryTrack.genres}
      cast={primaryTrack.cast}
      subtitles={primaryTrack.subtitles}
      chapters={primaryTrack.chapters}
      streamSpecs={primaryTrack.streamSpecs}`
      }
      onPlay={(snap) =>
        setStatus(\`Playing "\${snap.activeTrack.title}" • \${formatMediaTime(snap.currentTime)}\`)
      }
      onPause={(snap) => setStatus(\`Paused "\${snap.activeTrack.title}"\`)}
      onTimeUpdate={(sec, snap) =>
        setStatus(\`\${formatMediaTime(sec)} / -\${formatMediaTime(Math.max(0, snap.duration - sec))}\`)
      }
      onTrackChange={(track, idx) =>
        setStatus(\`Queue #\${idx + 1}: \${track.title} (\${track.mediaType})\`)
      }
    />
  );
};`;
};

const LOBBY_CAM_SVG = makeCameraHudUri('CAM-01', 'NORTH VESTIBULE • BUTTERFLYMX', '#10b981');
const GARAGE_CAM_SVG = makeCameraHudUri('CAM-04', 'SMART GARAGE & OPTIMUS BAY', '#38bdf8');

/* Realistic Resident & Staff Directory Contacts with Portrait Photography */
const SMART_HOME_CONTACTS: IntercomContact[] = [
    {
        id: 'res-1',
        name: 'Carolyn Statingham',
        unit: 'PH 4B',
        role: 'Resident',
        phone: '+1 604-555-0144',
        email: 'carolyn@vanguardliving.ca',
        instagram: '@carolyn.statingham',
        avatarUrl: 'https://images.unsplash.com/photo-1553514029-1318c9127859?w=240&q=80',
        presence: 'online',
        canUnlockDoor: true,
        panelId: 'bmx-lobby-north',
        videoFeedUrl: LOBBY_CAM_SVG,
        favorite: true,
    },
    {
        id: 'desk-1',
        name: 'Hal Ninethousand',
        unit: 'Lobby',
        role: '24/7 Concierge',
        phone: '9000',
        sipUri: 'sip:100@pbx.mitoresidences.local',
        email: 'concierge@vanguardliving.ca',
        avatarUrl: hal9000,
        presence: 'online',
        canUnlockDoor: true,
        panelId: 'bmx-valet-b2',
        videoFeedUrl: GARAGE_CAM_SVG,
    },
    {
        id: 'res-2',
        name: 'Giulia Moretti',
        unit: 'Suite 1802',
        role: 'Plex Cinema Suite',
        phone: '+39 02 5550 1842',
        email: 'giulia@atelierbellini.it',
        avatarUrl:
            'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=240',
        presence: 'away',
        canUnlockDoor: true,
    },
    {
        id: 'res-3',
        name: 'Amara Okafor',
        unit: 'Suite 1204',
        role: 'Robotics & Garage',
        phone: '+234 809 555 0192',
        email: 'amara@koracloud.ng',
        avatarUrl:
            'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=240',
        presence: 'busy',
        canUnlockDoor: true,
        videoFeedUrl: GARAGE_CAM_SVG,
    },
];

/* -------------------------------------------------------------------------- */
/* BAND 01: MEDIAPLAYER SHOWCASE + TSX CODE & PLAYLIST SCHEMA INSPECTOR       */
/* -------------------------------------------------------------------------- */

const MediaPlayerShowcaseBand = memo(
    ({
        design,
        darkMode,
        copiedId,
        onCopy,
    }: {
        design: MultimediaDesignVariant;
        darkMode: boolean;
        copiedId: string | null;
        onCopy: (text: string, id: string) => void;
    }) => {
        const [playerMode, setPlayerMode] = useState<MediaPlayerMode>('video');
        const [videoSource, setVideoSource] = useState<MediaPlayerVideoSource>('direct4k');
        const [inspectorTab, setInspectorTab] = useState<MediaPlayerInspectorTab>('player');
        const [dockBehavior, setDockBehavior] = useState<MediaControlsVisibilityMode>('hover-slide');
        const [glassOn, setGlassOn] = useState<boolean>(false);

        const [isClockPlaying, setIsClockPlaying] = useState<boolean>(false);
        const [nativeMediaActive, setNativeMediaActive] = useState<boolean>(false);
        const [elapsedSec, setElapsedSec] = useState<number>(0);
        const [durationSec, setDurationSec] = useState<number>(734);
        const [timeDisplayMode, setTimeDisplayMode] = useState<'both' | 'remaining'>('both');
        const [telemetry, setTelemetry] = useState<string>(
            'Tenet (2020) • Click Play or toggle elapsed / remaining readout'
        );

        const synthWav = useMemo(() => createSciFiSynthWavUri(), []);

        // Reset baseline timeline metrics whenever mode or video source switches
        useEffect(() => {
            setNativeMediaActive(false);
            setIsClockPlaying(false);
            setElapsedSec(0);
            if (playerMode === 'audio') {
                setDurationSec(12);
                setTelemetry('You Know My Name (24-bit PCM) • Chroma-Checker stage');
            } else if (playerMode === 'stream') {
                setDurationSec(0);
                setTelemetry('The 100 — Live HLS Downlink • Low-Latency Edge');
            } else if (videoSource === 'yt-trailer' && playerMode === 'video') {
                setDurationSec(126);
                setTelemetry('Tenet (2020) • Official YouTube Trailer (postMessage API)');
            } else {
                setDurationSec(734);
                setTelemetry('Tenet (2020) • 4K IMAX HEVC + WebVTT [CC]');
            }
        }, [playerMode, videoSource]);

        // Fallback simulated playback clock when the user toggles ▶ Sim while native media is paused
        useEffect(() => {
            if (!isClockPlaying || nativeMediaActive || inspectorTab !== 'player' || playerMode === 'stream') {
                return;
            }
            if (durationSec <= 0) return;
            const timer = setInterval(() => {
                setElapsedSec((cur) => (cur + 1 >= durationSec ? 0 : cur + 1));
            }, 1000);
            return () => clearInterval(timer);
        }, [isClockPlaying, nativeMediaActive, inspectorTab, playerMode, durationSec]);

        const playlistSchema: MediaPlaylistSchema = useMemo(
            () => ({
                id: 'mito-imdb-home-cinema-queue',
                title: 'IMDb Cinema & OST Queue',
                initialTrackIndex: 0,
                items: [
                    {
                        id: 'imdb-tt6723592-4k',
                        mediaType: 'video',
                        src: TEARS_OF_STEEL_MP4,
                        mimeType: 'video/mp4',
                        title: 'Tenet',
                        movieName: 'Tenet',
                        artist: 'Christopher Nolan',
                        year: 2020,
                        contentRating: 'PG-13',
                        rating: 7.3,
                        totalTime: '12:14',
                        durationSeconds: 734,
                        coverArt: IMDB_CATALOG_ART.tenet.poster,
                        backdropUrl: IMDB_CATALOG_ART.tenet.backdrop,
                        synopsis:
                            'Armed with only one word—Tenet—and fighting for the survival of the entire world, the Protagonist journeys through a twilight world of international espionage on a mission that unfolds beyond real time.',
                        genres: ['Action', 'Sci-Fi', 'Thriller'],
                        cast: [
                            { name: 'John David Washington', role: 'The Protagonist' },
                            { name: 'Robert Pattinson', role: 'Neil' },
                            { name: 'Elizabeth Debicki', role: 'Kat' },
                            { name: 'Kenneth Branagh', role: 'Andrei Sator' },
                        ],
                        subtitles: [
                            {
                                id: 'en',
                                src: EN_SUBTITLES_VTT,
                                srclang: 'en',
                                label: 'English (CC)',
                                default: true,
                            },
                            { id: 'fr', src: FR_SUBTITLES_VTT, srclang: 'fr', label: 'Français' },
                        ],
                        chapters: TENET_PLAYER_CHAPTERS,
                        streamSpecs: {
                            codec: 'HEVC',
                            resolution: '4K IMAX',
                            spatialOrHdr: 'HDR10+ • DTS-HD MA',
                            bitrateOrMode: 'Direct Play',
                        },
                    },
                    {
                        id: 'imdb-tt6723592-trailer',
                        mediaType: 'video',
                        src: IMDB_CATALOG_ART.tenet.trailerUrl,
                        title: 'Tenet — Official IMAX Trailer',
                        movieName: 'Tenet',
                        artist: 'Christopher Nolan • Warner Bros.',
                        year: 2020,
                        contentRating: 'PG-13',
                        rating: 7.3,
                        totalTime: '02:06',
                        durationSeconds: 126,
                        coverArt: IMDB_CATALOG_ART.tenet.poster,
                        backdropUrl: IMDB_CATALOG_ART.tenet.backdrop,
                        streamSpecs: {
                            codec: 'YouTube Embed',
                            resolution: '1080p HD',
                            bitrateOrMode: 'Official Trailer',
                        },
                    },
                    {
                        id: 'imdb-tt0381061-ost',
                        mediaType: 'audio',
                        src: synthWav,
                        mimeType: 'audio/wav',
                        title: 'You Know My Name (Casino Royale OST)',
                        songTitle: 'You Know My Name',
                        artist: 'Chris Cornell & David Arnold',
                        album: 'Casino Royale (Original Motion Picture Soundtrack)',
                        year: 2006,
                        rating: 8.0,
                        totalTime: '00:12',
                        durationSeconds: 12,
                        coverArt: IMDB_CATALOG_ART.casinoRoyale.poster,
                        backdropUrl: IMDB_CATALOG_ART.casinoRoyale.backdrop,
                        streamSpecs: {
                            codec: 'FLAC / PCM',
                            resolution: '24-bit / 96kHz',
                            bitrateOrMode: 'Lossless',
                        },
                    },
                    {
                        id: 'imdb-tt2661044-stream',
                        mediaType: 'stream',
                        src: FOR_BIGGER_BLAZES_MP4,
                        mimeType: 'video/mp4',
                        title: 'The 100 — Ark Orbital Downlink',
                        showName: 'The 100',
                        artist: 'HLS / MPEG-DASH Live Relay',
                        totalTime: 'LIVE',
                        isLive: true,
                        coverArt: IMDB_CATALOG_ART.the100.poster,
                        backdropUrl: IMDB_CATALOG_ART.the100.backdrop,
                        streamSpecs: {
                            codec: 'HLS / H.264',
                            resolution: '1080p60',
                            bitrateOrMode: 'Adaptive Bitrate',
                        },
                    },
                ],
            }),
            [synthWav]
        );

        const tsxSnippet = useMemo(
            () =>
                buildMediaPlayerTsxSnippet(
                    playerMode,
                    design,
                    dockBehavior,
                    glassOn,
                    videoSource
                ),
            [playerMode, design, dockBehavior, glassOn, videoSource]
        );

        const handleMediaLoadedMetadataCapture = useCallback(
            (e: SyntheticEvent<HTMLDivElement>) => {
                const target = e.target;
                if (target instanceof HTMLMediaElement) {
                    const dur =
                        Number.isFinite(target.duration) && target.duration > 0
                            ? Math.round(target.duration)
                            : 0;
                    if (dur > 0) setDurationSec(dur);
                }
            },
            []
        );

        const handleMediaTimeUpdateCapture = useCallback((e: SyntheticEvent<HTMLDivElement>) => {
            const target = e.target;
            if (target instanceof HTMLMediaElement) {
                const cur = Math.floor(target.currentTime || 0);
                const dur =
                    Number.isFinite(target.duration) && target.duration > 0
                        ? Math.round(target.duration)
                        : 0;
                setElapsedSec(cur);
                if (dur > 0) setDurationSec(dur);
                setNativeMediaActive(!target.paused);
            }
        }, []);

        const remainingSec = Math.max(0, durationSec - elapsedSec);
        const formattedElapsed = formatMediaTime(elapsedSec);
        const formattedRemaining = `-${formatMediaTime(remainingSec)}`;
        const formattedTotal = formatMediaTime(durationSec);

        const stageClass =
            design === 'neumorphic'
                ? 'stage-neumorphic'
                : design === 'skeuomorphic'
                ? 'stage-skeuomorphic'
                : '';

        const surfaceBg =
            design === 'neumorphic'
                ? darkMode
                    ? '#1b1f27'
                    : '#e4ebf5'
                : design === 'skeuomorphic'
                ? darkMode
                    ? '#181e2c'
                    : '#e6ebf2'
                : darkMode
                ? '#0d111a'
                : '#ffffff';

        const activeVideoSrc =
            videoSource === 'yt-trailer' ? IMDB_CATALOG_ART.tenet.trailerUrl : TEARS_OF_STEEL_MP4;

        const resetKey = `mp-${design}-${darkMode}-${playerMode}-${videoSource}-${dockBehavior}-${glassOn}`;
        const isCodeOrSchema = inspectorTab === 'code' || inspectorTab === 'schema';
        const inspectorContent =
            inspectorTab === 'code' ? tsxSnippet : MEDIA_PLAYLIST_SCHEMA_TEMPLATE;
        const inspectorFilename =
            inspectorTab === 'code' ? 'MediaPlayer_Tenet.tsx' : 'mediaPlaylist.schema.json';

       return (
            <div className="mm-band-inner">
                <div className="mm-band-header-row">
                    <div>
                        <span className="mm-eyebrow">01 / Unified Playback Engine</span>
                        <h2>MediaPlayer: Cinema, Lossless Audio &amp; Streams</h2>
                        <p>
                            Deliver subtitled 4K video, ambient-tinted audio, live HLS/DASH feeds,
                            and mixed-format <code>MediaPlaylistSchema</code> queues through one
                            unified player with automatic platform embeds.
                        </p>
                    </div>

                    <div className="mm-sub-toolbar">
                        <div className="mm-inline-tabs" role="tablist" aria-label="MediaPlayer mode">
                            <span className="mm-tab-label">Mode</span>
                            {PLAYER_MODES.map((m) => (
                                <button
                                    key={m}
                                    type="button"
                                    role="tab"
                                    aria-selected={playerMode === m && inspectorTab === 'player'}
                                    className={
                                        playerMode === m && inspectorTab === 'player' ? 'active' : ''
                                    }
                                    onClick={() => {
                                        setPlayerMode(m);
                                        setInspectorTab('player');
                                    }}
                                >
                                    {m}
                                </button>
                            ))}
                        </div>

                        {playerMode === 'video' && inspectorTab === 'player' && (
                            <div className="mm-inline-tabs" role="group" aria-label="Tenet video source">
                                <span className="mm-tab-label">Source</span>
                                <button
                                    type="button"
                                    className={videoSource === 'direct4k' ? 'active' : ''}
                                    onClick={() => setVideoSource('direct4k')}
                                    title="HTML5 4K stream with WebVTT [CC], Chapters & Mito Controls"
                                >
                                    4K Stream
                                </button>
                                <button
                                    type="button"
                                    className={videoSource === 'yt-trailer' ? 'active' : ''}
                                    onClick={() => setVideoSource('yt-trailer')}
                                    title="Official Tenet YouTube Trailer Embed"
                                >
                                    YouTube
                                </button>
                            </div>
                        )}

                        {playerMode !== 'audio' && inspectorTab === 'player' && (
                            <div className="mm-inline-tabs" role="group" aria-label="Controls dock behavior">
                                <span className="mm-tab-label">Dock</span>
                                {(['static', 'hover-slide'] as MediaControlsVisibilityMode[]).map((b) => (
                                    <button
                                        key={b}
                                        type="button"
                                        className={dockBehavior === b ? 'active' : ''}
                                        onClick={() => setDockBehavior(b)}
                                    >
                                        {b}
                                    </button>
                                ))}
                            </div>
                        )}

                        <div className="mm-inline-tabs" role="tablist" aria-label="Player, TSX Code, or Playlist Schema">
                            <button
                                type="button"
                                className={glassOn && inspectorTab === 'player' ? 'active' : ''}
                                onClick={() => {
                                    setGlassOn((g) => !g);
                                    setInspectorTab('player');
                                }}
                            >
                                ✦ trueGlass
                            </button>
                            <button
                                type="button"
                                role="tab"
                                aria-selected={inspectorTab === 'code'}
                                className={inspectorTab === 'code' ? 'active' : ''}
                                onClick={() =>
                                    setInspectorTab((cur) => (cur === 'code' ? 'player' : 'code'))
                                }
                            >
                                <i className="fa-solid fa-code" aria-hidden="true" />
                                &nbsp;TSX Code
                            </button>
                            <button
                                type="button"
                                role="tab"
                                aria-selected={inspectorTab === 'schema'}
                                className={inspectorTab === 'schema' ? 'active' : ''}
                                onClick={() =>
                                    setInspectorTab((cur) => (cur === 'schema' ? 'player' : 'schema'))
                                }
                            >
                                <i className="fa-solid fa-diagram-project" aria-hidden="true" />
                                &nbsp;Schema
                            </button>
                        </div>
                    </div>
                </div>

                <div className="mm-workbench-card">
                    <div className="mm-card-topbar">
                        <span className="mm-comp-tag">
                            {inspectorTab === 'code'
                                ? 'TSX Implementation • MediaPlayer_Tenet.tsx'
                                : inspectorTab === 'schema'
                                ? 'MediaPlaylistSchema • mediaPlaylist.schema.json'
                                : `<MediaPlayer mode="${playerMode}" design="${design}" />`}
                        </span>

                        <div className="mm-topbar-right">
                            {inspectorTab === 'player' && (
                                <div className="mm-time-sim-cluster">
                                    {playerMode === 'stream' ? (
                                        <span className="mm-time-pill-btn is-playing">
                                            <span className="mm-sim-dot live" />
                                            <span>LIVE • 1080p60</span>
                                        </span>
                                    ) : (
                                        <>
                                            <button
                                                type="button"
                                                className={`mm-time-pill-btn ${
                                                    isClockPlaying || nativeMediaActive ? 'is-playing' : ''
                                                }`}
                                                onClick={() =>
                                                    setTimeDisplayMode((m) =>
                                                        m === 'both' ? 'remaining' : 'both'
                                                    )
                                                }
                                                title="Click to toggle Elapsed / Remaining time display"
                                            >
                                                <span
                                                    className={`mm-sim-dot ${
                                                        isClockPlaying || nativeMediaActive ? 'live' : ''
                                                    }`}
                                                />
                                                <span>
                                                    {timeDisplayMode === 'both'
                                                        ? `${formattedElapsed} / ${formattedRemaining}`
                                                        : `${formattedRemaining} left of ${formattedTotal}`}
                                                </span>
                                            </button>
                                            <button
                                                type="button"
                                                className="mm-time-pill-btn"
                                                onClick={() => setIsClockPlaying((p) => !p)}
                                                title="Toggle simulated time progression"
                                            >
                                                {isClockPlaying ? '❚❚ Sim' : '▶ Sim'}
                                            </button>
                                        </>
                                    )}
                                </div>
                            )}
                            <span className="mm-telemetry-pill">{telemetry}</span>
                        </div>
                    </div>

                    <div className={`mm-stage-well ${stageClass} ${glassOn ? 'glass-backdrop' : ''}`.trim()}>
                        {isCodeOrSchema ? (
                            <div className="mm-schema-window">
                                <div className="mm-schema-header">
                                    <div className="mm-schema-dots">
                                        <span
                                            className="mm-schema-dot close"
                                            onClick={() => setInspectorTab('player')}
                                            title="Return to MediaPlayer"
                                        />
                                        <span className="mm-schema-dot min" />
                                        <span className="mm-schema-dot max" />
                                        <span className="mm-schema-filename">{inspectorFilename}</span>
                                    </div>

                                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                                        <button
                                            type="button"
                                            className="mm-copy-btn"
                                            style={{ position: 'static', width: 'auto', padding: '0 10px' }}
                                            onClick={() => setInspectorTab('player')}
                                        >
                                            <span style={{ fontSize: '0.73rem' }}>← Player</span>
                                        </button>
                                        <button
                                            type="button"
                                            className="mm-copy-btn"
                                            style={{
                                                position: 'static',
                                                width: 'auto',
                                                padding: '0 10px',
                                                opacity: inspectorTab === 'code' ? 1 : 0.65,
                                            }}
                                            onClick={() => setInspectorTab('code')}
                                        >
                                            <span style={{ fontSize: '0.73rem' }}>TSX</span>
                                        </button>
                                        <button
                                            type="button"
                                            className="mm-copy-btn"
                                            style={{
                                                position: 'static',
                                                width: 'auto',
                                                padding: '0 10px',
                                                opacity: inspectorTab === 'schema' ? 1 : 0.65,
                                            }}
                                            onClick={() => setInspectorTab('schema')}
                                        >
                                            <span style={{ fontSize: '0.73rem' }}>Schema</span>
                                        </button>
                                        <button
                                            type="button"
                                            className="mm-copy-btn"
                                            style={{
                                                position: 'static',
                                                width: 'auto',
                                                padding: '0 12px',
                                                gap: '6px',
                                            }}
                                            onClick={() =>
                                                onCopy(inspectorContent, `mp-${inspectorTab}`)
                                            }
                                        >
                                            {copiedId === `mp-${inspectorTab}` ? (
                                                <>
                                                    <i
                                                        className="fa-solid fa-check"
                                                        style={{ color: '#27c93f' }}
                                                    />
                                                    <span style={{ fontSize: '0.74rem' }}>Copied</span>
                                                </>
                                            ) : (
                                                <>
                                                    <i className="fa-regular fa-copy" />
                                                    <span style={{ fontSize: '0.74rem' }}>
                                                        Copy {inspectorTab === 'code' ? 'TSX' : 'Schema'}
                                                    </span>
                                                </>
                                            )}
                                        </button>
                                    </div>
                                </div>

                                <div className="mm-schema-body">
                                    <Suspense
                                        fallback={
                                            <span style={{ color: '#94a3b8', fontSize: '0.84rem' }}>
                                                Loading syntax engine...
                                            </span>
                                        }
                                    >
                                        <LazySyntaxHighlighter
                                            language={inspectorTab === 'code' ? 'tsx' : 'json'}
                                            style={vscDarkPlus}
                                            customStyle={{
                                                margin: 0,
                                                padding: 0,
                                                background: 'transparent',
                                                fontSize: '12.5px',
                                                fontFamily:
                                                    "'Google Sans Code', ui-monospace, SFMono-Regular, monospace",
                                            }}
                                        >
                                            {inspectorContent}
                                        </LazySyntaxHighlighter>
                                    </Suspense>
                                </div>
                            </div>
                        ) : (
                            <div
                                style={{ width: '100%', maxWidth: '940px' }}
                                onLoadedMetadataCapture={handleMediaLoadedMetadataCapture}
                                onTimeUpdateCapture={handleMediaTimeUpdateCapture}
                                onSeekedCapture={handleMediaTimeUpdateCapture}
                            >
                                <MultimediaCellBoundary label="MediaPlayer" resetKey={resetKey}>
                                    <MediaPlayer
                                        key={resetKey}
                                        mode={playerMode}
                                        design={design}
                                        trueGlass={glassOn}
                                        darkMode={darkMode}
                                        backgroundColor={surfaceBg}
                                        darkBackgroundColor={surfaceBg}
                                        controlsBehavior={
                                            playerMode === 'audio' ? 'static' : dockBehavior
                                        }
                                        transparentControls={playerMode !== 'audio'}
                                        enableChromaChecker
                                        src={
                                            playerMode === 'audio'
                                                ? synthWav
                                                : playerMode === 'stream'
                                                ? FOR_BIGGER_BLAZES_MP4
                                                : activeVideoSrc
                                        }
                                        mimeType={
                                            playerMode === 'audio'
                                                ? 'audio/wav'
                                                : videoSource === 'yt-trailer' && playerMode === 'video'
                                                ? undefined
                                                : 'video/mp4'
                                        }
                                        mediaPlaylist={
                                            playerMode === 'playlist' ? playlistSchema : undefined
                                        }
                                        title={
                                            playerMode === 'stream'
                                                ? 'The 100 — Ark Orbital Downlink'
                                                : 'Tenet'
                                        }
                                        movieName={playerMode === 'video' ? 'Tenet' : undefined}
                                        showName={playerMode === 'stream' ? 'The 100' : undefined}
                                        songTitle={
                                            playerMode === 'audio' ? 'You Know My Name' : undefined
                                        }
                                        artist={
                                            playerMode === 'audio'
                                                ? 'Chris Cornell & David Arnold'
                                                : playerMode === 'stream'
                                                ? 'Plex DVR • HLS Edge Relay'
                                                : 'Christopher Nolan'
                                        }
                                        album={
                                            playerMode === 'audio'
                                                ? 'Casino Royale (Original Motion Picture Soundtrack)'
                                                : undefined
                                        }
                                        year={
                                            playerMode === 'audio'
                                                ? 2006
                                                : playerMode === 'stream'
                                                ? 2015
                                                : 2020
                                        }
                                        contentRating={
                                            playerMode === 'audio'
                                                ? '24-BIT FLAC'
                                                : playerMode === 'stream'
                                                ? 'TV-14'
                                                : 'PG-13'
                                        }
                                        rating={
                                            playerMode === 'audio'
                                                ? 8.0
                                                : playerMode === 'stream'
                                                ? 9.1
                                                : 7.3
                                        }
                                        durationSeconds={
                                            playerMode === 'audio'
                                                ? 12
                                                : playerMode === 'stream'
                                                ? 0
                                                : videoSource === 'yt-trailer'
                                                ? 126
                                                : 734
                                        }
                                        totalTime={
                                            playerMode === 'audio'
                                                ? '00:12'
                                                : playerMode === 'stream'
                                                ? 'LIVE'
                                                : videoSource === 'yt-trailer'
                                                ? '02:06'
                                                : '12:14'
                                        }
                                        coverArt={
                                            playerMode === 'audio'
                                                ? IMDB_CATALOG_ART.casinoRoyale.poster
                                                : playerMode === 'stream'
                                                ? IMDB_CATALOG_ART.the100.poster
                                                : IMDB_CATALOG_ART.tenet.poster
                                        }
                                        backdropUrl={
                                            playerMode === 'audio'
                                                ? IMDB_CATALOG_ART.casinoRoyale.backdrop
                                                : playerMode === 'stream'
                                                ? IMDB_CATALOG_ART.the100.backdrop
                                                : IMDB_CATALOG_ART.tenet.backdrop
                                        }
                                        synopsis="Armed with only one word—Tenet—and fighting for the survival of the entire world, the Protagonist journeys through a twilight world of international espionage on a mission that unfolds beyond real time."
                                        genres={['Action', 'Sci-Fi', 'Thriller']}
                                        cast={[
                                            { name: 'John David Washington', role: 'The Protagonist' },
                                            { name: 'Robert Pattinson', role: 'Neil' },
                                            { name: 'Elizabeth Debicki', role: 'Kat' },
                                            { name: 'Kenneth Branagh', role: 'Andrei Sator' },
                                        ]}
                                        subtitles={
                                            playerMode === 'video' && videoSource === 'direct4k'
                                                ? [
                                                      {
                                                          id: 'en',
                                                          src: EN_SUBTITLES_VTT,
                                                          srclang: 'en',
                                                          label: 'English (CC)',
                                                          default: true,
                                                      },
                                                      {
                                                          id: 'fr',
                                                          src: FR_SUBTITLES_VTT,
                                                          srclang: 'fr',
                                                          label: 'Français',
                                                      },
                                                  ]
                                                : undefined
                                        }
                                        chapters={TENET_PLAYER_CHAPTERS}
                                        streamSpecs={
                                            playerMode === 'audio'
                                                ? {
                                                      codec: 'FLAC / PCM',
                                                      resolution: '24-bit / 96kHz',
                                                      bitrateOrMode: 'Direct Play',
                                                  }
                                                : playerMode === 'stream'
                                                ? {
                                                      codec: 'HLS / HEVC',
                                                      resolution: '1080p60',
                                                      bitrateOrMode: 'Adaptive Bitrate',
                                                  }
                                                : videoSource === 'yt-trailer'
                                                ? {
                                                      codec: 'YouTube Embed',
                                                      resolution: '1080p HD',
                                                      spatialOrHdr: 'Official Trailer',
                                                  }
                                                : {
                                                      codec: 'HEVC',
                                                      resolution: '4K IMAX',
                                                      spatialOrHdr: 'HDR10+ • DTS-HD MA',
                                                  }
                                        }
                                        fontFamily="Inter, system-ui, sans-serif"
                                        onPlay={(s) => {
                                            setIsClockPlaying(true);
                                            setTelemetry(
                                                `Playing "${s.activeTrack.title}" • ambient=${s.ambientColor}`
                                            );
                                        }}
                                        onPause={(s) => {
                                            setNativeMediaActive(false);
                                            setIsClockPlaying(false);
                                            setTelemetry(`Paused "${s.activeTrack.title}"`);
                                        }}
                                        onTimeUpdate={(sec, snap) => {
                                            setNativeMediaActive(true);
                                            setElapsedSec(Math.floor(sec));
                                            if (snap.duration > 0) {
                                                setDurationSec(Math.round(snap.duration));
                                            }
                                        }}
                                        onTrackChange={(trk, idx) => {
                                            setElapsedSec(0);
                                            if (trk.durationSeconds) setDurationSec(trk.durationSeconds);
                                            setTelemetry(
                                                `Queue Track #${idx + 1}: "${trk.title}" (${trk.mediaType})`
                                            );
                                        }}
                                    />
                                </MultimediaCellBoundary>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        );
    }
);
MediaPlayerShowcaseBand.displayName = 'MediaPlayerShowcaseBand';

/* -------------------------------------------------------------------------- */
/* BAND 02: MEDIACONTROLS DECK & STANDALONE TRANSPORT PRIMITIVES              */
/* -------------------------------------------------------------------------- */

const MediaControlsShowcaseBand = memo(
    ({ design, darkMode }: { design: MultimediaDesignVariant; darkMode: boolean }) => {
        const [deckLayout, setDeckLayout] = useState<MediaControlsLayout>('stacked');
        const [deckStatus, setDeckStatus] = useState<string>(
            'Transport ready • Click timecode to toggle elapsed / remaining readout.'
        );

        const [standalonePlaying, setStandalonePlaying] = useState<boolean>(true);
        const [standaloneSec, setStandaloneSec] = useState<number>(315);
        const standaloneDuration = 900;

        useEffect(() => {
            if (!standalonePlaying) return;
            const id = setInterval(() => {
                setStandaloneSec((s) => (s + 1 >= standaloneDuration ? 0 : s + 1));
            }, 1000);
            return () => clearInterval(id);
        }, [standalonePlaying]);

        const stageClass =
            design === 'neumorphic'
                ? 'stage-neumorphic'
                : design === 'skeuomorphic'
                ? 'stage-skeuomorphic'
                : '';

        const surfaceBg =
            design === 'neumorphic'
                ? darkMode
                    ? '#1b1f27'
                    : '#e4ebf5'
                : design === 'skeuomorphic'
                ? darkMode
                    ? '#181e2c'
                    : '#e6ebf2'
                : darkMode
                ? '#12151c'
                : '#ffffff';

        const accentHex = darkMode ? '#38bdf8' : '#4f46e5';
        const resetDeckKey = `mctrl-deck-${design}-${darkMode}-${deckLayout}`;
        const resetStandaloneKey = `mctrl-standalone-${design}-${darkMode}`;

        return (
            <div className="mm-band-inner">
                <div className="mm-band-header-row">
                    <div>
                        <span className="mm-eyebrow">02 / Transport &amp; Standalone Primitives</span>
                        <h2>MediaControls: Composite Decks &amp; Atomic Medallions</h2>
                        <p>
                            Sync <code>&lt;MediaControls /&gt;</code> two-way with any native{' '}
                            <code>&lt;audio&gt;</code> or <code>&lt;video&gt;</code> ref without
                            manual event boilerplate, or compose{' '}
                            <code>&lt;MediaPlayPauseButton /&gt;</code>,{' '}
                            <code>&lt;MediaStopButton /&gt;</code>, and{' '}
                            <code>&lt;MediaProgressTrack /&gt;</code> standalone in custom layouts.
                        </p>
                    </div>

                    <div className="mm-inline-tabs" role="tablist" aria-label="MediaControls layout">
                        <span className="mm-tab-label">Deck Layout</span>
                        {CONTROLS_LAYOUTS.map((ly) => (
                            <button
                                key={ly}
                                type="button"
                                role="tab"
                                aria-selected={deckLayout === ly}
                                className={deckLayout === ly ? 'active' : ''}
                                onClick={() => setDeckLayout(ly)}
                            >
                                {ly}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="mm-controls-split">
                    {/* Left: Full Turnkey MediaControls Deck */}
                    <div className="mm-workbench-card">
                        <div className="mm-card-topbar">
                            <span className="mm-comp-tag">
                                &lt;MediaControls layout=&quot;{deckLayout}&quot; /&gt;
                            </span>
                            <span className="mm-telemetry-pill">{deckStatus}</span>
                        </div>

                        <div className={`mm-stage-well ${stageClass}`.trim()} style={{ flex: 1 }}>
                            <MultimediaCellBoundary label="MediaControls" resetKey={resetDeckKey}>
                                <MediaControls
                                    key={resetDeckKey}
                                    design={design}
                                    layout={deckLayout}
                                    darkMode={darkMode}
                                    backgroundColor={surfaceBg}
                                    darkBackgroundColor={surfaceBg}
                                    accentColor={accentHex}
                                    darkAccentColor={accentHex}
                                    defaultCurrentTime={923}
                                    duration={2080}
                                    bufferedTime={1460}
                                    showStop={deckLayout === 'stacked'}
                                    showVolume
                                    showSpeed={deckLayout !== 'minimal'}
                                    pulseBehavior="playing"
                                    nowPlaying={{
                                        title: 'Casino Royale (2006)',
                                        subtitle: 'David Arnold • Plex Direct Play',
                                        artworkUrl: IMDB_CATALOG_ART.casinoRoyale.poster,
                                        streamLabel: 'FLAC 24-bit',
                                    }}
                                    chapters={CONTROLS_DECK_CHAPTERS}
                                    fontFamily="Inter, system-ui, sans-serif"
                                    onActionClick={(act, _e, snap) =>
                                        setDeckStatus(
                                            `Action "${act}" @ ${formatMediaTime(snap.currentTime)} (${
                                                snap.activeChapter?.title || 'Track'
                                            })`
                                        )
                                    }
                                    onRateChange={(r) => setDeckStatus(`Playback rate -> ${r}x`)}
                                />
                            </MultimediaCellBoundary>
                        </div>
                    </div>

                    {/* Right: Standalone Transport Subcomponents */}
                    <div className="mm-workbench-card">
                        <div className="mm-card-topbar">
                            <span className="mm-comp-tag">Standalone Transport Primitives</span>
                            <span className="mm-telemetry-pill">
                                {standalonePlaying ? '● Playing' : 'Paused'} •{' '}
                                {formatMediaTime(standaloneSec)} / -
                                {formatMediaTime(Math.max(0, standaloneDuration - standaloneSec))}
                            </span>
                        </div>

                        <div className={`mm-stage-well ${stageClass}`.trim()} style={{ flex: 1 }}>
                            <MultimediaCellBoundary label="StandaloneControls" resetKey={resetStandaloneKey}>
                                <div key={resetStandaloneKey} className="mm-standalone-cluster">
                                    <div className="mm-standalone-medallions">
                                        <MediaRewindButton
                                            design={design}
                                            darkMode={darkMode}
                                            size="sm"
                                            backgroundColor={surfaceBg}
                                            darkBackgroundColor={surfaceBg}
                                            accentColor={accentHex}
                                            darkAccentColor={accentHex}
                                            label="-15s"
                                            showLabel
                                            onClick={() =>
                                                setStandaloneSec((s) => Math.max(0, s - 15))
                                            }
                                        />

                                        <MediaPlayPauseButton
                                            design={design}
                                            darkMode={darkMode}
                                            size="lg"
                                            backgroundColor={surfaceBg}
                                            darkBackgroundColor={surfaceBg}
                                            accentColor={accentHex}
                                            darkAccentColor={accentHex}
                                            isPlaying={standalonePlaying}
                                            pulseBehavior="playing"
                                            onTogglePlay={(next) => setStandalonePlaying(next)}
                                        />

                                        <MediaForwardButton
                                            design={design}
                                            darkMode={darkMode}
                                            size="sm"
                                            backgroundColor={surfaceBg}
                                            darkBackgroundColor={surfaceBg}
                                            accentColor={accentHex}
                                            darkAccentColor={accentHex}
                                            label="+15s"
                                            showLabel
                                            onClick={() =>
                                                setStandaloneSec((s) =>
                                                    Math.min(standaloneDuration, s + 15)
                                                )
                                            }
                                        />

                                        <MediaStopButton
                                            design={design}
                                            darkMode={darkMode}
                                            size="sm"
                                            backgroundColor={surfaceBg}
                                            darkBackgroundColor={surfaceBg}
                                            accentColor="#ef4444"
                                            darkAccentColor="#ef4444"
                                            showLabel
                                            onClick={() => {
                                                setStandalonePlaying(false);
                                                setStandaloneSec(0);
                                            }}
                                        />
                                    </div>

                                    <div className="mm-standalone-scrubber">
                                        <MediaProgressTrack
                                            design={design}
                                            darkMode={darkMode}
                                            backgroundColor={surfaceBg}
                                            darkBackgroundColor={surfaceBg}
                                            accentColor={accentHex}
                                            darkAccentColor={accentHex}
                                            currentTime={standaloneSec}
                                            duration={standaloneDuration}
                                            bufferedTime={680}
                                            chapters={[
                                                { id: 'sc-1', title: 'Buffer Init', startTimeSeconds: 0 },
                                                { id: 'sc-2', title: 'Direct Play Lock', startTimeSeconds: 300 },
                                                { id: 'sc-3', title: 'End Marker', startTimeSeconds: 660 },
                                            ]}
                                            onSeek={(sec) => setStandaloneSec(Math.round(sec))}
                                        />
                                        <div className="mm-standalone-times">
                                            <MediaCurrentTime
                                                design={design}
                                                darkMode={darkMode}
                                                seconds={standaloneSec}
                                                durationSeconds={standaloneDuration}
                                                accentColor={accentHex}
                                                darkAccentColor={accentHex}
                                            />
                                            <MediaTotalTime
                                                design={design}
                                                darkMode={darkMode}
                                                seconds={standaloneDuration}
                                            />
                                        </div>
                                    </div>
                                </div>
                            </MultimediaCellBoundary>
                        </div>
                    </div>
                </div>
            </div>
        );
    }
);
MediaControlsShowcaseBand.displayName = 'MediaControlsShowcaseBand';

/* -------------------------------------------------------------------------- */
/* BAND 03: MEDIACARD & PLEX / JELLYFIN AD-HOC NORMALIZERS + DX INSPECTOR     */
/* -------------------------------------------------------------------------- */

type NormalizedMediaItem = ReturnType<typeof normalizeJellyfinMedia>;
type NormalizedCastList = NormalizedMediaItem['cast'];

/**
 * Strips unreachable mock `.home.lan` image URLs generated by local-server DTO demos
 * and hydrates verified HTTPS actor portraits so cast avatars fall back cleanly offline
 * and render real portraits online.
 */
const sanitizeCastAvatars = (
    castList: NormalizedCastList,
    portraitLookup: Record<string, string>
): NormalizedCastList => {
    if (!Array.isArray(castList)) return castList;
    return castList.map((member) => {
        const record: Record<string, unknown> = {
            ...(member as unknown as Record<string, unknown>),
        };
        const actorKey =
            typeof record.name === 'string' ? record.name.trim().toLowerCase() : '';
        const verifiedPortrait = actorKey ? portraitLookup[actorKey] : undefined;

        let replacedMockUrl = false;
        for (const [key, val] of Object.entries(record)) {
            if (typeof val === 'string' && /\.home\.lan\b/i.test(val)) {
                if (verifiedPortrait) {
                    record[key] = verifiedPortrait;
                } else {
                    delete record[key];
                }
                replacedMockUrl = true;
            }
        }

        if (verifiedPortrait && !replacedMockUrl) {
            record.avatarUrl = verifiedPortrait;
        }

        return record as unknown as NonNullable<NormalizedCastList>[number];
    });
};

const RAW_PLEX_EPISODE_DTO = {
    ratingKey: '58204',
    type: 'episode',
    grandparentTitle: 'Fringe',
    title: 'Entrada',
    parentIndex: 3,
    index: 8,
    year: 2010,
    contentRating: 'TV-14',
    audienceRating: 9.5,
    duration: 2640 * 1000,
    viewOffset: 1320 * 1000,
    summary:
        'FBI Special Agent Olivia Dunham races to return from the parallel universe while Walter and Peter uncover a shapeshifter device in Boston.',
    Director: [{ tag: 'Brad Anderson' }],
    Genre: [{ tag: 'Sci-Fi' }, { tag: 'Mystery' }, { tag: 'Thriller' }],
    Role: [
        { id: 'fr-1', tag: 'Anna Torv', role: 'Olivia Dunham' },
        { id: 'fr-2', tag: 'Joshua Jackson', role: 'Peter Bishop' },
        { id: 'fr-3', tag: 'John Noble', role: 'Dr. Walter Bishop' },
        { id: 'fr-4', tag: 'Lance Reddick', role: 'Phillip Broyles' },
    ],
    Media: [{ videoResolution: '4k', videoCodec: 'hevc', audioCodec: 'truehd atmos' }],
};

const RAW_JELLYFIN_EPISODE_DTO = {
    Id: 'jf-the100-s02e16',
    SeriesName: 'The 100',
    Name: 'Blood Must Have Blood',
    Type: 'Episode',
    ParentIndexNumber: 2,
    IndexNumber: 16,
    ProductionYear: 2015,
    OfficialRating: 'TV-14',
    CommunityRating: 9.1,
    Overview:
        'Ninety-seven years after a nuclear apocalypse, Clarke and Bellamy confront Mount Weather command as the Grounder alliance fractures.',
    RunTimeTicks: 2580 * 10_000_000,
    Genres: ['Sci-Fi', 'Drama', 'Post-Apocalyptic'],
    People: [
        { Id: 'p1', Name: 'Dean White', Type: 'Director' },
        { Id: 'c1', Name: 'Eliza Taylor', Role: 'Clarke Griffin', Type: 'Actor' },
        { Id: 'c2', Name: 'Bob Morley', Role: 'Bellamy Blake', Type: 'Actor' },
        { Id: 'c3', Name: 'Marie Avgeropoulos', Role: 'Octavia Blake', Type: 'Actor' },
        { Id: 'c4', Name: 'Alycia Debnam-Carey', Role: 'Lexa', Type: 'Actor' },
    ],
    UserData: {
        Played: false,
        IsFavorite: true,
        PlaybackPositionTicks: 1490 * 10_000_000,
        PlayedPercentage: 58,
    },
    MediaStreams: [
        { Type: 'Video', Width: 3840, Codec: 'hevc', VideoRangeType: 'HDR10' },
        { Type: 'Audio', Codec: 'eac3', DisplayTitle: 'Dolby Atmos' },
    ],
};

const TENET_MEDIA_ITEM_DATA = {
    id: 'imdb-tt6723592',
    title: 'Tenet',
    subtitle: 'Time runs out.',
    year: 2020,
    creator: 'Christopher Nolan',
    runtimeMinutes: 150,
    rating: 4.4,
    maxRating: 5,
    contentRating: 'PG-13',
    synopsis:
        'Armed with only one word—Tenet—and fighting for the survival of the entire world, the Protagonist journeys through a twilight world of international espionage on a mission that unfolds beyond real time.',
    posterUrl: IMDB_CATALOG_ART.tenet.poster,
    backdropUrl: IMDB_CATALOG_ART.tenet.backdrop,
    genres: ['Action', 'Sci-Fi', 'Thriller'],
    cast: [
        { id: 'tn-1', name: 'John David Washington', character: 'The Protagonist' },
        { id: 'tn-2', name: 'Robert Pattinson', character: 'Neil' },
        { id: 'tn-3', name: 'Elizabeth Debicki', character: 'Kat' },
        { id: 'tn-4', name: 'Kenneth Branagh', character: 'Andrei Sator' },
        { id: 'tn-5', name: 'Michael Caine', character: 'Sir Michael Crosby' },
    ],
    resumePositionSeconds: 3420,
    durationSeconds: 9000,
    streamInfo: {
        resolution: '4K',
        hdrFormat: 'HDR10+',
        audioCodec: 'DTS-HD MA 5.1',
        deliveryMode: 'Direct Play',
    },
};

const buildMediaCardSchemaJson = (source: MediaCardSourceId): string => {
    if (source === 'plex') return JSON.stringify(RAW_PLEX_EPISODE_DTO, null, 2);
    if (source === 'jellyfin') return JSON.stringify(RAW_JELLYFIN_EPISODE_DTO, null, 2);
    return JSON.stringify(TENET_MEDIA_ITEM_DATA, null, 2);
};

const buildMediaCardTsxSnippet = (
    source: MediaCardSourceId,
    layout: MediaCardLayout,
    design: MultimediaDesignVariant
): string => {
    if (source === 'plex') {
        return `import React, { useMemo } from 'react';
import { MediaCard, normalizePlexMedia } from '@emeraldemperaur/mito-ui';
import plexEpisodeDto from './plexEpisodeDto.schema.json';

export const PlexEpisodeTile = ({ plexToken }: { plexToken: string }) => {
  const mediaItem = useMemo(
    () =>
      normalizePlexMedia(
        plexEpisodeDto,
        process.env.NEXT_PUBLIC_PLEX_SERVER_URL ?? 'https://plex.home.lan',
        plexToken
      ),
    [plexToken]
  );

  return (
    <MediaCard
      media={mediaItem}
      layout="${layout}"
      design="${design}"
      darkMode
      accentColor="#e5a00d"
      runtimeFormat="hm"
      onPlay={(item, resumeSeconds) =>
        console.log(\`Launching Plex Direct Play: \${item.title} @ \${resumeSeconds ?? 0}s\`)
      }
      onCastClick={(actor) => console.log('Filter library by actor:', actor.name)}
      onGenreClick={(genre) => console.log('Filter library by genre:', genre)}
    />
  );
};`;
    }

    if (source === 'jellyfin') {
        return `import React, { useMemo } from 'react';
import { MediaCard, normalizeJellyfinMedia } from '@emeraldemperaur/mito-ui';
import jellyfinItemDto from './jellyfinEpisodeDto.schema.json';

export const JellyfinEpisodeTile = () => {
  const mediaItem = useMemo(
    () =>
      normalizeJellyfinMedia(
        jellyfinItemDto,
        process.env.NEXT_PUBLIC_JELLYFIN_URL ?? 'https://jellyfin.home.lan'
      ),
    []
  );

  return (
    <MediaCard
      media={mediaItem}
      layout="${layout}"
      design="${design}"
      darkMode
      accentColor="#10b981"
      runtimeFormat="hm"
      onPlay={(item, resumeSeconds) =>
        console.log(\`Resuming Jellyfin stream: \${item.title} @ \${resumeSeconds ?? 0}s\`)
      }
      onToggleFavorite={(isFav, item) =>
        console.log(\`POST /Users/Me/FavoriteItems/\${item.id} -> \${isFav}\`)
      }
      onToggleWatched={(watched, item) =>
        console.log(\`POST /Users/Me/PlayedItems/\${item.id} -> \${watched}\`)
      }
    />
  );
};`;
    }

    return `import React from 'react';
import { MediaCard, type MediaItemData } from '@emeraldemperaur/mito-ui';
import tenetCatalogJson from './tenetMediaItem.schema.json';

const tenetMedia = tenetCatalogJson as MediaItemData;

export const TenetCinemaCard = () => (
  <MediaCard
    media={tenetMedia}
    layout="${layout}"
    design="${design}"
    darkMode
    accentColor="#f59e0b"
    runtimeFormat="hm"
    onPlay={(item, resumeSeconds) =>
      console.log(\`Starting 4K IMAX playback: \${item.title} @ \${resumeSeconds ?? 0}s\`)
    }
    onToggleWatchlist={(queued, item) =>
      console.log(\`Watchlist=\${queued} for \${item.title}\`)
    }
  />
);`;
};

const MediaCardShowcaseBand = memo(
    ({
        design,
        darkMode,
        copiedId,
        onCopy,
    }: {
        design: MultimediaDesignVariant;
        darkMode: boolean;
        copiedId: string | null;
        onCopy: (text: string, id: string) => void;
    }) => {
        const [cardLayout, setCardLayout] = useState<MediaCardLayout>('cinematic');
        const [sourcePreset, setSourcePreset] = useState<MediaCardSourceId>('plex');
        const [inspectorTab, setInspectorTab] = useState<MediaCardInspectorTab>('card');
        const [cardStatus, setCardStatus] = useState<string>(
            'Hydrated via normalizePlexMedia(plexDto, serverUrl, token) — click Resume, Cast, or Genre pills.'
        );

        const fringeBackdrop = useFringeVerifiedBackdrop();
        const fringePortraits = useTvShowCastPortraits('Fringe');
        const the100Portraits = useTvShowCastPortraits('The 100');

        const plexNormalizedItem = useMemo(() => {
            const base = normalizePlexMedia(RAW_PLEX_EPISODE_DTO, 'https://plex.home.lan');
            return {
                ...base,
                posterUrl: IMDB_CATALOG_ART.fringe.poster,
                backdropUrl: fringeBackdrop,
                cast: sanitizeCastAvatars(base.cast, fringePortraits),
                streamInfo: {
                    resolution: '4K',
                    hdrFormat: 'Dolby Vision',
                    audioCodec: 'TrueHD Atmos',
                    deliveryMode: 'Direct Play',
                    serverName: 'Plex Media Server',
                },
            };
        }, [fringeBackdrop, fringePortraits]);

        const jellyfinNormalizedItem = useMemo(() => {
            const base = normalizeJellyfinMedia(
                RAW_JELLYFIN_EPISODE_DTO,
                'https://jellyfin.home.lan'
            );
            return {
                ...base,
                posterUrl: IMDB_CATALOG_ART.the100.poster,
                backdropUrl: IMDB_CATALOG_ART.the100.backdrop,
                cast: sanitizeCastAvatars(base.cast, the100Portraits),
            };
        }, [the100Portraits]);

        const activeMedia =
            sourcePreset === 'plex'
                ? plexNormalizedItem
                : sourcePreset === 'jellyfin'
                ? jellyfinNormalizedItem
                : TENET_MEDIA_ITEM_DATA;

        const accentHex =
            sourcePreset === 'plex'
                ? '#e5a00d'
                : sourcePreset === 'jellyfin'
                ? '#10b981'
                : '#f59e0b';

        const stageClass =
            design === 'neumorphic'
                ? 'stage-neumorphic'
                : design === 'skeuomorphic'
                ? 'stage-skeuomorphic'
                : '';

        const surfaceBg =
            design === 'neumorphic'
                ? darkMode
                    ? '#1b1f27'
                    : '#e4ebf5'
                : design === 'skeuomorphic'
                ? darkMode
                    ? '#181e2c'
                    : '#e6ebf2'
                : darkMode
                ? '#0d111a'
                : '#ffffff';

        const cardTsxSnippet = useMemo(
            () => buildMediaCardTsxSnippet(sourcePreset, cardLayout, design),
            [sourcePreset, cardLayout, design]
        );
        const cardSchemaJson = useMemo(
            () => buildMediaCardSchemaJson(sourcePreset),
            [sourcePreset]
        );

        const schemaFilename =
            sourcePreset === 'plex'
                ? 'plexEpisodeDto.schema.json'
                : sourcePreset === 'jellyfin'
                ? 'jellyfinEpisodeDto.schema.json'
                : 'tenetMediaItem.schema.json';

        const tsxFilename =
            sourcePreset === 'plex'
                ? 'MediaCard_PlexAdapter.tsx'
                : sourcePreset === 'jellyfin'
                ? 'MediaCard_JellyfinAdapter.tsx'
                : 'MediaCard_TenetCatalog.tsx';

        const isCodeOrSchema = inspectorTab === 'code' || inspectorTab === 'schema';
        const inspectorContent = inspectorTab === 'code' ? cardTsxSnippet : cardSchemaJson;
        const inspectorFilename = inspectorTab === 'code' ? tsxFilename : schemaFilename;

        const resetKey = `mcard-${design}-${darkMode}-${cardLayout}-${sourcePreset}`;

        return (
            <div className="mm-band-inner">
                <div className="mm-band-header-row">
                    <div>
                        <span className="mm-eyebrow">03 / Catalog &amp; Server Normalizers</span>
                        <h2>MediaCard: Ad-Hoc Plex, Jellyfin &amp; Content Tiles</h2>
                        <p>
                            Map raw <strong>Plex</strong> (<code>normalizePlexMedia</code>),{' '}
                            <strong>Jellyfin / Emby</strong> (<code>normalizeJellyfinMedia</code>),
                            or <strong>TMDB & IMDb</strong> responses straight into 4K/HDR catalog
                            cards with resume progress, cast strips, and library actions.
                        </p>
                    </div>

                    <div className="mm-sub-toolbar">
                        <div className="mm-inline-tabs" role="tablist" aria-label="MediaCard layout">
                            <span className="mm-tab-label">Layout</span>
                            {CARD_LAYOUTS.map((ly) => (
                                <button
                                    key={ly}
                                    type="button"
                                    role="tab"
                                    aria-selected={cardLayout === ly && inspectorTab === 'card'}
                                    className={cardLayout === ly && inspectorTab === 'card' ? 'active' : ''}
                                    onClick={() => {
                                        setCardLayout(ly);
                                        setInspectorTab('card');
                                    }}
                                >
                                    {ly}
                                </button>
                            ))}
                        </div>

                        <div className="mm-inline-tabs" role="tablist" aria-label="MediaCard data adapter">
                            <span className="mm-tab-label">Adapter</span>
                            <button
                                type="button"
                                className={sourcePreset === 'plex' ? 'active' : ''}
                                onClick={() => {
                                    setSourcePreset('plex');
                                    setCardStatus(
                                        'Adapter: normalizePlexMedia() • Fringe (IMDb tt1119644)'
                                    );
                                }}
                            >
                                Plex
                            </button>
                            <button
                                type="button"
                                className={sourcePreset === 'jellyfin' ? 'active' : ''}
                                onClick={() => {
                                    setSourcePreset('jellyfin');
                                    setCardStatus(
                                        'Adapter: normalizeJellyfinMedia() • The 100 (IMDb tt2661044)'
                                    );
                                }}
                            >
                                Jellyfin
                            </button>
                            <button
                                type="button"
                                className={sourcePreset === 'cinema' ? 'active' : ''}
                                onClick={() => {
                                    setSourcePreset('cinema');
                                    setCardStatus(
                                        'Declarative MediaItemData • Tenet (IMDb tt6723592)'
                                    );
                                }}
                            >
                                4K Movie
                            </button>
                        </div>

                        <div
                            className="mm-inline-tabs"
                            role="tablist"
                            aria-label="MediaCard TSX Code or Adapter Schema"
                        >
                            <button
                                type="button"
                                role="tab"
                                aria-selected={inspectorTab === 'code'}
                                className={inspectorTab === 'code' ? 'active' : ''}
                                onClick={() =>
                                    setInspectorTab((cur) => (cur === 'code' ? 'card' : 'code'))
                                }
                            >
                                <i className="fa-solid fa-code" aria-hidden="true" />
                                &nbsp;TSX Code
                            </button>
                            <button
                                type="button"
                                role="tab"
                                aria-selected={inspectorTab === 'schema'}
                                className={inspectorTab === 'schema' ? 'active' : ''}
                                onClick={() =>
                                    setInspectorTab((cur) => (cur === 'schema' ? 'card' : 'schema'))
                                }
                            >
                                <i className="fa-solid fa-diagram-project" aria-hidden="true" />
                                &nbsp;Schema / Adapter
                            </button>
                        </div>
                    </div>
                </div>

                <div className="mm-workbench-card">
                    <div className="mm-card-topbar">
                        <span className="mm-comp-tag">
                            {inspectorTab === 'code'
                                ? `TSX Implementation • ${tsxFilename}`
                                : inspectorTab === 'schema'
                                ? `Upstream Payload • ${schemaFilename}`
                                : `<MediaCard layout="${cardLayout}" design="${design}" />`}
                        </span>
                        <span className="mm-telemetry-pill">{cardStatus}</span>
                    </div>

                    <div
                        className={`mm-stage-well ${stageClass}`.trim()}
                        onErrorCapture={(e) => {
                            if (e.target instanceof HTMLImageElement) {
                                e.target.style.display = 'none';
                            }
                        }}
                    >
                        {isCodeOrSchema ? (
                            <div className="mm-schema-window">
                                <div className="mm-schema-header">
                                    <div className="mm-schema-dots">
                                        <span
                                            className="mm-schema-dot close"
                                            onClick={() => setInspectorTab('card')}
                                            title="Return to MediaCard"
                                        />
                                        <span className="mm-schema-dot min" />
                                        <span className="mm-schema-dot max" />
                                        <span className="mm-schema-filename">{inspectorFilename}</span>
                                    </div>

                                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                                        <button
                                            type="button"
                                            className="mm-copy-btn"
                                            style={{ position: 'static', width: 'auto', padding: '0 10px' }}
                                            onClick={() => setInspectorTab('card')}
                                        >
                                            <span style={{ fontSize: '0.73rem' }}>← Card</span>
                                        </button>
                                        <button
                                            type="button"
                                            className="mm-copy-btn"
                                            style={{
                                                position: 'static',
                                                width: 'auto',
                                                padding: '0 10px',
                                                opacity: inspectorTab === 'code' ? 1 : 0.65,
                                            }}
                                            onClick={() => setInspectorTab('code')}
                                        >
                                            <span style={{ fontSize: '0.73rem' }}>TSX</span>
                                        </button>
                                        <button
                                            type="button"
                                            className="mm-copy-btn"
                                            style={{
                                                position: 'static',
                                                width: 'auto',
                                                padding: '0 10px',
                                                opacity: inspectorTab === 'schema' ? 1 : 0.65,
                                            }}
                                            onClick={() => setInspectorTab('schema')}
                                        >
                                            <span style={{ fontSize: '0.73rem' }}>DTO / Schema</span>
                                        </button>
                                        <button
                                            type="button"
                                            className="mm-copy-btn"
                                            style={{
                                                position: 'static',
                                                width: 'auto',
                                                padding: '0 12px',
                                                gap: '6px',
                                            }}
                                            onClick={() =>
                                                onCopy(
                                                    inspectorContent,
                                                    `mc-${sourcePreset}-${inspectorTab}`
                                                )
                                            }
                                        >
                                            {copiedId === `mc-${sourcePreset}-${inspectorTab}` ? (
                                                <>
                                                    <i
                                                        className="fa-solid fa-check"
                                                        style={{ color: '#27c93f' }}
                                                    />
                                                    <span style={{ fontSize: '0.74rem' }}>Copied</span>
                                                </>
                                            ) : (
                                                <>
                                                    <i className="fa-regular fa-copy" />
                                                    <span style={{ fontSize: '0.74rem' }}>
                                                        Copy {inspectorTab === 'code' ? 'TSX' : 'Schema'}
                                                    </span>
                                                </>
                                            )}
                                        </button>
                                    </div>
                                </div>

                                <div className="mm-schema-body">
                                    <Suspense
                                        fallback={
                                            <span style={{ color: '#94a3b8', fontSize: '0.84rem' }}>
                                                Loading syntax engine...
                                            </span>
                                        }
                                    >
                                        <LazySyntaxHighlighter
                                            language={inspectorTab === 'code' ? 'tsx' : 'json'}
                                            style={vscDarkPlus}
                                            customStyle={{
                                                margin: 0,
                                                padding: 0,
                                                background: 'transparent',
                                                fontSize: '12.5px',
                                                fontFamily:
                                                    "'Google Sans Code', ui-monospace, SFMono-Regular, monospace",
                                            }}
                                        >
                                            {inspectorContent}
                                        </LazySyntaxHighlighter>
                                    </Suspense>
                                </div>
                            </div>
                        ) : (
                            <MultimediaCellBoundary label="MediaCard" resetKey={resetKey}>
                                <MediaCard
                                    key={resetKey}
                                    media={activeMedia}
                                    layout={cardLayout}
                                    design={design}
                                    darkMode={darkMode}
                                    backgroundColor={surfaceBg}
                                    darkBackgroundColor={surfaceBg}
                                    accentColor={accentHex}
                                    darkAccentColor={accentHex}
                                    ambientGlowColor="rgba(199, 147, 75, 0.42)"
                                    runtimeFormat="hm"
                                    fontFamily="Inter, system-ui, sans-serif"
                                    onPlay={(item, resumeAt) =>
                                        setCardStatus(
                                            `Plex/Server PlayQueue: "${item.title}" resuming @ ${resumeAt ?? 0}s`
                                        )
                                    }
                                    onToggleFavorite={(fav, item) =>
                                        setCardStatus(`Favorite=${fav} on "${item.title}"`)
                                    }
                                    onToggleWatchlist={(wl, item) =>
                                        setCardStatus(`Watchlist=${wl} on "${item.title}"`)
                                    }
                                    onToggleWatched={(w, item) =>
                                        setCardStatus(`Watched=${w} on "${item.title}"`)
                                    }
                                    onCastClick={(actor) =>
                                        setCardStatus(
                                            `Cast filter: ${actor.name} (${actor.character || 'Role'})`
                                        )
                                    }
                                    onGenreClick={(genre) =>
                                        setCardStatus(`Library genre filter: "${genre}"`)
                                    }
                                />
                            </MultimediaCellBoundary>
                        )}
                    </div>
                </div>
            </div>
        );
    }
);
MediaCardShowcaseBand.displayName = 'MediaCardShowcaseBand';

/* -------------------------------------------------------------------------- */
/* SECTION 04: SMART HOME INTERCOM CONFIGS & IPAD SIMULATOR                   */
/* -------------------------------------------------------------------------- */

interface IntercomScenarioConfig {
    id: IntercomScenarioId;
    label: string;
    shortLabel: string;
    protocolBadge: string;
    logoImg: string;
    accentColor: string;
    providerType: IntercomProviderType;
    stationTitle: string;
    stationSubtitle: string;
    summary: string;
    cliCommand: string;
}

const INTERCOM_SCENARIOS: readonly IntercomScenarioConfig[] = [
    {
        id: 'butterflymx',
        label: 'ButterflyMX Access',
        shortLabel: 'ButterflyMX',
        protocolBadge: 'REST • Door Relay',
        logoImg: butterflyMXIcon,
        accentColor: '#10b981',
        providerType: 'butterflymx',
        stationTitle: 'The Mito Residences',
        stationSubtitle: 'Main Lobby • ButterflyMX Panel',
        summary:
            'ButterflyMX vestibule directory sync, magnetic door-strike release (🔑), visitor QR passes, and T9 unit lookup—paired with Twilio Voice or SIP/WebRTC for browser audio.',
        cliCommand:
            'npx @emeraldemperaur/mito-ui add Intercom --provider butterflymx --layout console --design skeuomorphic',
    },
    {
        id: 'twilio',
        label: 'Twilio Voice & SIP',
        shortLabel: 'Twilio SIP',
        protocolBadge: '@twilio/voice-sdk',
        logoImg: TWILIO_PROVIDER_LOGO,
        accentColor: '#f43f5e',
        providerType: 'twilio',
        stationTitle: 'Twilio Concierge Trunk',
        stationSubtitle: 'Elastic SIP • ITU-T Q.23 DTMF',
        summary:
            'Full @twilio/voice-sdk Device & Call WebRTC integration with JWT VoiceGrant token refresh, Elastic SIP PSTN dialing, and live ITU-T Q.23 DTMF forwarding.',
        cliCommand:
            'npx @emeraldemperaur/mito-ui add Intercom --provider twilio --layout handset --design skeuomorphic',
    },
    {
        id: 'http-pager',
        label: 'HTTP & Email Pager',
        shortLabel: 'HTTP/Email Pager',
        protocolBadge: 'PTT • REST / SMTP',
        logoImg: HTTP_PAGER_PROVIDER_LOGO,
        accentColor: '#0d9488',
        providerType: 'http-pager',
        stationTitle: 'Whole-Home & Zone Pager',
        stationSubtitle: 'Push-to-Talk • HTTP & Email Relay',
        summary:
            'Captures Push-to-Talk MediaRecorder voice pages or pre-recorded audio announcements and dispatches multipart HTTP webhooks or Base64 Email alerts.',
        cliCommand:
            'npx @emeraldemperaur/mito-ui add Intercom --provider http-pager --pager true --design skeuomorphic',
    },
    {
        id: 'home-assistant',
        label: 'Home Assistant Hub',
        shortLabel: 'Home Assistant',
        protocolBadge: 'MQTT • SQLite',
        logoImg: HOME_ASSISTANT_DOCK_LOGO,
        accentColor: '#0ea5e9',
        providerType: 'sip-webrtc',
        stationTitle: 'Home Assistant Wall-Pad',
        stationSubtitle: 'Room-to-Room • Garage & Optimus Bay',
        summary:
            'Coordinates smart-home room extensions, playable two-tone PA chimes, and SQLite/localStorage call audit persistence from a unified wall-pad.',
        cliCommand:
            'npx @emeraldemperaur/mito-ui add Intercom --provider sip-webrtc --layout kiosk --design skeuomorphic',
    },
];

/** Builds the IntercomContactsBookSchema + Notifications JSON file consumed directly by the TSX snippet */
const buildIntercomDirectorySchemaJson = (scenario: IntercomScenarioConfig): string =>
    JSON.stringify(
        {
            contactsBook: {
                title: `${scenario.stationTitle} Directory`,
                defaultPrefix: '+1',
                contacts: SMART_HOME_CONTACTS.map((c) => ({
                    id: c.id,
                    name: c.name,
                    unit: c.unit,
                    role: c.role,
                    phone: c.phone,
                    email: c.email,
                    avatarUrl: c.avatarUrl,
                    presence: c.presence,
                    canUnlockDoor: c.canUnlockDoor,
                    ...(c.panelId ? { panelId: c.panelId } : {}),
                    ...(c.sipUri ? { sipUri: c.sipUri } : {}),
                    ...(c.instagram ? { instagram: c.instagram } : {}),
                    ...(c.videoFeedUrl ? { videoFeedUrl: '/feeds/lobby-cam-01.mp4' } : {}),
                })),
            },
            notifications: [
                {
                    id: 'pkg-4b',
                    type: 'package',
                    senderName: 'ButterflyMX Parcel Locker #4',
                    senderPhone: '9000',
                    message: 'Cold-storage delivery arrived for PH 4B (Access PIN: 8841).',
                    createdAt: '2026-12-24T17:40:00.000Z',
                    read: false,
                },
                {
                    id: 'pa-chime',
                    type: 'audio-page',
                    senderName: 'Home Assistant • Garage Bay',
                    senderPhone: '305',
                    message: 'Perimeter gate verified & Optimus charging dock active.',
                    audioUrl: '/audio/pa-chime-alert.wav',
                    createdAt: '2026-12-24T16:15:00.000Z',
                    read: false,
                },
            ],
            stationProfile: {
                name: scenario.stationTitle,
                phone: '+1 604-555-0100',
                email: 'concierge@vanguardliving.ca',
                instagram: '@mitoresidences',
            },
        },
        null,
        2
    );

/** Builds the TSX implementation directly consuming `intercomDirectory.schema.json` */
const buildIntercomCodeSnippet = (
    scenario: IntercomScenarioConfig,
    design: MultimediaDesignVariant,
    footprint: IntercomFootprintOption,
    trueGlass: boolean
): string => {
    const isDialpad = footprint === 'dialpad';
    const layoutProps = isDialpad
        ? `mode="dialpad"`
        : `mode="intercom"\n      layout="${footprint}"`;

    if (scenario.id === 'twilio') {
        return `import React, { useEffect, useRef, useState } from 'react';
import { Device, Call } from '@twilio/voice-sdk';
import {
  Intercom,
  type IntercomHandle,
  type IntercomContactsBookSchema,
  type IntercomNotification,
} from '@emeraldemperaur/mito-ui';
import intercomDirectory from './intercomDirectory.schema.json';

/**
 * Companion BFF Route (/api/twilio/voice-token):
 *   const token = new twilio.jwt.AccessToken(ACCOUNT_SID, API_KEY, API_SECRET, { identity: 'lobby-console' });
 *   token.addGrant(new twilio.jwt.AccessToken.VoiceGrant({ outgoingApplicationSid: TWIML_APP_SID, incomingAllow: true }));
 *   return Response.json({ token: token.toJwt() });
 */
export const TwilioConciergeStation = () => {
  const intercomRef = useRef<IntercomHandle>(null);
  const twilioDeviceRef = useRef<Device | null>(null);
  const activeCallRef = useRef<Call | null>(null);
  const [trunkReady, setTrunkReady] = useState(false);

  useEffect(() => {
    let mounted = true;

    const bootTwilioDevice = async () => {
      const res = await fetch('/api/twilio/voice-token', { method: 'POST' });
      const { token } = (await res.json()) as { token: string };
      if (!mounted) return;

      const device = new Device(token, {
        codecPreferences: [Call.Codec.Opus, Call.Codec.PCMU],
        enableImprovedSignalingErrorPrecision: true,
      });

      device.on('registered', () => mounted && setTrunkReady(true));
      device.on('tokenWillExpire', async () => {
        const refresh = await fetch('/api/twilio/voice-token', { method: 'POST' });
        const { token: nextJwt } = (await refresh.json()) as { token: string };
        device.updateToken(nextJwt);
      });
      device.on('incoming', (incomingCall: Call) => {
        activeCallRef.current = incomingCall;
        incomingCall.accept();
      });

      await device.register();
      twilioDeviceRef.current = device;
    };

    void bootTwilioDevice();
    return () => {
      mounted = false;
      activeCallRef.current?.disconnect();
      twilioDeviceRef.current?.destroy();
    };
  }, []);

  return (
    <Intercom
      ref={intercomRef}
      ${layoutProps}
      design="${design}"
      trueGlass={${trueGlass}}
      darkMode
      stationTitle="${scenario.stationTitle}"
      stationSubtitle={trunkReady ? 'Twilio WSS Registered • ITU-T Q.23 DTMF' : 'Registering SIP Trunk...'}
      accentColor="${scenario.accentColor}"
      contactsBook={intercomDirectory.contactsBook as IntercomContactsBookSchema}
      notifications={intercomDirectory.notifications as IntercomNotification[]}
      enableDtmfTones
      enableDoorUnlock
      enableAudioPager={${!isDialpad}}
      persistKey="mito_twilio_sip_intercom"
      providerConfig={{
        type: 'twilio',
        endpoint: '/api/twilio/twiml/outbound',
        doorUnlockEndpoint: '/api/intercom/door-strike/unlock',
        sdkClient: {
          connect: async (target, meta) => {
            if (!twilioDeviceRef.current) throw new Error('Twilio Device not registered');
            const call = await twilioDeviceRef.current.connect({
              params: {
                To: target,
                CallerId: '+16045550100',
                Unit: String(meta?.Unit ?? ''),
              },
            });
            activeCallRef.current = call;
            call.on('disconnect', () => {
              activeCallRef.current = null;
            });
          },
          sendDigits: (digit) => {
            // Forwards live keypad presses (e.g. '9' for SIP relay unlock) over active Twilio WebRTC call
            activeCallRef.current?.sendDigits(digit);
          },
          disconnectAll: async () => {
            activeCallRef.current?.disconnect();
            twilioDeviceRef.current?.disconnectAll();
            activeCallRef.current = null;
          },
        },
      }}
      qrCode={{
        enabled: true,
        target: 'vcard',
        allowTargetSwitch: true,
        stationProfile: intercomDirectory.stationProfile,
      }}
    />
  );
};`;
    }

    if (scenario.id === 'butterflymx') {
        return `import React, { useRef } from 'react';
import type { Device } from '@twilio/voice-sdk';
import {
  Intercom,
  type IntercomHandle,
  type IntercomContactsBookSchema,
  type IntercomNotification,
} from '@emeraldemperaur/mito-ui';
import intercomDirectory from './intercomDirectory.schema.json';

/**
 * Architecture Note:
 * ButterflyMX REST APIs manage tenant directories, visitor passes, and door-strike relays,
 * while live two-way browser VoIP audio is bridged via @twilio/voice-sdk or a SIP/WebRTC BFF trunk.
 */
export const ButterflyMXLobbyStation = ({ twilioDevice }: { twilioDevice?: Device | null }) => {
  const intercomRef = useRef<IntercomHandle>(null);

  return (
    <Intercom
      ref={intercomRef}
      ${layoutProps}
      design="${design}"
      trueGlass={${trueGlass}}
      darkMode
      stationTitle="${scenario.stationTitle}"
      stationSubtitle="${scenario.stationSubtitle}"
      accentColor="${scenario.accentColor}"
      contactsBook={intercomDirectory.contactsBook as IntercomContactsBookSchema}
      notifications={intercomDirectory.notifications as IntercomNotification[]}
      enableDtmfTones
      enableDoorUnlock
      enableAudioPager={${!isDialpad}}
      persistKey="mito_butterflymx_intercom"
      providerConfig={{
        type: 'butterflymx',
        endpoint: '/api/voip/twilio-or-sip/bridge',
        doorUnlockEndpoint: '/api/butterflymx/v4/doors/release',
        sdkClient: twilioDevice
          ? {
              connect: async (target, meta) => {
                await twilioDevice.connect({
                  params: { To: target, PanelId: String(meta?.PanelId ?? 'bmx-lobby-north') },
                });
              },
              disconnectAll: async () => twilioDevice.disconnectAll(),
            }
          : undefined,
      }}
      qrCode={{
        enabled: true,
        target: 'vcard',
        allowTargetSwitch: true,
        stationProfile: intercomDirectory.stationProfile,
      }}
      onDoorUnlock={async (contact) => {
        const res = await fetch('/api/butterflymx/v4/doors/release', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ panelId: contact?.panelId ?? 'bmx-lobby-north' }),
        });
        return res.ok;
      }}
    />
  );
};`;
    }

    return `import React, { useRef } from 'react';
import {
  Intercom,
  type IntercomHandle,
  type IntercomContactsBookSchema,
  type IntercomNotification,
} from '@emeraldemperaur/mito-ui';
import intercomDirectory from './intercomDirectory.schema.json';

export const ${scenario.shortLabel.replace(/[^a-zA-Z0-9]/g, '')}Station = () => {
  const intercomRef = useRef<IntercomHandle>(null);

  return (
    <Intercom
      ref={intercomRef}
      ${layoutProps}
      design="${design}"
      trueGlass={${trueGlass}}
      darkMode
      stationTitle="${scenario.stationTitle}"
      stationSubtitle="${scenario.stationSubtitle}"
      accentColor="${scenario.accentColor}"
      contactsBook={intercomDirectory.contactsBook as IntercomContactsBookSchema}
      notifications={intercomDirectory.notifications as IntercomNotification[]}
      enableDtmfTones
      enableDoorUnlock
      enableAudioPager={${!isDialpad}}
      persistKey="mito_${scenario.id.replace(/-/g, '_')}_intercom"
      providerConfig={{
        type: '${scenario.providerType}',
        endpoint: '/api/intercom/${scenario.id}/call',
        doorUnlockEndpoint: '/api/intercom/${scenario.id}/unlock',
        pagerRecipientEmail: 'alerts@mitohome.local',
      }}
      qrCode={{
        enabled: true,
        target: 'vcard',
        allowTargetSwitch: true,
        stationProfile: intercomDirectory.stationProfile,
      }}
      onDoorUnlock={(contact) => {
        console.log('Released strike relay for:', contact?.panelId || 'main-vestibule');
        return true;
      }}
      onSendAudioPage={(payload) => {
        console.log('Dispatched audio page:', payload.filename, '->', payload.target);
      }}
    />
  );
};`;
};

const SMART_HOME_BROWSER_SITES: Record<
    Exclude<SmartHomeAppId, 'intercom'>,
    {
        name: string;
        domain: string;
        url: string;
        badge: string;
        title: string;
        subtitle: string;
        gradient: string;
        metrics: Array<[string, string]>;
    }
> = {
    plex: {
        name: 'Plex Media Server',
        domain: 'plex.tv/media-server-downloads',
        url: 'https://www.plex.tv/media-server-downloads/',
        badge: 'PLEX MEDIA SERVER • 4K HOME STREAMING',
        title: 'Self-Hosted 4K HDR Cinema, Lossless FLAC & Live DVR.',
        subtitle:
            'Organize personal movie, series, and lossless music libraries and stream directly into Mito UI MediaCard & MediaPlayer via normalizePlexMedia().',
        gradient: 'linear-gradient(135deg, #b45309 0%, #111827 78%)',
        metrics: [
            ['Mito UI Adapter', 'normalizePlexMedia()'],
            ['Direct Play', '4K DoVi • TrueHD Atmos'],
            ['Audio Engine', '24-bit / 192kHz FLAC'],
        ],
    },
    butterflymx: {
        name: 'ButterflyMX',
        domain: 'butterflymx.com',
        url: 'https://butterflymx.com/',
        badge: 'BUTTERFLYMX • SMART BUILDING ACCESS',
        title: 'Cloud Access Control, Elevator Relays & Visitor Passes.',
        subtitle:
            'Manage directory sync, scannable QR visitor PINs, and magnetic door releases via ButterflyMX REST webhooks alongside Twilio or SIP/WebRTC voice trunks.',
        gradient: 'linear-gradient(135deg, #0284c7 0%, #0f172a 80%)',
        metrics: [
            ['Intercom Provider', "type: 'butterflymx'"],
            ['Access Scope', 'Door Relays + QR Passes'],
            ['Voice Companion', 'Twilio SDK / SIP BFF'],
        ],
    },
    homeassistant: {
        name: 'Home Assistant',
        domain: 'home-assistant.io',
        url: 'https://www.home-assistant.io/',
        badge: 'HOME ASSISTANT • LOCAL SMART HOME OS',
        title: 'Open-Source Local Home Automation, Matter & Thread Hub.',
        subtitle:
            'Unify room-to-room SIP wall-pads, smart locks, ambient lighting scenes, and local voice assistants with privacy-first local execution.',
        gradient: 'linear-gradient(135deg, #0284c7 0%, #082f49 50%, #090d16 88%)',
        metrics: [
            ['Local Protocols', 'Matter • Thread • Zigbee'],
            ['Intercom Bridge', 'SIP / WebRTC & Webhooks'],
            ['Integrations', '2,700+ Smart Devices'],
        ],
    },
    tesla: {
        name: 'Tesla Optimus',
        domain: 'tesla.com/AI',
        url: 'https://www.tesla.com/AI',
        badge: 'TESLA AI & ROBOTICS • OPTIMUS GEN-2',
        title: 'Autonomous Bi-Pedal Humanoid Robotics & Physical AI.',
        subtitle:
            'End-to-end neural kinematics, tactile 11-DoF hands, and autonomous domestic & industrial task execution powered by Tesla AI.',
        gradient: 'linear-gradient(135deg, #be123c 0%, #111827 80%)',
        metrics: [
            ['Actuation', '28 Structural Actuators'],
            ['Tactile Hands', '11-DoF Force Sensing'],
            ['Autonomy Stack', 'End-to-End Neural Net'],
        ],
    },
};

const IPadIntercomCanvas = memo(
    ({
        scenario,
        design,
        footprint,
        trueGlass,
        darkMode,
        notifications,
        onTelemetry,
    }: {
        scenario: IntercomScenarioConfig;
        design: MultimediaDesignVariant;
        footprint: IntercomFootprintOption;
        trueGlass: boolean;
        darkMode: boolean;
        notifications: IntercomNotification[];
        onTelemetry: (msg: string) => void;
    }) => {
        const isDialpad = footprint === 'dialpad';
        const resolvedLayout: IntercomLayout = isDialpad ? 'console' : footprint;
        const isNarrow = isDialpad || resolvedLayout === 'handset' || resolvedLayout === 'compact';

        const surfaceBg =
            design === 'neumorphic'
                ? darkMode
                    ? '#171b24'
                    : '#e6ecf5'
                : design === 'skeuomorphic'
                ? darkMode
                    ? '#1c212c'
                    : '#edf1f7'
                : darkMode
                ? '#0d111a'
                : '#ffffff';

        const resetKey = `ic-${scenario.id}-${design}-${footprint}-${trueGlass}-${darkMode}`;

        return (
            <div className="mm-ipad-intercom-stage">
                <MultimediaCellBoundary label="Intercom" resetKey={resetKey}>
                    <Intercom
                        key={resetKey}
                        mode={isDialpad ? 'dialpad' : 'intercom'}
                        layout={resolvedLayout}
                        design={design}
                        trueGlass={trueGlass}
                        darkMode={darkMode}
                        backgroundColor={trueGlass ? undefined : surfaceBg}
                        darkBackgroundColor={trueGlass ? undefined : surfaceBg}
                        accentColor={scenario.accentColor}
                        darkAccentColor={scenario.accentColor}
                        width={isNarrow ? '370px' : '100%'}
                        stationTitle={scenario.stationTitle}
                        stationSubtitle={scenario.stationSubtitle}
                        logo={<BlobLogo width="26px" height="26px" color={scenario.accentColor} />}
                        liveVideoUrl={LOBBY_CAM_SVG}
                        contactsBook={{
                            title: `${scenario.stationTitle} Directory`,
                            defaultPrefix: '+1',
                            contacts: SMART_HOME_CONTACTS,
                        }}
                        notifications={notifications}
                        enableDtmfTones
                        enableDoorUnlock
                        enableAudioPager={!isDialpad}
                        providerConfig={{
                            type: scenario.providerType,
                            sdkClient: {
                                connect: async (target, meta) => {
                                    onTelemetry(
                                        `✓ [${scenario.shortLabel}] Connected "${target}" (${
                                            meta?.Unit || 'Direct Line'
                                        })`
                                    );
                                },
                                disconnectAll: async () => {
                                    onTelemetry(`[${scenario.shortLabel}] Call session ended`);
                                },
                            },
                        }}
                        qrCode={{
                            enabled: true,
                            target: 'vcard',
                            allowTargetSwitch: true,
                            stationProfile: {
                                name: scenario.stationTitle,
                                phone: '+1 604-555-0100',
                                email: 'concierge@vanguardliving.ca',
                                instagram: '@mitoresidences',
                            },
                        }}
                        onDtmfTone={(key, [low, high]) =>
                            onTelemetry(`DTMF "${key}" synthesized (${low}Hz + ${high}Hz)`)
                        }
                        onDoorUnlock={(contact) => {
                            onTelemetry(
                                `🔓 [${scenario.shortLabel}] Unlocked door relay for ${
                                    contact?.unit || 'Main Vestibule'
                                }`
                            );
                            return true;
                        }}
                        onSendAudioPage={(payload) =>
                            onTelemetry(
                                `🎙 [${scenario.shortLabel}] Dispatched audio page "${payload.filename}" -> ${payload.target}`
                            )
                        }
                    />
                </MultimediaCellBoundary>
            </div>
        );
    }
);
IPadIntercomCanvas.displayName = 'IPadIntercomCanvas';

const SmartHomeTabletBrowser = ({
    appId,
    onBackToIntercom,
}: {
    appId: Exclude<SmartHomeAppId, 'intercom'>;
    onBackToIntercom: () => void;
}) => {
    const site = SMART_HOME_BROWSER_SITES[appId];
    return (
        <div className="mm-browser-shell">
            <div className="mm-browser-chrome">
                <button
                    type="button"
                    className="mm-browser-back"
                    onClick={onBackToIntercom}
                    title="Return to Mito Intercom"
                >
                    ← Intercom
                </button>
                <div className="mm-browser-url">
                    <i className="fa-solid fa-lock" aria-hidden="true" />
                    <span>{site.domain}</span>
                </div>
                <a
                    href={site.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mm-browser-forward-link"
                >
                    Open Site ↗
                </a>
            </div>

            <div className="mm-browser-viewport">
                <div className="mm-browser-hero" style={{ background: site.gradient }}>
                    <span className="mm-browser-badge">{site.badge}</span>
                    <h3>{site.title}</h3>
                    <p>{site.subtitle}</p>
                    <a
                        href={site.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mm-browser-cta"
                    >
                        <span>Forward to {site.name}</span>
                        <i className="fa-solid fa-arrow-up-right-from-square" aria-hidden="true" />
                    </a>
                </div>

                <div className="mm-browser-metrics">
                    {site.metrics.map(([label, val]) => (
                        <div key={label} className="mm-browser-tile">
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
/* MAIN MULTIMEDIACOMPONENTS PAGE                                             */
/* -------------------------------------------------------------------------- */

const MultimediaComponents = ({ darkMode }: { darkMode?: boolean } = {}) => {
    const navigate = useNavigate();
    const [bodyDark, setBodyDark] = useState<boolean>(() =>
        typeof document !== 'undefined' ? !document.body.classList.contains('light-mode') : true
    );
    const [designVariant, setDesignVariant] = useState<MultimediaDesignVariant>('skeuomorphic');

    const [activeScenarioId, setActiveScenarioId] = useState<IntercomScenarioId>('butterflymx');
    const [intercomFootprint, setIntercomFootprint] = useState<IntercomFootprintOption>('console');
    const [intercomTrueGlass, setIntercomTrueGlass] = useState<boolean>(true);
    const [studioViewMode, setStudioViewMode] = useState<StudioViewMode>('render');
    const [activeTabletApp, setActiveTabletApp] = useState<SmartHomeAppId | null>('intercom');
    const [isAwake, setIsAwake] = useState<boolean>(true);
    const [isUnlocked, setIsUnlocked] = useState<boolean>(true);
    const [currentTime, setCurrentTime] = useState<string>('');
    const [currentDate, setCurrentDate] = useState<string>('');
    const [intercomToast, setIntercomToast] = useState<string | null>(null);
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
            setCurrentDate(
                now.toLocaleDateString([], { weekday: 'long', month: 'long', day: 'numeric' })
            );
        };
        updateClock();
        const interval = setInterval(updateClock, 15000);
        return () => clearInterval(interval);
    }, []);

    const isDarkMode = darkMode !== undefined ? darkMode : bodyDark;

    const chimeUri = useMemo(() => createTwoToneChimeUri(), []);
    const smartHomeNotifications: IntercomNotification[] = useMemo(
        () => [
            {
                id: 'pkg-4b',
                type: 'package',
                senderName: 'ButterflyMX Parcel Locker #4',
                senderPhone: '9000',
                message: 'Cold-storage delivery arrived for PH 4B (Access PIN: 8841).',
                createdAt: '2026-12-24T17:40:00.000Z',
                read: false,
            },
            {
                id: 'pa-chime',
                type: 'audio-page',
                senderName: 'Home Assistant • Garage Bay',
                senderPhone: '305',
                message: 'Perimeter gate verified & Optimus charging dock active.',
                audioUrl: chimeUri,
                createdAt: '2026-12-24T16:15:00.000Z',
                read: false,
            },
        ],
        [chimeUri]
    );

    const activeScenario =
        INTERCOM_SCENARIOS.find((s) => s.id === activeScenarioId) || INTERCOM_SCENARIOS[0];

    const activeTsxSnippet = useMemo(
        () =>
            buildIntercomCodeSnippet(
                activeScenario,
                designVariant,
                intercomFootprint,
                intercomTrueGlass
            ),
        [activeScenario, designVariant, intercomFootprint, intercomTrueGlass]
    );

    const activeDirectorySchemaJson = useMemo(
        () => buildIntercomDirectorySchemaJson(activeScenario),
        [activeScenario]
    );

    const handleSelectScenario = useCallback((id: IntercomScenarioId) => {
        setActiveScenarioId(id);
        setIntercomToast(null);
        setIsAwake(true);
        setIsUnlocked(true);
        setActiveTabletApp('intercom');
    }, []);

    const handleSelectFootprint = useCallback((fp: IntercomFootprintOption) => {
        setIntercomFootprint(fp);
        setStudioViewMode('render');
        setIsAwake(true);
        setIsUnlocked(true);
        setActiveTabletApp('intercom');
    }, []);

    const handleToggleIntercomGlass = useCallback(() => {
        setIntercomTrueGlass((g) => !g);
        setStudioViewMode('render');
        setIsAwake(true);
        setIsUnlocked(true);
        setActiveTabletApp('intercom');
    }, []);

    const launchDockApp = useCallback((app: SmartHomeAppId) => {
        setIntercomToast(null);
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

    const scrollToSection = (id: string) => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    const isAppOpen = activeTabletApp !== null;
    const isLightIntercomSurface = activeTabletApp === 'intercom' && !isDarkMode;
    const isInspectorFlipped = studioViewMode !== 'render';
    const inspectorContent =
        studioViewMode === 'schema' ? activeDirectorySchemaJson : activeTsxSnippet;
    const inspectorFilename =
        studioViewMode === 'schema'
            ? 'intercomDirectory.schema.json'
            : `Intercom_${activeScenario.shortLabel.replace(/\W+/g, '')}.tsx`;

    return (
        <GlobalUIProvider themeColors={{ light: '#4f46e5', dark: '#818cf8' }}>
            <main className="maison-enterprise-layout multimedia-page-wrapper">
                <style dangerouslySetInnerHTML={{ __html: SCOPED_MULTIMEDIA_POLISH }} />

                <div className="maison-bg-canvas">
                    <div className="ambient-orb orb-1"></div>
                    <div className="ambient-orb orb-2"></div>
                    <div className="ambient-orb orb-3"></div>
                    <div className="sliding-perspective-grid"></div>
                    <div className="noise-overlay"></div>
                </div>

                {/* HERO & ARCHITECTURAL OVERVIEW */}
                <div className="content-layer multimedia-page-container">
                    <section className="multimedia-hero-section">
                        <h1 className="display-heading" style={{ marginTop: '24px' }}>
                            High-Throughput Media<br />
                            <span className="text-muted">&amp; Smart Intercom UI</span>
                        </h1>
                        <p className="multimedia-lead-text">
                            Four strongly typed multimedia, home-cinema, and VoIP access primitives—
                            <strong>MediaPlayer</strong>, <strong>MediaControls</strong>,{' '}
                            <strong>MediaCard</strong>, and <strong>Intercom</strong>—from{' '}
                            <code>@emeraldemperaur/mito-ui</code>, calibrated across Skeuomorphic,
                            Neumorphic, Material, and Outline variants.
                        </p>

                        <div className="mm-pill-row" aria-label="Multimedia suite highlights">
                            <span className="mm-meta-pill">
                                <i className="fa-solid fa-photo-film"></i> 4 Media &amp; VoIP Engines
                            </span>
                            <span className="mm-meta-pill">
                                <i className="fa-solid fa-swatchbook"></i> 4 Surface Variants + TrueGlass
                            </span>
                            <span className="mm-meta-pill">
                                <i className="fa-solid fa-server"></i> Plex • Jellyfin • HLS Ready
                            </span>
                            <span className="mm-meta-pill">
                                <i className="fa-solid fa-tower-broadcast"></i> ButterflyMX • Twilio • Pager
                            </span>
                        </div>
                    </section>

                    {/* 4-COMPONENT VALUE & COMPATIBILITY ARCHITECTURE CARDS */}
                    <section className="multimedia-feature-grid">
                        <div className="mm-arch-card highlight-card">
                            <div className="card-icon">
                                <i className="fa-solid fa-film" aria-hidden="true"></i>
                            </div>
                            <h3>MediaPlayer: Codecs, Playlists &amp; Streams</h3>
                            <p>
                                Unified 4K cinema viewport, Chroma-Checker lossless audio stage, live
                                HLS/DASH stream hook (<code>onAttachStreamEngine</code>), WebVTT{' '}
                                <code>[CC]</code> captions, declarative <code>MediaPlaylistSchema</code>{' '}
                                queues, and automatic YouTube, Vimeo, Spotify, and SoundCloud embeds.
                            </p>
                            <div className="mm-chip-cluster">
                                {[
                                    'MP4 • HEVC • AV1',
                                    'WebM • VP9',
                                    'FLAC 24-bit • WAV',
                                    'MP3 • AAC • Opus',
                                    'HLS .m3u8 • DASH .mpd',
                                    'WebVTT [CC]',
                                ].map((fmt) => (
                                    <span key={fmt} className="mm-format-chip">
                                        {fmt}
                                    </span>
                                ))}
                            </div>
                        </div>

                        <div className="mm-arch-card">
                            <div className="card-icon">
                                <i className="fa-solid fa-sliders" aria-hidden="true"></i>
                            </div>
                            <h3>MediaControls: Turnkey &amp; Standalone</h3>
                            <p>
                                Two-way HTML5 <code>&lt;audio&gt;</code>/<code>&lt;video&gt;</code>{' '}
                                <code>mediaRef</code> synchronization across <code>stacked</code>,{' '}
                                <code>inline</code>, and <code>minimal</code> decks, dual neumorphic
                                wave rings, scrubbable chapter markers, and standalone medallions (
                                <code>&lt;MediaPlayPauseButton /&gt;</code>,{' '}
                                <code>&lt;MediaProgressTrack /&gt;</code>).
                            </p>
                            <div className="mm-chip-cluster">
                                {[
                                    'Two-Way mediaRef',
                                    'Chapter Tooltips',
                                    'Dual Wave Pulse',
                                    'Atomic Subcomponents',
                                ].map((tag) => (
                                    <span key={tag} className="mm-format-chip">
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </div>

                        <div className="mm-arch-card">
                            <div className="card-icon">
                                <i className="fa-solid fa-clapperboard" aria-hidden="true"></i>
                            </div>
                            <h3>MediaCard: Ad-Hoc Plex &amp; Server Normalizers</h3>
                            <p>
                                Widescreen <code>cinematic</code>, sliding-drawer <code>poster</code>,{' '}
                                <code>banner</code>, and <code>compact</code> catalog cards with 4K
                                Dolby Vision/Atmos badges, resume bars, and built-in normalizers for{' '}
                                <strong>Plex Media Server</strong> (<code>normalizePlexMedia</code>),
                                Jellyfin/Emby, and TMDB.
                            </p>
                            <div className="mm-chip-cluster">
                                {['Plex Media Server', 'Jellyfin / Emby', 'TMDB / IMDb', '4K DoVi • Atmos'].map(
                                    (p) => (
                                        <span key={p} className="mm-format-chip partner">
                                            {p}
                                        </span>
                                    )
                                )}
                            </div>
                        </div>

                        <div className="mm-arch-card">
                            <div className="card-icon">
                                <i className="fa-solid fa-phone-volume" aria-hidden="true"></i>
                            </div>
                            <h3>Intercom: ButterflyMX, Twilio &amp; Audio Pager</h3>
                            <p>
                                Smart-building and hospitality console featuring ITU-T Q.23 Web Audio
                                DTMF synthesis, T9 directory search, scannable vCard QR codes, SQLite
                                audit persistence, and turnkey <code>providerConfig</code> adapters for{' '}
                                <strong>ButterflyMX</strong>, <strong>Twilio Voice SDK</strong>, and{' '}
                                <strong>HTTP / Email</strong> Push-to-Talk Audio Pagers.
                            </p>
                            <div className="mm-chip-cluster">
                                {[
                                    'ButterflyMX Relay',
                                    'Twilio Voice SDK',
                                    'HTTP / Email PTT Pager',
                                    'SQLite Audit',
                                ].map((p) => (
                                    <span key={p} className="mm-format-chip partner">
                                        {p}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </section>
                </div>

                {/* STICKY CATEGORY RIBBON & 4-VARIANT DESIGN SWITCHER */}
                <div className="content-layer" style={{ padding: '0 16px' }}>
                    <div className="mm-ribbon-bar">
                        <div className="mm-cat-jumps" role="navigation" aria-label="Multimedia sections">
                            <button
                                type="button"
                                className="mm-jump-chip"
                                onClick={() => scrollToSection('mm-mediaplayer')}
                            >
                                <i className="fa-solid fa-circle-play" aria-hidden="true" />
                                <span>MediaPlayer</span>
                            </button>
                            <button
                                type="button"
                                className="mm-jump-chip"
                                onClick={() => scrollToSection('mm-mediacontrols')}
                            >
                                <i className="fa-solid fa-sliders" aria-hidden="true" />
                                <span>MediaControls</span>
                            </button>
                            <button
                                type="button"
                                className="mm-jump-chip"
                                onClick={() => scrollToSection('mm-mediacard')}
                            >
                                <i className="fa-solid fa-clapperboard" aria-hidden="true" />
                                <span>MediaCard</span>
                            </button>
                            <button
                                type="button"
                                className="mm-jump-chip"
                                onClick={() => scrollToSection('mm-intercom-studio')}
                            >
                                <i className="fa-solid fa-tablet-screen-button" aria-hidden="true" />
                                <span>Smart Intercom</span>
                            </button>
                        </div>

                        <div
                            className="mm-variant-switcher"
                            role="tablist"
                            aria-label="Select multimedia design variant"
                        >
                            {DESIGN_VARIANTS.map((v) => (
                                <button
                                    key={v}
                                    type="button"
                                    role="tab"
                                    aria-selected={designVariant === v}
                                    className={`mm-variant-btn ${designVariant === v ? 'active' : ''}`}
                                    onClick={() => setDesignVariant(v)}
                                >
                                    {v}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                {/* BUBBLE-SEPARATED LIVE MULTIMEDIA SHOWCASE BANDS */}
                <div className="content-layer mm-bands-stack">
                    <BubbleWaveSeparator fromVar="--mm-band-base" toVar="--mm-band-alt" />

                    <section id="mm-mediaplayer" className="mm-category-band theme-alt">
                        <MediaPlayerShowcaseBand
                            design={designVariant}
                            darkMode={isDarkMode}
                            copiedId={copiedId}
                            onCopy={handleCopy}
                        />
                    </section>

                    <BubbleWaveSeparator fromVar="--mm-band-alt" toVar="--mm-band-base" flip />

                    <section id="mm-mediacontrols" className="mm-category-band theme-base">
                        <MediaControlsShowcaseBand design={designVariant} darkMode={isDarkMode} />
                    </section>

                    <BubbleWaveSeparator fromVar="--mm-band-base" toVar="--mm-band-alt" />

                    <section id="mm-mediacard" className="mm-category-band theme-alt">
                        <MediaCardShowcaseBand
                            design={designVariant}
                            darkMode={isDarkMode}
                            copiedId={copiedId}
                            onCopy={handleCopy}
                        />
                    </section>
                </div>

                {/* SMART HOME INTERCOM STUDIO & IPAD SIMULATOR */}
                <section id="mm-intercom-studio" className="content-layer mm-intercom-studio">
                    <div className="mm-overview-split">
                        <div>
                            <span className="mm-eyebrow">04 / Smart Home &amp; Building Console</span>
                            <h2 className="display-heading" style={{ fontSize: '2.45rem', marginBottom: '16px' }}>
                                Intercom<br />
                                <span className="text-muted">Smart Home Studio</span>
                            </h2>
                            <p style={{ color: 'var(--mm-text)', fontSize: '1.04rem', lineHeight: 1.65, margin: 0 }}>
                                Toggle between <strong>ButterflyMX</strong>, <strong>Twilio Voice SDK</strong>,{' '}
                                <strong>HTTP / Email Audio Pager</strong>, and{' '}
                                <strong>Home Assistant</strong> presets below, switch layouts (
                                <code>{intercomFootprint}</code>) or <code>trueGlass</code> optics above
                                the MitoUI wall-pad, and inspect the bound{' '}
                                <code>intercomDirectory.schema.json</code> payload. Minimize to the dock
                                to explore <strong>Plex Media Server</strong>,{' '}
                                <strong>ButterflyMX</strong>, <strong>Home Assistant</strong>, and{' '}
                                <strong>Tesla Optimus</strong>.
                            </p>
                        </div>

                        <div className="mm-cli-card">
                            <span className="mm-eyebrow" style={{ marginBottom: 0 }}>
                                Mito Pro CLI • Intercom Scaffold ({activeScenario.shortLabel})
                            </span>
                            <div className="mm-code-box">
                                <button
                                    type="button"
                                    className="mm-copy-btn"
                                    onClick={() => handleCopy(activeScenario.cliCommand, 'mm-cli')}
                                    title="Copy CLI command"
                                    aria-label="Copy Intercom CLI command"
                                >
                                    {copiedId === 'mm-cli' ? (
                                        <i className="fa-solid fa-check" style={{ color: '#27c93f' }} />
                                    ) : (
                                        <i className="fa-regular fa-copy" />
                                    )}
                                </button>
                                <code>{`${activeScenario.cliCommand}\n\n# Audit Multimedia & Intercom prop contracts in CI\nnpx @emeraldemperaur/mito-ui doctor src --strict`}</code>
                            </div>
                        </div>
                    </div>

                    {/* 4-PROVIDER SMART INTERCOM SWITCHER */}
                    <div className="mm-provider-bar" role="tablist" aria-label="Intercom provider scenarios">
                        {INTERCOM_SCENARIOS.map((sc) => (
                            <button
                                key={sc.id}
                                type="button"
                                role="tab"
                                aria-selected={activeScenarioId === sc.id}
                                className={`mm-provider-tab ${activeScenarioId === sc.id ? 'active' : ''}`}
                                onClick={() => handleSelectScenario(sc.id)}
                            >
                                <div className="mm-tab-top">
                                    <img src={sc.logoImg} alt={`${sc.label} logo`} className="mm-tab-logo" />
                                    <span className="mm-tab-proto">{sc.protocolBadge}</span>
                                </div>
                                <span className="mm-tab-title">{sc.label}</span>
                            </button>
                        ))}
                    </div>

                    <div className="mm-active-meta-strip">
                        <p>
                            <strong style={{ color: 'var(--mm-heading)' }}>{activeScenario.label}:</strong>{' '}
                            {activeScenario.summary}
                        </p>

                        <div
                            className="mm-render-toggle"
                            role="tablist"
                            aria-label="Render, TSX Code, or Contacts Schema view"
                        >
                            <button
                                type="button"
                                className={studioViewMode === 'render' ? 'active' : ''}
                                onClick={() => setStudioViewMode('render')}
                            >
                                <i className="fa-solid fa-tablet-screen-button" />
                                &nbsp; Tablet Render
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

                    {/* COMPACT BUTTERFLYMX / VOIP TELEPHONY COMPANION NOTE */}
                    <div className="mm-voip-disclaimer" role="note">
                        <i className="fa-solid fa-circle-info" aria-hidden="true" />
                        <span>
                            <strong>Telephony Note:</strong> ButterflyMX APIs cover building directory
                            sync, visitor QR passes, and door-strike relays, rather than a standalone
                            browser VoIP SDK. For live two-way voice/PSTN calling in custom web
                            consoles, pair ButterflyMX access controls with the{' '}
                            <button
                                type="button"
                                className="mm-voip-inline-link"
                                onClick={() => {
                                    setActiveScenarioId('twilio');
                                    setStudioViewMode('code');
                                }}
                            >
                                Twilio Voice SDK / API
                            </button>{' '}
                            or an ad-hoc SIP/WebRTC backend service.
                        </span>
                    </div>

                    {/* COMPACT INTERCOM LAYOUT SWITCHER + TRUEGLASS TOGGLE ABOVE TABLET FRAME */}
                    <div className="mm-layoutmode-bar" role="group" aria-label="Intercom layout and glass switcher">
                        <span className="mm-lm-label">Layout</span>
                        <div className="mm-lm-tabs" role="tablist">
                            {INTERCOM_FOOTPRINTS.map((fp) => (
                                <button
                                    key={fp}
                                    type="button"
                                    role="tab"
                                    aria-selected={intercomFootprint === fp}
                                    className={`mm-lm-btn ${intercomFootprint === fp ? 'active' : ''}`}
                                    onClick={() => handleSelectFootprint(fp)}
                                >
                                    {fp}
                                </button>
                            ))}
                        </div>

                        <span className="mm-lm-divider" aria-hidden="true" />

                        <button
                            type="button"
                            aria-pressed={intercomTrueGlass}
                            className={`mm-glass-toggle ${intercomTrueGlass ? 'active' : ''}`}
                            onClick={handleToggleIntercomGlass}
                            title="Toggle Apotheosis trueGlass frosted glassmorphism"
                        >
                            <span>✦ trueGlass</span>
                        </button>
                    </div>

                    {/* 3D FLIP SMART HOME IPAD HARDWARE SIMULATOR */}
                    <div className="mm-flip-container">
                        <div className={`mm-flipper ${isInspectorFlipped ? 'show-code' : ''}`}>
                            <div className="mm-face-front">
                                <div className="mm-ipad-body">
                                    <div
                                        className="mm-btn-power"
                                        onClick={handlePowerClick}
                                        title="Toggle Sleep / Wake"
                                    />
                                    <div className="mm-btn-vol-up" />
                                    <div className="mm-btn-vol-down" />

                                    <div className="mm-ipad-bezel">
                                        <div
                                            className={`mm-ipad-screen ${
                                                isLightIntercomSurface ? 'app-light' : ''
                                            }`}
                                        >
                                            <div
                                                className={`mm-ipad-wallpaper ${isAwake ? 'awake' : ''} ${
                                                    isAppOpen || !isUnlocked ? 'blurred' : ''
                                                }`}
                                                style={{ backgroundImage: `url(${smartHomeWallpaper})` }}
                                            />

                                            {isAwake && (
                                                <div className="mm-ipad-status-bar">
                                                    <span>{currentTime}&nbsp;&nbsp;MitoUI</span>
                                                    <span>
                                                        <i className="fa-solid fa-house-signal" /> &nbsp;100%{' '}
                                                        <i className="fa-solid fa-battery-full" />
                                                    </span>
                                                </div>
                                            )}

                                            {isAwake && (
                                                <div
                                                    className={`mm-lock-screen ${isUnlocked ? 'unlocked' : ''}`}
                                                    onClick={() => setIsUnlocked(true)}
                                                >
                                                    <i className="fa-solid fa-lock lock-glyph" aria-hidden="true" />
                                                    <div className="lock-time">{currentTime}</div>
                                                    <div className="lock-date">{currentDate}</div>
                                                    <div className="swipe-hint">
                                                        Click to unlock MitoUI Smart Home
                                                    </div>
                                                </div>
                                            )}

                                            {/* SMART HOME COMPANION APP DOCK */}
                                            {isAwake && (
                                                <div
                                                    className={`mm-dock-wrapper ${
                                                        !isUnlocked || isAppOpen ? 'hidden' : ''
                                                    }`}
                                                >
                                                    <button
                                                        type="button"
                                                        className="mm-dock-icon dock-mito"
                                                        onClick={() => launchDockApp('intercom')}
                                                        title="Launch Mito Smart Intercom"
                                                        aria-label="Launch Mito Smart Intercom"
                                                    >
                                                        <BlobLogo width="28px" height="28px" color="#ffffff" />
                                                    </button>
                                                    <button
                                                        type="button"
                                                        className="mm-dock-icon"
                                                        style={{ backgroundImage: `url("${PLEX_DOCK_LOGO}")` }}
                                                        onClick={() => launchDockApp('plex')}
                                                        title="Open Plex Media Server"
                                                        aria-label="Open Plex Media Server"
                                                    />
                                                    <button
                                                        type="button"
                                                        className="mm-dock-icon"
                                                        style={{ backgroundImage: `url(${butterflyMXIcon})` }}
                                                        onClick={() => launchDockApp('butterflymx')}
                                                        title="Open ButterflyMX Smart Access"
                                                        aria-label="Open ButterflyMX"
                                                    />
                                                    <button
                                                        type="button"
                                                        className="mm-dock-icon"
                                                        style={{
                                                            backgroundImage: `url("${HOME_ASSISTANT_DOCK_LOGO}")`,
                                                        }}
                                                        onClick={() => launchDockApp('homeassistant')}
                                                        title="Open Home Assistant Platform"
                                                        aria-label="Open Home Assistant"
                                                    />
                                                    <button
                                                        type="button"
                                                        className="mm-dock-icon"
                                                        style={{ backgroundImage: `url("${TESLA_DOCK_LOGO}")` }}
                                                        onClick={() => launchDockApp('tesla')}
                                                        title="Open Tesla Optimus Robotics"
                                                        aria-label="Open Tesla Optimus"
                                                    />
                                                </div>
                                            )}

                                            <div
                                                className={`mm-ipad-app-layer ${isAppOpen ? 'open' : ''} ${
                                                    isLightIntercomSurface ? 'is-light-app' : ''
                                                } ${
                                                    activeTabletApp === 'intercom' && intercomTrueGlass
                                                        ? 'has-trueglass-aura'
                                                        : ''
                                                }`.trim()}
                                            >
                                                {activeTabletApp === 'intercom' ? (
                                                    <div className="mm-ipad-app-scroll">
                                                        {intercomToast && (
                                                            <div className="mm-ipad-toast" role="status">
                                                                <span>{intercomToast}</span>
                                                                <button
                                                                    type="button"
                                                                    style={{
                                                                        border: 'none',
                                                                        background: 'transparent',
                                                                        cursor: 'pointer',
                                                                        color: 'inherit',
                                                                        fontWeight: 700,
                                                                    }}
                                                                    onClick={() => setIntercomToast(null)}
                                                                >
                                                                    ✕
                                                                </button>
                                                            </div>
                                                        )}

                                                        <IPadIntercomCanvas
                                                            scenario={activeScenario}
                                                            design={designVariant}
                                                            footprint={intercomFootprint}
                                                            trueGlass={intercomTrueGlass}
                                                            darkMode={isDarkMode}
                                                            notifications={smartHomeNotifications}
                                                            onTelemetry={setIntercomToast}
                                                        />
                                                    </div>
                                                ) : activeTabletApp ? (
                                                    <SmartHomeTabletBrowser
                                                        appId={activeTabletApp}
                                                        onBackToIntercom={() => setActiveTabletApp('intercom')}
                                                    />
                                                ) : null}
                                            </div>

                                            {isAwake && isUnlocked && (
                                                <div
                                                    className="mm-home-indicator"
                                                    onClick={() =>
                                                        setActiveTabletApp((cur) =>
                                                            cur === null ? 'intercom' : null
                                                        )
                                                    }
                                                    title="Toggle MitoUI Smart Home Dock"
                                                />
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* BACK: MACOS TSX & CONTACTS SCHEMA SOURCE INSPECTOR */}
                            <div className="mm-face-back">
                                <div className="mm-mac-header">
                                    <div className="mm-mac-dots">
                                        <span
                                            className="mm-mac-btn close"
                                            onClick={() => setStudioViewMode('render')}
                                            title="Return to Tablet Render"
                                        />
                                        <span className="mm-mac-btn min" />
                                        <span className="mm-mac-btn max" />
                                        <span className="mm-mac-filename">{inspectorFilename}</span>
                                    </div>

                                    <div className="mm-mac-actions">
                                        <button
                                            type="button"
                                            className="mm-copy-btn"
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
                                            className="mm-copy-btn"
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
                                            className="mm-copy-btn"
                                            style={{ position: 'static', width: 'auto', padding: '0 12px', gap: '6px' }}
                                            onClick={() => handleCopy(inspectorContent, 'mm-inspector')}
                                        >
                                            {copiedId === 'mm-inspector' ? (
                                                <>
                                                    <i className="fa-solid fa-check" style={{ color: '#27c93f' }} />
                                                    <span style={{ fontSize: '0.74rem' }}>Copied</span>
                                                </>
                                            ) : (
                                                <>
                                                    <i className="fa-regular fa-copy" />
                                                    <span style={{ fontSize: '0.74rem' }}>
                                                        Copy {studioViewMode === 'schema' ? 'Schema' : 'TSX'}
                                                    </span>
                                                </>
                                            )}
                                        </button>
                                    </div>
                                </div>

                                <div className="mm-mac-body">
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

                    {/* FINAL CTA */}
                    <div className="final-cta-section" style={{ paddingTop: '24px', paddingBottom: '0' }}>
                        <div className="final-cta-content">
                            <h2 className="massive-heading">
                                <span className="text-muted">Cinema, audio, and smart access unified.</span>
                                <br />
                                Ship Multimedia UI Today.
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

export default MultimediaComponents;