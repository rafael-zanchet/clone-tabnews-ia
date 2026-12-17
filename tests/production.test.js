import pg from "pg";
import { describe, expect, it } from "vitest";

const { Client } = pg;
const baseUrl = process.env.TEST_BASE_URL;

if (!baseUrl) {
  throw new Error("TEST_BASE_URL must be set by npm test.");
}

async function readPostgresSettings() {
  const client = new Client(
    process.env.DATABASE_URL
      ? {
          connectionString: process.env.DATABASE_URL,
          ssl: { rejectUnauthorized: true },
        }
      : {
          host: process.env.POSTGRES_HOST,
          port: Number(process.env.POSTGRES_PORT),
          database: process.env.POSTGRES_DB,
          user: process.env.POSTGRES_USER,
          password: process.env.POSTGRES_PASSWORD,
        },
  );

  try {
    await client.connect();
    const result = await client.query(`
      SELECT
        current_setting('server_version') AS version,
        current_setting('max_connections')::integer AS "maxConnections"
    `);
    return result.rows[0];
  } finally {
    await client.end();
  }
}

describe("production server", () => {
  it("serves the construction page", async () => {
    const response = await fetch(`${baseUrl}/`);
    const html = await response.text();

    expect(response.status).toBe(200);
    expect(html).toContain("Pagina em construção");
  });

  it("returns 404 for an unknown route", async () => {
    const response = await fetch(`${baseUrl}/route-that-does-not-exist`);

    expect(response.status).toBe(404);
  });

  it("returns live status from the PostgreSQL database", async () => {
    const expectedDatabase = await readPostgresSettings();
    const requestStartedAt = Date.now();
    const response = await fetch(`${baseUrl}/api/v1/status`);
    const responseReceivedAt = Date.now();
    const body = await response.json();

    expect(response.status).toBe(200);
    expect(Date.parse(body.currentDateTime)).toBeGreaterThanOrEqual(
      requestStartedAt - 1000,
    );
    expect(Date.parse(body.currentDateTime)).toBeLessThanOrEqual(
      responseReceivedAt + 1000,
    );
    expect(body.database.version).toBe(expectedDatabase.version);
    expect(body.database.maxConnections).toBe(expectedDatabase.maxConnections);
    expect(body.database.openConnections).toEqual(expect.any(Number));
    expect(body.database.openConnections).toBeGreaterThan(0);
    expect(body.database.openConnections).toBeLessThanOrEqual(
      body.database.maxConnections,
    );
  });
});
