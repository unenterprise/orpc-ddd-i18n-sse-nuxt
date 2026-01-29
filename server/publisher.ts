import { MemoryPublisher } from '@orpc/experimental-publisher/memory'

export const publisher =
    new MemoryPublisher<Record<string, { message: { event: string, payload: any } }>>({
        resumeRetentionSeconds: 120,
    })

export const send = async (channel: string, message: any) => {
    await publisher.publish(channel, { message })
}