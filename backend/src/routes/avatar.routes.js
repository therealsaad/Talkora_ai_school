const router = require("express").Router();
const { protect } = require("../middleware/auth");
const { getMyAvatar, updateMyAvatar } = require("../controllers/avatar.controller");

router.use(protect);
router.get("/me", getMyAvatar);
router.patch("/me", updateMyAvatar);

module.exports = router;