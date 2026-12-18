# Security Policy

## Supported Versions

| Version | Supported          |
| ------- | ------------------ |
| 1.0.x   | :white_check_mark: |
| < 1.0   | :x:                |

## Automated security checks

Every push and pull request to `main` runs these checks in GitHub Actions:

- **npm audit** (`.github/workflows/node.yml`): checks our npm dependencies against
  the GitHub Advisory Database and fails the build on any high or critical vulnerability.
- **CodeQL** (`.github/workflows/codeql.yml`): static analysis of the JavaScript code
  for security bugs. It also runs every Monday. Results appear under the
  repository's **Security → Code scanning** tab.
- **Dependabot** (`.github/dependabot.yml`): opens a pull request each week when an
  npm package or a GitHub Action we use has a newer version or a security fix.

## Reporting a Vulnerability

Please do not open a public issue for a security problem. Instead, report it privately
through the repository's **Security → Report a vulnerability** page. You can expect a
reply within 7 days. If the report is accepted, a fix will be released in a patch
version and you will be credited in the release notes.
