<template>
  <section class="panel">
    <div class="panel-title">
      <h2>Products</h2>
      <router-link to="/products/new" class="primary-button">+ New Product</router-link>
    </div>

    <div v-if="error" class="alert">{{ error }}</div>

    <div v-if="loading" class="loading">Loading...</div>

    <div v-else class="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Category</th>
            <th>Status</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="p in products" :key="p.id">
            <td>
              <strong>{{ p.name }}</strong>
              <small v-if="p.description">{{ p.description }}</small>
            </td>
            <td><span class="badge">{{ p.category || 'general' }}</span></td>
            <td>
              <span :class="['badge', p.is_active ? 'active' : 'inactive']">
                {{ p.is_active ? 'Active' : 'Inactive' }}
              </span>
            </td>
            <td>
              <router-link :to="`/products/${p.id}/edit`" class="primary-button btn-sm">Edit</router-link>
            </td>
          </tr>
          <tr v-if="!products.length">
            <td colspan="4" class="empty-state">No products found.</td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { getProducts } from "../api.js";

const products = ref([]);
const loading = ref(true);
const error = ref("");

onMounted(async () => {
  try {
    products.value = await getProducts();
  } catch (e) {
    error.value = e.message;
  } finally {
    loading.value = false;
  }
});
</script>
