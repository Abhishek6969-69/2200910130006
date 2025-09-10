import { validateUrl, validateShortcode, generateShortcode } from "../utils/validators.js";
import db from "../models/db.js";

export function createShortUrl(url, validity = 30, shortcode) {
  if (!validateUrl(url)) throw { code: 400, message: "Invalid URL" };

  let code = shortcode;
  if (code) {
    if (!validateShortcode(code)) throw { code: 400, message: "Invalid shortcode" };
    if (db.urls[code]) throw { code: 409, message: "Shortcode exists" };
  } else {
    do { code = generateShortcode(); } while (db.urls[code]);
  }

  const expiry = new Date(Date.now() + validity * 60_000).toISOString();
  db.urls[code] = { originalUrl: url, createdAt: new Date().toISOString(), expiry };
  db.save();

  return { shortLink: `${process.env.PUBLIC_HOST}/${code}`, expiry };
}

export function getRedirectUrl(code, req) {
  console.log(`[DB] Checking for code: ${code}`);
  console.log(`[DB] Available codes: ${Object.keys(db.urls).join(', ')}`);
  const entry = db.urls[code];
  if (!entry) {
    console.log(`[DB] Code not found: ${code}`);
    throw { code: 404, message: "Shortcode not found" };
  }
  if (new Date(entry.expiry) < new Date()) {
    console.log(`[DB] Code expired: ${code}`);
    throw { code: 410, message: "Expired link" };
  }

  if (!db.clicks[code]) db.clicks[code] = [];
  db.clicks[code].push({
    timestamp: new Date().toISOString(),
    ip: req.ip,
    userAgent: req.get("user-agent"),
    referrer: req.get("referer") || null,
  });
  db.save();

  console.log(`[DB] Redirecting to: ${entry.originalUrl}`);
  return entry.originalUrl;
}

export function getStats(code) {
  const entry = db.urls[code];
  if (!entry) throw { code: 404, message: "Shortcode not found" };

  return {
    shortcode: code,
    originalUrl: entry.originalUrl,
    createdAt: entry.createdAt,
    expiry: entry.expiry,
    totalClicks: (db.clicks[code] || []).length,
    clicks: db.clicks[code] || []
  };
}
