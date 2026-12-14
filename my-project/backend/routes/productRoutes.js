const { Router } = require("express");
const c = require("../controllers/productController");

const router = Router();
router.get("/", c.listProducts);
router.get("/search", c.searchProducts);
router.get("/:id", c.getProduct);

module.exports = router;
