import express from "express";
import { createShortUrl, redirectShortUrl } from "../controllers/shortenerController.js";

const router = express.Router();

router.post("/", createShortUrl);
router.get("/:code", redirectShortUrl);

export default router;
