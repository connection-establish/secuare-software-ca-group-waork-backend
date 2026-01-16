import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import authRoutes from "./routes/auth.js";
import studentRoutes from "./routes/students.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/students", studentRoutes);

app.listen(process.env.PORT || 3000, () => {
  console.log("Backend running on port 3000");
});
import courseRoutes from "./routes/courses.js";
app.use("/api/courses", courseRoutes);
