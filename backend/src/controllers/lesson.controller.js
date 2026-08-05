const Lesson = require("../models/Lesson");
const Student = require("../models/Student");

async function listLessons(req, res, next) {
  try {
    const student = await Student.findOne({ user: req.user._id });
    if (!student) return res.status(404).json({ success: false, message: "Student profile not found" });

    const lessons = await Lesson.find({
      grade: student.grade,
      isPublished: true
    }).populate("exercises");

    res.json({ success: true, data: lessons });
  } catch (error) {
    next(error);
  }
}

async function getLesson(req, res, next) {
  try {
    const lesson = await Lesson.findOne({
      _id: req.params.id,
      isPublished: true
    }).populate("exercises");

    if (!lesson) return res.status(404).json({ success: false, message: "Lesson not found" });

    res.json({ success: true, data: lesson });
  } catch (error) {
    next(error);
  }
}

module.exports = { listLessons, getLesson };