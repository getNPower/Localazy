<script setup lang="ts">
import { createError } from 'h3'

type TaskStatus = 'todo' | 'in-progress' | 'done'
type Task = { id: number; title: string; status: TaskStatus }

const route = useRoute()
const router = useRouter()

const id = Number(route.params.id)
if (Number.isNaN(id)) router.replace('/404')

const { data, pending, error, refresh } = useAsyncData<Task>(
  `task-${id}`,
  () => $fetch(`/api/tasks/${id}`),
)

watchEffect(() => {
  if (error.value) {
    throw createError({ statusCode: 404 })
  }
})


const title = ref('')
const saving = ref(false)
const saveError = ref(false)

watchEffect(() => {
  if (data.value) title.value = data.value.title
})

async function save() {
  if (!data.value) return
  saving.value = true
  saveError.value = false

  try {
    await $fetch(`/api/tasks/${id}`, {
      method: 'PUT',
      body: { title: title.value, status: data.value.status },
    })
    await refresh()
  } catch {
    saveError.value = true
  } finally {
    saving.value = false
  }
}
</script>

<template>
  <div class="min-h-screen bg-gray-50 p-6">
    <div class="max-w-xl mx-auto bg-white rounded-xl shadow p-6 min-h-64 flex flex-col">
      <div v-if="pending" class="text-gray-500">
        Loading task…
      </div>

      <div v-else-if="error" class="text-red-600">
        Task not found
      </div>

      <div v-else class="flex flex-col h-full">
        <div class="space-y-4">
          <h1 class="text-2xl font-bold text-gray-900">Edit task</h1>

          <input
            v-model="title"
            class="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500"
          />

          <select
            v-model="data!.status"
            class="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500"
          >
            <option value="todo">Todo</option>
            <option value="in-progress">In progress</option>
            <option value="done">Done</option>
          </select>
        </div>

        <div class="mt-auto pt-6">
          <button
            @click="save"
            :disabled="saving"
            class="w-full rounded-md bg-blue-600 py-2 text-white font-semibold disabled:opacity-50"
          >
            <span v-if="saving">Saving…</span>
            <span v-else>Save</span>
          </button>

          <div v-if="saveError" class="mt-2 text-sm text-red-600">
            Failed to save changes
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
