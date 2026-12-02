#!/usr/bin/env node
const { readText } = require('./src/readInput');
const { countWords } = require('./src/counter');

function main(args) {
  const filePath = args[0];

  try {
    const text = readText(filePath);
    console.log(`File:  ${filePath}`);
    console.log(`Words: ${countWords(text)}`);
  } catch (err) {
    console.error(err.message);
    process.exitCode = 1;
  }
}

main(process.argv.slice(2));
