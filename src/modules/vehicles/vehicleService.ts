import { Request, Response } from "express";
import { pool } from "../../config/db.js";



export const createVehicle=async(data:{
    vehicle_name:string,
    type:string,
    registration_number:string,
    daily_rent_price:string,
   availability_status:string

})=>{
    const { vehicle_name,type,registration_number,daily_rent_price, availability_status}=data
      const result = await pool.query(
        `INSERT INTO vehicles (vehicle_name, type,  registration_number, daily_rent_price, availability_status)
         VALUES ($1, $2, $3, $4, $5)
         RETURNING vehicle_name, type, registration_number, daily_rent_price, availability_status`,
        [vehicle_name,type,registration_number, daily_rent_price, availability_status]
      );
      console.log(result)
      return result.rows[0]

}
 export const getVehicles=async()=>{
    const result=await pool.query(`SELECT * FROM vehicles`);
    return result;
}
export const getVehiclesById=async(id:string)=>{
     const result=await pool.query(`SELECT * FROM vehicles WHERE id=$1`,[id]);
     return result
}
export const updateVehicle=async(id:string,data:{
    vehicle_name:string,
    type:string,
    registration_number:string,
    daily_rent_price:string,
   availability_status:string

})=>{
    const { vehicle_name,type,registration_number,daily_rent_price, availability_status}=data
     const result = await pool.query(
    `UPDATE vehicles 
     SET vehicle_name = $1, type = $2, registration_number = $3,daily_rent_price=$4,availability_status=$5
     WHERE id = $6
     RETURNING  id, vehicle_name,type,registration_number,daily_rent_price, availability_status`,
    [ vehicle_name,type,registration_number,daily_rent_price, availability_status,id]
  );

  if (result.rowCount === 0) {
    throw new Error("User not found");
  }

  return result.rows[0];
}

export  const deleteVehicleService = async (vehicleId: string) => {
  // Check if the vehicle has active bookings
  const bookingCheck = await pool.query(
    `SELECT * FROM bookings WHERE vehicle_id = $1 AND status = 'active'`,
    [vehicleId]
  );

  if (bookingCheck.rows.length > 0) {
    throw new Error("Cannot delete vehicle with active bookings");
  }

  // Delete the vehicle
  const result = await pool.query(
    `DELETE FROM vehicles WHERE id = $1 RETURNING id, vehicle_name`,
    [vehicleId]
  );

  if (result.rowCount === 0) {
    throw new Error("Vehicle not found");
  }

  return result.rows[0];
};
