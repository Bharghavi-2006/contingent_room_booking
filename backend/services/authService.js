const path = require("path");
const fs = require("fs");

const WL_PATH = path.join(__dirname, "..", "utils", "whitelist.json");

function loadWhitelist() {
  try {
    const raw = fs.readFileSync(WL_PATH, "utf8");
    return JSON.parse(raw);
  } catch (err) {
    return {};
  }
}

function getRoleByEmail(email) {
  const wl = loadWhitelist();
  return wl[email] || null;
}

async function findOrCreateUser({ email, name }) {
  // For now we keep users ephemeral and rely on the whitelist for roles.
  // In future, hook into a DB (Prisma) to persist users.
  return { email, name };
}

module.exports = { loadWhitelist, getRoleByEmail, findOrCreateUser };
