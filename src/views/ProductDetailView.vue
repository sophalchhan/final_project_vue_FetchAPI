<script setup>
import { onMounted } from "vue";
import { useRoute } from "vue-router";
import { storeToRefs } from "pinia";
import { useProductStore } from "@/stores/productStore";
import { Star } from "lucide-vue-next";
import { useCartStore } from "@/stores/cartStore";
import { ShoppingCart } from "lucide-vue-next";

const route = useRoute();

const productStore = useProductStore();
const cartStore = useCartStore();

const { product, loading } = storeToRefs(productStore);

const addProductToCart = () => {
    cartStore.addToCart(product.value);
};

onMounted(() => {
    productStore.fetchProduct(route.params.id);
});
</script>

<template>
    <div class="container mx-auto px-4 py-16">
        <div v-if="loading">
            Loading...
        </div>

        <div v-else-if="product" class="grid md:grid-cols-2 gap-10">
            <!-- Product Image -->
            <div>
                <img :src="product.image" :alt="product.title" class="w-full h-96 object-contain" />
            </div>

            <!-- Product Info -->
            <div>
                <span class="inline-block bg-gray-200 px-3 py-1 rounded">
                    {{ product.category }}
                </span>

                <h1 class="text-3xl font-bold mt-4">
                    {{ product.title }}
                </h1>

                <p class="text-2xl font-bold mt-4">
                    ${{ product.price }}
                </p>

                <p class="text-gray-600 mt-6">
                    {{ product.description }}
                </p>

                <div v-if="product.rating" class="mt-4">
                    <Star class="text-yellow-500" /> {{ product.rating.rate }}
                    ({{ product.rating.count }} reviews)
                </div>

                <button @click="addProductToCart"
                    class="mt-8 px-6 py-3 bg-gray-700 text-white rounded-lg hover:bg-gray-900">
                    <ShoppingCart />
                </button>
            </div>
        </div>
    </div>
</template>