const { Router } = require("express");
const c = require("../controllers/wishlistController");

const router = Router();
router.get("/", c.getWishlist);
router.post("/", c.addToWishlist);
router.delete("/:id", c.removeFromWishlist);

module.exports = router;
