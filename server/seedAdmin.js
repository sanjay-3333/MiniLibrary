
import mongoose from "mongoose";
import bcrypt from "bcrypt";
import Admin from "./models/adminModel.js";

const seedAdmin = async () => {
  await mongoose.connect("mongodb://localhost:27017/YOUR_DB_NAME");

  const email = "admin@example.com";
  const plainPassword = "admin123";
  const hashedPassword = await bcrypt.hash(plainPassword, 10);

  const existingAdmin = await Admin.findOne({ email });
  if (existingAdmin) {
    console.log("Admin already exists");
  } else {
    await Admin.create({ email, password: hashedPassword });
    console.log("Admin user created successfully!");
  }

  mongoose.disconnect();
};

seedAdmin().catch((err) => {
  console.error("Error seeding admin:", err);
});
