const Student = require("../models/Student");
const Avatar = require("../models/Avatar");

async function getMyAvatar(req, res, next) {
  try {
    const student = await Student.findOne({ user: req.user._id });
    if (!student) return res.status(404).json({ success: false, message: "Student profile not found" });

    const avatar = await Avatar.findOne({ student: student._id });
    res.json({ success: true, data: avatar });
  } catch (error) {
    next(error);
  }
}

async function updateMyAvatar(req, res, next) {
  try {
    const student = await Student.findOne({ user: req.user._id });
    if (!student) return res.status(404).json({ success: false, message: "Student profile not found" });

    const allowed = ["model", "skin", "hair", "eyes", "outfit", "accessories"];
    const updates = {};
    for (const key of allowed) {
      if (req.body[key] !== undefined) updates[key] = req.body[key];
    }

    const avatar = await Avatar.findOneAndUpdate(
      { student: student._id },
      updates,
      { new: true, upsert: true, runValidators: true, setDefaultsOnInsert: true }
    );

    await Student.findByIdAndUpdate(student._id, { avatar: avatar._id });

    res.json({ success: true, message: "Avatar saved", data: avatar });
  } catch (error) {
    next(error);
  }
}

module.exports = { getMyAvatar, updateMyAvatar };