import { Router } from "express";
import { RegisterUser } from "@controllers/auth/AuthController";
import { validateBody } from "@middlewares/validateBody";
import { registerSchema } from "@validators/auth.validators";
const AuthRoutes = Router()
AuthRoutes.post('/register', validateBody(registerSchema), RegisterUser)
export default AuthRoutes