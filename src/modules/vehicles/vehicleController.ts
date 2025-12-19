import { Request, Response } from "express";

    import { createVehicle,deleteVehicleService,getVehicles,getVehiclesById,updateVehicle } from "./vehicleService.js";

// ---------------- CREATE VEHICLE ----------------
export const createVehicleController = async (req: Request, res: Response) => {
  try {
    const vehicle = await createVehicle(req.body);
    res.status(201).json({ success: true, data: vehicle });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
    console.log(error.message)
  }
};

// ---------------- GET ALL VEHICLES ----------------
export const getVehiclesController = async (req: Request, res: Response) => {
  try {
    const result = await getVehicles();
    res.status(200).json({ success: true, data: result.rows });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// ---------------- GET VEHICLE BY ID ----------------
export const getVehicleByIdController = async (req: Request, res: Response) => {
  try {
    const  id  = req.params.vehicleId;
    const result = await getVehiclesById(id!);

    if (result.rows.length === 0) {
      return res.status(404).json({ success: false, message: "Vehicle not found" });
    }

    res.status(200).json({ success: true, data: result.rows[0] });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// ---------------- UPDATE VEHICLE ----------------
export const updateVehicleController = async (req: Request, res: Response) => {
  try {
    const  id  = req.params.vehicleId;
    console.log(id)
    const vehicle = await updateVehicle(id!, req.body);
    res.status(200).json({ success: true, data: vehicle });
  } catch (error: any) {
    if (error.message === "User not found") {
      return res.status(404).json({ success: false, message: error.message });
    }
    res.status(500).json({ success: false, message: error.message });
  }
};

export const deleteVehicleController = async (req: Request, res: Response) => {
  const vehicleId = req.params.vehicleId;

  try {
    const deletedVehicle = await deleteVehicleService(vehicleId!);
    res.status(200).json({
      success: true,
      message: "Vehicle deleted successfully",
      data: deletedVehicle,
    });
  } catch (err: any) {
    if (err.message === "Cannot delete vehicle with active bookings") {
      return res.status(400).json({ success: false, message: err.message });
    }
    if (err.message === "Vehicle not found") {
      return res.status(404).json({ success: false, message: err.message });
    }
    res.status(500).json({ success: false, message: err.message });
  }
};
