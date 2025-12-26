import mongoose from "mongoose";

// Define a sub-schema for emergency contacts
const EmergencyContactSchema = new mongoose.Schema({
  id: { type: String, required: true },
  name: { type: String, required: true },
  phoneNo: { type: String, required: true },
  email: { type: String, required: true },
  relationship: { type: String, required: true }
}, { _id: false }); // Disable _id for subdocuments to avoid clutter

// Main user schema
const userSchema = new mongoose.Schema({
  username: { type: String, required: true },
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  phoneNo: { type: String, required: true },
  address: { type: String, required: true },

  // ✅ Add this field to store relatives' contacts
  emergencyContacts: {
    type: [EmergencyContactSchema],
    default: []
  }
});

const User = mongoose.model("User", userSchema);

export default User;
