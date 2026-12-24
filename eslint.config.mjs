import { defineConfig, globalIgnores } from "eslint/config";
import js from "@eslint/js";
import nextVitals from "eslint-config-next/core-web-vitals";
import vitest from "eslint-plugin-vitest";

const eslintConfig = defineConfig([
  js.configs.recommended,
  ...nextVitals,
  {
    files: ["tests/**/*.test.js"],
    plugins: {
      vitest,
    },
    rules: {
      ...vitest.configs.recommended.rules,
      "no-restricted-properties": [
        "error",
        {
          object: "vi",
          property: "mock",
          message: "Tests must use real dependencies instead of mocks.",
        },
        {
          object: "vi",
          property: "doMock",
          message: "Tests must use real dependencies instead of mocks.",
        },
        {
          object: "vi",
          property: "unmock",
          message: "Tests must use real dependencies instead of mocks.",
        },
        {
          object: "vi",
          property: "doUnmock",
          message: "Tests must use real dependencies instead of mocks.",
        },
        {
          object: "vi",
          property: "importMock",
          message: "Tests must use real dependencies instead of mocks.",
        },
        {
          object: "vi",
          property: "mockObject",
          message: "Tests must use real dependencies instead of mocks.",
        },
        {
          object: "vi",
          property: "fn",
          message: "Tests must use real dependencies instead of mocks.",
        },
        {
          object: "vi",
          property: "spyOn",
          message: "Tests must use real dependencies instead of mocks.",
        },
      ],
      "vitest/no-mocks-import": "error",
    },
  },
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts"]),
]);

export default eslintConfig;
