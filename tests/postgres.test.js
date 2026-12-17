import { afterEach, describe, expect, it, vi } from "vitest";

let pool;

afterEach(async () => {
  await pool?.end();
  pool = undefined;
  vi.unstubAllEnvs();
  vi.resetModules();
});

async function createPool() {
  const { getPostgresPool } = await import("../lib/postgres.js");
  pool = getPostgresPool();
  return pool;
}

describe("PostgreSQL connection configuration", () => {
  it("prefers DATABASE_URL and enables verified SSL", async () => {
    vi.stubEnv("DATABASE_URL", "postgresql://user:pass@db.example.com/site");
    vi.stubEnv("POSTGRES_DB", "local");
    vi.stubEnv("POSTGRES_HOST", "localhost");
    vi.stubEnv("POSTGRES_PASSWORD", "local");
    vi.stubEnv("POSTGRES_PORT", "5432");
    vi.stubEnv("POSTGRES_USER", "local");

    const configuredPool = await createPool();

    expect(configuredPool.options.connectionString).toBe(
      "postgresql://user:pass@db.example.com/site",
    );
    expect(configuredPool.options.ssl).toEqual({ rejectUnauthorized: true });
  });

  it("continues using the individual PostgreSQL credentials when no URL is set", async () => {
    vi.stubEnv("DATABASE_URL", "");
    vi.stubEnv("POSTGRES_DB", "local");
    vi.stubEnv("POSTGRES_HOST", "localhost");
    vi.stubEnv("POSTGRES_PASSWORD", "secret");
    vi.stubEnv("POSTGRES_PORT", "5432");
    vi.stubEnv("POSTGRES_USER", "local");

    const configuredPool = await createPool();

    expect(configuredPool.options.database).toBe("local");
    expect(configuredPool.options.host).toBe("localhost");
    expect(configuredPool.options.password).toBe("secret");
    expect(configuredPool.options.port).toBe(5432);
    expect(configuredPool.options.user).toBe("local");
    expect(configuredPool.options.connectionString).toBeUndefined();
  });
});
