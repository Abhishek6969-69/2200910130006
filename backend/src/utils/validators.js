export function validateUrl(url) {
  try { new URL(url); return true; } catch { return false; }
}

export function validateShortcode(code) {
  return /^[a-zA-Z0-9_-]{3,20}$/.test(code);
}

export function generateShortcode(len = 6) {
  const chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  return Array.from({ length: len }, () => chars[Math.floor(Math.random() * chars.length)]).join("");
}
