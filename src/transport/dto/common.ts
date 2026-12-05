import z from "zod";

export const idParamsSchema = z.object({
    id: z.coerce.number().positive()
})


export interface validationIssue{
    path: string,
    message: string
}


interface ErrorResponse{
    message: string
}


export interface ValidationErrorResponse extends ErrorResponse{
    errors: validationIssue[]
}