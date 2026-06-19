<script setup>
import { useCartStore } from "@/stores/cartStore";
import { storeToRefs } from "pinia";
import { Plus, Minus } from "lucide-vue-next";

const cartStore = useCartStore();

const { items, totalPrice } = storeToRefs(cartStore);
</script>

<template>
    <div class="container mx-auto p-6 ">
        <h1 class="text-3xl font-bold mb-6 mt-5">
            Shopping Cart
        </h1>

        <div v-for="item in items" :key="item.id" class="flex items-center gap-4 border-b py-4">
            <img :src="item.image" class="w-20 h-20 object-contain" />

            <div class="flex-1">
                <h3>{{ item.title }}</h3>

                <p>
                    ${{ item.price }} x {{ item.quantity }}
                </p>
            </div>
            <div class="flex items-center gap-2">
                <button @click="cartStore.decreaseQuantity(item.id)" class="px-3 py-1 bg-gray-500 rounded hover:bg-gray-600">
                    <Minus class="text-white"/>
                </button>

                <span>{{ item.quantity }}</span>

                <button @click="cartStore.increaseQuantity(item.id)" class="px-3 py-1 bg-gray-500 rounded hover:bg-gray-600">
                    <Plus class="text-white"/>
                </button>
            </div>

            <button @click="cartStore.removeFromCart(item.id)" class="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-700">
                Remove
            </button>
        </div>

        <div class="mt-6 text-xl font-bold text-red-700">
            Total: ${{ totalPrice.toFixed(2) }}
        </div>
    </div>
</template>