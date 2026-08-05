const mongoose = require("mongoose");

const progressSchema = new mongoose.Schema(
  {
    student: { type: mongoose.Schema.Types.ObjectId, ref: "Student", required: true },
    lesson: { type: mongoose.Schema.Types.ObjectId, ref: "Lesson", required: true },
    completed: { type: Boolean, default: false },
    score: { type: Number, default: 0, min: 0, max: 100 },
    attempts: { type: Number, default: 0, min: 0 },
    lastAttemptAt: { type: Date, default: null }
  },
  { timestamps: true }
);

progressSchema.index({ student: 1, lesson: 1 }, { unique: true });

module.exports = mongoose.model("Progress", progressSchema);