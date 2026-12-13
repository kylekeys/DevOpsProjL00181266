(function () {
  'use strict';

  const textBox = document.getElementById('text');
  const fileInput = document.getElementById('file');
  const fileMessage = document.getElementById('file-message');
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

  async function readFile(file) {
    const type = FileType.getFileType(file.name);
    if (type === 'txt') {
      return file.text();
    }
    if (type === 'docx') {
      if (typeof mammoth === 'undefined') {
        throw new Error('Could not load the .docx reader. Check your internet connection.');
      }
      const result = await mammoth.extractRawText({ arrayBuffer: await file.arrayBuffer() });
      return result.value;
    }
    throw new Error('Only .txt and .docx files are supported.');
  }

  fileInput.addEventListener('change', async () => {
    const file = fileInput.files[0];
    if (!file) {
      return;
    }
    fileMessage.classList.remove('error');
    fileMessage.textContent = `Reading ${file.name}...`;
    try {
      textBox.value = await readFile(file);
      showCounts();
      fileMessage.textContent = `Loaded ${file.name}`;
    } catch (err) {
      fileMessage.classList.add('error');
      fileMessage.textContent = err.message;
    }
  });
})();
