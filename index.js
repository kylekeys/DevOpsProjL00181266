#!/usr/bin/env node
const { readText } = require('./src/readInput');

function main(args) {
  const filePath = args[0];

  try {
    const text = readText(filePath);
    console.log(`Read ${filePath}`);
    console.log(text);
  } catch (err) {
    console.error(err.message);
    process.exitCode = 1;
  }
}

main(process.argv.slice(2));
