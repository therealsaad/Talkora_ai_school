const mongoose = require("mongoose");

const lessonSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, default: "" },
    grade: { type: Number, min: 4, max: 8, required: true },
    subject: { type: String, default: "English" },
    level: { type: String, enum: ["beginner", "intermediate", "advanced"], default: "beginner" },
    exercises: [{
      type: mongoose.Schema.Types.ObjectId,
      ref: "Exercise"
    }],
    isPublished: { type: Boolean, default: false }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Lesson", lessonSchema);