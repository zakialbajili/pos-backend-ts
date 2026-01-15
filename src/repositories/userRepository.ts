import { RegisterRequest } from "@shared-types/auth/auth"
import { prisma } from "@helpers/db"
import type { UserResponseWithoutPassword } from "@shared-types/user/user"
class UserRepository{
    async create(payload:RegisterRequest):Promise<UserResponseWithoutPassword>{
        try {
            const result = await prisma.$transaction(async(tx)=>{
                const createUser = await tx.user.create({
                    data:payload,
                    select:{
                        id:true,
                        firstName: true,
                        lastName: true,
                        username: true,
                        email: true
                    }
                })
                return createUser
            })
            return result
        } catch (error) {
            
            throw error
        }
    }
}
export default new UserRepository()