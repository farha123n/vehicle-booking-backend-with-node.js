import { Request, Response } from "express";
import { bookingService } from "./bookingService.js";


const createBookingController = async (req: Request, res: Response) => {
  try {
    const { customer_id, vehicle_id, rent_start_date, rent_end_date } = req.body;

    if (!customer_id || !vehicle_id || !rent_start_date || !rent_end_date) {
      return res.status(400).json({ success: false, message: "Missing required fields" });
    }

    const booking = await bookingService.createBooking({
      customer_id,
      vehicle_id,
      rent_start_date,
      rent_end_date,
    });

    res.status(201).json({
      success: true,
      message: "Booking created successfully",
      data: booking,
    });
  } catch (err: any) {
    if (err.message.includes("not available")) {
      return res.status(400).json({ success: false, message: err.message });
    }
    if (err.message.includes("not found")) {
      return res.status(404).json({ success: false, message: err.message });
    }
    res.status(500).json({ success: false, message: err.message });
  }
};
const getBookingsController = async (req: Request, res: Response) => {
  try {
    // Assume authMiddleware attaches user info to req.user
    const userId = req.user!.id;
    const role = req.user!.role;

    const bookings = await bookingService.getBookingsService(userId, role);

    res.status(200).json({
      success: true,
      message: "Bookings fetched successfully",
      data: bookings,
    });
  } catch (err: any) {
    res.status(500).json({ success: false, message: err.message });
  }
};
const updateBookingStatusController = async (req: Request, res: Response) => {
  try {
    const bookingId = req.params!.bookingId;
    const userId = req.user!.id;
    const role = req.user!.role;

    const result = await bookingService.updateBookingStatusService(
      bookingId!,
      userId,
      role
    );

    res.status(200).json({
      success: true,
      message: "Booking updated successfully",
      data: result,
    });
  } catch (err: any) {
    res.status(400).json({
      success: false,
      message: err.message,
    });
  }
};
export const bookingController = {
  createBookingController,getBookingsController,updateBookingStatusController
};