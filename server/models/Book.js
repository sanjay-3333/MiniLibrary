import mongoose from "mongoose";

const bookSchema = new mongoose.Schema({
  title: { type: String, required: true },
  available: { type: Boolean, default: true },
  issuedTo: { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null }, // user who borrowed
}, { timestamps: true });

export default mongoose.model("Book", bookSchema);
