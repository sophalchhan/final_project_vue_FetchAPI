<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";

const name = ref("");
const email = ref("");
const password = ref("");

const router = useRouter();

const handleRegister = () => {
    console.log({
        name: name.value,
        email: email.value,
        password: password.value,
    });

    alert("Register Success!");

    router.push("/login");
};
</script>

<template>
    <div class="min-h-screen flex items-center justify-center">
        <div class="w-full max-w-md p-8 border shadow rounded-lg">
            <h1 class="text-2xl text-center font-bold mb-6">
                Register
            </h1>

            <form @submit.prevent="handleRegister">
                <input v-model="name" type="text" placeholder="Name" class="w-full border p-3 rounded mb-4" />

                <input v-model="email" type="email" placeholder="Email" class="w-full border p-3 rounded mb-4" />

                <input v-model="password" type="password" placeholder="Password" class="w-full border p-3 rounded mb-4" />

                <button class="w-full bg-green-600 text-white p-3 rounded">
                    Register
                </button>
            </form>

            <p class="mt-4 text-center">
                Already have an account?
                <RouterLink to="/login" class="text-blue-600">
                    Login
                </RouterLink>
            </p>
        </div>
    </div>
</template>