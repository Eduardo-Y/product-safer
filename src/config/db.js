import dotenv from "dotenv";
import pg from "pg";

dotenv.config();
const { Pool } = pg;
 
if (!process.env.DATABASE_URL) {
  throw new Error("Variável de ambiente DATABASE_URL não definida.");
}

export const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: false,
  },
  max: 5,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 10000,
});

pool.on("error", (err) => {
  console.error("Erro inesperado em cliente ocioso do pg-pool:", err);
});

export default pool;