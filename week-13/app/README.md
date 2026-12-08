# Smart Campus Room Availability Checker

A React + TypeScript application (Vite) with a Vitest test suite that checks whether a fictional campus room is available for a requested start time and duration.

## Prerequisites

- Node.js (v18+ recommended) and `npm`

## Setup

1. Install the test runner dependencies from `week-13/app/`:

   ```bash
   npm install
   ```

2. (Optional, for running or building the web UI) Install the frontend dependencies from `week-13/app/project/`:

   ```bash
   cd project
   npm install
   ```

## Running Tests

From `week-13/app/`:

```bash
npm test
```

This executes `vitest run` across all test files under `project/src/` (`booking.test.ts`, `contract.test.ts`, `explain.test.ts`).

## Running the Web UI

From `week-13/app/project/`:

```bash
npm run dev
```

To type-check and build the production bundle:

```bash
npm run build
```
