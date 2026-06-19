<script setup>
import Slider from '@/components/Slider.vue';
import { useProductStore } from '@/stores/productStore';
import { storeToRefs } from 'pinia';
import { onMounted } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();

const categories = [
  "Shoes",
  "Clothes",
  "Bags",
  "Accessories"
]

// const products = [
//   {
//     id: 1,
//     name: "Nike Air Max",
//     price: 120,
//     image: "https://i.pinimg.com/736x/e4/a5/de/e4a5de1209523d3522837e246e75b6f4.jpg"
//   },
//   {
//     id: 2,
//     name: "Sky blue shirt for man",
//     price: 90,
//     image: "https://i.pinimg.com/736x/df/c8/38/dfc8385383a6a7b2ac65413624507820.jpg"
//   },
//   {
//     id: 3,
//     name: "Men Letter Graphic Large Capacity Backpack",
//     price: 110,
//     image: "https://i.pinimg.com/1200x/16/65/7b/16657ba8356500316082c339b6a1cb2c.jpg"
//   },
//   {
//     id: 4,
//     name: "Converse Chuck Taylor",
//     price: 80,
//     image: "https://i.pinimg.com/1200x/35/57/24/355724f6fb24dfaa71d6bf619a0198b5.jpg"
//   }
// ]
const productStore = useProductStore();

const {
  electronics,
  jewelery,
  mensClothing,
  womensClothing,
} = storeToRefs(productStore);

onMounted(() => {
  productStore.fetchHomeProducts();
})
</script>

<template>
  <main>
    <!-- Hero Banner -->
    <Slider></Slider>

    <!-- Categories -->
    <section class="container mx-auto px-2 py-5">
      <h2 class="text-3xl font-bold mb-3">Categories</h2>

      <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div v-for="category in categories" :key="category"
          class="bg-white shadow rounded-lg p-6 text-center text-2xl font-extrabold hover:shadow-lg">
          {{ category }}
        </div>
      </div>
    </section>

    <!-- Products -->
    <div class="container mx-auto px-4 py-12">

      <!-- Men's Clothes -->
      <section class="mb-12">
        <h2 class="text-3xl font-bold mb-6">Mes's Clothes</h2>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div v-for="product in mensClothing" :key="product.id" class="max-w-xs border shadow rounded-lg p-4"
            @click="router.push(`/products/${product.id}`)">
            <img :src="product.image" :alt="product.title" class="w-full h-48 object-contain" />

            <h3 class="mt-3 font-semibold line-clamp-1">
              {{ product.title }}
            </h3>

            <p class="font-bold text-blue-600">
              ${{ product.price }}
            </p>
          </div>
        </div>
      </section>

      <!-- Women's Clothes -->
      <section class="mb-12">
        <h2 class="text-3xl font-bold mb-6">Women's Clothes</h2>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div v-for="product in womensClothing.slice(0, 4)" :key="product.id" class="bg-white shadow rounded-lg p-4"
            @click="router.push(`/products/${product.id}`)">
            <img :src="product.image" :alt="product.title" class="w-full h-48 object-contain" />

            <h3 class="mt-3 font-semibold line-clamp-1">
              {{ product.title }}
            </h3>

            <p class="font-bold text-blue-600">
              ${{ product.price }}
            </p>
          </div>
        </div>
      </section>

      <!-- Electronics -->
      <section class="mb-12">
        <h2 class="text-3xl font-bold mb-6">Electronics</h2>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div v-for="product in electronics.slice(0, 4)" :key="product.id" class="bg-white shadow rounded-lg p-4"
            @click="router.push(`/products/${product.id}`)">
            <img :src="product.image" :alt="product.title" class="w-full h-48 object-contain" />

            <h3 class="mt-3 font-semibold line-clamp-1">
              {{ product.title }}
            </h3>

            <p class="font-bold text-blue-600">
              ${{ product.price }}
            </p>
          </div>
        </div>
      </section>

      <!-- Jewelery -->
      <section class="mb-12">
        <h2 class="text-3xl font-bold mb-6">Jewelery</h2>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div v-for="product in jewelery" :key="product.id" class="bg-white shadow rounded-lg p-4"
            @click="router.push(`/products/${product.id}`)">
            <img :src="product.image" :alt="product.title" class="w-full h-48 object-contain" />

            <h3 class="mt-3 font-semibold line-clamp-1">
              {{ product.title }}
            </h3>

            <p class="font-bold text-blue-600">
              ${{ product.price }}
            </p>
          </div>
        </div>
      </section>

    </div>
  </main>
</template>