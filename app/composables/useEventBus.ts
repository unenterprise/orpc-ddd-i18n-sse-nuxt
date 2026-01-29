type Handler<T = any> = (payload: T) => void

const listeners = new Map<string, Set<Handler>>()

export function useEventBus() {
    function on<T = any>(event: string, handler: Handler<T>) {
        if (!listeners.has(event)) {
            listeners.set(event, new Set())
        }
        listeners.get(event)!.add(handler)
    }

    function off<T = any>(event: string, handler: Handler<T>) {
        listeners.get(event)?.delete(handler)
    }

    function emit<T = any>(event: string, payload: T) {
        listeners.get(event)?.forEach(handler => handler(payload))
    }

    return { on, off, emit }
}