const mongoose = require("mongoose")

const blogPostSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
    },
    content: {
      type: String,
      required: true,
    },
    excerpt: {
      type: String,
      required: true,
    },
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    featuredImage: {
      type: String,
    },
    tags: [String],
    category: {
      type: String,
      enum: ["pose-guide", "benefits", "history", "tips", "meditation"],
      required: true,
    },
    relatedPoses: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "YogaPose",
      },
    ],
    published: {
      type: Boolean,
      default: false,
    },
    views: {
      type: Number,
      default: 0,
    },
    likes: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  },
)

module.exports = mongoose.model("BlogPost", blogPostSchema)
