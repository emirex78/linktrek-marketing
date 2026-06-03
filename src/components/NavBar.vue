<template>
  <header class="bg-white shadow sticky top-0 z-50">
    <nav class="max-w-7xl mx-auto flex items-center justify-between px-4 py-4">
      <!-- Logo -->
      <router-link to="/" class="flex items-center space-x-2 text-indigo-600 font-bold text-xl">
        <span>LinkTrek</span>
      </router-link>

      <!-- Desktop links -->
      <div class="hidden md:flex items-center space-x-6">
        <router-link to="/features" class="text-slate-700 hover:text-indigo-600 font-medium"
          >Features</router-link
        >
        <router-link to="/pricing" class="text-slate-700 hover:text-indigo-600 font-medium"
          >Pricing</router-link
        >
        <router-link to="/contact" class="text-slate-700 hover:text-indigo-600 font-medium"
          >Contact Us</router-link
        >
        <router-link to="/login" class="text-slate-700 hover:text-indigo-600 font-medium"
          >Login</router-link
        >
        <router-link
          to="/register"
          class="bg-indigo-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-indigo-700"
          >Sign Up</router-link
        >
      </div>

      <!-- Mobile hamburger -->
      <button @click="toggleMenu" class="md:hidden text-slate-700 hover:text-indigo-600">
        <svg v-if="!isOpen" class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M4 6h16M4 12h16M4 18h16"
          />
        </svg>
        <svg v-else class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M6 18L18 6M6 6l12 12"
          />
        </svg>
      </button>
    </nav>

    <!-- Mobile menu -->
    <div v-if="isOpen" class="md:hidden px-4 pb-4">
      <router-link to="/features" class="block py-2 text-slate-700 hover:text-indigo-600"
        >Features</router-link
      >
      <router-link to="/pricing" class="block py-2 text-slate-700 hover:text-indigo-600"
        >Pricing</router-link
      >
      <router-link to="/contact" class="block py-2 text-slate-700 hover:text-indigo-600"
        >Contact Us</router-link
      >
      <router-link to="/login" class="block py-2 text-slate-700 hover:text-indigo-600"
        >Login</router-link
      >
      <router-link
        to="/register"
        class="block py-2 mt-2 bg-indigo-600 text-white text-center rounded-lg hover:bg-indigo-700"
        >Sign Up</router-link
      >
    </div>
  </header>
</template>

<script setup>
import { ref } from 'vue'

const isOpen = ref(false)

const toggleMenu = () => {
  isOpen.value = !isOpen.value
}
</script>
