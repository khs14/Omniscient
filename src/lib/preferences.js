/**
 * User preferences, kept in their own localStorage key so that exporting,
 * importing or resetting progress never changes them.
 *
 * If localStorage is unavailable, preferences still work for the current visit.
 */
import { useSyncExternalStore } from 'react';

export const PREFERENCES_KEY = 'gre-vocab:prefs:v1';

/**
 * @typedef {Object} Preferences
 * @property {boolean} showContentWarnings  Show warnings on external tools whose
 *   content may not suit everyone (e.g. PlayPhrase.me). On by default.
 */

/** @type {Preferences} */
const DEFAULTS = Object.freeze({ showContentWarnings: true });

function read() {
  try {
    const raw = JSON.parse(localStorage.getItem(PREFERENCES_KEY) ?? 'null');
    if (!raw || typeof raw !== 'object') return DEFAULTS;
    return {
      showContentWarnings:
        typeof raw.showContentWarnings === 'boolean' ? raw.showContentWarnings : DEFAULTS.showContentWarnings,
    };
  } catch {
    return DEFAULTS;
  }
}

let current = read();
const listeners = new Set();
const notify = () => listeners.forEach((listener) => listener());

/** @returns {Preferences} */
export const getPreferences = () => current;

/** @param {Partial<Preferences>} changes */
export function setPreferences(changes) {
  current = { ...current, ...changes };
  try {
    localStorage.setItem(PREFERENCES_KEY, JSON.stringify(current));
  } catch {
    // Storage blocked: keep the preference in memory for this visit.
  }
  notify();
}

// Keep several open tabs in sync. Attached once for the life of the page, so a
// change is picked up even while nothing on screen is using preferences.
if (typeof window !== 'undefined') {
  window.addEventListener('storage', (event) => {
    if (event.key !== PREFERENCES_KEY && event.key !== null) return;
    current = read();
    notify();
  });
}

function subscribe(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/** Current preferences; re-renders whenever they change (including from other tabs). */
export function usePreferences() {
  return useSyncExternalStore(subscribe, getPreferences);
}
