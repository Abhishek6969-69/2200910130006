import fs from "fs";
import path from "path";

const DB_FILE = path.join(process.cwd(), "db.json");

let db = { urls: {}, clicks: {} };
if (fs.existsSync(DB_FILE)) db = JSON.parse(fs.readFileSync(DB_FILE, "utf8"));

function save() {
  fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2));
}

export default {
  urls: db.urls,
  clicks: db.clicks,
  save
};
