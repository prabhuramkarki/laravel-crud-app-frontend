<script setup>
</script>
<template>
  <div id="app" class="min-h-screen bg-gray-100">
    <nav class="bg-white shadow-md">
      <div class="container mx-auto px-4 py-4 flex justify-between items-center">
        <h1 class="text-2xl font-bold text-indigo-600">CRUD App</h1>
        <div>
          <router-link
            to="/"
            class="text-gray-700 hover:text-indigo-600 mx-2 font-medium"
            >Home</router-link
          >
          <router-link
            to="/addproduct"
            class="text-gray-700 hover:text-indigo-600 mx-2 font-medium"
            >Add Product</router-link
          >
        </div>
      </div>
    </nav>

    <main class="container mx-auto px-4 py-6">
      <router-view></router-view>
    </main>
  </div>
</template>

<style scoped>
</style>
