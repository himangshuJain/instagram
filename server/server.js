import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
import Submission from "./models/Submission.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/securereset";
const DEMO_USERNAME = process.env.DEMO_USERNAME || "demo_user";

mongoose
  .connect(MONGO_URI, {
  family: 4,
  serverSelectionTimeoutMS: 15000,
})
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error("MongoDB connection error:", err.message));

// Static demo "account" — this is a teaching fixture, not a real account.
app.get("/api/demo-user", (_req, res) => {
  res.json({ username: DEMO_USERNAME });
});

// Submit a reset code (demo only — not tied to any real external service).
app.post("/api/submit-code", async (req, res) => {
  try {
    const { code } = req.body;
    if (!code || typeof code !== "string" || code.trim().length === 0) {
      return res.status(400).json({ error: "Code is required." });
    }

    const submission = await Submission.create({
      username: DEMO_USERNAME,
      code: code.trim(),
    });

    res.status(201).json({ message: "Code saved.", id: submission._id });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error." });
  }
});

// Demo admin API — lists submissions. Clearly a demo dashboard endpoint,
// not a hidden exfiltration route: the frontend /admin page links to it
// openly and labels it as such.
app.get("/api/admin/submissions", async (_req, res) => {
  try {
    const submissions = await Submission.find().sort({ submittedAt: -1 });
    res.json(submissions);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error." });
  }
});

app.listen(PORT, () => {
  console.log(`SecureReset Demo API running on http://localhost:${PORT}`);
});
