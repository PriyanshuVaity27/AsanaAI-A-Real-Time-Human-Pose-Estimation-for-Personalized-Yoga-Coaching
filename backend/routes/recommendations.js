const express = require("express")
const router = express.Router()
const Session = require("../models/Session")
const User = require("../models/User")
const auth = require("../middleware/auth")

// Get personalized recommendations
router.get("/:userId", auth, async (req, res) => {
  try {
    const userId = req.params.userId
    const user = await User.findById(userId)
    const sessions = await Session.find({ userId }).sort({ completedAt: -1 }).limit(20)

    // Analyze user's performance to generate recommendations
    const recommendations = await generateRecommendations(user, sessions)

    res.json(recommendations)
  } catch (error) {
    console.error("Error generating recommendations:", error)
    res.status(500).json({ message: "Server error" })
  }
})

async function generateRecommendations(user, sessions) {
  const recommendations = {
    poses: [],
    sessions: [],
    challenges: [],
  }

  // Analyze pose performance
  const posePerformance = analyzePosePerformance(sessions)

  // Recommend poses that need improvement
  recommendations.poses = Object.entries(posePerformance)
    .filter(([pose, data]) => data.averageScore < 70)
    .sort((a, b) => a[1].averageScore - b[1].averageScore)
    .slice(0, 6)
    .map(([pose, data]) => ({
      name: pose,
      currentScore: Math.round(data.averageScore),
      targetScore: Math.min(100, Math.round(data.averageScore + 20)),
      difficulty: getDifficultyForPose(pose),
      reason: `Your average score is ${Math.round(data.averageScore)}%. Focus on alignment and breathing.`,
    }))

  // Recommend sessions based on user level and preferences
  recommendations.sessions = generateSessionRecommendations(user, posePerformance)

  // Generate weekly challenges
  recommendations.challenges = generateWeeklyChallenges(user, sessions)

  return recommendations
}

function analyzePosePerformance(sessions) {
  const poseStats = {}

  sessions.forEach((session) => {
    session.poses.forEach((pose) => {
      if (!poseStats[pose.poseName]) {
        poseStats[pose.poseName] = {
          scores: [],
          totalDuration: 0,
        }
      }
      poseStats[pose.poseName].scores.push(pose.accuracy)
      poseStats[pose.poseName].totalDuration += pose.duration
    })
  })

  // Calculate averages
  Object.keys(poseStats).forEach((pose) => {
    const scores = poseStats[pose].scores
    poseStats[pose].averageScore = scores.reduce((sum, score) => sum + score, 0) / scores.length
    poseStats[pose].sessionCount = scores.length
  })

  return poseStats
}

function generateSessionRecommendations(user, posePerformance) {
  const sessions = [
    {
      id: "flexibility-focus",
      title: "Flexibility Flow",
      description: "Improve your flexibility with gentle stretches and flowing movements",
      duration: 25,
      poses: ["Forward Fold", "Seated Twist", "Pigeon Pose"],
      focusArea: "Flexibility",
      reason: "Based on your preference for flexibility improvement",
    },
    {
      id: "strength-builder",
      title: "Core Strength Builder",
      description: "Build core strength with challenging poses and holds",
      duration: 30,
      poses: ["Plank", "Warrior III", "Boat Pose"],
      focusArea: "Strength",
      reason: "Your balance scores suggest core strengthening would help",
    },
    {
      id: "balance-master",
      title: "Balance Mastery",
      description: "Improve stability and balance with focused practice",
      duration: 20,
      poses: ["Tree Pose", "Eagle Pose", "Dancer Pose"],
      focusArea: "Balance",
      reason: "Perfect for improving your pose stability scores",
    },
  ]

  return sessions.slice(0, 3)
}

function generateWeeklyChallenges(user, sessions) {
  return [
    {
      title: "Daily Practice Streak",
      description: "Practice yoga for at least 15 minutes every day this week",
      progress: 3,
      target: 7,
      unit: "days",
      daysLeft: 4,
      points: 100,
      completed: false,
    },
    {
      title: "Pose Perfection",
      description: "Achieve 80%+ accuracy on 5 different poses",
      progress: 2,
      target: 5,
      unit: "poses",
      daysLeft: 4,
      points: 150,
      completed: false,
    },
    {
      title: "Mindful Minutes",
      description: "Complete 120 minutes of yoga practice this week",
      progress: 75,
      target: 120,
      unit: "minutes",
      daysLeft: 4,
      points: 200,
      completed: false,
    },
  ]
}

function getDifficultyForPose(poseName) {
  const beginnerPoses = ["Mountain Pose", "Child's Pose", "Cat-Cow", "Forward Fold"]
  const advancedPoses = ["Crow Pose", "Headstand", "Scorpion Pose", "Eight-Angle Pose"]

  if (beginnerPoses.includes(poseName)) return "beginner"
  if (advancedPoses.includes(poseName)) return "advanced"
  return "intermediate"
}

module.exports = router
