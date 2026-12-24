import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    expect: {
      requireAssertions: true,
    },
    include: ["tests/**/*.test.js"],
    testTimeout: 30_000,
  },
});
