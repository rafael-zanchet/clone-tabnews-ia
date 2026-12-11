import { getPostgresPool } from "../../../../lib/postgres.js";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const result = await getPostgresPool().query(`
      SELECT
        current_setting('server_version') AS version,
        current_setting('max_connections')::integer AS "maxConnections",
        (
          SELECT count(*)::integer
          FROM pg_stat_activity
          WHERE backend_type = 'client backend'
        ) AS "openConnections"
    `);
    const database = result.rows[0];

    return Response.json({
      currentDateTime: new Date().toISOString(),
      database: {
        version: database.version,
        maxConnections: database.maxConnections,
        openConnections: database.openConnections,
      },
    });
  } catch (error) {
    console.error("Failed to retrieve PostgreSQL status:", error);
    return Response.json(
      { error: "Unable to retrieve PostgreSQL status." },
      { status: 503 },
    );
  }
}
