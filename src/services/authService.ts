// import type { Request } from "express";
import { RegisterRequest } from "@shared-types/auth/auth";
import bcrypt from "bcrypt"
import userRepository from "@repositories/userRepository";
import type { UserResponseWithoutPassword } from "@shared-types/user/user";
class AuthServices {
    async createUser(payload: RegisterRequest): Promise<UserResponseWithoutPassword | undefined> {
        try {
            const hashPassword = bcrypt.hashSync(payload.password, 10)
            payload.password = hashPassword
            const result = await userRepository.create(payload)
            return result
        } catch (error) {
            throw error
            // harus bikin type Error
        }
    }
}
export default new AuthServices()