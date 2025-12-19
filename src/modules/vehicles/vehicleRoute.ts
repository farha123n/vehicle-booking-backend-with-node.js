import express from "express";
import {
 
  getVehiclesController,
  getVehicleByIdController,
  updateVehicleController,
  createVehicleController,
  deleteVehicleController,
} from "./vehicleController.js"; // adjust path if needed
import auth from "../middleWare/authMiddleware.js";
import { deleteVehicleService } from "./vehicleService.js";

const router = express.Router();

// ---------------- VEHICLE ROUTES ----------------

// Create a new vehicle
router.post("/",auth("admin"), createVehicleController);

// Get all vehicles
router.get("/", getVehiclesController);

// Get a vehicle by ID
router.get("/:vehicleId", getVehicleByIdController);
router.delete(
  "/:vehicleId",
auth("Admin"),deleteVehicleController
);
// Update a vehicle by ID
router.put("/:vehicleId",auth("admin") ,updateVehicleController);

export const vehicleRout=router