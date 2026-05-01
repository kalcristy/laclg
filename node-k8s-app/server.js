const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
const PORT = 3000;

// ─── Middleware ───────────────────────────────────────────────────────────────
app.use(cors());
app.use(express.json());
app.use(express.static("public")); // serve your index.html from /public folder

// ─── MongoDB Connection ───────────────────────────────────────────────────────
// Replace with your MongoDB Compass connection string if needed
//const MONGO_URI = "mongodb://localhost:27017/campusDrive";
const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/campusDrive";

mongoose
  .connect(MONGO_URI)
  .then(() => console.log("✅ Connected to MongoDB"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

// ─── Student Schema & Model ───────────────────────────────────────────────────
const studentSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Student name is required"],
      trim: true,
    },
    company: {
      type: String,
      required: [true, "Company name is required"],
      trim: true,
    },
  },
  {
    timestamps: true, // adds createdAt & updatedAt
  }
);

const Student = mongoose.model("Student", studentSchema);

// ─── Routes ───────────────────────────────────────────────────────────────────

// GET all students
app.get("/api/students", async (req, res) => {
  try {
    const students = await Student.find().sort({ createdAt: -1 });
    res.json({ success: true, count: students.length, data: students });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// POST add a new student
app.post("/api/students", async (req, res) => {
  try {
    const { name, company } = req.body;

    if (!name || !company) {
      return res
        .status(400)
        .json({ success: false, message: "Name and company are required" });
    }

    const student = new Student({ name, company });
    const saved = await student.save();

    res.status(201).json({ success: true, data: saved });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// DELETE a student by ID
app.delete("/api/students/:id", async (req, res) => {
  try {
    const deleted = await Student.findByIdAndDelete(req.params.id);

    if (!deleted) {
      return res
        .status(404)
        .json({ success: false, message: "Student not found" });
    }

    res.json({ success: true, message: "Student deleted", data: deleted });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ─── Start Server ─────────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
