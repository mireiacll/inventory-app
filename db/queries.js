const pool = require("./pool");

// 🔍 SEARCH FUNCTION
async function searchItems(term) {
  const { rows } = await pool.query(
    `SELECT * FROM items 
     WHERE name ILIKE $1`,
    [`%${term}%`]
  );

  return rows;
}

module.exports = {
  searchItems,
};