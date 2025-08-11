
import mongoose from "mongoose";

const auditSchema = new mongoose.Schema({
  action: {
    type: String,
    enum: ["ADD_BOOK", "DELETE_BOOK", "EDIT_BOOK", "LOGIN"],
    required: true,
  },
  bookId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Book",
  },
  admin: {
    type: String, 
  },
  timestamp: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.model("Audit", auditSchema);
