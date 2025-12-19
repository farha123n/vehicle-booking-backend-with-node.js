import { Request, Response } from "express";
import { userService } from "./userService.js";


 const loginUserController = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;
    const { user, token } = await userService.loginUserService(email, password);

    res.json({
      message: "Login successful",
      user,   // password is already deleted in service
      token
    });
  } catch (err: any) {
    res.status(401).json({ message: err.message });
  }
};
const getUser=async(req:Request,res:Response)=>{
    try{
        const users=await userService.getAllUsersService()
        res.status(200).json({
            success:true,
            message:"user fetch correctly",
            data:users
        })
    }
    catch(err:any){
        res.status(500).json({success:false,message:err.message})
    }
}
const createUser=async(req:Request,res:Response)=>{
    const { name, email, password, phone, role }=req.body
  const  data={
        name:name,email:email,password:password,phone:phone,role:role
    }
 try{
    const user=await userService.createUser(data)
    res.status(201).json({success:true,message:'user created successfully',data:user})
 }
 catch(err :any){
    res.status(500).json({success:false,message:err.message})
 }
}
const getUserById=async(req:Request,res:Response)=>{
    const id=req.params.userId
    const strId=id?.toString()
    try{
        const user=await userService.getUserByIdService(strId!)
        res.status(200).json({success:true,message:"user fetched successfully",data:user})
    }
    catch(err:any){
        res.status(500).json({success:false,message:err.message})
    }

}
const updateUser=async(req:Request,res:Response)=>{
    const id=req.params.userId
    const{name,phone,role}=req.body
  const  data={name:name,phone:phone,role:role}
    try{
        const updateUser=await userService.updateUserService(id!,data)
        res.status(200).json({
  success: true,
  message: "User updated successfully",
  data: updateUser
});
    }
    catch(err:any){
        res.status(500).json({message:err.message})
    }
}
const deleteUserController = async (req: Request, res: Response) => {
  const userId = req.params.userId;

  try {
    const deletedUser = await userService.deleteUserService(userId!);
    res.status(200).json({
      success: true,
      message: "User deleted successfully",
      data: deletedUser,
    });
  } catch (err: any) {
    if (err.message === "Cannot delete user with active bookings") {
      return res.status(400).json({ success: false, message: err.message });
    }
    if (err.message === "User not found") {
      return res.status(404).json({ success: false, message: err.message });
    }
    res.status(500).json({ success: false, message: err.message });
  }
};
export const userController = {
  loginUserController,
  getUser,
  createUser,
  getUserById,
  updateUser,deleteUserController
};