import app from "./app";
import { connectDB } from "./config/db";
import { env } from "./config/env";
import logger from "./utils/logger";

async function main() {
  await connectDB();

  app.listen(env.port, (err) => {
    if (err) {
      logger.error(err);
      process.exit(1);
    }
    logger.info(`Server running on http://localhost:${env.port}`);
  });
}

main().catch((err) => {
  logger.error(err);
  process.exit(1);
});
