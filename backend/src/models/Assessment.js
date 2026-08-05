const mongoose = require("mongoose");

const assessmentSchema = new mongoose.Schema(
  {
    student: { type: mongoose.Schema.Types.ObjectId, ref: "Student", required: true },
    type: { type: String, enum: ["grammar", "vocabulary", "speaking", "reading", "writing"], required: true },
    score: { type: Number, min: 0, max: 100, required: true },
    feedback: { type: String, default: "" },
    metadata: { type: mongoose.Schema.Types.Mixed, default: {} }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Assessment", assessmentSchema);