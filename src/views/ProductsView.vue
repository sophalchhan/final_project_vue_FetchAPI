<template>
  <!-- slide -->
  <Slider></Slider>
  <!-- slide -->

  <div class="container mx-auto p-6">
    <h1 class="text-3xl font-bold mb-6 mt-5">
      All Products
    </h1>

    <div class="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
      <ProductCard v-for="product in products" :key="product.id" :product="product" />
    </div>
  </div>
</template>

<script setup>

import ProductCard from "@/components/ProductCard.vue";
import Slider from "@/components/Slider.vue";
import { useProductStore } from "@/stores/productStore";
import { storeToRefs } from "pinia";
import { onMounted } from "vue";

const productStore = useProductStore();

const { products, loading } = storeToRefs(productStore);

onMounted(() => {
  productStore.fetchProducts();
})
</script>

<style lang="scss" scoped></style>