<template>
  <section class="bg-indigo-900 text-white py-20 px-4 lg:h-[100vh] flex items-center">
    <div class="max-w-4xl mx-auto text-center">
      <h1 class="text-4xl md:text-5xl lg:text-8xl tracking-tight font-bold mb-4">
        Shorten. Track. Optimize.
      </h1>
      <p class="mb-8 text-lg md:text-xl text-slate-200">
        Use LinkTrek to shorten URLs, manage audience links, and track clicks in one place.
      </p>

      <!-- Tabs -->
      <div class="flex justify-center mb-6 space-x-4">
        <button class="flex items-center space-x-2 bg-white text-slate-900 px-4 py-2 rounded-full font-semibold shadow">
          <span>🔗</span>
          <span>Short link</span>
        </button>
      </div>

      <!-- Shorten form -->
      <div class="bg-white rounded-xl shadow-md p-6 max-w-2xl mx-auto text-left">
        <h2 class="text-slate-900 text-xl font-semibold mb-2">
          Shorten a long link
        </h2>
        <p class="text-slate-600 mb-4 text-sm">No credit card required.</p>

        <form @submit.prevent="shortenUrl" class="flex flex-col md:flex-row md:items-center space-y-4 md:space-y-0 md:space-x-4">
          <input
            v-model="url"
            type="url"
            placeholder="Paste a long URL"
            class="flex-1 px-4 py-3 border text-black border-slate-300 rounded-lg focus:outline-none focus:ring"
            required
          />
          <button
            type="submit"
            class="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-lg font-semibold"
            :disabled="loading"
          >
            <span v-if="loading">Shortening...</span>
            <span v-else>Shorten Link →</span>
          </button>
        </form>

        <div v-if="error" class="mt-4 text-red-600">
          ❌ {{ error }}
        </div>
      </div>
    </div>

   <!-- ✅ Success Modal -->
<div
  v-if="showModal && !limitReached"
  class="fixed inset-0 bg-black/50 backdrop-blur-md flex items-center justify-center z-50"
  @click.self="closeModal"
>
  <div
    class="relative bg-white text-slate-900 p-6 rounded-xl shadow-lg max-w-md w-full text-center"
  >
    <!-- Close button -->
    <button
      @click="closeModal"
      class="absolute top-3 right-3 text-slate-600 hover:text-slate-900 text-xl font-bold"
    >
      ×
    </button>

    <h3 class="text-xl font-bold mb-4">✅ Link Shortened</h3>
    <p class="break-all mb-4">
      <a :href="latestShortLink" target="_blank" class="underline text-indigo-600">
        {{ latestShortLink }}
      </a>
    </p>
    <div class="flex justify-center space-x-4">
      <button
        @click="copyToClipboard(latestShortLink)"
        class="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded"
      >
        Copy Link
      </button>
      <button
        @click="closeModal"
        class="bg-slate-600 hover:bg-slate-700 text-white px-4 py-2 rounded"
      >
        Close
      </button>
    </div>
  </div>
</div>

<!-- ✅ Limit Reached Modal -->
<div
  v-if="limitReached"
  class="fixed inset-0 bg-black/50 backdrop-blur-md flex items-center justify-center z-50"
  @click.self="closeModal"
>
  <div
    class="relative bg-white text-slate-900 p-6 rounded-xl shadow-lg max-w-md w-full text-center"
  >
    <!-- Close button -->
    <button
      @click="closeModal"
      class="absolute top-3 right-3 text-slate-600 hover:text-slate-900 text-xl font-bold"
    >
      ×
    </button>

    <h3 class="text-3xl mb-4">😢</h3>
    <h3 class="text-xl font-bold mb-2">You've reached your free limit</h3>
    <p class="mb-4 text-slate-700">
      Try creating an account by selecting a plan to shorten unlimited links.
    </p>
    <div class="flex justify-center">
      <button
        @click="goToPricing"
        class="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-lg font-semibold"
      >
        View Pricing Plans
      </button>
    </div>
  </div>
</div>

  </section>
</template>


<script setup>
import { ref } from 'vue'
import api from '@/services/api'

const url = ref('')
const loading = ref(false)
const latestShortLink = ref('')
const showModal = ref(false)
const limitReached = ref(false)
const error = ref('')

const shortenUrl = async () => {
  error.value = ''
  loading.value = true

  try {
    const { data } = await api.post('/urls', { 
      original_url: url.value 
    })

    latestShortLink.value = `https://linktrek.test/t/${data.short_url}`
    showModal.value = true
    url.value = ''
  } catch (err) {
    console.error(err)

    if (err.response?.status === 403 && err.response?.data?.message?.includes('limit')) {
      limitReached.value = true
    } else {
      error.value = err.response?.data?.message || 'Something went wrong.'
    }
  } finally {
    loading.value = false
  }
}

const copyToClipboard = async (text) => {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text)
      alert('✅ Link copied to clipboard')
    } catch (err) {
      fallbackCopyText(text)
    }
  } else {
    fallbackCopyText(text)
  }
}

const fallbackCopyText = (text) => {
  const textarea = document.createElement('textarea')
  textarea.value = text
  textarea.setAttribute('readonly', '')
  textarea.style.position = 'absolute'
  textarea.style.left = '-9999px'
  document.body.appendChild(textarea)
  textarea.select()
  try {
    const successful = document.execCommand('copy')
    alert(successful ? '✅ Link copied!' : '❌ Failed to copy.')
  } catch {
    alert('❌ Failed to copy.')
  }
  document.body.removeChild(textarea)
}

const closeModal = () => {
  showModal.value = false
  limitReached.value = false
}

const goToPricing = () => {
  window.location.href = '/pricing'
}
</script>
