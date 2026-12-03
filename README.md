# DevOpsProjL00181266 - Word Counter

[![Node.js CI](https://github.com/kylekeys/DevOpsProjL00181266/actions/workflows/node.yml/badge.svg)](https://github.com/kylekeys/DevOpsProjL00181266/actions/workflows/node.yml)

This is my DevOps project for college. It's a small command line word counter in Node.js. You give it a text file and it tells you how many words, characters and lines are in it, plus the 10 words that show up the most.

The app itself is pretty simple on purpose. The main point of the project is the DevOps side: issues, a project board, feature branches, pull requests, automated tests, linting and CI with GitHub Actions.

## What it does

- counts **words** (extra spaces, tabs and new lines don't mess it up)
- counts **characters**, with spaces and without spaces
- counts **lines** (a blank line at the very end of the file isn't counted)
- shows the **top 10 most common words**. It ignores case, so "The" and "the" are the same word, and it strips out punctuation but keeps words like "don't" together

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

## Tests and linting

The tests use **Jest** and the linting uses **ESLint**.

```bash
npm test        # runs the jest tests and shows a coverage report
npm run lint    # checks the code style with eslint
```

The tests cover every function in `src/counter.js`, including the awkward cases: empty input, extra spaces, punctuation, mixed case and Windows line endings. Coverage is at 100%.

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
│   ├── counter.js               # all the counting logic
│   └── readInput.js             # reads the text file
├── tests/
│   └── counter.test.js          # jest unit tests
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

## Ideas for later

- paste text straight in instead of needing a file (#12)
- live word count as you type (#14)
- support `.docx` files as well as `.txt` (#15)

## License

Apache-2.0. See [LICENSE](LICENSE).

Made by Kyle Keys (L00181266)
