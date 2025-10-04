<template>
  <div class="bg-gradient-to-br from-gray-100 via-white to-gray-200 min-h-screen flex items-center justify-center">
    <div class="max-w-2xl w-full bg-white shadow-xl rounded-2xl p-8 border border-gray-100">
      <!-- Title -->
      <h2 class="text-3xl font-bold text-gray-800 mb-6 text-center tracking-tight">
        Add New Product
      </h2>

      <!-- Error Message -->
      <div v-if="errorMessage" class="mb-5 p-4 rounded-xl bg-red-50 text-red-600 border border-red-200 text-sm">
        <ul class="list-disc list-inside space-y-1">
          <li v-for="(error, index) in errorMessage" :key="index">{{ error }}</li>
        </ul>
      </div>

      <!-- Success Message -->
      <div v-if="successMessage" class="mb-5 p-4 rounded-xl bg-green-50 text-green-600 border border-green-200 text-sm">
        {{ successMessage }}
      </div>

      <!-- Product Add Form -->
      <form @submit.prevent="submitForm" enctype="multipart/form-data" class="space-y-6">
        <!-- Product Name -->
        <div>
          <label for="name" class="block text-sm font-semibold text-gray-700">Product Name</label>
          <input
            v-model="form.name"
            type="text"
            id="name"
            class="p-4 mt-2 block w-full rounded-xl border-gray-200 shadow-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-300 transition placeholder-gray-400"
            placeholder="Enter product name"
            required
          />
        </div>

        <!-- Product Description -->
        <div>
          <label for="description" class="block text-sm font-semibold text-gray-700">Description</label>
          <textarea
            v-model="form.description"
            id="description"
            rows="4"
            class="p-4 mt-2 block w-full rounded-xl border-gray-200 shadow-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-300 placeholder-gray-400 transition"
            placeholder="Write product details..."
          ></textarea>
        </div>

        <!-- Product Price & Stock -->
        <div class="grid grid-cols-2 gap-6">
          <div>
            <label for="price" class="block text-sm font-semibold text-gray-700">Price ($)</label>
            <input
              v-model="form.price"
              type="number"
              step="0.01"
              id="price"
              class="p-4 mt-2 block w-full rounded-xl border-gray-200 shadow-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-300 transition placeholder-gray-400"
              placeholder="0.00"
              required
            />
          </div>
          <div>
            <label for="stock" class="block text-sm font-semibold text-gray-700">Stock</label>
            <input
              v-model="form.stock"
              type="number"
              id="stock"
              class="p-4 mt-2 block w-full rounded-xl border-gray-200 shadow-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-300 transition placeholder-gray-400"
              placeholder="Quantity"
              required
            />
          </div>
        </div>

        <!-- Product Category -->
        <div>
          <label for="category" class="block text-sm font-semibold text-gray-700">Category</label>
          <select
            v-model="form.category"
            id="category"
            class="p-4 mt-2 block w-full rounded-xl border-gray-200 shadow-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-300 transition"
            required
          >
            <option value="">Select Category</option>
            <option value="Electronics">Electronics</option>
            <option value="Clothing">Clothing</option>
            <option value="Accessories">Accessories</option>
          </select>
        </div>

        <!-- Product Image -->
        <div>
          <label for="image" class="block text-sm font-semibold text-gray-700">Product Image</label>
          <input
            type="file"
            id="image"
            @change="handleImageUpload"
            class="p-4 mt-2 block w-full text-sm text-gray-600 border border-gray-200 rounded-xl cursor-pointer bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-300"
          />
        </div>

        <!-- Submit Button -->
        <div class="flex justify-center">
          <button
            type="submit"
            :disabled="loading"
            class="px-6 py-3 bg-indigo-600 text-white font-semibold rounded-xl shadow-md hover:bg-indigo-700 hover:scale-105 transform transition-all focus:outline-none focus:ring-4 focus:ring-indigo-300 disabled:opacity-50"
          >
            {{ loading ? "Submitting..." : "Add Product" }}
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import axios from "axios";

// Form data
const form = ref({
  name: "",
  description: "",
  price: "",
  stock: "",
  category: "",
  image: null,
});

const loading = ref(false);
const successMessage = ref("");
const errorMessage = ref([]);

// Handle image upload
const handleImageUpload = (e) => {
  form.value.image = e.target.files[0];
};

// Submit form
    const baseURL = import.meta.env.VITE_API_URL;
    console.log("here",baseURL);
const submitForm = async () => {
  loading.value = true;
  successMessage.value = "";
  errorMessage.value = [];

  try {
    const formData = new FormData();
    for (let key in form.value) {
      formData.append(key, form.value[key]);
    }

    // Send POST request to same /api/products endpoint

    const response = await axios.post(`${baseURL}/products`, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    successMessage.value = response.data.message || "Product added successfully!";
    form.value = {
      name: "",
      description: "",
      price: "",
      stock: "",
      category: "",
      image: null,
    };

    // Reset file input
    document.getElementById("image").value = "";
  } catch (error) {
    console.error(error);

    // Laravel-style validation error handling
    if (error.response?.data?.errors) {
      errorMessage.value = Object.values(error.response.data.errors).flat();
    } else {
      errorMessage.value = ["Something went wrong. Please try again."];
    }
  } finally {
    loading.value = false;
  }
};
</script>
