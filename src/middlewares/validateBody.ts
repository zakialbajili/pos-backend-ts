import { z } from 'zod'
import { Request, Response, NextFunction } from 'express'
import { formatZodErrors } from '@helpers/validationPayload'

export function validateBody<T extends z.ZodTypeAny>(schema: T){
    return (req:Request, res:Response, next:NextFunction) => {
        // Wajib JSON
        const ct = req.headers['content-type'] || ''
        if (!ct.toLowerCase().includes('application/json')) {
            return res.status(415).json({ 
                    success: false,
                    message: 'Unsupported Media Type: use application/json' 
                })
        }

        // Parse body aman
        // let raw: unknown
        const raw = req.body
        if(!raw && typeof raw !== 'object'){
            return res.status(400).json({
                success: false,
                message: 'Invalid JSON payload' })
        }

        // Validasi Zod (tanpa throw)
        const parsed = schema.safeParse(raw)
        if (!parsed.success) {
            return res.status(422).json({
                    success: false,
                    message: 'Validation Failed!', errors: formatZodErrors(parsed.error) 
                })
        }

        // simpan hasil validasi untuk controller
        req.validatedBody = parsed.data
        next()
    }
}