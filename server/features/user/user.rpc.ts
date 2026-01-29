import { pub } from "~~/server/orpc"
import { send } from "../../publisher"

export default {
    hello: pub
        .handler(() => {

            send("user:get-id-from-jwt-token", { event: "test", payload: Date.now() })

            return { time: Date.now() }
        })

}