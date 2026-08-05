const router = require("express").Router();
const { protect } = require("../middleware/auth");
const { getMyStudent, updateMyStudent } = require("../controllers/student.controller");

router.use(protect);
router.get("/me", getMyStudent);
router.patch("/me", updateMyStudent);

module.exports = router;