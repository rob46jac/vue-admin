<template>
  <section class="panel form-panel">
    <h2>Edit Product #{{ id }}</h2>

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
        <input v-model="form.category" />
      </label>
      <label>
        <span>Image URL</span>
        <input v-model="form.image_url" />
      </label>
      <label class="toggle">
        <input type="checkbox" v-model="form.is_active" />
        <span>Active</span>
      </label>

      <h3>Pricing</h3>
      <label>
        <span>Price</span>
        <input type="number" v-model="pricing.price" step="0.01" min="0" />
      </label>
      <label>
        <span>Currency</span>
        <input v-model="pricing.currency" placeholder="USD" />
      </label>
      <label>
        <span>Discount (%)</span>
        <input type="number" v-model="pricing.discount_pct" step="0.01" min="0" max="100" />
      </label>

      <div class="form-actions">
        <button class="primary-button" type="submit" :disabled="saving">
          {{ saving ? 'Saving...' : 'Save Changes' }}
        </button>
        <router-link to="/" class="secondary-button">Cancel</router-link>
      </div>
    </form>
  </section>
</template>

<script setup>
import { ref, reactive, onMounted } from "vue";
import { useRoute, useRouter } from "vue-router";
import { getProduct, updateProduct, getPricing, upsertPricing } from "../api.js";

const route = useRoute();
const router = useRouter();
const id = route.params.id;
const saving = ref(false);
const error = ref("");

const form = reactive({
  name: "",
  description: "",
  category: "",
  image_url: "",
  is_active: true,
});

const pricing = reactive({
  price: "",
  currency: "USD",
  discount_pct: "",
});

onMounted(async () => {
  try {
    const p = await getProduct(id);
    form.name = p.name;
    form.description = p.description || "";
    form.category = p.category || "";
    form.image_url = p.image_url || "";
    form.is_active = p.is_active;
  } catch (e) {
    error.value = e.message;
  }

  try {
    const p = await getPricing(id);
    pricing.price = p.price || "";
    pricing.currency = p.currency || "USD";
    pricing.discount_pct = p.discount_pct || "";
  } catch (_) {}
});

async function handleSubmit() {
  saving.value = true;
  error.value = "";

  try {
    await updateProduct(id, { ...form });
    await upsertPricing(id, {
      price: pricing.price || 0,
      currency: pricing.currency || "USD",
      discount_pct: pricing.discount_pct || 0,
    });
    router.push("/");
  } catch (e) {
    error.value = e.message;
  } finally {
    saving.value = false;
  }
}
</script>
