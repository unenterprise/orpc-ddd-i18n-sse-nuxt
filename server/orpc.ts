import { ORPCError, os } from "@orpc/server"
import { H3Event, EventHandlerRequest } from "h3"

export const pub = os
    .$context<{
        event?: H3Event<EventHandlerRequest>
    }>()