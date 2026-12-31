import mongoose from "mongoose";
import { env } from "./env";
import logger from "../utils/logger";

export async function connectDB(): Promise<void> {
  mongoose.connection.on("disconnected", () => logger.warn("MongoDB disconnected"));
  mongoose.connection.on("error", (err) => logger.error(`MongoDB error: ${err.message}`));

  await mongoose.connect(env.mongoUri, { serverSelectionTimeoutMS: 5000 });
  logger.info("MongoDB connected");
}
