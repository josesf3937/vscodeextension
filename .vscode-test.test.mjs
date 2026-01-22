import * as assert from 'assert';
import config from './.vscode-test.mjs';

suite('`.vscode-test.mjs` configuration', () => {
    test('should export an object with the correct files pattern', () => {
        assert.strictEqual(typeof config, 'object');
        assert.strictEqual(config.files, 'out/test/**/*.test.js');
    });

    test('should not have unexpected properties', () => {
        const keys = Object.keys(config);
        assert.deepStrictEqual(keys, ['files']);
    });

    suite('`.vscode-test.mjs` configuration', () => {
        test('should export an object with the correct files pattern', () => {
            assert.strictEqual(typeof config, 'object');
            assert.strictEqual(config.files, 'out/test/**/*.test.js');
        });

        test('should not have unexpected properties', () => {
            const keys = Object.keys(config);
            assert.deepStrictEqual(keys, ['files']);
        });

        test('should return the same config instance on repeated import', async () => {
            const { default: config2 } = await import('./.vscode-test.mjs');
            assert.strictEqual(config2, config);
        });
    });
});