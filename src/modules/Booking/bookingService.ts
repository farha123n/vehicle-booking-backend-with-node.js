import { pool } from "../../config/db.js";

const createBooking = async (data: {
  customer_id: string;
  vehicle_id: string;
  rent_start_date: Date; // or string if using ISO dates
  rent_end_date: Date;
}) => {
  let {  customer_id, vehicle_id, rent_start_date, rent_end_date } = data;

  // 1. Check vehicle availability
  const vehicleStatus = await pool.query(
    `SELECT availability_status, daily_rent_price FROM vehicles WHERE id=$1`,
    [vehicle_id]
  );
 const dailyPrice = vehicleStatus.rows[0].daily_rent_price;
  const MS_PER_DAY = 1000 * 60 * 60 * 24;
  const diffInMs =
    rent_end_date.getTime() - rent_start_date.getTime();
  const totalDays = Math.ceil(diffInMs / MS_PER_DAY);

  
  const total_price = dailyPrice * totalDays;
  console.log(total_price)
  if (vehicleStatus.rows.length === 0) {
    throw new Error("Vehicle not found");
  }

  if (vehicleStatus.rows[0].availability_status !== "available") {
    throw new Error("Vehicle is not available for booking");
  }

  // 2. Calculate total price
 
  const CHECK1=rent_end_date>rent_start_date
  if(!CHECK1){
    return
  }
 
  // 3. Update vehicle availability
  await pool.query(
    `UPDATE vehicles SET availability_status='booked' WHERE id=$1`,
    [vehicle_id]
  );

  // 4. Insert booking into rentals
  const result = await pool.query(
    `INSERT INTO rentals (customer_id, vehicle_id, rent_start_date, rent_end_date, total_price, status)
     VALUES ($1, $2, $3, $4, $5, 'active')
     RETURNING vehicle_id, rent_start_date, rent_end_date, total_price, status`,
    [ customer_id, vehicle_id, rent_start_date, rent_end_date, total_price]
  );

  return result.rows[0];
};
const getBookingsService = async (userId: string, role: string) => {
  let result;

  if (role === "admin") {
    // Admin sees all bookings
    result = await pool.query(`SELECT * FROM rentals ORDER BY rent_start_date DESC`);
  } else {
    // Customer sees only their own bookings
    result = await pool.query(
      `SELECT * FROM rentals WHERE users_id=$1 ORDER BY rent_start_date DESC`,
      [userId]
    );
  }

  return result.rows;
};

const updateBookingStatusService = async (
  bookingId: string,
  userId: string,
  role: string
) => {
  // Get booking
  const bookingRes = await pool.query(
    `SELECT * FROM rentals WHERE id=$1`,
    [bookingId]
  );

  if (bookingRes.rows.length === 0) {
    throw new Error("Booking not found");
  }

  const booking = bookingRes.rows[0];

  // ---------------- CUSTOMER LOGIC ----------------
  if (role === "customer") {
    // Only own booking
    if (booking.users_id !== userId) {
      throw new Error("Unauthorized");
    }

    const now = Date.now();
    if (now >= booking.rent_start_date) {
      throw new Error("Cannot cancel after rental start");
    }

    const result = await pool.query(
      `UPDATE rentals
       SET status='cancelled'
       WHERE id=$1
       RETURNING *`,
      [bookingId]
    );

    return result.rows[0];
  }

  // ---------------- ADMIN LOGIC ----------------
  if (role === "admin") {
    await pool.query(
      `UPDATE rentals
       SET status='returned'
       WHERE id=$1`,
      [bookingId]
    );

    // Make vehicle available again
    await pool.query(
      `UPDATE vehicles
       SET availability_status='available'
       WHERE id=$1`,
      [booking.vehicle_id]
    );

    return { message: "Vehicle marked as returned" };
  }

  throw new Error("Invalid role");
};
export const bookingService = {
  createBooking,getBookingsService,updateBookingStatusService
};