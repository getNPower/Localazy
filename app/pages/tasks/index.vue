<script setup lang="ts">
type TaskStatus = 'todo' | 'in-progress' | 'done'
type Task = { id: number; title: string; status: TaskStatus }

const statusFilter = ref<'all' | TaskStatus>('all')

const { data, pending, error } = useTasks()

const filteredTasks = computed(() => {
  if (!data.value) return []
  if (statusFilter.value === 'all') return data.value
  return data.value.filter(t => t.status === statusFilter.value)
})
</script>

<template>
  <div class="min-h-screen bg-gray-50 p-6">
    <div class="max-w-2xl mx-auto bg-white rounded-xl shadow p-6">
      <h1 class="text-2xl font-bold mb-4 text-gray-900">Tasks</h1>

      <select
        v-model="statusFilter"
        class="mb-6 w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500"
      >
        <option value="all">All</option>
        <option value="todo">Todo</option>
        <option value="in-progress">In progress</option>
        <option value="done">Done</option>
      </select>

      <div v-if="pending" class="text-gray-500 text-sm">
        Loading tasks…
      </div>

      <div v-else-if="error" class="text-red-600 text-sm">
        Failed to load tasks
      </div>

      <div v-else-if="filteredTasks.length === 0" class="text-gray-400 text-sm">
        No tasks found
      </div>

      <ul v-else class="space-y-3">
        <li
          v-for="task in filteredTasks"
          :key="task.id"
        >
          <NuxtLink
            :to="`/tasks/${task.id}`"
            class="flex items-center justify-between rounded-lg border border-gray-200 px-4 py-3 hover:bg-gray-50"
          >
            <span class="font-medium text-gray-800">
              {{ task.title }}
            </span>

            <span
              class="rounded-full px-2 py-1 text-xs font-semibold"
              :class="{
                'bg-green-100 text-green-700': task.status === 'done',
                'bg-yellow-100 text-yellow-700': task.status === 'in-progress',
                'bg-gray-100 text-gray-700': task.status === 'todo',
              }"
            >
              {{ task.status }}
            </span>
          </NuxtLink>
        </li>
      </ul>
    </div>
  </div>
</template>
