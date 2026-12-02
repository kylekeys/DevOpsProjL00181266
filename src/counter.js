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

module.exports = {
  countWords,
  countCharacters,
  countCharactersNoSpaces,
  countLines,
};
