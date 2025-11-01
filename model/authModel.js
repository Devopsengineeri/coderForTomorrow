import mongoose from "mongoose";
const userSchema = new mongoose.Schema({
  name: String,
  lastName: String,
  email: { type: String, unique: true, required: true },
  password: String,
  resetToken: String,
  resetTokenExpiry: Date,
});

const Condidate = mongoose.model("Condidate", userSchema);

export default Condidate;
