// routes/features.route.js
import express from "express";
import {
  fakeCall,
  getTutorials,
  sendAlert,
  sendMail,
  getNews,
} from "../controllers/features.controller.js";
import { verifyToken } from "../utils/verifyUser.js";

const router = express.Router();

router.post("/send-alert", verifyToken, sendAlert);
router.post("/send-mail", verifyToken, sendMail);
router.post("/fake-call", verifyToken, fakeCall);
router.get("/get-news", verifyToken, getNews);
router.get("/defense-tutorials", verifyToken, getTutorials);

router.get("/test", (req, res) => {
  res.send("Feature route is working!");
});

export default router;
