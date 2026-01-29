import { createORPCClient } from "@orpc/client"
import { RPCLink } from "@orpc/client/fetch"
import type { RouterClient } from "@orpc/server"
import type features from "../../server/features"
import { BatchLinkPlugin } from "@orpc/client/plugins"

export default defineNuxtPlugin(() => {
    const link = new RPCLink({
        url: `${window.location.origin}/rpc`,
        plugins: [
            new BatchLinkPlugin({
                groups: [
                    {
                        condition: options => true,
                        context: {} // Context used for the rest of the request lifecycle
                    }
                ],
                exclude: ({ path }) => {
                    return ['sse/subscribe'].includes(path.join('/'))
                }
            }),
        ]
    })

    const client: RouterClient<typeof features> = createORPCClient(link)

    return {
        provide: {
            client,
        },
    }
})