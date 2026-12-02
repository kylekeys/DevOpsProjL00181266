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

module.exports = { countWords };
