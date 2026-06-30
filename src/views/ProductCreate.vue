<template>
  <section class="panel form-panel">
    <h2>New Product</h2>

    <div v-if="error" class="alert">{{ error }}</div>

    <form @submit.prevent="handleSubmit">
      <label>
        <span>Name</span>
        <input v-model="form.name" required />
      </label>
      <label>
        <span>Description</span>
        <textarea v-model="form.description" rows="4"></textarea>
      </label>
      <label>
        <span>Category</span>
        <input v-model="form.category" placeholder="general" />
      </label>
      <label>
        <span>Image URL</span>
        <input v-model="form.image_url" placeholder="https://..." />
      </label>
      <label class="toggle">
        <input type="checkbox" v-model="form.is_active" />
        <span>Active</span>
      </label>

      <div class="form-actions">
        <button class="primary-button" type="submit" :disabled="saving">
          {{ saving ? 'Saving...' : 'Create Product' }}
        </button>
        <router-link to="/" class="secondary-button">Cancel</router-link>
      </div>
    </form>
  </section>
</template>

<script setup>
import { ref, reactive } from "vue";
import { useRouter } from "vue-router";
import { createProduct } from "../api.js";

const router = useRouter();
const saving = ref(false);
const error = ref("");

const form = reactive({
  name: "",
  description: "",
  category: "general",
  image_url: "",
  is_active: true,
});

async function handleSubmit() {
  saving.value = true;
  error.value = "";
  try {
    await createProduct({ ...form });
    router.push("/");
  } catch (e) {
    error.value = e.message;
  } finally {
    saving.value = false;
  }
}
</script>
