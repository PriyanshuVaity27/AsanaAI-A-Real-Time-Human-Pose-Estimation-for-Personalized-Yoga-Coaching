const mongoose = require("mongoose")
const BlogPost = require("../backend/models/BlogPost")
const YogaPose = require("../backend/models/YogaPose")
const User = require("../backend/models/User")
require("dotenv").config()

const blogPosts = [
  {
    title: "The Complete Guide to Mountain Pose (Tadasana)",
    slug: "complete-guide-mountain-pose-tadasana",
    content: `
      <h2>What is Mountain Pose?</h2>
      <p>Mountain Pose, or Tadasana in Sanskrit, is often considered the foundation of all standing poses in yoga. While it may appear simple, this pose requires active engagement of multiple muscle groups and mindful awareness of body alignment.</p>
      
      <h2>Benefits of Mountain Pose</h2>
      <ul>
        <li><strong>Improves Posture:</strong> Regular practice helps correct postural imbalances and promotes spinal alignment.</li>
        <li><strong>Strengthens Core:</strong> Engages deep abdominal muscles and stabilizes the spine.</li>
        <li><strong>Enhances Balance:</strong> Develops proprioception and stability through the feet and legs.</li>
        <li><strong>Calms the Mind:</strong> The stillness and focus required promote mental clarity and reduce stress.</li>
        <li><strong>Increases Body Awareness:</strong> Helps you understand proper alignment principles for other poses.</li>
      </ul>
      
      <h2>Step-by-Step Instructions</h2>
      <ol>
        <li><strong>Stand with feet hip-width apart:</strong> Place your feet parallel to each other, with equal weight distributed on both feet.</li>
        <li><strong>Ground through your feet:</strong> Press down through all four corners of your feet - big toe mound, little toe mound, and both sides of your heels.</li>
        <li><strong>Engage your legs:</strong> Lift your kneecaps by engaging your quadriceps muscles, but avoid locking your knees.</li>
        <li><strong>Lengthen your spine:</strong> Imagine a string pulling the crown of your head toward the ceiling while keeping your chin parallel to the floor.</li>
        <li><strong>Relax your shoulders:</strong> Roll your shoulders up, back, and down, allowing them to rest away from your ears.</li>
        <li><strong>Breathe deeply:</strong> Take slow, steady breaths while maintaining the pose for 30 seconds to 1 minute.</li>
      </ol>
    `,
    excerpt:
      "Learn the foundational standing pose that forms the basis of all other yoga poses. Discover proper alignment, benefits, and common mistakes.",
    featuredImage: "/images/mountain-pose-blog.jpg",
    category: "pose-guide",
    tags: ["beginner", "standing-poses", "alignment", "foundation"],
    published: true,
    views: 1250,
    likes: 89,
  },
  {
    title: "5 Amazing Benefits of Daily Yoga Practice",
    slug: "5-amazing-benefits-daily-yoga-practice",
    content: `
      <h2>Transform Your Life with Daily Yoga</h2>
      <p>Regular yoga practice offers numerous benefits that extend far beyond physical flexibility. Here are five transformative benefits you can experience by incorporating yoga into your daily routine.</p>
      
      <h2>1. Enhanced Physical Strength and Flexibility</h2>
      <p>Daily yoga practice gradually increases your flexibility while building functional strength. Unlike traditional weight training, yoga builds strength through bodyweight exercises that improve both power and endurance.</p>
      
      <h2>2. Stress Reduction and Mental Clarity</h2>
      <p>The combination of mindful movement, breath work, and meditation in yoga activates the parasympathetic nervous system, reducing cortisol levels and promoting a sense of calm and mental clarity.</p>
      
      <h2>3. Improved Sleep Quality</h2>
      <p>Regular yoga practice, especially evening sessions, can significantly improve sleep quality by calming the nervous system and releasing physical tension accumulated throughout the day.</p>
      
      <h2>4. Better Posture and Spinal Health</h2>
      <p>Many yoga poses focus on spinal alignment and core strength, which naturally improves posture and reduces back pain caused by prolonged sitting and poor alignment habits.</p>
      
      <h2>5. Enhanced Mind-Body Connection</h2>
      <p>Yoga cultivates awareness of your body's signals, helping you develop a deeper understanding of your physical and emotional needs, leading to better self-care and decision-making.</p>
    `,
    excerpt:
      "Discover how incorporating yoga into your daily routine can transform your physical health, mental well-being, and overall quality of life.",
    featuredImage: "/images/yoga-benefits-blog.jpg",
    category: "benefits",
    tags: ["health", "wellness", "daily-practice", "mental-health"],
    published: true,
    views: 2100,
    likes: 156,
  },
  {
    title: "The Ancient History of Yoga: From Origins to Modern Practice",
    slug: "ancient-history-yoga-origins-modern-practice",
    content: `
      <h2>The Roots of Yoga</h2>
      <p>Yoga's history spans over 5,000 years, with its roots deeply embedded in ancient Indian philosophy and spiritual practices. The word "yoga" comes from the Sanskrit root "yuj," meaning to unite or join.</p>
      
      <h2>Pre-Classical Period (Before 2nd Century BCE)</h2>
      <p>The earliest mentions of yoga appear in the Rig Veda, one of the oldest sacred texts. During this period, yoga was primarily a spiritual discipline focused on meditation and breath control.</p>
      
      <h2>Classical Period (2nd Century BCE - 2nd Century CE)</h2>
      <p>Patanjali's Yoga Sutras, written around 400 CE, systematized yoga philosophy and practice. This text introduced the eight-limbed path (Ashtanga) that forms the foundation of modern yoga.</p>
      
      <h2>Post-Classical Period (After 2nd Century CE)</h2>
      <p>During this era, yoga began to focus more on physical practices and the body as a means to achieve enlightenment, leading to the development of Hatha Yoga.</p>
      
      <h2>Modern Yoga</h2>
      <p>In the late 19th and early 20th centuries, yoga masters began bringing their teachings to the West, adapting ancient practices for modern practitioners while maintaining their essential spiritual and physical benefits.</p>
    `,
    excerpt:
      "Explore the rich 5,000-year history of yoga, from its ancient roots in India to its evolution into the modern practice we know today.",
    featuredImage: "/images/yoga-history-blog.jpg",
    category: "history",
    tags: ["history", "philosophy", "tradition", "ancient-wisdom"],
    published: true,
    views: 890,
    likes: 67,
  },
  {
    title: "Beginner's Guide to Warrior Poses: Building Strength and Confidence",
    slug: "beginners-guide-warrior-poses-strength-confidence",
    content: `
      <h2>The Power of Warrior Poses</h2>
      <p>The Warrior poses (Virabhadrasana) are among the most empowering and strengthening poses in yoga. Named after the fierce warrior Virabhadra, these poses build both physical strength and mental confidence.</p>
      
      <h2>Warrior I (Virabhadrasana I)</h2>
      <p>This pose strengthens the legs, opens the hips, and improves balance. It's excellent for building stamina and developing focus.</p>
      
      <h2>Warrior II (Virabhadrasana II)</h2>
      <p>A powerful standing pose that builds endurance in the legs while opening the hips and chest. It teaches us to find strength in stillness.</p>
      
      <h2>Warrior III (Virabhadrasana III)</h2>
      <p>This challenging balance pose strengthens the entire body while improving concentration and coordination.</p>
      
      <h2>Tips for Beginners</h2>
      <ul>
        <li>Start with shorter holds and gradually increase duration</li>
        <li>Use props like blocks or a wall for support</li>
        <li>Focus on proper alignment over depth</li>
        <li>Breathe deeply throughout each pose</li>
      </ul>
    `,
    excerpt:
      "Master the powerful Warrior poses with this comprehensive guide designed specifically for yoga beginners.",
    featuredImage: "/images/warrior-poses-blog.jpg",
    category: "pose-guide",
    tags: ["beginner", "warrior-poses", "strength", "confidence"],
    published: true,
    views: 1450,
    likes: 112,
  },
]

async function seedBlogPosts() {
  try {
    await mongoose.connect(process.env.MONGODB_URI || "mongodb://localhost:27017/yoga-pose-recognition")

    // Create a default admin user if none exists
    let adminUser = await User.findOne({ email: "admin@yogavision.com" })
    if (!adminUser) {
      adminUser = new User({
        name: "YogaVision Admin",
        email: "admin@yogavision.com",
        password: "admin123", // This will be hashed by the pre-save middleware
        level: "advanced",
      })
      await adminUser.save()
    }

    // Get some poses to relate to blog posts
    const poses = await YogaPose.find().limit(3)

    // Clear existing blog posts
    await BlogPost.deleteMany({})

    // Add author and related poses to blog posts
    const postsWithAuthor = blogPosts.map((post) => ({
      ...post,
      author: adminUser._id,
      relatedPoses: poses.slice(0, 2).map((pose) => pose._id),
    }))

    // Insert new blog posts
    await BlogPost.insertMany(postsWithAuthor)

    console.log("Blog posts seeded successfully!")
    process.exit(0)
  } catch (error) {
    console.error("Error seeding blog posts:", error)
    process.exit(1)
  }
}

seedBlogPosts()
