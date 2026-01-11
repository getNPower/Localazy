<script setup lang="ts">
defineProps<{ error: { statusCode?: number } }>()
</script>

<template>
  <div class="min-h-screen w-full flex items-center justify-center bg-gray-50">
    <div class="text-center space-y-4">
      <h1 class="text-4xl font-bold text-gray-900">
        {{ error.statusCode || 404 }}
      </h1>

      <p class="text-gray-500">
        Page not found
      </p>

      <NuxtLink
        to="/tasks"
        class="inline-block text-blue-600 hover:underline"
      >
        Go back to tasks
      </NuxtLink>
    </div>
  </div>
</template>
