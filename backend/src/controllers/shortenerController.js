import * as service from "../services/shortenerService.js";

export function createShortUrl(req, res) {
  try {
    const { url, validity, shortcode } = req.body;
    const result = service.createShortUrl(url, validity, shortcode);
    return res.status(201).json(result);
  } catch (err) {
    return res.status(err.code || 500).json({ error: err.message });
  }
}

export function redirectShortUrl(req, res) {
  try {
    const { code } = req.params;
    const redirectUrl = service.getRedirectUrl(code, req);
    res.redirect(redirectUrl);
  } catch (err) {
    return res.status(err.code || 500).send(err.message);
  }
}

export function getShortUrlStats(req, res) {
  try {
    const { code } = req.params;
    const stats = service.getStats(code);
    return res.json(stats);
  } catch (err) {
    return res.status(err.code || 500).json({ error: err.message });
  }
}
