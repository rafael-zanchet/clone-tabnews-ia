import { test, vi } from "vitest";
import { lintFixture } from "./__mocks__/lint-fixture.js";

const unusedValue = lintFixture;

vi.mock("../lib/postgres.js");

test("does not assert anything", () => {});
