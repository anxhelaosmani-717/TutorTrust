import { Router } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { pool } from "../../db";
import { JWT_SECRET, requireAuth, Role } from "../../middleware/auth";

const router = Router();
const SELF_SIGNUP_ROLES: Role[] = ["student", "tutor"];

function issueToken(id: number, role: Role) {
  return jwt.sign({ id, role }, JWT_SECRET, { expiresIn: "8h" });
}

router.post("/register", async (req, res) => {
  const { email, password, fullName, role = "student" } = req.body ?? {};

  if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
    return res.status(400).json({ error: "Enter a valid e-mail" });
  }
  if (!password || password.length < 8) {
    return res.status(400).json({ error: "Password needs at least 8 characters" });
  }
  if (!fullName?.trim()) {
    return res.status(400).json({ error: "Name is required" });
  }
  if (!SELF_SIGNUP_ROLES.includes(role)) {
    return res.status(400).json({ error: "Pick student or tutor" });
  }

  const hash = await bcrypt.hash(password, 10);

  try {
    const { rows } = await pool.query(
      `INSERT INTO users (email, password_hash, full_name, role)
       VALUES ($1, $2, $3, $4)
       RETURNING id, email, full_name, role`,
      [email.toLowerCase(), hash, fullName.trim(), role]
    );
    const user = rows[0];
    res.status(201).json({ token: issueToken(user.id, user.role), user });
  } catch (err: any) {
    if (err.code === "23505") return res.status(409).json({ error: "This e-mail is already registered" });
    throw err;
  }
});

router.post("/login", async (req, res) => {
  const { email, password } = req.body ?? {};
  const { rows } = await pool.query(
    "SELECT id, email, full_name, role, password_hash FROM users WHERE email = $1",
    [String(email ?? "").toLowerCase()]
  );
  const found = rows[0];

  if (!found || !(await bcrypt.compare(password ?? "", found.password_hash))) {
    return res.status(401).json({ error: "Wrong e-mail or password" });
  }

  const { password_hash, ...user } = found;
  res.json({ token: issueToken(user.id, user.role), user });
});

router.get("/me", requireAuth, async (req, res) => {
  const { rows } = await pool.query(
    "SELECT id, email, full_name, role, created_at FROM users WHERE id = $1",
    [req.user!.id]
  );
  if (!rows[0]) return res.status(404).json({ error: "User not found" });
  res.json(rows[0]);
});

export default router;
