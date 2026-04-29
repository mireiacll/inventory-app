const { Router } = require("express");
const router = Router();
const categoryController = require("../controllers/categoryController");

// HOME → /categories
router.get("/", categoryController.getAllCategories);

// CREATE
router.get("/new", categoryController.createCategoryGet);
router.post("/new", categoryController.createCategoryPost);

// UPDATE
router.get("/:id/edit", categoryController.updateCategoryGet);
router.post("/:id/edit", categoryController.updateCategoryPost);

// DELETE
router.post("/:id/delete", categoryController.deleteCategoryPost);

// ⚠️ ALWAYS LAST
router.get("/:id", categoryController.getCategoryItems);

module.exports = router;