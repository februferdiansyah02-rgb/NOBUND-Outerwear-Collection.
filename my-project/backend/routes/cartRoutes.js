const { Router } = require("express");
const c = require("../controllers/cartController");

const router = Router();
router.get("/", c.getCart);
router.post("/", c.addToCart);
router.delete("/:id", c.removeFromCart);

module.exports = router;
