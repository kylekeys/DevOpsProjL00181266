const { getFileType } = require('../src/fileType');

describe('getFileType', () => {
  test('recognises .txt files', () => {
    expect(getFileType('notes.txt')).toBe('txt');
  });
  test('recognises .docx files', () => {
    expect(getFileType('essay.docx')).toBe('docx');
  });
  test('ignores upper case in the extension', () => {
    expect(getFileType('ESSAY.DOCX')).toBe('docx');
    expect(getFileType('Notes.TXT')).toBe('txt');
  });
  test('rejects other file types', () => {
    expect(getFileType('picture.png')).toBeNull();
    expect(getFileType('old-word-file.doc')).toBeNull();
    expect(getFileType('txt')).toBeNull();
  });
  test('rejects a missing file name', () => {
    expect(getFileType('')).toBeNull();
    expect(getFileType(undefined)).toBeNull();
  });
});
