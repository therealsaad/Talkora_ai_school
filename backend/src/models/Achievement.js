const mongoose = require("mongoose");

const achievementSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, unique: true },
    description: { type: String, default: "" },
    icon: { type: String, default: "" },
    xpReward: { type: Number, default: 0 }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Achievement", achievementSchema);