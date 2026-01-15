// import { Prisma } from "../../../prisma/generated/prisma/client"
// export type UserResponseWithoutPassword = Prisma.UserGetPayload<{
//     select: {
//         id: true
//         firstName: true
//         lastName: true
//         username: true
//         email: true
//     }
// }>
export type UserResponseWithoutPassword = {
    id: number,
    firstName: string,
    lastName: string,
    username: string,
    email: string
}