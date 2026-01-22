# AI Coding Agent Guide – vscodeextension

## Overview
- Purpose: VS Code extension scaffold bundled with esbuild and tested via VS Code Test CLI.
- Entry: main module is dist/extension.js, built from TypeScript sources in src/.
- Current command: contributes.commands → vscodeextension.helloWorld shows an info message.
- TypeScript: strict mode; separate type-check (tsc --noEmit) + bundling via esbuild.

## Build & Watch
- One-off build: npm run compile → type-check, lint, bundle to dist/extension.js (sourcemaps in dev).
- Watch mode: run the VS Code task watch (Tasks: Run Task → watch) or npm run watch to start:
  - watch:tsc → tsc --noEmit --watch for type errors only.
  - watch:esbuild → esbuild --watch for bundling; see esbuild-problem-matcher logs.
- Production bundle: npm run package (minified, no sourcesContent).
- esbuild config: see esbuild.js
  - entry: src/extension.ts → outfile dist/extension.js
  - format: cjs; platform: node; external: ["vscode"].

## Testing
- Runner: @vscode/test-cli via script npm test (alias vscode-test).
- Prep: pretest compiles tests to out/, builds dist/, and lints.
- Watch tests: Tasks: Run Task → tasks: watch-tests (starts watch and watch-tests), or npm run watch-tests.
- Example test: src/test/extension.test.ts (Mocha-style suite/test with assert).

## Extension Architecture
- Activation: activate(context) in src/extension.ts registers command vscodeextension.helloWorld calling vscode.window.showInformationMessage().
- Deactivation: typical export deactivate() is expected by VS Code; ensure it exists when adding cleanup.
- Commands and contributions: defined in package.json → contributes.commands.
- main: dist/extension.js; ensure builds complete before F5 debug.

## Conventions & Linting
- ESLint (eslint.config.mjs):
  - @typescript-eslint naming-convention for imports (camelCase/PascalCase).
  - Curly braces, strict equality, no throw literal, semicolons as warnings.
- TypeScript compiler target/lib: ES2022; module: Node16; rootDir: src; sourceMap: true.

## Gotchas / Project-Specific Notes
- Activation events: package.json currently has activationEvents: []. To auto-activate on command, add onCommand:vscodeextension.helloWorld. Without it, activation relies on debug/startup, and commands may not trigger activation.
- Bundling: Do not import VS Code API at runtime outside the extension host. esbuild marks vscode as external; avoid web-only/DOM deps.
- Type-check vs build: watch:tsc reports types; watch:esbuild produces runnable dist/. Fix type errors even if bundling succeeds.
- Tests discovery: Ensure a watch task is running so the Test Runner picks up compiled tests in out/.
 - Repository tip: src/extension.ts currently ends with an unfinished `export`. Either export a `deactivate()` function or remove the stray `export` before building.

## Common Tasks
- Build once: npm run compile
- Watch (recommended during dev): Tasks: Run Task → watch (or npm run watch)
- Run tests: npm test (or start tasks: watch-tests and use the Testing view)
- Package for publish: npm run package

## Key Files
- Extension entry: [src/extension.ts](../src/extension.ts)
- Build config: [esbuild.js](../esbuild.js)
- Manifest: [package.json](../package.json)
- Tests: [src/test/extension.test.ts](../src/test/extension.test.ts)
- Lint rules: [eslint.config.mjs](../eslint.config.mjs)
