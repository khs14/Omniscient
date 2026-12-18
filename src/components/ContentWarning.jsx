import { useId, useRef } from 'react';
import { setPreferences, usePreferences } from '../lib/preferences.js';
import './ContentWarning.css';

/**
 * Warns that an external tool may show content that doesn't suit everyone
 * (e.g. PlayPhrase.me clips from R-rated movies), and how to filter it there.
 *
 * Warnings are on by default. The switch inside the warning turns them off
 * everywhere (same preference as the toggle in Settings). When they are off:
 * - by default the warning disappears;
 * - with `keepWhenOff` (used on the deck page) it shrinks to one line that
 *   keeps the switch, so the user can turn warnings back on right there.
 *
 * Renders nothing for tools without a `contentWarning`.
 * @param {{
 *   tool: import('../lib/externalTools.js').ExternalTool,
 *   compact?: boolean,
 *   keepWhenOff?: boolean,
 * }} props
 */
export default function ContentWarning({ tool, compact = false, keepWhenOff = false }) {
  const { showContentWarnings: on } = usePreferences();
  const rootRef = useRef(null);
  const textId = useId();
  const warning = tool.contentWarning;

  if (!warning || (!on && !keepWhenOff)) return null;

  function handleChange(event) {
    const show = event.target.checked;
    // If this warning is about to disappear, move focus to the next control in
    // the same panel (e.g. "Open PlayPhrase.me") instead of losing it.
    const panel = !show && !keepWhenOff ? rootRef.current?.parentElement : null;
    setPreferences({ showContentWarnings: show });
    if (panel) requestAnimationFrame(() => panel.querySelector('a[href], button')?.focus({ preventScroll: true }));
  }

  const classes = ['content-warning'];
  if (compact) classes.push('content-warning--compact');
  if (!on) classes.push('content-warning--off');

  // The switch stays in the same place in the tree in both states, so it keeps
  // keyboard focus when it collapses the warning on the deck page.
  return (
    <div ref={rootRef} className={classes.join(' ')} role="note">
      {on ? (
        <div className="content-warning__body">
          <svg className="content-warning__icon" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
            <path
              d="M8 1.75 15 14.25H1L8 1.75Z"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <path d="M8 6v4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            <circle cx="8" cy="12.1" r="0.85" fill="currentColor" />
          </svg>
          <p id={textId} className="content-warning__text">
            <strong className="content-warning__label">Content warning: </strong>
            {warning.summary} {warning.filter}
          </p>
        </div>
      ) : (
        <p id={textId} className="content-warning__text">
          Content warnings are off. You can also change this in Settings.
        </p>
      )}
      <label className="content-warning__toggle">
        <input
          type="checkbox"
          role="switch"
          className="content-warning__switch"
          checked={on}
          onChange={handleChange}
          aria-describedby={textId}
        />
        Show content warnings
      </label>
    </div>
  );
}
