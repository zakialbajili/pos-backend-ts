import { z } from 'zod'

// Skema registrasi dengan pesan error custom (Bahasa Indonesia)
export const registerSchema = z.object({
    firstName: z
        .string()
        .trim()
        .min(1, 'First Name must Filled')
        .max(100, 'First Name max 100 character'),

    lastName: z
        .string()
        .trim()
        .min(1, 'Last Name must Filled')
        .max(100, 'Last Name max 100 character'),

    username: z
        .string()
        .trim()
        .min(3, 'Username minimal 3 character')
        .max(32, 'Username max 32 character')
        .regex(/^[a-z0-9_]+$/i, 'Username hanya boleh mengandung huruf, angka, dan underscore'),

    email: z
        .string()
        .trim()
        .toLowerCase()
        .email('Format email not match with template'),

    password: z
        .string()
        .min(6, 'Password min 6 character')
        .max(128, 'Password max 128 character'),
})