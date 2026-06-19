<template>
  <nav class="fixed top-0 left-0 w-full z-50 bg-black/80 backdrop-blur-xs shadow">
    <div class="container mx-auto px-4">
      <div class="flex justify-between items-center h-16">

        <!-- Logo -->
        <RouterLink to="/"
          class="text-white text-2xl font-bold transition duration-300 hover:scale-110 hover:text-blue-500">
          P-Store
        </RouterLink>

        <!-- Menu -->
        <div class="flex gap-20">
          <RouterLink to="/"
            class="text-white font-semibold transition duration-300 hover:scale-110 hover:text-blue-600 ">
            Home
          </RouterLink>

          <RouterLink to="/products"
            class="text-white font-semibold transition duration-300 hover:scale-110 hover:text-blue-600">
            Products
          </RouterLink>

          <RouterLink to="/about"
            class="text-white font-semibold transition duration-300 hover:scale-110 hover:text-blue-600">
            About
          </RouterLink>

          <RouterLink to="/contact"
            class="text-white font-semibold transition duration-300 hover:scale-110 hover:text-blue-600">
            Contact
          </RouterLink>
        </div>

        <!-- Right Side -->
        <div class="flex items-center gap-4">
          <RouterLink to="/cart"
            class="relative text-white transition duration-300 hover:scale-110 hover:text-blue-600">
            <span v-if="totalItems > 0"
              class="absolute -top-1 -right-1 min-w-3/5 h-3/5 flex items-center justify-center text-xs rounded-full bg-red-500 text-white">
              {{ totalItems }}
            </span>
            <ShoppingCart class="w-6 h-6 me-4 text-lg" />
          </RouterLink>

          <RouterLink to="/login"
            class="bg-blue-600 text-white px-4 py-2 rounded transition duration-300 hover:scale-110 hover:bg-blue-700 hover:text-black">
            Login
          </RouterLink>
        </div>

      </div>
    </div>
  </nav>
</template>
<script setup>
import { useCartStore } from '@/stores/cartStore';
import { ShoppingCart } from 'lucide-vue-next';
import { storeToRefs } from 'pinia';

const cartStore = useCartStore();

const { totalItems } = storeToRefs(cartStore);
</script>