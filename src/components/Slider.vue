<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const slides = [
    'https://i.pinimg.com/1200x/5d/4d/80/5d4d80fb3538d71b6e4c960997dac446.jpg',
    'https://i.pinimg.com/1200x/a9/07/6f/a9076fb3e6e3df73cde6c50f6f55d0a6.jpg',
    'https://i.pinimg.com/1200x/71/7f/5d/717f5d36a022e9fbe6b80f7ecae960bc.jpg',
]

const currentSlide = ref(0)
let interval

onMounted(() => {
    interval = setInterval(() => {
        currentSlide.value = (currentSlide.value + 1) % slides.length
    }, 3000)
})

onUnmounted(() => {
    clearInterval(interval)
})
</script>

<template>
    <section class="relative h-screen overflow-hidden">
        <Transition name="fade" mode="out-in">
            <img :key="currentSlide" :src="slides[currentSlide]" alt="Banner" class="absolute w-full  h-full object-contain" />
        </Transition>

        <!-- Overlay -->
        <!-- <div class="absolute inset-0 bg-black/40 flex flex-col justify-center items-center text-white">
            <h1 class="text-5xl font-bold mb-4">
                Welcome to Our Store
            </h1>

            <p class="text-xl mb-6">
                Discover the latest products with the best prices.
            </p>

            <button class="bg-white text-black px-6 py-3 rounded-lg font-semibold">
                Shop Now
            </button>
        </div> -->
    </section>
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active {
    transition: opacity 0.8s ease;
}

.fade-enter-from,
.fade-leave-to {
    opacity: 0;
}
</style>