import express from "express";
import { db } from "../db.js";
import { auth } from "../middleware/auth.js";

const router = express.Router();

router.get("/", auth, async (req, res) => {
  const [rows] = await db.query(
    "SELECT student_id, first_name, last_name FROM students"
  );
  res.json(rows);
});

export default router;

