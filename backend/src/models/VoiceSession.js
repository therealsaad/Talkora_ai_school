const mongoose = require("mongoose");

const voiceSessionSchema = new mongoose.Schema(
  {
    student: { type: mongoose.Schema.Types.ObjectId, ref: "Student", required: true },
    transcript: { type: String, default: "" },
    responseText: { type: String, default: "" },
    audioUrl: { type: String, default: "" },
    durationMs: { type: Number, default: 0 }
  },
  { timestamps: true }
);

module.exports = mongoose.model("VoiceSession", voiceSessionSchema);