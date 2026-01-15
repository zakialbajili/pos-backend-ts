// export type RegistUserPayload = {
//     username:string;
//     email:string;
//     password:string;
//     firstName:string;
//     lastName:string;
// }
import z from "zod";
import { registerSchema } from "@validators/auth.validators";

export type RegisterRequest = z.infer<typeof registerSchema>