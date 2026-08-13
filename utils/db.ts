import { Client } from "pg";

export const createClient = async () => {
  const client = new Client({
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    database: process.env.DB_DATABASE,
    password: process.env.DB_PASSWORD,
    port: Number(process.env.DB_PORT),
  });
  await client.connect();
  return client;
};

export async function queryResult(
  query: string,
  params: (string | number | null)[] = [],
) {
  const client = await createClient();
  try {
    const result = await client.query(query, params);
    return result.rows;
  } catch (error) {
    console.error("Database query failed:", error);
    throw error;
  } finally {
    await client.end();
  }
}