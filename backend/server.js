const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ extended: true, limit: "50mb" }));

// MongoDB connection
mongoose
  .connect(process.env.MONGODB_URI || "mongodb://localhost:27017/yoga-pose-recognition", {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("MongoDB connected successfully"))
  .catch((err) => console.error("MongoDB connection error:", err));

// Routes (ensure paths match folder structure)
app.use("/api/auth", require("./routes/auth"));
app.use("/api/poses", require("./routes/poses"));
app.use("/api/sessions", require("./routes/sessions"));
app.use("/api/users", require("./routes/users"));
app.use("/api/blog", require("./routes/blog"));

// Health check endpoint
app.get("/api/health", (req, res) => {
  res.json({ message: "Yoga Pose Recognition API is running!" });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: "Something went wrong!" });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
