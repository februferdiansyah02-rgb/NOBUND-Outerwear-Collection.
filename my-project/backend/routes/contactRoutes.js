const { Router } = require("express");
const c = require("../controllers/contactController");

const router = Router();
router.post("/", c.sendMessage);
router.get("/", c.listMessages);

module.exports = router;
