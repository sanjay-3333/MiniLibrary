
import Audit from "../models/Audit.js";

export const logAction = async ({ action, bookId = null, admin = null }) => {
  try {
    await Audit.create({ action, bookId, admin });
  } catch (error) {
    console.error("Audit log failed", error);
  }
};
