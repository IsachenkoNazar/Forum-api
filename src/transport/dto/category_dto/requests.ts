import z from "zod"

export const categorySchema = z.object({
    title: z.string().trim()
})

export type categoryType = z.infer<typeof categorySchema>