const mongoose = require("mongoose")

const yogaPoseSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      unique: true,
    },
    sanskritName: {
      type: String,
      required: true,
    },
    category: {
      type: String,
      required: true,
      enum: ["standing", "seated", "backbend", "forward-fold", "twist", "inversion", "arm-balance", "core"],
    },
    difficulty: {
      type: String,
      required: true,
      enum: ["beginner", "intermediate", "advanced"],
    },
    description: {
      type: String,
      required: true,
    },
    benefits: [
      {
        type: String,
        required: true,
      },
    ],
    instructions: [
      {
        step: Number,
        description: String,
      },
    ],
    precautions: [String],
    videoUrl: {
      type: String,
      required: true,
    },
    thumbnailUrl: {
      type: String,
      required: true,
    },
    duration: {
      type: Number, // in seconds
      default: 30,
    },
    targetMuscles: [String],
    keyPoints: [
      {
        x: Number,
        y: Number,
        name: String,
      },
    ],
  },
  {
    timestamps: true,
  },
)

module.exports = mongoose.model("YogaPose", yogaPoseSchema)
