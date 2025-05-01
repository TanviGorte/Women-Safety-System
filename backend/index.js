import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from 'dotenv';
import cookieParser from 'cookie-parser';
import authRoutes from './routes/auth.route.js';
import contactRoutes from './routes/emergencyContacts.route.js';
import featureRoutes from './routes/features.route.js';
import complaintRoutes from './routes/complaint.route.js';

dotenv.config()

mongoose.connect("mongodb://127.0.0.1:27017/")
.then(()=>console.log("mongoDB connected"))
.catch((err)=>console.log(err))

const app = express();

app.listen(3000, ()=>{
    console.log("server connected at port 3000");
});


const allowedOrigins = [
    'http://localhost:5173',
    'https://women-safety-platform.vercel.app'
  ];
  
  const corsOptions = {
    origin: function (origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error('Not allowed by CORS'));
      }
    },
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    credentials: true,
  };
  
  app.use(cors(corsOptions));
   // ✅ Only this is needed

// app.options('*', cors(corsOptions));  ❌ REMOVE THIS

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cookieParser());

app.get('/', (req, res) => {
    res.send('hello world');
    console.log("hii");
});

app.use("/api/auth", authRoutes);
app.use("/api/contact", contactRoutes);
app.use("/api/feature", featureRoutes);
app.use("/api/complaint", complaintRoutes);

app.use((err, req, res, next) => {
    const statusCode = err.StatusCode || 500;
    const message = err.message || 'Internal Server error';
    res.status(statusCode).json({
        success: false,
        statusCode,
        message
    })
});
