/**
 * Third-party websites a deck can link each word to. These are NOT built by the
 * Omniscient team; the UI always labels them as external tools.
 *
 * A deck opts in with `"externalTool": "<id>"` in its JSON file.
 */

/**
 * @typedef {Object} ExternalTool
 * @property {string} id           Key used in deck JSON.
 * @property {string} name         Display name of the website.
 * @property {string} homepage     Link to the site itself.
 * @property {string} action       Short label for what the link does.
 * @property {string} description  One sentence on what the user will find there.
 * @property {(word: string) => string} url  Link for a specific word.
 * @property {{ summary: string, filter: string }} [contentWarning]
 *   Optional. Shown wherever the tool appears, for sites whose content may not
 *   suit everyone. `summary` says what the user might see; `filter` says how to
 *   limit it on the site itself.
 */

/** @type {Record<string, ExternalTool>} */
export const EXTERNAL_TOOLS = {
  playphrase: {
    id: 'playphrase',
    name: 'PlayPhrase.me',
    homepage: 'https://www.playphrase.me/',
    action: 'Hear it in movies',
    description:
      'Watch short movie and TV clips where actors say this word, to hear how it sounds and how it is used.',
    url: (word) =>
      `https://www.playphrase.me/#/search?q=${encodeURIComponent(word.trim().toLowerCase())}&language=en`,
    contentWarning: {
      summary:
        'Clips come from a wide range of movies and TV shows, so some may include adult themes, strong language or offensive dialogue.',
      filter:
        'PlayPhrase.me shows all types of content by default. You can change this in its settings, and you only need to do it once.',
    },
  },
};

/** @param {string | null | undefined} id */
export const getExternalTool = (id) => (id ? EXTERNAL_TOOLS[id] : undefined);
