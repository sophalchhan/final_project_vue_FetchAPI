<template>
  <Navbar></Navbar>
  <main class="mt-5">
    <RouterView></RouterView>
  </main>
  <Footer></Footer>
</template>

<script setup>
import Footer from './components/Footer.vue';
import Navbar from './components/Navbar.vue';


</script>

<style lang="scss" scoped></style>