const pool = require("../db/pool");
const { body, validationResult } = require("express-validator");

// 🔐 PASSWORD CHECK
function checkPassword(req, res) {
  if (req.body.adminPassword !== process.env.ADMIN_PASSWORD) {
    res.send("❌ Wrong admin password");
    return false;
  }
  return true;
}

// ✅ VALIDATION
const validateItem = [
  body("name").trim().notEmpty().withMessage("Name is required"),
  body("price").isFloat({ min: 0 }).withMessage("Price must be positive"),
  body("quantity").isInt({ min: 0 }).withMessage("Quantity must be >= 0"),
];

// ==================== CREATE ====================

// Show form
async function createItemGet(req, res) {
  const categories = await pool.query("SELECT * FROM categories");

  res.render("itemForm", {
    categories: categories.rows,
    errors: [],
  });
}

// Handle create
const createItemPost = [
  validateItem,

  async (req, res) => {
    if (!checkPassword(req, res)) return;

    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      const categories = await pool.query("SELECT * FROM categories");

      return res.render("itemForm", {
        categories: categories.rows,
        errors: errors.array(),
      });
    }

    const { name, description, price, quantity, category_id } = req.body;

    await pool.query(
      "INSERT INTO items (name, description, price, quantity, category_id) VALUES ($1,$2,$3,$4,$5)",
      [name, description, price, quantity, category_id]
    );

    res.redirect("/categories");
  },
];

// ==================== UPDATE ====================

// Show edit form
async function updateItemGet(req, res) {
  const id = req.params.id;

  const itemResult = await pool.query(
    "SELECT * FROM items WHERE id = $1",
    [id]
  );

  const categories = await pool.query("SELECT * FROM categories");

  res.render("itemFormEdit", {
    item: itemResult.rows[0],
    categories: categories.rows,
    errors: [],
  });
}

// Handle update
const updateItemPost = [
  validateItem,

  async (req, res) => {
    if (!checkPassword(req, res)) return;

    const id = req.params.id;
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      const categories = await pool.query("SELECT * FROM categories");

      const itemResult = await pool.query(
        "SELECT * FROM items WHERE id = $1",
        [id]
      );

      return res.render("itemFormEdit", {
        item: itemResult.rows[0],
        categories: categories.rows,
        errors: errors.array(),
      });
    }

    const { name, description, price, quantity, category_id } = req.body;

    await pool.query(
      `UPDATE items 
       SET name=$1, description=$2, price=$3, quantity=$4, category_id=$5
       WHERE id=$6`,
      [name, description, price, quantity, category_id, id]
    );

    res.redirect("/categories");
  },
];

// ==================== DELETE ====================

async function deleteItemPost(req, res) {
  if (!checkPassword(req, res)) return;

  const id = req.params.id;

  await pool.query("DELETE FROM items WHERE id = $1", [id]);

  res.redirect("/categories");
}

// ==================== EXPORT ====================

module.exports = {
  createItemGet,
  createItemPost,
  updateItemGet,
  updateItemPost,
  deleteItemPost,
};