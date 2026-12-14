const { Router } = require("express");
const c = require("../controllers/orderController");

const router = Router();
router.get("/", c.listOrders);
router.post("/", c.createOrder);
router.get("/:id", c.getOrder);

module.exports = router;
