import express from "express";
import dotenv from "dotenv";
import { createLogger } from "../../logging-middleware/src/index.js";
import shortenerRoutes from "./routes/shortenerRoutes.js";
import statsRoutes from "./routes/statsRoutes.js";
import cors from 'cors';
dotenv.config();

const app = express();

app.use(express.json());
// Robust CORS middleware
app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "http://localhost:3000");
  res.header("Access-Control-Allow-Credentials", "true");
  res.header("Access-Control-Allow-Methods", "GET,HEAD,OPTIONS,POST,PUT,DELETE");
  res.header("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept, Authorization");
  if (req.method === "OPTIONS") {
    return res.sendStatus(200);
  }
  next();
});

// Handle preflight requests for all routes

// logging middleware
app.use(createLogger({
  remoteUrl: process.env.LOGGING_ENDPOINT,
  apiToken: process.env.LOGGING_API_TOKEN
}));

// routes
app.use("/shorturls", shortenerRoutes);
app.use("/stats", statsRoutes);

// Global redirect for short links

import { redirectShortUrl } from "./controllers/shortenerController.js";
// Add logging for redirect
app.get('/:code', (req, res, next) => {
  console.log(`[REDIRECT] Attempting to redirect for code: ${req.params.code}`);
  redirectShortUrl(req, res, next);
});

app.get("/health", (_, res) => res.json({ ok: true }));

export default app;
