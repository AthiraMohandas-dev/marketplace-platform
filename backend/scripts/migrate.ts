import "dotenv/config";
import { Client } from "pg";
import fs from "fs";
import path from "path";

const config = {
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
};

const databaseName = process.env.DB_NAME;

const runMigrations = async () => {
  if (!databaseName) {
    throw new Error("DB_NAME is missing in .env");
  }

  // Step 1: Connect to PostgreSQL's default database
  const adminClient = new Client({
    ...config,
    database: "postgres",
  });

  await adminClient.connect();

  try {
    // Step 2: Check whether our application database exists
    const result = await adminClient.query(
      "SELECT 1 FROM pg_database WHERE datname = $1",
      [databaseName],
    );

    // Step 3: Create the database if it doesn't exist
    if (result.rowCount === 0) {
      const safeDatabaseName = `"${databaseName.replace(/"/g, '""')}"`;

      await adminClient.query(`CREATE DATABASE ${safeDatabaseName}`);

      console.log(`Database '${databaseName}' created`);
    } else {
      console.log(`Database '${databaseName}' already exists`);
    }
  } finally {
    await adminClient.end();
  }

  // Step 4: Connect to the application database
  const dbClient = new Client({
    ...config,
    database: databaseName,
  });

  await dbClient.connect();

  try {
    // Step 5: Create migration tracking table
    await dbClient.query(`
      CREATE TABLE IF NOT EXISTS schema_migrations (
        id SERIAL PRIMARY KEY,
        filename VARCHAR(255) NOT NULL UNIQUE,
        executed_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Step 6: Read migration files in alphabetical order
    const migrationsDirectory = path.resolve(process.cwd(), "migrations");

    const migrationFiles = fs
      .readdirSync(migrationsDirectory)
      .filter((file) => file.endsWith(".sql"))
      .sort();

    for (const filename of migrationFiles) {
      const existing = await dbClient.query(
        "SELECT id FROM schema_migrations WHERE filename = $1",
        [filename],
      );

      if (existing.rowCount && existing.rowCount > 0) {
        console.log(`Skipping ${filename}`);
        continue;
      }

      const sql = fs.readFileSync(
        path.join(migrationsDirectory, filename),
        "utf-8",
      );

      // Each migration and its tracking record are atomic
      await dbClient.query("BEGIN");

      try {
        await dbClient.query(sql);

        await dbClient.query(
          "INSERT INTO schema_migrations (filename) VALUES ($1)",
          [filename],
        );

        await dbClient.query("COMMIT");

        console.log(`Executed ${filename}`);
      } catch (error) {
        await dbClient.query("ROLLBACK");
        throw error;
      }
    }

    console.log("All migrations completed successfully");
  } finally {
    await dbClient.end();
  }
};

runMigrations().catch((error) => {
  console.error("Migration failed:", error);
  process.exit(1);
});
