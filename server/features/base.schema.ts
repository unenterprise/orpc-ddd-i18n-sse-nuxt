import z from "zod"

export const BaseSchema = {
    _id: z.uuid(),
    createdAt: z.number(),
    updatedAt: z.number().optional()
}

export type Base = z.infer<typeof BaseSchema>