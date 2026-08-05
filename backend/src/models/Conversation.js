const mongoose = require("mongoose");

const conversationSchema = new mongoose.Schema(
  {
    student: { type: mongoose.Schema.Types.ObjectId, ref: "Student", required: true },
    messages: [{
      role: { type: String, enum: ["student", "assistant", "system"], required: true },
      text: { type: String, required: true },
      timestamp: { type: Date, default: Date.now }
    }]
  },
  { timestamps: true }
);

module.exports = mongoose.model("Conversation", conversationSchema);