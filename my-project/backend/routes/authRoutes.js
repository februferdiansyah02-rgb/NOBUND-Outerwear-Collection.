const { Router } = require("express");
const c = require("../controllers/authController");

const router = Router();
router.post("/register", c.register);
router.post("/login", c.login);
router.get("/me", c.me);

module.exports = router;
