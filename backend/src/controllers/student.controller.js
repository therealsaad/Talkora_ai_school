const Student = require("../models/Student");

async function getMyStudent(req, res, next) {
  try {
    const student = await Student.findOne({ user: req.user._id }).populate("avatar");
    if (!student) return res.status(404).json({ success: false, message: "Student profile not found" });
    res.json({ success: true, data: student });
  } catch (error) {
    next(error);
  }
}

async function updateMyStudent(req, res, next) {
  try {
    const allowed = ["grade"];
    const updates = {};

    for (const key of allowed) {
      if (req.body[key] !== undefined) updates[key] = req.body[key];
    }

    const student = await Student.findOneAndUpdate(
      { user: req.user._id },
      updates,
      { new: true, runValidators: true }
    ).populate("avatar");

    if (!student) return res.status(404).json({ success: false, message: "Student profile not found" });

    res.json({ success: true, message: "Student updated", data: student });
  } catch (error) {
    next(error);
  }
}

module.exports = { getMyStudent, updateMyStudent };