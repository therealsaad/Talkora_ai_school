const mongoose = require("mongoose");

const exerciseSchema = new mongoose.Schema(
  {
    lesson: { type: mongoose.Schema.Types.ObjectId, ref: "Lesson", required: true },
    type: {
      type: String,
      enum: ["mcq", "fill_blank", "speaking", "reading", "writing"],
      required: true
    },
    question: { type: String, required: true },
    options: { type: [String], default: [] },
    answer: { type: String, default: "" },
    points: { type: Number, default: 10, min: 0 }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Exercise", exerciseSchema);