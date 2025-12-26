import User from "../models/user.model.js";
import { errorHandler } from "../utils/error.js";
import { v4 as uuidv4 } from 'uuid';

// Add emergency contact
export const addEmergencyContact = async (req, res, next) => {
  try {
    const { phoneNo, name, email, relationship } = req.body;

    if (!phoneNo || !name || !email || !relationship) {
      return next(errorHandler(400, "All fields are required"));
    }

    const userId = req.user.id;
    const user = await User.findById(userId);

    if (!user) {
      return next(errorHandler(404, "User not found"));
    }

    const newContact = {
      id: uuidv4(),
      name,
      email,
      phoneNo,
      relationship
    };

    user.emergencyContacts.push(newContact);
    await user.save();

    res.status(201).json({
      message: "Contact added successfully",
      contact: newContact
    });

  } catch (err) {
    next(err);
  }
};

// Get all emergency contacts
export const getEmergencyContacts = async (req, res, next) => {
  try {
    const userId = req.user.id;

    const user = await User.findById(userId);

    if (!user) {
      return next(errorHandler(404, "User not found"));
    }

    res.status(200).json(user.emergencyContacts);
  } catch (err) {
    next(err);
  }
};

// Delete contact by contactId
export const deleteContact = async (req, res, next) => {
    const { contactId } = req.params;
    const userId = req.user.id;
  
    try {
      const user = await User.findById(userId);
  
      const contactIndex = user.emergencyContacts.findIndex(
        contact => contact.id === contactId
      );
  
      if (contactIndex === -1) {
        return res.status(404).json({ message: "Contact not found" });
      }
  
      user.emergencyContacts.splice(contactIndex, 1);
      await user.save();
  
      res.status(200).json({ message: "Contact deleted successfully" });
    } catch (err) {
      next(err);
    }
  };
  