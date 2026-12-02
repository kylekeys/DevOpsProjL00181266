const fs = require('fs');

/**
 * Reads a text file and returns its contents as a string.
 * Throws a clear error if no path is given or the file does not exist.
 */
function readText(filePath) {
  if (!filePath) {
    throw new Error('Please give a file to read, e.g. node index.js sample.txt');
  }
  if (!fs.existsSync(filePath)) {
    throw new Error(`File not found: ${filePath}`);
  }
  return fs.readFileSync(filePath, 'utf8');
}

module.exports = { readText };
