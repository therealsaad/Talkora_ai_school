const mongoose = require("mongoose");

const aiProfileSchema = new mongoose.Schema(
  {
    student: { type: mongoose.Schema.Types.ObjectId, ref: "Student", required: true, unique: true },
    preferredName: { type: String, default: "" },
    interests: { type: [String], default: [] },
    strengths: { type: [String], default: [] },
    weaknesses: { type: [String], default: [] },
    vocabulary: { type: [String], default: [] },
    grammarMistakes: { type: [String], default: [] },
    learningPreferences: { type: mongoose.Schema.Types.Mixed, default: {} }
  },
  { timestamps: true }
);

module.exports = mongoose.model("AIProfile", aiProfileSchema);