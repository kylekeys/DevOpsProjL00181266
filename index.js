#!/usr/bin/env node
const { readText } = require('./src/readInput');
const {
  countWords,
  countCharacters,
  countCharactersNoSpaces,
  countLines,
  topWords,
} = require('./src/counter');

function main(args) {
  const filePath = args[0];

  try {
    const text = readText(filePath);
    console.log(`File:                      ${filePath}`);
    console.log(`Words:                     ${countWords(text)}`);
    console.log(`Characters (with spaces):  ${countCharacters(text)}`);
    console.log(`Characters (no spaces):    ${countCharactersNoSpaces(text)}`);
    console.log(`Lines:                     ${countLines(text)}`);

    console.log('\nTop 10 words:');
    topWords(text, 10).forEach(({ word, count }, i) => {
      console.log(`${String(i + 1).padStart(2)}. ${word.padEnd(15)} ${count}`);
    });
  } catch (err) {
    console.error(err.message);
    process.exitCode = 1;
  }
}

main(process.argv.slice(2));
