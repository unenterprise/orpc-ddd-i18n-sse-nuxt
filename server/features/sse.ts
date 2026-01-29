import { pub } from "../orpc"
import z from "zod"
import { publisher, send } from "../publisher"

export default {
    subscribe: pub
        .handler(async function* ({ signal, lastEventId }) {
            const channel = `user:get-id-from-jwt-token` // I'll add JWT to this repo in a few days

            const iterator = publisher.subscribe(channel, { signal, lastEventId })
            for await (const payload of iterator) {
                yield payload
            }
        }),
    send: pub
        .input(z.object({ userId: z.string(), message: z.any() }))
        .handler(async ({ input }) => {
            const channel = `user:${input.userId}`
            await send(channel, input.message)
            return { ok: true }
        }),
}