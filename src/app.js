import fs from 'fs';

const DATA_FILE = process.env.DATA_FILE || '/app/data/db.json';

function loadData() {
  try {
    return JSON.parse(fs.readFileSync(DATA_FILE, 'utf-8'));
  } catch {
    return null;
  }
}

function saveData() {
  fs.mkdirSync('/app/data', { recursive: true });
  fs.writeFileSync(DATA_FILE, JSON.stringify({ afisha, groupInfo }));
}
