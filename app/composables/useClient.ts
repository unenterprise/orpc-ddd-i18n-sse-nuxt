export default function useClient() {
    const { $client } = useNuxtApp()
    return $client
}