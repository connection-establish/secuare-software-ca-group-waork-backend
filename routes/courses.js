// routes/courses.js
import express from "express";
import { db } from "../db.js";
import { auth } from "../middleware/auth.js";

const router = express.Router();

router.get("/", auth, async (req, res) => {
  const [rows] = await db.query(
    "SELECT course_id, course_name, course_code, credits FROM courses"
  );
  res.json(rows);
});

export default router;
