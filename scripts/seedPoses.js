const mongoose = require("mongoose")
const YogaPose = require("../backend/models/YogaPose")
require("dotenv").config()

const yogaPoses = [
  {
    name: "Mountain Pose",
    sanskritName: "Tadasana",
    category: "standing",
    difficulty: "beginner",
    description:
      "A foundational standing pose that improves posture and balance while strengthening the legs and core.",
    benefits: [
      "Improves posture",
      "Strengthens legs and core",
      "Increases awareness of body alignment",
      "Calms the mind",
      "Reduces stress",
    ],
    instructions: [
      { step: 1, description: "Stand with feet hip-width apart, arms at your sides" },
      { step: 2, description: "Ground through all four corners of your feet" },
      { step: 3, description: "Engage your leg muscles and lift your kneecaps" },
      { step: 4, description: "Lengthen your spine and reach the crown of your head toward the ceiling" },
      { step: 5, description: "Relax your shoulders away from your ears" },
    ],
    precautions: ["Avoid if you have low blood pressure"],
    videoUrl: "/videos/mountain-pose.mp4",
    thumbnailUrl: "/images/mountain-pose-thumb.jpg",
    duration: 30,
    targetMuscles: ["legs", "core", "back"],
    keyPoints: [
      { x: 0.5, y: 0.1, name: "crown" },
      { x: 0.3, y: 0.3, name: "left_shoulder" },
      { x: 0.7, y: 0.3, name: "right_shoulder" },
      { x: 0.4, y: 0.9, name: "left_foot" },
      { x: 0.6, y: 0.9, name: "right_foot" },
    ],
  },
  {
    name: "Downward Facing Dog",
    sanskritName: "Adho Mukha Svanasana",
    category: "standing",
    difficulty: "beginner",
    description: "An energizing pose that stretches the entire body while building strength in the arms and legs.",
    benefits: [
      "Stretches hamstrings and calves",
      "Strengthens arms and shoulders",
      "Improves circulation",
      "Relieves stress and anxiety",
      "Energizes the body",
    ],
    instructions: [
      { step: 1, description: "Start on hands and knees in tabletop position" },
      { step: 2, description: "Tuck your toes under and lift your hips up and back" },
      { step: 3, description: "Straighten your legs as much as possible" },
      { step: 4, description: "Press firmly through your hands" },
      { step: 5, description: "Create an inverted V-shape with your body" },
    ],
    precautions: ["Avoid if you have wrist injuries", "Modify if you have high blood pressure"],
    videoUrl: "/videos/downward-dog.mp4",
    thumbnailUrl: "/images/downward-dog-thumb.jpg",
    duration: 45,
    targetMuscles: ["arms", "shoulders", "legs", "core"],
    keyPoints: [
      { x: 0.3, y: 0.4, name: "left_hand" },
      { x: 0.7, y: 0.4, name: "right_hand" },
      { x: 0.5, y: 0.2, name: "hips" },
      { x: 0.3, y: 0.8, name: "left_foot" },
      { x: 0.7, y: 0.8, name: "right_foot" },
    ],
  },
  {
    name: "Warrior I",
    sanskritName: "Virabhadrasana I",
    category: "standing",
    difficulty: "intermediate",
    description: "A powerful standing pose that builds strength and stability while opening the hips and chest.",
    benefits: [
      "Strengthens legs and core",
      "Opens hips and chest",
      "Improves balance and focus",
      "Builds confidence",
      "Stretches hip flexors",
    ],
    instructions: [
      { step: 1, description: "Step your left foot back about 3-4 feet" },
      { step: 2, description: "Turn your left foot out 45 degrees" },
      { step: 3, description: "Bend your right knee over your ankle" },
      { step: 4, description: "Square your hips toward the front" },
      { step: 5, description: "Raise your arms overhead" },
    ],
    precautions: ["Avoid if you have knee injuries", "Modify if you have shoulder issues"],
    videoUrl: "/videos/warrior-1.mp4",
    thumbnailUrl: "/images/warrior-1-thumb.jpg",
    duration: 30,
    targetMuscles: ["legs", "core", "shoulders"],
    keyPoints: [
      { x: 0.3, y: 0.1, name: "left_hand" },
      { x: 0.7, y: 0.1, name: "right_hand" },
      { x: 0.6, y: 0.7, name: "right_knee" },
      { x: 0.7, y: 0.9, name: "right_foot" },
      { x: 0.2, y: 0.9, name: "left_foot" },
    ],
  },
]

async function seedPoses() {
  try {
    await mongoose.connect(process.env.MONGODB_URI || "mongodb://localhost:27017/yoga-pose-recognition")

    // Clear existing poses
    await YogaPose.deleteMany({})

    // Insert new poses
    await YogaPose.insertMany(yogaPoses)

    console.log("Yoga poses seeded successfully!")
    process.exit(0)
  } catch (error) {
    console.error("Error seeding poses:", error)
    process.exit(1)
  }
}

seedPoses()
