import express, { Request, Response } from "express";
import config from "./config/index.js";
import { initDb } from "./config/db.js";
import  {userRout}  from "./modules/users/userRoutes";
import { vehicleRout } from "./modules/vehicles/vehicleRoute";
import { bookingRout } from "./modules/Booking/bookingRoutes";
import { userAuth } from "./modules/users/useAuth.js";



const app = express();

// ---------------- MIDDLEWARE ----------------
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ---------------- DATABASE ----------------
initDb();

// ---------------- HEALTH CHECK ----------------
app.get("/", (req: Request, res: Response) => {
  res.send("API is running ");
});

// ---------------- ROUTES ----------------
app.use("/api/v1/users", userRout);
app.use("/api/v1/vehicles", vehicleRout);
app.use("/api/v1/bookings",bookingRout );
app.use("/api/v1/auth",userAuth)


