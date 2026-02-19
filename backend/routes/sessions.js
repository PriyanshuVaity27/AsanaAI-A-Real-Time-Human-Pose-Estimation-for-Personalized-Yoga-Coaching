const express = require("express")
const router = express.Router()
const Session = require("../models/Session")
const User = require("../models/User")
const auth = require("../middleware/auth")

// Get user sessions
router.get("/user/:userId", auth, async (req, res) => {
  try {
    const sessions = await Session.find({ userId: req.params.userId }).sort({ completedAt: -1 }).limit(50)

    res.json(sessions)
  } catch (error) {
    console.error("Error fetching sessions:", error)
    res.status(500).json({ message: "Server error" })
  }
})

// Create new session
router.post("/", auth, async (req, res) => {
  try {
    const { userId, sessionType, duration, poses, overallScore, caloriesBurned, notes } = req.body

    const session = new Session({
      userId,
      sessionType,
      duration,
      poses,
      overallScore,
      caloriesBurned,
      notes,
    })

    await session.save()

    // Update user stats
    await User.findByIdAndUpdate(userId, {
      $inc: {
        "stats.totalSessions": 1,
        "stats.totalMinutes": duration,
      },
      $set: {
        "stats.averageScore": await calculateAverageScore(userId),
      },
    })

    res.status(201).json(session)
  } catch (error) {
    console.error("Error creating session:", error)
    res.status(500).json({ message: "Server error" })
  }
})

// Helper function to calculate average score
async function calculateAverageScore(userId) {
  const sessions = await Session.find({ userId })
  if (sessions.length === 0) return 0

  const totalScore = sessions.reduce((sum, session) => sum + session.overallScore, 0)
  return Math.round(totalScore / sessions.length)
}

module.exports = router
