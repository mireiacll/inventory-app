const pool = require("../db/pool");
const db = require("../db/queries");

// ✅ HOME + SEARCH
async function getAllCategories(req, res) {
  const search = req.query.search;

  // 🔍 SEARCH MODE
  if (search) {
    const items = await db.searchItems(search);

    return res.render("searchResults", {
      items,
      search,
    });
  }

  // 📦 NORMAL MODE
  const result = await pool.query("SELECT * FROM categories");

  res.render("categories", {
    categories: result.rows,
  });
}

// VIEW CATEGORY ITEMS
async function getCategoryItems(req, res) {
  const categoryId = req.params.id;

  const categoryResult = await pool.query(
    "SELECT * FROM categories WHERE id = $1",
    [categoryId]
  );

  const itemsResult = await pool.query(
    "SELECT * FROM items WHERE category_id = $1",
    [categoryId]
  );

  res.render("categoryDetail", {
    category: categoryResult.rows[0],
    items: itemsResult.rows,
  });
}

// CREATE
function createCategoryGet(req, res) {
  res.render("categoryForm");
}

async function createCategoryPost(req, res) {
  const { name } = req.body;

  await pool.query(
    "INSERT INTO categories (name) VALUES ($1)",
    [name]
  );

  res.redirect("/categories");
}

// UPDATE
async function updateCategoryGet(req, res) {
  const id = req.params.id;

  const result = await pool.query(
    "SELECT * FROM categories WHERE id = $1",
    [id]
  );

  res.render("categoryFormEdit", {
    category: result.rows[0],
  });
}

async function updateCategoryPost(req, res) {
  const id = req.params.id;
  const { name } = req.body;

  await pool.query(
    "UPDATE categories SET name = $1 WHERE id = $2",
    [name, id]
  );

  res.redirect("/categories");
}

// DELETE
async function deleteCategoryPost(req, res) {
  const id = req.params.id;
  const { adminPassword } = req.body;

  // 🔐 CHECK PASSWORD
  if (adminPassword !== process.env.ADMIN_PASSWORD) {
    return res.send("❌ Wrong password!");
  }

  const items = await pool.query(
    "SELECT * FROM items WHERE category_id = $1",
    [id]
  );

  if (items.rows.length > 0) {
    return res.send("Cannot delete category with items inside!");
  }

  await pool.query(
    "DELETE FROM categories WHERE id = $1",
    [id]
  );

  res.redirect("/categories");
}

module.exports = {
  getAllCategories,
  getCategoryItems,
  createCategoryGet,
  createCategoryPost,
  updateCategoryGet,
  updateCategoryPost,
  deleteCategoryPost,
};