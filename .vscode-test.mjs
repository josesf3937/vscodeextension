/**
 * VS Code Test CLI configuration.
 * Uses defineConfig helper to create a typed configuration object for the test runner.
 */
import { defineConfig } from '@vscode/test-cli';

/**
 * Export the test configuration specifying the glob pattern for test files.
 * Matches all `.test.js` files under the `out/test` directory.
 */
export default defineConfig({
	files: 'out/test/**/*.test.js',
});
