import morgan from "morgan";
import logger from "../utils/logger";

// Send Morgan's HTTP logs through Winston at the "http" level.
const requestLogger = morgan(":method :url :status :res[content-length] - :response-time ms", {
  stream: { write: (message) => logger.http(message.trim()) },
});

export default requestLogger;
