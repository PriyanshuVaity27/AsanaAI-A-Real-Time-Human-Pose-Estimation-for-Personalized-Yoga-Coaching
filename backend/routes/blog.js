const express = require("express")
const BlogPost = require("../models/BlogPost")
const auth = require("../middleware/auth")

const router = express.Router()

// Get all blog posts
router.get("/", async (req, res) => {
  try {
    const { category, tags, search, published = true } = req.query
    const query = { published }

    if (category) query.category = category
    if (tags) query.tags = { $in: tags.split(",") }
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: "i" } },
        { content: { $regex: search, $options: "i" } },
        { excerpt: { $regex: search, $options: "i" } },
      ]
    }

    const posts = await BlogPost.find(query)
      .populate("author", "name avatar")
      .populate("relatedPoses", "name sanskritName thumbnailUrl")
      .sort({ createdAt: -1 })

    res.json(posts)
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message })
  }
})

// Get single blog post
router.get("/:slug", async (req, res) => {
  try {
    const post = await BlogPost.findOne({ slug: req.params.slug })
      .populate("author", "name avatar")
      .populate("relatedPoses", "name sanskritName thumbnailUrl videoUrl")

    if (!post) {
      return res.status(404).json({ message: "Blog post not found" })
    }

    // Increment views
    post.views += 1
    await post.save()

    res.json(post)
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message })
  }
})

// Create blog post (admin only)
router.post("/", auth, async (req, res) => {
  try {
    const post = new BlogPost({
      ...req.body,
      author: req.userId,
    })
    await post.save()

    const populatedPost = await BlogPost.findById(post._id)
      .populate("author", "name avatar")
      .populate("relatedPoses", "name sanskritName thumbnailUrl")

    res.status(201).json(populatedPost)
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message })
  }
})

// Update blog post (admin only)
router.put("/:id", auth, async (req, res) => {
  try {
    const post = await BlogPost.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    })
      .populate("author", "name avatar")
      .populate("relatedPoses", "name sanskritName thumbnailUrl")

    if (!post) {
      return res.status(404).json({ message: "Blog post not found" })
    }
    res.json(post)
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message })
  }
})

// Like blog post
router.post("/:id/like", async (req, res) => {
  try {
    const post = await BlogPost.findById(req.params.id)
    if (!post) {
      return res.status(404).json({ message: "Blog post not found" })
    }

    post.likes += 1
    await post.save()

    res.json({ likes: post.likes })
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message })
  }
})

module.exports = router
