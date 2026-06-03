<template>
  <section class="relative py-20 bg-gradient-to-r from-indigo-700 to-indigo-900 text-white overflow-hidden">
    <div class="max-w-4xl mx-auto text-center px-4">
      <h2 class="text-4xl md:text-5xl font-extrabold mb-4 leading-tight">
        Ready to track smarter?
      </h2>
      <p class="text-lg md:text-xl text-slate-200 mb-8">
        Join thousands of businesses optimizing their links with <span class="font-semibold">LinkTrek</span>.
      </p>
      <router-link
        to="/pricing"
        class="inline-block bg-white text-black px-8 py-4 rounded-full font-bold shadow-lg hover:bg-black transition hover:text-white"
      >
        Get Started
      </router-link>
    </div>

    <!-- Decorative background shapes (optional) -->
    <div class="absolute -top-10 -right-10 w-40 h-40 bg-yellow-400 rounded-full opacity-20 blur-2xl"></div>
    <div class="absolute bottom-0 left-0 w-64 h-64 bg-indigo-500 rounded-full opacity-10 blur-3xl"></div>
  </section>
</template>
