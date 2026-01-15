import "dotenv/config"
import express, { type Request, type Response } from "express"
import cors from "cors"
import AuthRoutes from "@routes/auth"
const port = process.env.PORT||3333
const app = express()
app.use(cors())
app.use(express.urlencoded({extended:true}))
app.use(express.json())
app.use('/api/v1/auth', AuthRoutes)
app.get('/', async(req:Request, res:Response)=>{
    res.status(200).json({
        message:'Welcome To API POS'
    })
})
app.listen(port,()=>{
    console.log(`Server running on http://localhost:${port}`);
})