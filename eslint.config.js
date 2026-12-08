const n = require("eslint-plugin-n");
const prettier = require("eslint-plugin-prettier");
const prettierConfig = require("eslint-config-prettier");
const globals = require("globals");

module.exports = [
  { ignores: ["test/source/**", "test/expected/**"] },
  {
    ...n.configs["flat/recommended-script"],
    files: ["**/*.js"],
    ignores: ["lib/client/**", "eslint.config.js"],
    settings: { n: { version: ">=16.17" } },
  },
  prettierConfig,
  {
    files: ["**/*.js"],
    ignores: ["lib/client/**"],
    plugins: { prettier, n },
    rules: {
      "prettier/prettier": "error",
      strict: "error",
      // 'url.parse' was deprecated in v11, but this lib supports v6+ and the replacement, URL, was only standardized in v10
      "n/no-deprecated-api": "warn",
    },
  },
  {
    files: ["lib/client/**/*.js"],
    languageOptions: { sourceType: "script", globals: globals.browser },
    plugins: { prettier },
    rules: {
      ...prettierConfig.rules,
      "prettier/prettier": "error",
      strict: "error",
    },
  },
  {
    files: ["eslint.config.js"],
    plugins: { n },
    settings: { n: { version: ">=16.17" } },
  },
  { files: ["examples/*/*.js"], rules: { "n/no-missing-require": "off" } },
  {
    files: ["test/**"],
    rules: { "n/no-unsupported-features/node-builtins": "off" },
  },
];
