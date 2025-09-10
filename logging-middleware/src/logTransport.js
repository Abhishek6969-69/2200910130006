import fs from "fs";
import path from "path";
import axios from "axios";

const logFile = path.join(process.cwd(), "logs.json");

export function logToConsole(log) {
  console.log(`[${log.timestamp}] ${log.method} ${log.url} -> ${log.status} (${log.duration}ms)`);
}

export function logToFile(log) {
  let arr = [];
  try { arr = JSON.parse(fs.readFileSync(logFile, "utf8")); } catch { arr = []; }
  arr.push(log);
  fs.writeFileSync(logFile, JSON.stringify(arr, null, 2));
}

export async function logToRemote(url, token, log) {
  try {
    await axios.post(url, log, { headers: { Authorization: `Bearer ${token}` } });
  } catch (err) {
    console.error("Remote log failed", err.message);
  }
}
