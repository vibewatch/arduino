'use client';

import React, { useEffect } from 'react';
import { initArduinoApp } from '../ui/app';
import { tWithLang, LANGUAGES } from '../i18n';
import { getLessons } from '../data/lessons';

interface ArduinoAppProps {
  lang?: string;
}

export default function ArduinoApp({ lang = 'en' }: ArduinoAppProps) {
  const tr = (key: string, params?: Record<string, string | number>) =>
    tWithLang(lang, key, params);
  const lessons = getLessons(lang);
  const langInfo = LANGUAGES.find((l) => l.code === lang) ?? LANGUAGES[0];

  useEffect(() => {
    document.documentElement.classList.add('is-loading');
    document.documentElement.lang = langInfo.tag ?? langInfo.code;
    if (langInfo.dir === 'rtl') {
      document.documentElement.dir = 'rtl';
    } else {
      document.documentElement.removeAttribute('dir');
    }
    initArduinoApp(lang);
  }, [lang, langInfo]);

  return (
    <>
      <div className="loader" id="loader" role="status" aria-live="polite">
        <div className="loader-inner">
          <svg className="loader-logo" viewBox="0 0 92 50" aria-hidden="true">
            <path
              className="loop"
              d="M24 6.5a18.5 18.5 0 1 0 0 37c8.7 0 13.4-6.6 22-18.5S59.3 6.5 68 6.5a18.5 18.5 0 1 1 0 37c-8.7 0-13.4-6.6-22-18.5S32.7 6.5 24 6.5z"
            />
            <path className="sign" d="M15.5 25h12M62 25h12M68 19v12" />
          </svg>
          <p className="loader-title">{tr('Learn Arduino')}</p>
          <div className="loader-track" aria-hidden="true">
            <span className="loader-fill"></span>
            <span className="loader-shine"></span>
          </div>
          <p className="loader-step">{tr('Loading')}</p>
          <noscript>
            <style>{`.loader{overflow:auto}.loader-track,.loader-step{display:none}`}</style>
            <div className="noscript">
              <p>
                {tr(
                  'An interactive 3D course in your browser. Turn on JavaScript to start.'
                )}
              </p>
              <ol className="noscript-lessons">
                {lessons.map((l, idx) => {
                  const firstSentence =
                    l.lede.split(/(?<=[.!?。！？])\s+/)[0] || l.lede;
                  return (
                    <li key={l.id}>
                      <b>
                        {idx + 1}. {l.title}
                      </b>{' '}
                      — {firstSentence}
                    </li>
                  );
                })}
              </ol>
            </div>
          </noscript>
        </div>
      </div>

      <div id="app" className="artboard" {...({ inert: '' } as any)}>
        <svg className="traces" id="traces" aria-hidden="true"></svg>

        {/* Sidebar */}
        <nav className="sidebar" aria-label={tr('Main')}>
          <button
            className="side-toggle"
            aria-label={tr('Expand sidebar')}
            aria-expanded="false"
          >
            <svg viewBox="0 0 24 24">
              <path d="M9 5.5 15.5 12 9 18.5" />
            </svg>
          </button>
          <ul className="side-nav">
            <li className="is-active">
              <a
                href="#"
                data-nav="home"
                aria-label={tr('Home')}
                title={tr('Home')}
              >
                <svg viewBox="0 0 32 32" className="fill">
                  <path d="M16 4.2 3.6 15.1c-.7.6-.3 1.7.6 1.7H6v9.4c0 1 .8 1.8 1.8 1.8h5.4v-7.3h5.6V28h5.4c1 0 1.8-.8 1.8-1.8v-9.4h1.8c.9 0 1.3-1.1.6-1.7z" />
                </svg>
                <span className="side-label">{tr('Home')}</span>
              </a>
            </li>
            <li>
              <a
                href="#"
                data-nav="lessons"
                aria-label={tr('Lessons')}
                title={tr('Lessons')}
              >
                <svg viewBox="0 0 32 32">
                  <path d="M16 9.2C13.4 7.3 9.6 6.6 5 6.8v17.6c4.6-.2 8.4.5 11 2.4 2.6-1.9 6.4-2.6 11-2.4V6.8c-4.6-.2-8.4.5-11 2.4zM16 9.2v17.6" />
                  <path d="M3 9.4v17.4c5-.4 9.6.2 13 2.2 3.4-2 8-2.6 13-2.2V9.4" />
                </svg>
                <span className="side-label">{tr('Lessons')}</span>
              </a>
            </li>
            <li>
              <a
                href="#"
                data-nav="parts"
                aria-label={tr('Components')}
                title={tr('Components')}
              >
                <svg viewBox="0 0 32 32">
                  <rect x="8.5" y="8.5" width="15" height="15" rx="1.6" />
                  <rect x="12" y="12" width="8" height="8" rx=".6" className="fill" />
                  <path d="M12.5 4v4.5M16 4v4.5M19.5 4v4.5M12.5 23.5V28M16 23.5V28M19.5 23.5V28M4 12.5h4.5M4 16h4.5M4 19.5h4.5M23.5 12.5H28M23.5 16H28M23.5 19.5H28" />
                </svg>
                <span className="side-label">{tr('Components')}</span>
              </a>
            </li>
            <li>
              <a
                href="#"
                data-nav="run"
                aria-label={tr('Run simulation')}
                title={tr('Run simulation')}
              >
                <svg viewBox="0 0 32 32">
                  <rect x="4.5" y="6.5" width="23" height="19" rx="1.5" />
                  <path d="m13.5 11.6 7 4.4-7 4.4z" className="fill" />
                </svg>
                <span className="side-label">{tr('Simulator')}</span>
              </a>
            </li>
            <li className="is-muted">
              <a
                href="#"
                data-nav="settings"
                aria-label={tr('Settings')}
                title={tr('Settings')}
              >
                <svg viewBox="0 0 32 32" className="fill">
                  <path d="M18.3 3.5h-4.6l-.7 3.4a9.7 9.7 0 0 0-2.6 1.5L7.1 7.3 4.8 11.2l2.6 2.3a9.9 9.9 0 0 0 0 3l-2.6 2.3 2.3 3.9 3.3-1.1c.8.6 1.7 1.1 2.6 1.5l.7 3.4h4.6l.7-3.4c.9-.4 1.8-.9 2.6-1.5l3.3 1.1 2.3-3.9-2.6-2.3a9.9 9.9 0 0 0 0-3l2.6-2.3-2.3-3.9-3.3 1.1c-.8-.6-1.7-1.1-2.6-1.5zM16 11.2a4.8 4.8 0 1 1 0 9.6 4.8 4.8 0 0 1 0-9.6z" />
                </svg>
                <span className="side-label">{tr('Settings')}</span>
              </a>
            </li>
            <li className="is-muted side-lang">
              <a
                href="#"
                data-nav="language"
                aria-label={tr('Language')}
                title={tr('Language')}
              >
                <svg viewBox="0 0 32 32">
                  <circle cx="16" cy="16" r="11.5" />
                  <ellipse cx="16" cy="16" rx="5.2" ry="11.5" />
                  <path d="M4.5 16h23M6.2 10.2h19.6M6.2 21.8h19.6" />
                </svg>
                <span className="side-code" aria-hidden="true"></span>
                <span className="side-label"></span>
              </a>
            </li>
          </ul>
          <a
            className="credit credit-side"
            href="https://x.com/DilumSanjaya"
            target="_blank"
            rel="noopener noreferrer"
            title={tr('Designed by x.com/DilumSanjaya')}
          >
            <span className="credit-text">
              <small>{tr('Designed by')}</small>
              <b>x.com/DilumSanjaya</b>
            </span>
            <span className="credit-rule" aria-hidden="true"></span>
            <svg className="credit-x" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M18.9 1.15h3.68l-8.04 9.19L24 22.85h-7.4l-5.8-7.59-6.64 7.59H.47l8.6-9.83L0 1.15h7.6l5.24 6.93zm-1.29 19.5h2.04L6.49 3.24H4.3z" />
            </svg>
          </a>
        </nav>
        <aside className="flyout" id="flyout" aria-live="polite"></aside>

        {/* Brand */}
        <header className="brand">
          <svg className="brand-logo" viewBox="0 0 92 50" aria-hidden="true">
            <path
              className="loop"
              d="M24 6.5a18.5 18.5 0 1 0 0 37c8.7 0 13.4-6.6 22-18.5S59.3 6.5 68 6.5a18.5 18.5 0 1 1 0 37c-8.7 0-13.4-6.6-22-18.5S32.7 6.5 24 6.5z"
            />
            <path className="sign" d="M15.5 25h12M62 25h12M68 19v12" />
          </svg>
          <span className="brand-rule" aria-hidden="true"></span>
          <div className="brand-text">
            <h1>{tr('Learn Arduino')}</h1>
            <p>
              {tr('Explore')} <i>·</i> {tr('Understand')} <i>·</i> {tr('Build')}
            </p>
          </div>
        </header>

        {/* Stage: three.js board + callouts */}
        <main className="stage" id="stage">
          <canvas
            id="board-canvas"
            aria-label={tr(
              'Interactive 3D view. Drag or use WASD to pan, Q and E to rotate, scroll to zoom.'
            )}
          ></canvas>
          <svg className="leaders" id="leaders" aria-hidden="true"></svg>
          <div className="rig" id="rig"></div>
          <div className="tags" id="tags"></div>
          <div className="signals" id="signals" aria-hidden="true"></div>
          <svg className="insp-lines" id="insp-lines" aria-hidden="true"></svg>
          <div
            className="inspector"
            id="inspector"
            role="dialog"
            aria-label={tr('Part inspector')}
          ></div>
          <section
            className="schematic"
            id="schematic"
            aria-label={tr('Schematic of the circuit')}
          ></section>
          <div className="tip" id="tip" role="tooltip">
            <b></b>
            <span></span>
          </div>

          <div
            className="minimap"
            id="minimap"
            aria-label={tr('Minimap: click or drag to move the view')}
          >
            <canvas></canvas>
          </div>

          <div
            className="viewbar"
            id="viewbar"
            role="toolbar"
            aria-label={tr('3D view')}
          >
            <p className="view-hint">
              {tr('Drag or WASD to pan · Q / E to rotate · Scroll to zoom')}
            </p>
            <button
              data-view="left"
              title={tr('Turn left (Q)')}
              aria-label={tr('Turn left')}
            >
              <svg viewBox="0 0 24 24">
                <path d="M4.5 10.5A8 8 0 1 1 6 17" />
                <path d="M4 5v5.8h5.8" />
              </svg>
            </button>
            <button
              data-view="right"
              title={tr('Turn right (E)')}
              aria-label={tr('Turn right')}
            >
              <svg viewBox="0 0 24 24">
                <path d="M19.5 10.5A8 8 0 1 0 18 17" />
                <path d="M20 5v5.8h-5.8" />
              </svg>
            </button>
            <span className="viewbar-sep"></span>
            <button
              data-view="out"
              title={tr('Zoom out (−)')}
              aria-label={tr('Zoom out')}
            >
              <svg viewBox="0 0 24 24">
                <path d="M5 12h14" />
              </svg>
            </button>
            <button
              data-view="in"
              title={tr('Zoom in (+)')}
              aria-label={tr('Zoom in')}
            >
              <svg viewBox="0 0 24 24">
                <path d="M12 5v14M5 12h14" />
              </svg>
            </button>
            <span className="viewbar-sep"></span>
            <button
              data-view="reset"
              className="compass"
              title={tr('Reset view (R)')}
              aria-label={tr('Reset view')}
            >
              <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="8.5" />
                <g className="compass-needle">
                  <path d="M12 5.2 14.2 12h-4.4z" className="fill" />
                  <path d="M12 18.8 9.8 12h4.4z" />
                </g>
              </svg>
            </button>
            <span className="viewbar-sep"></span>
            <button
              data-view="flow"
              className="toggle"
              title={tr('Current flow (F)')}
              aria-label={tr('Show current flow')}
              aria-pressed="false"
            >
              <svg viewBox="0 0 24 24">
                <path d="M2.5 15.5c4.2 0 5.3-7 9.5-7s5.3 7 9.5 7" />
                <circle cx="6.6" cy="13" r="1.7" className="fill" />
                <circle cx="12" cy="8.5" r="1.7" className="fill" />
                <circle cx="17.4" cy="13" r="1.7" className="fill" />
              </svg>
            </button>
            <button
              data-view="schematic"
              className="toggle"
              title={tr('Schematic (C)')}
              aria-label={tr('Show schematic')}
              aria-pressed="false"
            >
              <svg viewBox="0 0 24 24">
                <path d="M1.5 12h4.2l1.6-4 2.6 8 2.6-8 2.6 8 1.6-4h5.8" />
              </svg>
            </button>
          </div>
        </main>

        {/* Top-right status */}
        <section className="status" aria-label={tr('Progress')}>
          <div className="progress-card">
            <svg viewBox="0 0 40 40" className="progress-icon" aria-hidden="true">
              <path d="M20 10.6c-3.3-2.4-8.2-3.2-14-3v21.2c5.8-.2 10.7.6 14 3 3.3-2.4 8.2-3.2 14-3V7.6c-5.8-.2-10.7.6-14 3zM20 10.6v21.2" />
              <path d="M3 11v21c6.3-.5 12.6.2 17 2.6 4.4-2.4 10.7-3.1 17-2.6V11" />
            </svg>
            <div className="progress-body">
              <span className="progress-label">{tr('Basics')}</span>
              <div className="progress-row">
                <span
                  className="progress-track"
                  role="progressbar"
                  aria-valuemin={0}
                  aria-valuemax={16}
                  aria-valuenow={0}
                >
                  <span className="progress-fill" id="progress-fill"></span>
                </span>
                <span className="progress-count" id="progress-count">
                  0/16
                </span>
              </div>
            </div>
          </div>
          <time className="clock" id="clock">
            <span id="clock-date"></span>
            <span id="clock-time"></span>
          </time>
        </section>

        {/* Right info panel */}
        <section className="info-card" aria-label={tr('Lesson information')}>
          <div className="tabs" role="tablist">
            <button role="tab" aria-selected="true" className="is-active">
              {tr('Overview')}
            </button>
            <button role="tab" aria-selected="false">
              {tr('Pinout')}
            </button>
            <button role="tab" aria-selected="false">
              {tr('Example')}
            </button>
            <button role="tab" aria-selected="false">
              {tr('Specifications')}
            </button>
          </div>
          <div className="info-body" role="tabpanel">
            <button className="expand" aria-label={tr('Expand panel')}>
              <svg viewBox="0 0 24 24">
                <path d="M3 8V3h5M16 3h5v5M21 16v5h-5M8 21H3v-5" />
                <circle cx="12" cy="12" r="1.3" className="fill" />
              </svg>
            </button>
            <div className="info-content"></div>
          </div>
        </section>

        {/* Code card */}
        <section
          className="code-card"
          aria-label={tr('Try it yourself')}
          data-state="idle"
        >
          <header>
            <h2>{tr('Try it yourself')}</h2>
            <div className="code-actions">
              <button
                className="btn-ghost btn-expand"
                aria-label={tr('Expand code')}
                title={tr('Expand code')}
                aria-expanded="false"
              >
                <svg viewBox="0 0 24 24">
                  <path d="M3 8V3h5M16 3h5v5M21 16v5h-5M8 21H3v-5" />
                  <circle cx="12" cy="12" r="1.3" className="fill" />
                </svg>
              </button>
              <button
                className="btn-ghost btn-copy"
                aria-label={tr('Copy code')}
                title={tr('Copy code')}
              >
                <svg viewBox="0 0 24 24">
                  <rect x="8" y="8" width="11.5" height="12.5" rx="1.6" />
                  <path d="M15.5 5.2V4.8c0-.9-.7-1.6-1.6-1.6H6.1c-.9 0-1.6.7-1.6 1.6v9.6c0 .9.7 1.6 1.6 1.6h.4" />
                </svg>
              </button>
              <button
                className="btn-run"
                aria-label={tr('Run sketch')}
                title={tr('Run sketch (Space)')}
              >
                <svg viewBox="0 0 24 24">
                  <path d="M7.5 4.8v14.4L19 12z" className="fill" />
                </svg>
              </button>
            </div>
          </header>
          <div className="code-wrap">
            <pre className="code">
              <code></code>
            </pre>
            <div className="console">
              <div
                className="console-grip"
                role="separator"
                aria-orientation="horizontal"
                aria-label={tr('Resize serial monitor')}
                tabIndex={-1}
              ></div>
              <div className="console-head">
                <span className="console-dot"></span>
                <span className="console-title">{tr('Serial monitor')}</span>
                <span className="console-status">{tr('Stopped')}</span>
                <button className="console-close" aria-label={tr('Stop sketch')}>
                  <svg viewBox="0 0 24 24">
                    <path d="m7 7 10 10M17 7 7 17" />
                  </svg>
                </button>
              </div>
              <div className="console-lines" aria-live="polite"></div>
            </div>
          </div>
        </section>

        {/* Lessons */}
        <section className="lessons" aria-label={tr('Lessons')}>
          <h2>{tr('Lessons')}</h2>
          <ol className="lesson-list" id="lesson-list"></ol>
        </section>

        {/* Footer */}
        <footer className="app-foot">
          <a
            className="credit credit-row"
            href="https://x.com/DilumSanjaya"
            target="_blank"
            rel="noopener noreferrer"
            title={tr('Designed by x.com/DilumSanjaya')}
          >
            <svg className="credit-x" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M18.9 1.15h3.68l-8.04 9.19L24 22.85h-7.4l-5.8-7.59-6.64 7.59H.47l8.6-9.83L0 1.15h7.6l5.24 6.93zm-1.29 19.5h2.04L6.49 3.24H4.3z" />
            </svg>
            <span className="credit-rule" aria-hidden="true"></span>
            <span className="credit-text">
              <small>{tr('Designed by')}</small>
              <b>x.com/DilumSanjaya</b>
            </span>
          </a>
        </footer>
      </div>
    </>
  );
}
