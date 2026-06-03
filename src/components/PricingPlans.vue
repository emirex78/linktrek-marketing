<template>
  <section class="py-20 mb-5   bg-gradient-to-b from-indigo-50 to-white text-center">
    <div class="max-w-6xl mx-auto px-4">
      <h2 class="text-4xl font-extrabold mb-4 text-slate-900">Choose Your Plan</h2>
      <p class="text-lg text-slate-600 mb-12">
        Flexible plans for individuals, startups, and teams. Upgrade anytime.
      </p>

          <!-- Toggle -->
            <div class="mb-12 flex justify-center items-center space-x-4">
              <span :class="!isYearly ? 'font-bold text-indigo-600' : 'text-gray-500'"
                >Monthly</span
              >
              <label class="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" class="sr-only p    eer" v-model="isYearly" />
                <div
                  class="w-11 h-6 bg-gray-300 rounded-full peer peer-checked:bg-indigo-600 peer-focus:ring-4 peer-focus:ring-indigo-300 transition-all duration-300"
                ></div>
                <div
                  class="absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-transform peer-checked:translate-x-5"
                ></div>
              </label>
              <span :class="isYearly ? 'font-bold text-indigo-600' : 'text-gray-500'">Yearly</span>
            </div>

      <div class="grid gap-8 md:grid-cols-3">
        <!-- Free -->
        <div class="bg-white shadow-lg rounded-2xl p-8 flex flex-col">
          <h3 class="text-2xl font-bold mb-2 text-slate-800">Free</h3>
          <p class="text-3xl font-extrabold mb-4 text-indigo-600">$0 <span class="text-base font-normal">/month</span></p>
          <ul class="text-left mb-6 space-y-2 text-slate-600">
            <li class="flex items-center">✅ Basic stats</li>
            <li class="flex items-center">✅ Limited to 5 links</li>
            <li class="flex items-center">✅ Community support</li>
          </ul>
          <router-link
            to="/register"
            class="mt-auto inline-block bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-6 py-3 rounded-lg"
          >
            Get Started Free
          </router-link>
        </div>

        <!-- Premium -->
        <div class="bg-white shadow-lg rounded-2xl p-8 flex flex-col">
          <h3 class="text-2xl font-bold mb-2 text-slate-800">Premium</h3>
           <p class="text-3xl font-extrabold mb-4">
                  {{ isYearly ? '$100' : '$10' }}
                  <span class="text-base font-normal">/{{ isYearly ? 'year' : 'month' }}</span>
                </p>
          <ul class="text-left mb-6 space-y-2 text-slate-600">
            <li class="flex items-center">✅ Unlimited links</li>
            <li class="flex items-center">✅ Click analytics & stats</li>
            <li class="flex items-center">✅ Priority support</li>
          </ul>
          <router-link
            to="/register"
            class="mt-auto inline-block bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-6 py-3 rounded-lg"
          >
            Upgrade to Premium
          </router-link>
        </div>

        <!-- Pro -->
        <div class="bg-indigo-600 text-white shadow-sm rounded-2xl p-8 transform scale-105 flex flex-col">
          <h3 class="text-2xl font-bold mb-2">Pro</h3>
          <p class="text-3xl font-extrabold mb-4">
            {{ isYearly ? '$300' : '$30' }}
            <span class="text-base font-normal">/{{ isYearly ? 'year' : 'month' }}</span>
          </p>
          <ul class="text-left mb-6 space-y-2">
            <li class="flex items-center">✅ Team access & roles</li>
            <li class="flex items-center">✅ Dedicated account manager</li>
            <li class="flex items-center">✅ API & integrations</li>
          </ul>
          <router-link
            to="/register"
            class="mt-auto inline-block bg-white text-indigo-700 hover:bg-gray-100 font-semibold px-6 py-3 rounded-lg"
          >
            Get Pro
          </router-link>
        </div>
      </div>
    </div>
  </section>
</template>

  <script>  
export default {
  data() {
    return {
      isYearly: false,
    };
  },
};
</script>