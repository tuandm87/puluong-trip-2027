import { neon } from "@neondatabase/serverless";

export function getDb() {
  if (!process.env.DATABASE_URL) {
    throw new Error("Thiếu biến môi trường DATABASE_URL");
  }
  return neon(process.env.DATABASE_URL);
}
