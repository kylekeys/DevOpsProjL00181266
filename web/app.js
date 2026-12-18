(function () {
  'use strict';

  const textBox = document.getElementById('text');
  const wordsEl = document.getElementById('words');
  const charsEl = document.getElementById('chars');
  const charsNoSpacesEl = document.getElementById('chars-no-spaces');
  const linesEl = document.getElementById('lines');
  const topWordsEl = document.getElementById('top-words');

  function showCounts() {
    const text = textBox.value;

    wordsEl.textContent = WordCounter.countWords(text);
    charsEl.textContent = WordCounter.countCharacters(text);
    charsNoSpacesEl.textContent = WordCounter.countCharactersNoSpaces(text);
    linesEl.textContent = WordCounter.countLines(text);

    topWordsEl.innerHTML = '';
    WordCounter.topWords(text, 10).forEach(({ word, count }) => {
      const item = document.createElement('li');
      item.textContent = `${word} (${count})`;
      topWordsEl.appendChild(item);
    });
  }

  // Update the counts live on every change: typing, pasting, cutting or deleting.
  textBox.addEventListener('input', showCounts);
  showCounts();
})();
