/**
 * Works out what kind of file the user picked from its name.
 * Returns 'txt', 'docx', or null if the file type is not supported.
 */
function getFileType(fileName) {
  if (!fileName) {
    return null;
  }
  const name = fileName.toLowerCase();
  if (name.endsWith('.txt')) {
    return 'txt';
  }
  if (name.endsWith('.docx')) {
    return 'docx';
  }
  return null;
}

const FileType = { getFileType };

// Same trick as counter.js: works with require() and with a <script> tag.
if (typeof module !== 'undefined' && module.exports) {
  module.exports = FileType;
} else {
  globalThis.FileType = FileType;
}
