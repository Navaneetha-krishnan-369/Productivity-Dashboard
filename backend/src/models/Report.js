import mongoose from "mongoose";

const pointSchema = new mongoose.Schema({
  type: { type: String, enum: ["Point"], default: "Point" },
  coordinates: { type: [Number], index: "2dsphere" } // [lng, lat]
});

const reportSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  category: { type: String, required: true },
  photoURL: { type: String, required: true },
  location: { type: pointSchema, required: true },
  status: { type: String, enum: ["Submitted","Assigned","Resolved"], default: "Submitted" },
  assignedTo: { type: String, default: null }
}, { timestamps: true });

export default mongoose.model("Report", reportSchema);
