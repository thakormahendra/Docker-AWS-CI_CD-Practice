import { existsSync } from "node:fs";

// Variables that are already set (e.g. by the npm scripts or the host) take precedence over .env.
if (existsSync(".env")) {
  process.loadEnvFile(".env");
}

const mongoUri = process.env.MONGO_URI;
if (!mongoUri) {
  throw new Error("MONGO_URI is not set. See .env.example.");
}

export const env = {
  port: Number(process.env.PORT) || 3000,
  logLevel: process.env.LOG_LEVEL || "info",
  mongoUri,
};
