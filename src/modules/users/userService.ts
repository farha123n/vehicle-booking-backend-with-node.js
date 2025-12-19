import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { pool } from "../../config/db.js";
import config from "../../config/index.js";


const JWT_SECRET: string = config.secret || "";

// ------------------ CREATE USER (REGISTER) ------------------
 const createUser = async (data: {
  name: string;
  email: string;
  password: string;
  phone: string;
  role: string;
}) => {
  const { name, email, password, phone, role } = data;

  // Check existing email
  const existing = await pool.query("SELECT id FROM users WHERE email = $1", [
    email.toLowerCase(),
  ]);

  if (existing.rowCount !== 0) {
    throw new Error("Email is already registered");
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const result = await pool.query(
    `INSERT INTO users (name, email, password, phone, role)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING id, name, email, phone, role`,
    [name, email.toLowerCase(), hashedPassword, phone, role]
  );

  return result.rows[0];
};

// ------------------ LOGIN USER ------------------
 const loginUserService = async (email: string, password: string) => {
  const userRes = await pool.query("SELECT * FROM users WHERE email = $1", [
    email.toLowerCase(),
  ]);

  if (userRes.rowCount === 0) {
    throw new Error("Invalid email or password");
  }

  const user = userRes.rows[0];

  const match = await bcrypt.compare(password, user.password);
  if (!match) {
    throw new Error("Invalid email or password");
  }

  const token = jwt.sign(
    { id: user.id, role: user.role },
    JWT_SECRET,
    { expiresIn: "7d" }
  );

  delete user.password;

  return { token, user };
};

// ------------------ GET ALL USERS ------------------
 const getAllUsersService = async () => {
  const result = await pool.query(
    "SELECT id, name, email, phone, role FROM users"
  );
  return result.rows;
};

// ------------------ GET USER BY ID ------------------
 const getUserByIdService = async (id: string) => {
  const result = await pool.query(
    "SELECT id, name, email, phone, role FROM users WHERE id = $1",
    [id]
  );

  if (result.rowCount === 0) {
    throw new Error("User not found");
  }

  return result.rows[0];
};

// ------------------ UPDATE USER ------------------
 const updateUserService = async (id: string, data: {
  name: string;
  phone: string;
  role: string;
}) => {
  const { name, phone, role } = data;

  const result = await pool.query(
    `UPDATE users 
     SET name = $1, phone = $2, role = $3
     WHERE id = $4
     RETURNING id, name, email, phone, role`,
    [name, phone, role, id]
  );

  if (result.rowCount === 0) {
    throw new Error("User not found");
  }

  return result.rows[0];
};

const deleteUserService = async (userId: string) => {
  // Check if the user has active bookings
  const bookingCheck = await pool.query(
    `SELECT * FROM bookings WHERE user_id = $1 AND status = 'active'`,
    [userId]
  );

  if (bookingCheck.rows.length > 0) {
    throw new Error("Cannot delete user with active bookings");
  }

  // Delete the user
  const result = await pool.query(
    `DELETE FROM users WHERE id = $1 RETURNING id, name, email`,
    [userId]
  );

  if (result.rowCount === 0) {
    throw new Error("User not found");
  }

  return result.rows[0];
};
export const userService={
    createUser,getAllUsersService,getUserByIdService ,updateUserService,loginUserService,deleteUserService 
}
