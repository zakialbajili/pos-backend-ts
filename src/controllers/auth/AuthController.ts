import type { Request, Response } from "express"
import authService from "@services/authService"
import { RegisterRequest } from "@shared-types/auth/auth"
export const RegisterUser = async(req:Request, res:Response)=>{
    try {
        const payload = req.validatedBody as RegisterRequest
        const data = await authService.createUser(payload)
        res.status(200).json({
            "success":true,
            "message":"Data berhasil diperbarui!",
            "data":data
        })
    } catch (error) {
        res.status(500).json({
            "success":false,
            "message":"Terjadi Kesalahan Pada Server",
            error
        })
    }
}