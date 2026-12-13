(function () {
  'use strict';

  const textBox = document.getElementById('text');
  const countButton = document.getElementById('count-btn');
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

  countButton.addEventListener('click', showCounts);

  // Count straight away when text is pasted in, without pressing the button.
  // The paste event fires before the text lands in the box, so wait a tick.
  textBox.addEventListener('paste', () => setTimeout(showCounts, 0));
})();
