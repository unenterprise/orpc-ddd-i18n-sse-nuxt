import { RPCHandler } from '@orpc/server/fetch'
import { onError } from '@orpc/server'
import features from '../../features'
import { BatchHandlerPlugin } from '@orpc/server/plugins'

const handler = new RPCHandler(features, {
    interceptors: [
        onError((error) => {
            console.error(error)
        }),
    ],
    plugins: [
        new BatchHandlerPlugin()
    ]
})

export default defineEventHandler(async (event) => {
    const request = toWebRequest(event)

    const { response } = await handler.handle(request, {
        prefix: '/rpc',
        context: {
            event
        },
    })

    if (response)
        return response

    setResponseStatus(event, 404, 'Not Found')
    return 'Not found'
})