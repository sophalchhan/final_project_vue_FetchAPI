<template>
    <footer class="bg-gray-900 text-white mt-12">
        <div class="container mx-auto px-6 py-10">

            <div class="grid grid-cols-1 md:grid-cols-4 gap-8">

                <!-- Brand -->
                <div>
                    <h2 class="text-2xl font-bold mb-4">My-Web</h2>
                    <p class="text-gray-400">
                        Your one-stop shop for fashion, accessories, and more.
                    </p>
                </div>

                <!-- Quick Links -->
                <div>
                    <h3 class="font-semibold text-lg mb-4">Quick Links</h3>
                    <ul class="space-y-2 text-gray-400">
                        <li>
                            <RouterLink to="/">Home</RouterLink>
                        </li>
                        <li>
                            <RouterLink to="/products">Products</RouterLink>
                        </li>
                        <li>
                            <RouterLink to="/about">About</RouterLink>
                        </li>
                        <li>
                            <RouterLink to="/contact">Contact</RouterLink>
                        </li>
                    </ul>
                </div>

                <!-- Customer Service -->
                <div>
                    <h3 class="font-semibold text-lg mb-4">Customer Service</h3>
                    <ul class="space-y-2 text-gray-400">
                        <li>Help Center</li>
                        <li>Shipping Info</li>
                        <li>Returns</li>
                        <li>Privacy Policy</li>
                    </ul>
                </div>

                <!-- Contact -->
                <div>
                    <h3 class="font-semibold text-lg mb-4">Contact Us</h3>
                    <ul class="space-y-2 text-gray-400">
                        <li>Email: support@mystore.com</li>
                        <li>Phone: +855 12 345 678</li>
                        <li>Phnom Penh, Cambodia</li>
                    </ul>
                </div>

            </div>

            <!-- Bottom -->
            <div class="border-t border-gray-700 mt-8 pt-6 text-center text-gray-400">
                © 2025 MyStore. All rights reserved.
            </div>

        </div>
    </footer>
</template>