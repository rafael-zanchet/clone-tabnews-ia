import { describe, expect, it } from "vitest";

const baseUrl = process.env.TEST_BASE_URL;

if (!baseUrl) {
  throw new Error("TEST_BASE_URL must be set by npm test.");
}

describe("production server", () => {
  it("serves the construction page", async () => {
    const response = await fetch(`${baseUrl}/`);
    const html = await response.text();

    expect(response.status).toBe(200);
    expect(
      html.includes("Pagina em construção"),
      "home should display the expected text",
    ).toBe(true);
  });

  it("returns 404 for an unknown route", async () => {
    const response = await fetch(`${baseUrl}/route-that-does-not-exist`);

    expect(response.status).toBe(404);
  });
});
