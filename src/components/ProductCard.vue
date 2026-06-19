<template>
    <div @click="router.push(`/products/${product.id}`)" class="max-w-xs border cursor-pointer rounded-lg p-4">
        <img :src="product.image" class="w-full h-48 object-contain" />

        <h3 class="font-semibold mt-3 line-clamp-1">
            {{ product.title }}
        </h3>

        <p class="text-lg font-bold">
            ${{ product.price }}
        </p>
    </div>
</template>

<script setup>
import { useRouter } from 'vue-router';


const router = useRouter();

defineProps({
    product: Object,
});
</script>

<style lang="scss" scoped></style>