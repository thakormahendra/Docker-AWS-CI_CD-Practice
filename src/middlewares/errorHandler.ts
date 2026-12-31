import type { ErrorRequestHandler, RequestHandler } from "express";
import mongoose from "mongoose";
import logger from "../utils/logger";

export const notFound: RequestHandler = (req, res) => {
  res.status(404).json({ message: `Route not found: ${req.method} ${req.path}` });
};

// Express identifies error handlers by their four parameters, so _next must stay.
export const errorHandler: ErrorRequestHandler = (err, _req, res, _next) => {
  if (err instanceof mongoose.Error.ValidationError) {
    res.status(400).json({ message: err.message });
    return;
  }

  if (err instanceof mongoose.Error.CastError) {
    res.status(400).json({ message: `Invalid value for ${err.path}` });
    return;
  }

  // Client errors raised by Express itself, e.g. malformed JSON.
  if (err.status >= 400 && err.status < 500) {
    res.status(err.status).json({ message: err.message });
    return;
  }

  logger.error(err);
  res.status(500).json({ message: "Internal server error" });
};
