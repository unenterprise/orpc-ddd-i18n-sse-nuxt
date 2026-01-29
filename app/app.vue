<script setup lang="ts">
const client = useClient()
const { emit, on, off } = useEventBus()
const result = ref()
const sse = ref()

function handler(payload: any) {
  sse.value = payload
}

onMounted(async () => {
  const subscription = await client.sse.subscribe()

  // in any page
  on("test", handler)

  // in app
  for await (const e of subscription) {
    const { message: { event, payload } } = e
    emit(event, payload)
  }
})

// don't forget this
onUnmounted(
  off("test", handler)
)

async function send() {
  result.value = await client.user.hello()
}

const { localeCodes, setLocale } = useI18n()

</script>
<template>
  <p>
    <select @change="l => setLocale(l.target?.value)">
      <option v-for="code in localeCodes" :value="code">{{ code }}</option>
    </select>
  </p>
  <p>{{ $t("result") }}: {{ result }}</p>
  <p>SSE: {{ sse }}</p>
  <button @click="send">{{ $t("click.me") }}</button>
</template>
