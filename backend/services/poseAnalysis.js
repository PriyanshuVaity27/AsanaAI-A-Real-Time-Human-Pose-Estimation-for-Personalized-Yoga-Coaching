const tf = require("@tensorflow/tfjs-node")

class PoseAnalysisService {
  constructor() {
    this.model = null
    this.isLoaded = false
  }

  async loadModel() {
    try {
      // Load a pre-trained pose classification model
      // This would be a custom model trained on yoga poses
      console.log("Loading pose analysis model...")

      // For now, we'll use rule-based analysis
      // In production, you would load a trained TensorFlow model
      this.isLoaded = true
      console.log("Pose analysis service initialized")
    } catch (error) {
      console.error("Error loading pose analysis model:", error)
    }
  }

  analyzePose(keypoints, poseName) {
    if (!this.isLoaded) {
      return { accuracy: 0, feedback: ["Model not loaded"] }
    }

    // Rule-based pose analysis
    const analysis = this.performRuleBasedAnalysis(keypoints, poseName)
    return analysis
  }

  performRuleBasedAnalysis(keypoints, poseName) {
    const feedback = []
    let accuracy = 70 // Base accuracy

    // Get key body parts
    const nose = keypoints.find((kp) => kp.part === "nose")
    const leftShoulder = keypoints.find((kp) => kp.part === "leftShoulder")
    const rightShoulder = keypoints.find((kp) => kp.part === "rightShoulder")
    const leftHip = keypoints.find((kp) => kp.part === "leftHip")
    const rightHip = keypoints.find((kp) => kp.part === "rightHip")
    const leftKnee = keypoints.find((kp) => kp.part === "leftKnee")
    const rightKnee = keypoints.find((kp) => kp.part === "rightKnee")
    const leftAnkle = keypoints.find((kp) => kp.part === "leftAnkle")
    const rightAnkle = keypoints.find((kp) => kp.part === "rightAnkle")

    // Check overall visibility
    const visibleKeypoints = keypoints.filter((kp) => kp.score > 0.3).length
    if (visibleKeypoints < 10) {
      accuracy -= 20
      feedback.push("Make sure your whole body is visible in the camera")
    }

    // Pose-specific analysis
    switch (poseName.toLowerCase()) {
      case "mountain pose":
        accuracy += this.analyzeMountainPose(leftShoulder, rightShoulder, leftHip, rightHip, feedback)
        break
      case "warrior ii":
        accuracy += this.analyzeWarriorII(leftShoulder, rightShoulder, leftKnee, rightKnee, feedback)
        break
      case "tree pose":
        accuracy += this.analyzeTreePose(leftAnkle, rightAnkle, leftKnee, rightKnee, feedback)
        break
      default:
        feedback.push("Keep practicing this pose")
    }

    // General alignment checks
    if (leftShoulder && rightShoulder) {
      const shoulderAlignment = Math.abs(leftShoulder.position.y - rightShoulder.position.y)
      if (shoulderAlignment > 30) {
        accuracy -= 10
        feedback.push("Keep your shoulders level")
      }
    }

    if (leftHip && rightHip) {
      const hipAlignment = Math.abs(leftHip.position.y - rightHip.position.y)
      if (hipAlignment > 25) {
        accuracy -= 10
        feedback.push("Align your hips evenly")
      }
    }

    return {
      accuracy: Math.max(0, Math.min(100, accuracy)),
      feedback: feedback.slice(0, 3), // Limit to 3 feedback messages
    }
  }

  analyzeMountainPose(leftShoulder, rightShoulder, leftHip, rightHip, feedback) {
    let bonus = 0

    // Check if standing straight
    if (leftShoulder && rightShoulder && leftHip && rightHip) {
      const shoulderCenter = (leftShoulder.position.x + rightShoulder.position.x) / 2
      const hipCenter = (leftHip.position.x + rightHip.position.x) / 2
      const alignment = Math.abs(shoulderCenter - hipCenter)

      if (alignment < 20) {
        bonus += 15
        feedback.push("Great spinal alignment!")
      } else {
        bonus -= 10
        feedback.push("Stand up straighter, align your spine")
      }
    }

    return bonus
  }

  analyzeWarriorII(leftShoulder, rightShoulder, leftKnee, rightKnee, feedback) {
    let bonus = 0

    // Check arm extension
    if (leftShoulder && rightShoulder) {
      const armSpread = Math.abs(leftShoulder.position.x - rightShoulder.position.x)
      if (armSpread > 150) {
        bonus += 10
        feedback.push("Good arm extension!")
      } else {
        feedback.push("Extend your arms wider")
      }
    }

    // Check knee alignment
    if (leftKnee && rightKnee) {
      const kneeAlignment = Math.abs(leftKnee.position.y - rightKnee.position.y)
      if (kneeAlignment > 50) {
        bonus += 10
        feedback.push("Good warrior stance!")
      } else {
        feedback.push("Bend your front knee deeper")
      }
    }

    return bonus
  }

  analyzeTreePose(leftAnkle, rightAnkle, leftKnee, rightKnee, feedback) {
    let bonus = 0

    // Check balance (feet close together or one foot raised)
    if (leftAnkle && rightAnkle) {
      const feetDistance = Math.abs(leftAnkle.position.x - rightAnkle.position.x)
      if (feetDistance < 30) {
        bonus += 15
        feedback.push("Excellent balance!")
      } else if (feetDistance > 100) {
        // One foot might be raised
        bonus += 10
        feedback.push("Good tree pose form!")
      } else {
        feedback.push("Bring your feet closer together or raise one foot")
      }
    }

    return bonus
  }

  generatePersonalizedFeedback(userHistory, currentPose) {
    // Analyze user's historical performance for personalized feedback
    const feedback = []

    if (userHistory && userHistory.length > 0) {
      const avgAccuracy = userHistory.reduce((sum, session) => sum + session.overallScore, 0) / userHistory.length

      if (avgAccuracy < 60) {
        feedback.push("Focus on basic alignment and breathing")
        feedback.push("Take your time with each pose")
      } else if (avgAccuracy < 80) {
        feedback.push("You're improving! Focus on holding poses longer")
        feedback.push("Work on smooth transitions between poses")
      } else {
        feedback.push("Excellent practice! Try more challenging variations")
        feedback.push("Focus on the subtle details of each pose")
      }
    }

    return feedback
  }
}

module.exports = new PoseAnalysisService()
