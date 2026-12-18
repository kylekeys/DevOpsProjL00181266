const {
  countWords,
  countCharacters,
  countCharactersNoSpaces,
  countLines,
  topWords,
} = require('../src/counter');

describe('countWords', () => {
  test('counts words in a sentence', () => {
    expect(countWords('hello world foo')).toBe(3);
  });
  test('handles extra spaces', () => {
    expect(countWords('  hello   world  ')).toBe(2);
  });
  test('handles tabs and new lines', () => {
    expect(countWords('one\ttwo\nthree')).toBe(3);
  });
  test('empty string is 0', () => {
    expect(countWords('')).toBe(0);
  });
});

describe('countCharacters', () => {
  test('counts all characters including spaces', () => {
    expect(countCharacters('abc def')).toBe(7);
  });
  test('does not count new lines', () => {
    expect(countCharacters('ab\ncd\r\nef')).toBe(6);
  });
  test('empty string is 0', () => {
    expect(countCharacters('')).toBe(0);
  });
});

describe('countCharactersNoSpaces', () => {
  test('leaves out all whitespace', () => {
    expect(countCharactersNoSpaces('a b\tc\nd')).toBe(4);
  });
  test('empty string is 0', () => {
    expect(countCharactersNoSpaces('')).toBe(0);
  });
});

describe('countLines', () => {
  test('counts lines', () => {
    expect(countLines('a\nb\nc')).toBe(3);
  });
  test('trailing new line does not add a line', () => {
    expect(countLines('a\nb\n')).toBe(2);
  });
  test('handles Windows line endings', () => {
    expect(countLines('a\r\nb\r\nc')).toBe(3);
  });
  test('empty string is 0', () => {
    expect(countLines('')).toBe(0);
  });
});

describe('topWords', () => {
  test('returns most frequent word first', () => {
    const result = topWords('cat dog cat bird cat dog');
    expect(result[0]).toEqual({ word: 'cat', count: 3 });
    expect(result[1]).toEqual({ word: 'dog', count: 2 });
  });
  test('ignores case and punctuation', () => {
    const result = topWords('The cat. the CAT! don\'t');
    expect(result).toEqual([
      { word: 'cat', count: 2 },
      { word: 'the', count: 2 },
      { word: "don't", count: 1 },
    ]);
  });
  test('respects the limit', () => {
    expect(topWords('a b c d e', 2)).toHaveLength(2);
  });
  test('empty string returns empty list', () => {
    expect(topWords('')).toEqual([]);
  });
});

describe('characters with and without spaces', () => {
  test('a typical essay sentence gives two different counts', () => {
    const sentence = 'The quick brown fox jumps.';
    expect(countCharacters(sentence)).toBe(26);
    expect(countCharactersNoSpaces(sentence)).toBe(22);
  });
  test('the difference is the number of spaces and tabs', () => {
    const text = 'a b\tc  d';
    expect(countCharacters(text) - countCharactersNoSpaces(text)).toBe(4);
  });
});

describe('browser support', () => {
  test('exports every counting function so the web page can use them', () => {
    const counter = require('../src/counter');
    expect(Object.keys(counter).sort()).toEqual([
      'countCharacters',
      'countCharactersNoSpaces',
      'countLines',
      'countWords',
      'topWords',
    ]);
  });

  test('puts WordCounter on the global object when there is no module system', () => {
    const fs = require('fs');
    const path = require('path');
    const vm = require('vm');
    const code = fs.readFileSync(path.join(__dirname, '../src/counter.js'), 'utf8');
    const browser = {};
    vm.runInNewContext(code, browser);
    expect(browser.WordCounter.countWords('pasted text here')).toBe(3);
  });
});
