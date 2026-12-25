// ESLint for all JavaScript of the repository (mise run lint). It looks for
// bugs, not for style.
import js from "@eslint/js";
import globals from "globals";

export default [
  { ignores: ["**/node_modules/", ".build/", "dist/", "cpu/target/"] },
  js.configs.recommended,
  {
    linterOptions: { reportUnusedDisableDirectives: "error" },
    rules: {
      eqeqeq: ["error", "always", { null: "ignore" }],
      "no-var": "error",
      "prefer-const": ["error", { destructuring: "all" }],
      "no-empty": ["error", { allowEmptyCatch: true }],
      "no-unused-vars": ["error", { ignoreRestSiblings: true }],
      "no-control-regex": "off",
    },
  },
  {
    files: ["**/*.mjs"],
    languageOptions: { globals: globals.node },
  },
  {
    // scripts of the tests that drive a browser: Node.js, and functions that run in the page
    files: ["**/*.cjs"],
    languageOptions: { sourceType: "commonjs", globals: { ...globals.node, ...globals.browser } },
  },
  {
    files: ["test/browser/worker.mjs", "cpu/test/bench-worker.mjs", "cpu/test/bench-browser.mjs"],
    languageOptions: { globals: globals.worker },
  },
];
