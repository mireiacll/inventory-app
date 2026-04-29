const { Router } = require("express");
const router = Router();
const itemController = require("../controllers/itemController");

router.get("/new", itemController.createItemGet);
router.post("/new", itemController.createItemPost);

router.get("/:id/edit", itemController.updateItemGet);
router.post("/:id/edit", itemController.updateItemPost);

router.post("/:id/delete", itemController.deleteItemPost);

module.exports = router;