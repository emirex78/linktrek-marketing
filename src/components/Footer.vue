<template>
  <footer class="bg-indigo-900 text-gray-300 py-10">
    <div class="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8">
      <!-- Logo & Description -->
      <div>
        <h2 class="text-white text-2xl font-bold mb-2">LinkTrek</h2>
        <p class="text-sm">
          Shorten, track, and analyze your links with precision. Your smart URL manager.
        </p>
      </div>

      <!-- Navigation -->
      <div>
        <h3 class="text-white font-semibold mb-3">Quick Links</h3>
        <ul class="space-y-2 text-sm">
          <li><RouterLink to="/" class="hover:text-white">Home</RouterLink></li>
          <li><RouterLink to="/features" class="hover:text-white">Features</RouterLink></li>
          <li><RouterLink to="/pricing" class="hover:text-white">Pricing</RouterLink></li>
          <li><RouterLink to="/contact" class="hover:text-white">Contact</RouterLink></li>
        </ul>
      </div>

      <!-- Support -->
      <div>
        <h3 class="text-white font-semibold mb-3">Support</h3>
        <ul class="space-y-2 text-sm">
          <li><RouterLink to="/faq" class="hover:text-white">FAQs</RouterLink></li>
          <li><RouterLink to="/terms" class="hover:text-white">Terms of Use</RouterLink></li>
          <li><RouterLink to="/privacy" class="hover:text-white">Privacy Policy</RouterLink></li>
        </ul>
      </div>

      <!-- Social & Contact -->
      <div>
        <h3 class="text-white font-semibold mb-3">Connect</h3>
        <div class="flex space-x-4">
          <a href="#" class="hover:text-white" aria-label="Twitter"
            ><i class="fab fa-twitter"></i
          ></a>
          <a href="#" class="hover:text-white" aria-label="Facebook"
            ><i class="fab fa-facebook"></i
          ></a>
          <a href="#" class="hover:text-white" aria-label="Instagram"
            ><i class="fab fa-instagram"></i
          ></a>
          <a href="#" class="hover:text-white" aria-label="LinkedIn"
            ><i class="fab fa-linkedin"></i
          ></a>
        </div>
        <p class="text-sm mt-4">
          Email:
          <a href="mailto:support@linktracker.com" class="hover:underline">
            support@linktrek.com
          </a>
        </p>
      </div>
    </div>

    <!-- Bottom -->
    <div class="text-center text-sm text-gray-500 mt-10 border-t border-gray-700 pt-6">
      © {{ currentYear }} LinkTrek. All rights reserved.
    </div>
  </footer>
</template>

<script setup>
import { RouterLink } from 'vue-router'

const currentYear = new Date().getFullYear()
</script>

<style scoped>
/* Optional: Custom styles */
</style>
