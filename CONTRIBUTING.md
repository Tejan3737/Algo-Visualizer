# Contributing

Thank you for your interest in contributing to DSA Visualizer.

## Development Setup

1. Fork this repository and clone your fork.
2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

On Windows PowerShell, if execution policy blocks npm.ps1, use:

```bash
npm.cmd run dev
```

4. Verify quality checks before opening a pull request:

```bash
npm run lint
npm run build
```

## Branching and Commits

1. Create a feature branch from main.
2. Keep commits focused and descriptive.
3. Reference related issue numbers when possible.

## Pull Request Checklist

1. Include a short description of what changed and why.
2. Add screenshots or videos for UI changes.
3. Confirm lint and build pass locally.
4. Keep pull requests small enough for quick review.

## Reporting Issues

Use GitHub Issues and include:

1. Expected behavior
2. Actual behavior
3. Steps to reproduce
4. Browser and OS details

## Code Style

1. Follow the existing React and ESLint conventions.
2. Prefer clear variable names over short abbreviations.
3. Keep UI components readable and reusable.
