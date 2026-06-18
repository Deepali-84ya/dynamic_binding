const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static("public"));

const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/student_feedback_db";

mongoose
  .connect(MONGO_URI)
  .then(() => console.log("MongoDB connected successfully"))
  .catch((error) => console.log("MongoDB connection error:", error.message));

const feedbackSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },
    email: {
      type: String,
      required: true,
      trim: true
    },
    course: {
      type: String,
      required: true,
      trim: true
    },
    message: {
      type: String,
      required: true,
      trim: true
    }
  },
  { timestamps: true }
);

const Feedback = mongoose.model("Feedback", feedbackSchema);

app.get("/api/health", (req, res) => {
  res.json({ status: "API is working" });
});

app.post("/api/feedback", async (req, res) => {
  try {
    const { name, email, course, message } = req.body;

    if (!name || !email || !course || !message) {
      return res.status(400).json({ error: "All fields are required" });
    }

    const newFeedback = await Feedback.create({
      name,
      email,
      course,
      message
    });

    res.status(201).json({
      message: "Feedback saved successfully",
      data: newFeedback
    });
  } catch (error) {
    res.status(500).json({ error: "Server error while saving feedback" });
  }
});

app.get("/api/feedback", async (req, res) => {
  try {
    const feedbackList = await Feedback.find().sort({ createdAt: -1 });
    res.json(feedbackList);
  } catch (error) {
    res.status(500).json({ error: "Server error while fetching feedback" });
  }
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
