import { logToConsole, logToFile, logToRemote } from "./logTransport.js";

export function createLogger(options = {}) {
  const { remoteUrl, apiToken } = options;

  return function logger(req, res, next) {
    const start = Date.now();
    const { method, url, body } = req;

    res.on("finish", () => {
      const duration = Date.now() - start;
      const logEntry = {
        timestamp: new Date().toISOString(),
        method,
        url,
        status: res.statusCode,
        duration,
        requestBody: body,
      };

      logToConsole(logEntry);
      logToFile(logEntry);
      if (remoteUrl && apiToken) logToRemote(remoteUrl, apiToken, logEntry);
    });

    next();
  };
}
