<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-50">
    <div class="text-center space-y-6">
        <h1 class="text-4xl font-bold tracking-tight text-gray-900">
        Tasks Dashboard
        </h1>

        <p class="text-lg text-gray-400">
        Simple task management demo built with Nuxt
        </p>

        <NuxtLink
            to="/tasks"
            class="mt-24 inline-flex items-center rounded-md bg-green-600 px-6 py-3 text-white text-sm font-semibold hover:bg-green-700"
        >
            Open tasks →
        </NuxtLink>
    </div>
  </div>
</template>
