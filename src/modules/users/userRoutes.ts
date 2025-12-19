import express from "express";
import { userController } from "./userController.js"; // adjust path if needed
import auth from "../middleWare/authMiddleware.js";

const router = express.Router();

// ---------------- USER ROUTES ----------------

// Login
//

// Get all users
router.get("/",auth("admin"), userController.getUser);



// Get a user by ID
router.get("/:id", userController.getUserById);

// Update a user by ID
router.put("/:userId",auth("admin"), userController.updateUser);
router.delete(
  "/:userId",
  auth('admin'),
  
  userController.deleteUserController
);
export  const userRout=router