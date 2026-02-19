const express = require("express")
const YogaPose = require("../models/YogaPose")
const auth = require("../middleware/auth")

const router = express.Router()

// Get all poses
router.get("/", async (req, res) => {
  try {
    const { category, difficulty, search } = req.query
    const query = {}

    if (category) query.category = category
    if (difficulty) query.difficulty = difficulty
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: "i" } },
        { sanskritName: { $regex: search, $options: "i" } },
        { description: { $regex: search, $options: "i" } },
      ]
    }

    const poses = await YogaPose.find(query).sort({ name: 1 })
    res.json(poses)
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message })
  }
})

// Get single pose
router.get("/:id", async (req, res) => {
  try {
    const pose = await YogaPose.findById(req.params.id)
    if (!pose) {
      return res.status(404).json({ message: "Pose not found" })
    }
    res.json(pose)
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message })
  }
})

// Create pose (admin only)
router.post("/", auth, async (req, res) => {
  try {
    const pose = new YogaPose(req.body)
    await pose.save()
    res.status(201).json(pose)
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message })
  }
})

// Update pose (admin only)
router.put("/:id", auth, async (req, res) => {
  try {
    const pose = await YogaPose.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    })
    if (!pose) {
      return res.status(404).json({ message: "Pose not found" })
    }
    res.json(pose)
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message })
  }
})

// Delete pose (admin only)
router.delete("/:id", auth, async (req, res) => {
  try {
    const pose = await YogaPose.findByIdAndDelete(req.params.id)
    if (!pose) {
      return res.status(404).json({ message: "Pose not found" })
    }
    res.json({ message: "Pose deleted successfully" })
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message })
  }
})

module.exports = router
