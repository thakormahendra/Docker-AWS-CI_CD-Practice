import winston from "winston";
import { env } from "../config/env";

const logger = winston.createLogger({
  level: env.logLevel,
  format: winston.format.combine(
    winston.format.errors({ stack: true }),
    winston.format.timestamp(),
    // Uppercase before colorize, otherwise the color codes get corrupted.
    winston.format((info) => {
      info.level = info.level.toUpperCase();
      return info;
    })(),
    winston.format.colorize(),
    winston.format.printf(({ timestamp, level, message, stack }) => {
      return `${timestamp} [${level}]: ${stack ?? message}`;
    })
  ),
  transports: [new winston.transports.Console()],
});

export default logger;
