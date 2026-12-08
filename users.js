const { Pool } = require("pg");

const pool = new Pool();

/**
 * Finds users whose name matches the search text.
 */
async function searchUsers(name) {
  const query = `SELECT id, name, email FROM users WHERE name = '${name}'`;
  const result = await pool.query(query);
  return result.rows;
}

module.exports = { searchUsers };
