const router = require("express").Router();
const { protect } = require("../middleware/auth");
const { listLessons, getLesson } = require("../controllers/lesson.controller");

router.use(protect);
router.get("/", listLessons);
router.get("/:id", getLesson);

module.exports = router;