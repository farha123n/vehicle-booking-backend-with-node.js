import express from "express";
import auth from "../middleWare/authMiddleware.js";
import { bookingController } from "./bookingController.js";



const router = express.Router();

router.get("/", auth("admin", "customer"), bookingController.getBookingsController);
router.post("/", auth("admin"), bookingController.createBookingController);
router.put(
  "/:bookingId",
  auth("admin", "customer"),
  bookingController.updateBookingStatusController
);

export const bookingRout=router