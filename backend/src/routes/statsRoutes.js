import express from "express";
import { getShortUrlStats } from "../controllers/shortenerController.js";

const router = express.Router();

router.get("/:code", getShortUrlStats);

export default router;
