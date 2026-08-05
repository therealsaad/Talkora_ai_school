const mongoose = require("mongoose");

const avatarSchema = new mongoose.Schema(
  {
    student: { type: mongoose.Schema.Types.ObjectId, ref: "Student", required: true, unique: true },
    model: { type: String, default: "default.vrm" },
    skin: { type: String, default: "tone_01" },
    hair: { type: String, default: "hair_01" },
    eyes: { type: String, default: "eyes_01" },
    outfit: { type: String, default: "school_01" },
    accessories: { type: [String], default: [] }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Avatar", avatarSchema);