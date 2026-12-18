# DevOpsProjL00181266 - Word Counter

[![Node.js CI](https://github.com/kylekeys/DevOpsProjL00181266/actions/workflows/node.yml/badge.svg)](https://github.com/kylekeys/DevOpsProjL00181266/actions/workflows/node.yml)

This is my DevOps project for college. It's a small word counter in Node.js. You give it some text and it tells you how many words, characters and lines are in it, plus the 10 words that show up the most. It runs two ways: as a command line tool, and as a simple web page where you can paste text or upload a file.

The app itself is pretty simple on purpose. The main point of the project is the DevOps side: issues, a project board, feature branches, pull requests, automated tests, linting and CI with GitHub Actions.

## What it does

- counts **words** (extra spaces, tabs and new lines don't mess it up)
- counts **characters**, with spaces and without spaces
- counts **lines** (a blank line at the very end of the file isn't counted)
- shows the **top 10 most common words**. It ignores case, so "The" and "the" are the same word, and it strips out punctuation but keeps words like "don't" together
- the web page lets you **paste or type text** and the counts **update live** as you type
- the web page can also **upload a `.txt` or `.docx` file** and count it

## What you need

- [Node.js](https://nodejs.org/) 18 or newer
- npm (comes with Node)

## Getting it running

Clone the repo and install the dependencies:

```bash
git clone https://github.com/kylekeys/DevOpsProjL00181266.git
cd DevOpsProjL00181266
npm install
```

Run it on the sample file:

```bash
npm start
```

or on any text file you want:

```bash
node index.js path/to/your-file.txt
```

### Example output

Running it on `sample.txt` gives you this:

```
File:                      sample.txt
Words:                     26
Characters (with spaces):  146
Characters (no spaces):    123
Lines:                     4

Top 10 words:
 1. the             4
 2. and             2
 3. dog             2
 4. fox             2
 5. about           1
 6. away            1
 7. brown           1
 8. building        1
 9. devops          1
10. is              1
```

If you forget the file name or the file doesn't exist, it prints an error message instead of crashing.

### The web page

Open `web/index.html` in your browser (double-clicking it works, no server needed). Then either:

- paste or type text into the box, and the counts update as you type, or
- click **Choose File** and pick a `.txt` or `.docx` file

The page uses the same `src/counter.js` as the command line tool, so both always give the same numbers. Reading `.docx` files uses the [mammoth](https://github.com/mwilliamson/mammoth.js) library, which loads from a CDN, so `.docx` upload needs an internet connection. `.txt` files and pasted text work offline.

## Tests and linting

The tests use **Jest** and the linting uses **ESLint**.

```bash
npm test        # runs the jest tests and shows a coverage report
npm run lint    # checks the code style with eslint
```

The tests cover every function in `src/counter.js` and `src/fileType.js`, including the awkward cases: empty input, extra spaces, punctuation, mixed case and Windows line endings. Coverage is at 100%.

## CI (GitHub Actions)

Every push to `main` and every pull request runs the workflow in `.github/workflows/node.yml`. It:

1. installs the dependencies with `npm ci`
2. runs ESLint
3. runs the Jest tests

It runs as a matrix on **Ubuntu, Windows and macOS** with **Node 18, 20 and 22**, so that's 9 builds each time. If any of them fail, the PR goes red and I don't merge it. The badge at the top shows whether the latest build on `main` passed.

## Project structure

```
.
├── .github/workflows/node.yml   # CI pipeline
├── docs/sbom/                   # software bill of materials
├── src/
│   ├── counter.js               # all the counting logic (used by the CLI and the web page)
│   ├── fileType.js              # checks if an uploaded file is .txt or .docx
│   └── readInput.js             # reads the text file for the CLI
├── tests/
│   ├── counter.test.js          # jest unit tests
│   └── fileType.test.js
├── web/
│   ├── index.html               # the web page
│   ├── app.js                   # live counting and file upload
│   └── style.css
├── index.js                     # the CLI, prints the results
├── sample.txt                   # a sample file to try it on
├── eslint.config.js
└── package.json
```

## How I worked on it

- every feature or task is a GitHub **issue**, tracked on a project board (Todo / In Progress / Done)
- each issue gets its own branch, e.g. `feature/10-eslint`
- I open a **pull request** with `Closes #N` in the description so the issue closes when it's merged
- I only merge once CI is green

## User stories

These came from the user-story issues on the board and are all done on the web page:

- as a user, I can paste text and see the word count right away (#12)
- as a student, I can see the character count with and without spaces (#13)
- as a writer, the count updates live as I type (#14)
- as a user, I can upload a `.txt` or `.docx` file instead of copying it in (#15)

## License

Apache-2.0. See [LICENSE](LICENSE).

Made by Kyle Keys (L00181266)
