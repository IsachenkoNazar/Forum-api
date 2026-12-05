import z from "zod"


export const userSchema = z.object({
    email: z.string().trim().toLowerCase().pipe(z.email().max(25)),
    password: z.string().min(8).max(36)
})


export type userType = z.infer<typeof userSchema>