/**
 * Counts the words in a piece of text.
 * Words are separated by any whitespace (spaces, tabs, new lines),
 * and empty strings from extra spaces are ignored.
 */
function countWords(text) {
  if (!text) {
    return 0;
  }
  return text.split(/\s+/).filter((word) => word.length > 0).length;
}

/**
 * Counts every character, including spaces and punctuation.
 * New line characters are not counted.
 */
function countCharacters(text) {
  if (!text) {
    return 0;
  }
  return text.replace(/\r?\n/g, '').length;
}

/**
 * Counts characters, leaving out all whitespace.
 */
function countCharactersNoSpaces(text) {
  if (!text) {
    return 0;
  }
  return text.replace(/\s/g, '').length;
}

/**
 * Counts the lines in the text. A trailing new line at the end
 * of the file does not count as an extra line.
 */
function countLines(text) {
  if (!text) {
    return 0;
  }
  return text.replace(/\r?\n$/, '').split(/\r?\n/).length;
}

/**
 * Returns the most common words as [{ word, count }], highest first.
 * Case is ignored ("The" and "the" are the same word) and punctuation
 * is removed, except apostrophes inside words like "don't".
 * Words with the same count are sorted alphabetically.
 */
function topWords(text, limit = 10) {
  if (!text) {
    return [];
  }

  const words = text
    .toLowerCase()
    .replace(/[^a-z0-9'\s]/g, ' ')
    .split(/\s+/)
    .map((word) => word.replace(/^'+|'+$/g, ''))
    .filter((word) => word.length > 0);

  const counts = new Map();
  for (const word of words) {
    counts.set(word, (counts.get(word) || 0) + 1);
  }

  return [...counts.entries()]
    .map(([word, count]) => ({ word, count }))
    .sort((a, b) => b.count - a.count || a.word.localeCompare(b.word))
    .slice(0, limit);
}

const WordCounter = {
  countWords,
  countCharacters,
  countCharactersNoSpaces,
  countLines,
  topWords,
};

// Works in Node (require) and in the browser (<script> tag),
// so the web page uses the exact same code as the CLI.
if (typeof module !== 'undefined' && module.exports) {
  module.exports = WordCounter;
} else {
  globalThis.WordCounter = WordCounter;
}
