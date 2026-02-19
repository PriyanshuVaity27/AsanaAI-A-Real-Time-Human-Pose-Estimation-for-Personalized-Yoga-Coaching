const mongoose = require("mongoose")

const poseScoreSchema = new mongoose.Schema({
  poseName: {
    type: String,
    required: true,
  },
  accuracy: {
    type: Number,
    required: true,
    min: 0,
    max: 100,
  },
  duration: {
    type: Number,
    required: true, // seconds
  },
  feedback: {
    type: String,
    default: "",
  },
})

const sessionSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    sessionType: {
      type: String,
      enum: ["practice", "guided", "free-flow"],
      default: "practice",
    },
    duration: {
      type: Number,
      required: true, // minutes
    },
    poses: [poseScoreSchema],
    overallScore: {
      type: Number,
      min: 0,
      max: 100,
    },
    caloriesBurned: {
      type: Number,
      default: 0,
    },
    notes: {
      type: String,
      default: "",
    },
    completedAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  },
)

module.exports = mongoose.model("Session", sessionSchema)
