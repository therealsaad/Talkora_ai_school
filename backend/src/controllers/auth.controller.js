const User = require("../models/User");
const Student = require("../models/Student");
const Avatar = require("../models/Avatar");
const AIProfile = require("../models/AIProfile");
const { signToken } = require("../utils/jwt");

async function register(req, res, next) {
  try {
    const { name, email, password, grade } = req.body;

    if (!name || !email || !password || !grade) {
      return res.status(400).json({ success: false, message: "name, email, password and grade are required" });
    }

    const existing = await User.findOne({ email });
    if (existing) return res.status(409).json({ success: false, message: "Email already registered" });

    const user = await User.create({ name, email, password, role: "student" });
    const student = await Student.create({ user: user._id, grade });

    const avatar = await Avatar.create({ student: student._id });
    student.avatar = avatar._id;
    await student.save();

    await AIProfile.create({
      student: student._id,
      preferredName: name
    });

    const token = signToken({ userId: user._id, role: user.role });

    res.status(201).json({
      success: true,
      message: "Student registered successfully",
      data: {
        token,
        user: { id: user._id, name: user.name, email: user.email, role: user.role },
        student
      }
    });
  } catch (error) {
    next(error);
  }
}

async function login(req, res, next) {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email }).select("+password");
    if (!user || !(await user.comparePassword(password))) {
      return res.status(401).json({ success: false, message: "Invalid email or password" });
    }

    const token = signToken({ userId: user._id, role: user.role });

    res.json({
      success: true,
      message: "Login successful",
      data: {
        token,
        user: { id: user._id, name: user.name, email: user.email, role: user.role }
      }
    });
  } catch (error) {
    next(error);
  }
}

async function me(req, res, next) {
  try {
    const student = await Student.findOne({ user: req.user._id }).populate("avatar");
    res.json({ success: true, data: { user: req.user, student } });
  } catch (error) {
    next(error);
  }
}

module.exports = { register, login, me };