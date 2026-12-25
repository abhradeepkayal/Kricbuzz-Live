import { z } from "zod";

const passwordSchema = z
    .string()
    .min(9, "Password must contain more than 8 characters")
    .max(128, "Password cannot exceed 128 characters")
    .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
    .regex(/[a-z]/, "Password must contain at least one lowercase letter")
    .regex(/[0-9]/, "Password must contain at least one number")
    .regex(/[^A-Za-z0-9]/, "Password must contain at least one special character");

export const registerSchema = z.object({
    name: z.string().trim().min(2).max(50),
    email: z.string().trim().email().toLowerCase(),
    password: passwordSchema
});

export const loginSchema = z.object({
    email: z.string().trim().email().toLowerCase(),
    password: passwordSchema
});