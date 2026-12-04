import pool from "../config/database";
import bcrypt from "bcrypt";
import { RegisterInput, LoginInput } from "../validations/auth.validations";

const SALT_ROUNDS = 12;

export const registerUser = async (data: RegisterInput) => {
  const { name, email, password } = data;

  const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);

  try {
    const result = await pool.query(
      `INSERT INTO users (name, email, password_hash)
       VALUES ($1, $2, $3)
       RETURNING id, name, email, created_at`,
      [name, email, passwordHash],
    );

    return result.rows[0];
  } catch (error: any) {
    // PostgreSQL unique constraint violation
    if (error.code === "23505") {
      throw new Error("EMAIL_ALREADY_EXISTS");
    }

    throw error;
  }
};

export const loginUser = async (data: LoginInput) => {
  const { email, password } = data;

  const result = await pool.query(
    `SELECT id, name, email, password_hash, is_active
     FROM users
     WHERE LOWER(email) = $1`,
    [email],
  );

  const user = result.rows[0];

  if (!user || !user.is_active) {
    throw new Error("INVALID_CREDENTIALS");
  }

  const isPasswordValid = await bcrypt.compare(password, user.password_hash);

  if (!isPasswordValid) {
    throw new Error("INVALID_CREDENTIALS");
  }

  const { password_hash, is_active, ...safeUser } = user;

  return safeUser;
};

export const getUserById = async (userId: string) => {
  const result = await pool.query(
    `SELECT id, name, email, created_at
     FROM users
     WHERE id = $1 AND is_active = TRUE`,
    [userId],
  );

  return result.rows[0] || null;
};
