import js from "@eslint/js";
import vitest from "@vitest/eslint-plugin";
import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import prettier from "eslint-config-prettier/flat";

const noMocks =
  "Tests must hit the real server and database: do not use mocks (see AGENTS.md).";

const eslintConfig = defineConfig([
  // Comes first so the TypeScript config can turn off the rules that the
  // compiler already covers.
  js.configs.recommended,
  ...nextVitals,
  ...nextTs,
  {
    rules: {
      // eslint-config-next lowers this to a warning, which does not fail CI.
      "@typescript-eslint/no-unused-vars": "error",
    },
  },
  {
    files: ["tests/**"],
    extends: [vitest.configs.recommended],
    rules: {
      "vitest/no-restricted-vi-methods": [
        "error",
        {
          doMock: noMocks,
          fn: noMocks,
          importMock: noMocks,
          mock: noMocks,
          mockObject: noMocks,
          spyOn: noMocks,
          stubGlobal: noMocks,
        },
      ],
    },
  },
  prettier,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
