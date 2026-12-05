import z from "zod";


const postSchema = ({
    title: z.string().trim().toLowerCase(),
    description: z.string().trim().toLowerCase()
})


export type postType = z.infer<typeof postSchema>