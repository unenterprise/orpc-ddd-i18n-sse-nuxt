import z from "zod"
import { BaseSchema } from "../base.schema"

export const UserSchema = z.object({
    ...BaseSchema,

    name: z.string(),
})

export type User = z.infer<typeof UserSchema>
