import mongoose from "mongoose";

const submissionSchema = new mongoose.Schema(
  {
    username: { type: String, required: true },
    code: { type: String, required: true },
    submittedAt: { type: Date, default: Date.now },
  },
  { versionKey: false }
);

export default mongoose.model("Submission", submissionSchema);
