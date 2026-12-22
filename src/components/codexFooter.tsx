/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useMemo } from 'react';
import '../styles/codexFooter.scss';
import { getCopyrightYear } from '../utils/chronometer';
import devLogoWhite from '../assets/me-dev-logo-white.png';
// @ts-expect-error -- used inside pug template after babel-plugin-transform-react-pug
import { NavLink } from 'react-router-dom';

declare function pug(strings: TemplateStringsArray, ...args: any[]): any;

const CodexFooter = ({ darkMode = false }: { darkMode?: boolean }) => {
  const footerClass = darkMode ? 'footer footer-dark-mode' : 'footer';
  const imgStyle = { width: '80px', height: '80px' };

  const bubbleStyles = useMemo(
    () =>
      Array.from({ length: 128 }, () => {
        const size = (2 + Math.random() * 4).toFixed(2);
        const distance = (6 + Math.random() * 4).toFixed(2);
        const position = (-5 + Math.random() * 110).toFixed(2);
        const time = (2 + Math.random() * 2).toFixed(2);
        const delay = (-1 * (2 + Math.random() * 2)).toFixed(2);
        return {
          '--size': `${size}rem`,
          '--distance': `${distance}rem`,
          '--position': `${position}%`,
          '--time': `${time}s`,
          '--delay': `${delay}s`,
        } as React.CSSProperties;
      }),
    []
  );

  void footerClass;
  void bubbleStyles;
  void imgStyle;

  return pug`
    .div
      div(className=footerClass)
        .bubbles
          each s, i in bubbleStyles
            .bubble(key=i style=s)
        .content
          div(style={fontFamily: 'Mozilla Headline', fontWeight: 500, letterSpacing: '0.13em'})
            div
              b Useful Links
              NavLink(to="/getting-started" style={fontWeight: '300 !important'}) Getting Started
              NavLink(to="/faqs" style={fontWeight: '300 !important'}) FAQs
              NavLink(to="/components" style={fontWeight: '300 !important'}) AI Components
              NavLink(to="/mito-mcp" style={fontWeight: '300 !important'}) Mito MCP
            div
              b Resources
              NavLink(to="/documentation" style={fontWeight: '300 !important'}) Documentation
              NavLink(to="/learn" style={fontWeight: '300 !important'}) Learn
              a(href="https://www.udemy.com/topic/react" target="_blank" data-discover="true" style={fontWeight: '300 !important'}) Udemy
              a(href="https://www.github.com/emeraldemperaur" target="_blank" data-discover="true" style={fontWeight: '300 !important'}) GitHub
            div
              b Knowledge
              a(href="https://www.react.dev" target="_blank" style={fontWeight: '300 !important'}) React
              a(href="https://www.redux.js.org/" target="_blank" style={fontWeight: '300 !important'}) Redux
              a(href="https://www.mobx.js.org/README.html" target="_blank" style={fontWeight: '300 !important'}) MobX
              a(href="https://www.nextjs.org/" target="_blank" style={fontWeight: '300 !important'}) Next.js
            div
              b Technologies
              a(href="https://cursor.com/home" target="_blank" style={fontWeight: '300 !important'}) Cursor
              a(href="https://www.windsurf.com/" target="_blank" style={fontWeight: '300 !important'}) Windsurf
              a(href="https://www.devin.ai/" target="_blank" style={fontWeight: '300 !important'}) Cognition
              a(href="https://www.replit.com/" target="_blank" style={fontWeight: '300 !important'}) Replit
              a(href="https://x.ai/bot" target="_blank" style={fontWeight: '300 !important'}) Grokbot
              a(href="https://www.claude.ai/" target="_blank" style={fontWeight: '300 !important'}) Claude
          div.footer-branding
            p(style={fontFamily: 'Quicksand', fontWeight: 500, letterSpacing: '0.13em', marginBottom: '6px' }) ©${getCopyrightYear()} BUILD BY
            a(href="https://www.mekaegwim.ca/" target="_blank" rel="noopener noreferrer")
              img(
                src=${devLogoWhite}
                alt="Developer emblem"
                style=imgStyle
              )
      svg(aria-hidden="true" style={ position: 'fixed', top: '100vh', width: 0, height: 0, pointerEvents: 'none' })
        defs
          filter#blob(colorInterpolationFilters="sRGB")
            feGaussianBlur(in="SourceGraphic" stdDeviation="10" result="blur")
            feColorMatrix(
              in="blur"
              type="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 19 -9"
              result="blob"
            )
          filter#blob-mobile(colorInterpolationFilters="sRGB")
            feGaussianBlur(in="SourceGraphic" stdDeviation="7.5" result="blur")
            feColorMatrix(
              in="blur"
              type="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 17 -7"
              result="blob"
            )
  `;
};

export default CodexFooter;