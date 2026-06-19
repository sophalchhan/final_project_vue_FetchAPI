<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import { useAuthStore } from "@/stores/authStore";

const email = ref("");
const password = ref("");

const router = useRouter();
const authStore = useAuthStore();

const handleLogin = () => {
    const success = authStore.login(
        email.value,
        password.value
    );

    if (success) {
        router.push("/");
    } else {
        alert("Invalid email or password");
    }
};
</script>

<template>
    <div class="min-h-screen flex items-center justify-center">
        <div class="w-full max-w-md p-8 border shadow rounded-lg">
            <h1 class="text-2xl font-bold text-center mb-6">
                Login
            </h1>

            <form @submit.prevent="handleLogin">
                <input v-model="email" type="email" placeholder="Email" class="w-full border p-3 rounded mb-4" />

                <input v-model="password" type="password" placeholder="Password" class="w-full border p-3 rounded mb-4" />

                <button class="w-full bg-blue-600 text-white p-3 rounded">
                    Login
                </button>
            </form>

            <p class="mt-4 text-center text-gray-600">
                Don't have an account?
                <RouterLink to="/register" class="text-blue-600 hover:underline font-medium">
                    Register
                </RouterLink>
            </p>
        </div>
    </div>
</template>