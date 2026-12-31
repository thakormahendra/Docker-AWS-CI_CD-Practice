import express from "express";
import { errorHandler, notFound } from "./middlewares/errorHandler";
import requestLogger from "./middlewares/requestLogger";
import noteRoutes from "./routes/note.routes";

const app = express();

app.use(requestLogger);
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'ok' });
});

app.use("/api/notes", noteRoutes);

app.use(notFound);
app.use(errorHandler);

export default app;
