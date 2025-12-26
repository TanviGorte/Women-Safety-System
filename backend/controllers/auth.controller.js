import dotenv from 'dotenv';
dotenv.config();
import User from "../models/user.model.js"; 
import bcryptjs from "bcryptjs";
import jwt from 'jsonwebtoken';
import { errorHandler } from "../utils/error.js";

export const userSignUp = async (req, res, next) => {
  try {
    const { username, name, email, password, phoneNo, address } = req.body;

    if (!username || !name || !email || !password || !phoneNo || !address) {
      return res.status(400).json({ success: false, message: "All fields are required" });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(409).json({ success: false, message: "User already exists" });
    }

    const hashedPassword = await bcryptjs.hash(password, 10);

    const newUser = new User({
      username,
      name,
      email,
      password: hashedPassword,
      phoneNo,
      address,
    });

    await newUser.save();

    res.status(201).json({ success: true, message: "User registered successfully" });
  } catch (error) {
    console.error("Signup error:", error);
    res.status(500).json({ success: false, message: "Server error during signup" });
  }
};

export const userSignin = async (req, res, next) => {
  const { username, password } = req.body;

  if (!username || !password || username === '' || password === '') {
    return next(errorHandler(400, 'All fields are required'));
  }

  try {
    const user = await User.findOne({ username });

    if (!user) {
      return next(errorHandler(404, 'User not found'));
    }

    const validPassword = await bcryptjs.compare(password, user.password);

    if (!validPassword) {
      return next(errorHandler(400, 'Invalid password'));
    }

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET_KEY);

    const { password: pass, ...rest } = user._doc;

    res.status(200)
      .cookie('access_token', token, {
        expires: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
        httpOnly: true,
        secure: true,
        sameSite: "none",
      })
      .json(rest);

  } catch (err) {
    next(err);
  }
};

export const updateDetails = async (req, res, next) => {
  const { username, name, email, phoneNo, address } = req.body;
  const userId = req.user.id;

  if (!username || !name || !email || !phoneNo || !address ||
    username === '' || name === '' || email === '' || address === '' || phoneNo === '') {
    return next(errorHandler(400, 'All fields are required'));
  }

  try {
    const updatedUser = await User.findByIdAndUpdate(
      userId,
      {
        $set: {
          username,
          name,
          email,
          phoneNo,
          address
        },
      },
      { new: true }
    );

    res.status(200).json(updatedUser);
  } catch (err) {
    next(err);
  }
};

export const logout = async (req, res, next) => {
  try {
    if (!req.cookies || Object.keys(req.cookies).length === 0) {
      return res.status(200).json({
        success: true,
        message: "No cookies found. You are already logged out.",
      });
    }

    res.clearCookie('access_token');

    return res.status(200).json({
      success: true,
      message: "Successfully logged out.",
    });
  } catch (err) {
    console.log(err);
    next(err);
  }
};
