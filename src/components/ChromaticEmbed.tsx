import { useEffect, useMemo, useState } from 'react';

export interface ChromaticEmbedProps {
  /**
   * The Chromatic Storybook URL.
   * Example: "https://<app-id>.chromatic.com/"
   */
  src: string;
  /**
   * Title for iframe accessibility.
   */
  title?: string;
  /**
   * Height of the iframe wrapper. Defaults to '100vh' when used standalone.
   * Pass '100%' when placed inside a parent container with an explicit height.
   */
  height?: string | number;
  /**
   * Hide the left navigation sidebar. Perfect for embedding a single component.
   */
  hideSidebar?: boolean;
  /**
   * Optional className for parent SCSS hooks.
   */
  className?: string;
}

const ChromaticEmbed = ({ 
  src, 
  title = "Mito UI Storybook Library", 
  height = "100vh",
  hideSidebar = false,
  className = "",
}: ChromaticEmbedProps) => {
  // Remount the cross-origin iframe if devicePixelRatio changes (e.g. switching DevTools
  // emulated devices or moving across monitors) so Chromium allocates a fresh OOPIF surface.
  const [dprKey, setDprKey] = useState<number>(() =>
    typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1
  );

  useEffect(() => {
    if (typeof window === 'undefined') return;

    let timeoutId: ReturnType<typeof setTimeout>;
    const handleResize = () => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => {
        const nextDpr = window.devicePixelRatio || 1;
        setDprKey((prev) => (Math.abs(prev - nextDpr) > 0.01 ? nextDpr : prev));
      }, 150);
    };

    window.addEventListener('resize', handleResize);
    return () => {
      clearTimeout(timeoutId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const embedUrl = useMemo(() => {
    if (!hideSidebar) return src;
    try {
      const url = new URL(src);
      url.searchParams.set('nav', '0');
      return url.toString();
    } catch {
      return src;
    }
  }, [src, hideSidebar]);

  const isFillParent = height === '100%';

  return (
    <div 
      className={`chromatic-embed-root ${className}`.trim()}
      style={{ 
        position: isFillParent ? 'absolute' : 'relative',
        inset: isFillParent ? 0 : undefined,
        width: '100%',
        height, 
        overflow: 'hidden',
        boxSizing: 'border-box',
        backgroundColor: 'transparent',
      }}
    >
      <iframe
        key={`chromatic-frame-${dprKey}`}
        src={embedUrl}
        title={title}
        width="100%"
        height="100%"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          border: 'none',
          display: 'block',
          margin: 0,
          padding: 0,
        }}
        allowFullScreen
        sandbox="allow-scripts allow-same-origin allow-popups allow-forms"
      />
    </div>
  );
};

export default ChromaticEmbed;