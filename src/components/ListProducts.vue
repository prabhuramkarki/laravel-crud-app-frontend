<template>
  <div class="bg-gray-100 min-h-screen p-8">
    <div class="max-w-6xl mx-auto bg-white shadow-xl rounded-2xl p-6">
      <h1 class="text-3xl font-bold text-gray-800 mb-6">All Products</h1>

      <!-- Success Message -->
      <div
        v-if="successMessage"
        class="mb-5 p-4 rounded-xl bg-green-50 text-green-600 border border-green-200 text-sm"
      >
        {{ successMessage }}
      </div>

      <!-- Loading -->
      <div v-if="loading" class="text-center py-10 text-gray-500">
        Loading products...
      </div>

      <!-- Error -->
      <div v-if="errorMessage" class="text-center text-red-500 py-10">
        {{ errorMessage }}
      </div>

      <!-- Products Table -->
      <table v-if="!loading && !errorMessage" class="w-full border-collapse">
        <thead>
          <tr class="bg-gray-200 text-left text-gray-700">
            <th class="p-3">Image</th>
            <th class="p-3">Name</th>
            <th class="p-3">Description</th>
            <th class="p-3">Price</th>
            <th class="p-3">Stock</th>
            <th class="p-3">Category</th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="product in products"
            :key="product.id"
            class="border-b hover:bg-gray-50"
          >
            <td class="p-3">
              <img
                v-if="product.image"
                :src="getImageUrl(product.image)"
                :alt="product.name"
                class="w-16 h-16 object-cover rounded-lg"
              />
              <span v-else class="text-gray-400">No Image</span>
            </td>

            <td class="p-3 font-semibold">{{ product.name }}</td>
            <td class="p-3">{{ limitText(product.description, 50) }}</td>
            <td class="p-3 text-green-600 font-bold">
              ${{ formatPrice(product.price) }}
            </td>
            <td class="p-3">{{ product.stock }}</td>
            <td class="p-3">{{ product.category_id }}</td>
          </tr>

          <tr v-if="products.length === 0">
            <td colspan="6" class="p-6 text-center text-gray-500">
              No products found
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import axios from "axios";

// Reactive variables
const products = ref([]);
const successMessage = ref("");
const errorMessage = ref("");
const loading = ref(true);

// Helper functions
const formatPrice = (price) => Number(price).toFixed(2);
const limitText = (text, length) =>
  text && text.length > length ? text.substring(0, length) + "..." : text;
const getImageUrl = (imagePath) =>
  imagePath.startsWith("http") ? imagePath : `/storage/${imagePath}`;

// Fetch products from API
const baseURL = import.meta.env.VITE_API_URL;
const fetchProducts = async () => {
  try {
    const response = await axios.get(`${baseURL}/products`);
    products.value = response?.data?.data || [];
    successMessage.value = "Products loaded successfully!";
  } catch (error) {
    errorMessage.value = "Failed to load products. Please try again later.";
    console.error(error);
  } finally {
    loading.value = false;
  }
};

// Run on component mount
onMounted(fetchProducts);
</script>

<style scoped>
table {
  border-spacing: 0;
}
</style>
