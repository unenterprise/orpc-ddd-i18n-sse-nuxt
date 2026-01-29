import { createRouterClient } from "@orpc/server"
import features from "../../server/features"

export default defineNuxtPlugin((nuxt) => {
    const event = useRequestEvent()

    const client = createRouterClient(features, {
        context: {
        }
    })

    return {
        provide: {
            client
        }
    }
})