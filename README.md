# DSA Visualizer

Interactive multi-page visualizer for common data structures and algorithms. The app focuses on step-by-step execution, readable code snippets, and quick algorithm comparison for learning.

## Features

- Sorting visualizations: Bubble Sort, Selection Sort, Merge Sort, Quick Sort
- Two Pointer visualization: Container With Most Water
- Backtracking visualizations: N-Queens and Sudoku Solver
- Shared playback controls for stepping through algorithm states
- Complexity badges and explanation panels for each algorithm
- Responsive interface for desktop and mobile

## Tech Stack

- React 19
- Vite 8
- React Router
- Framer Motion
- ESLint 9

## Getting Started

### Prerequisites

- Node.js 20 or newer
- npm

### Install

```bash
npm install
```

### Run in development

```bash
npm run dev
```

For Windows PowerShell environments with execution policy restrictions:

```bash
npm.cmd run dev
```

The app runs locally at `http://localhost:5173/` by default.

### Build and preview

```bash
npm run build
npm run preview
```

### Lint

```bash
npm run lint
```

## Project Structure

```text
src/
	algorithms/      # algorithm execution and state generation logic
	components/      # reusable UI and visualizer components
	data/            # algorithm metadata and code snippets
	hooks/           # shared hooks, including playback behavior
	pages/           # route-level pages for each topic
	utils/           # helper and engine utilities
```

## Open Source

Contributions are welcome. Please review:

- [Contributing Guide](./CONTRIBUTING.md)
- [Code of Conduct](./CODE_OF_CONDUCT.md)
- [Security Policy](./SECURITY.md)

## CI and Automation

- GitHub Actions workflow runs lint and build on pushes and pull requests
- Dependabot keeps npm dependencies up to date

## License

This project is licensed under the MIT License. See [LICENSE](./LICENSE).
