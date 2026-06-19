<script setup>
import { ref } from "vue";

const form = ref({
    name: "",
    email: "",
    subject: "",
    message: "",
});

const submitForm = () => {
    console.log(form.value);

    alert("Message sent successfully!");

    form.value = {
        name: "",
        email: "",
        subject: "",
        message: "",
    };
};
</script>

<template>
    <div class="container mx-auto px-6 py-16">

        <!-- Header -->
        <div class="text-center mb-16">
            <h1 class="text-5xl font-bold mb-4">
                Contact Us
            </h1>

            <p class="text-gray-600 max-w-2xl mx-auto">
                Have questions or need assistance?
                We'd love to hear from you.
            </p>
        </div>

        <div class="grid lg:grid-cols-2 gap-12">

            <!-- Contact Info -->
            <div>

                <h2 class="text-3xl font-bold mb-8">
                    Get In Touch
                </h2>

                <div class="space-y-6">

                    <div class="flex items-start gap-4">
                        <span class="text-3xl">📍</span>
                        <div>
                            <h3 class="font-semibold">Address</h3>
                            <p class="text-gray-600">
                                Phnom Penh, Cambodia
                            </p>
                        </div>
                    </div>

                    <div class="flex items-start gap-4">
                        <span class="text-3xl">📞</span>
                        <div>
                            <h3 class="font-semibold">Phone</h3>
                            <p class="text-gray-600">
                                +855 12 345 678
                            </p>
                        </div>
                    </div>

                    <div class="flex items-start gap-4">
                        <span class="text-3xl">📧</span>
                        <div>
                            <h3 class="font-semibold">Email</h3>
                            <p class="text-gray-600">
                                support@yourstore.com
                            </p>
                        </div>
                    </div>

                    <div class="flex items-start gap-4">
                        <span class="text-3xl">🕒</span>
                        <div>
                            <h3 class="font-semibold">Business Hours</h3>
                            <p class="text-gray-600">
                                Mon - Fri: 8:00 AM - 5:00 PM
                            </p>
                        </div>
                    </div>

                </div>

                <!-- Social -->
                <div class="mt-10">
                    <h3 class="font-semibold mb-4">
                        Follow Us
                    </h3>

                    <div class="flex gap-4 text-2xl">
                        <a href="#">📘</a>
                        <a href="#">📸</a>
                        <a href="#">🐦</a>
                        <a href="#">💼</a>
                    </div>
                </div>

            </div>

            <!-- Contact Form -->
            <div class="bg-white shadow-lg rounded-2xl p-8">

                <h2 class="text-3xl font-bold mb-6">
                    Send Message
                </h2>

                <form @submit.prevent="submitForm" class="space-y-4">
                    <input v-model="form.name" type="text" placeholder="Your Name" class="w-full border rounded-lg p-3"
                        required />

                    <input v-model="form.email" type="email" placeholder="Your Email"
                        class="w-full border rounded-lg p-3" required />

                    <input v-model="form.subject" type="text" placeholder="Subject" class="w-full border rounded-lg p-3"
                        required />

                    <textarea v-model="form.message" rows="5" placeholder="Your Message"
                        class="w-full border rounded-lg p-3" required></textarea>

                    <button type="submit"
                        class="w-full bg-indigo-600 text-white py-3 rounded-lg hover:bg-indigo-700 transition">
                        Send Message
                    </button>
                </form>

            </div>

        </div>

        <!-- Map Section -->
        <div class="mt-20">
            <h2 class="text-3xl font-bold text-center mb-8">
                Our Location
            </h2>

            <div class="rounded-2xl overflow-hidden shadow-lg">
                <iframe class="w-full h-full" src="https://www.google.com/maps/embed?pb=" loading="lazy"></iframe>
            </div>
        </div>

    </div>
</template>