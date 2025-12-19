import { userController } from "./userController";
import express from "express";
const router = express.Router();
router.post("/signin", userController.loginUserController);

router.post("/signup", userController.createUser);
export const userAuth=router