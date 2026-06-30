import { createRouter, createWebHistory } from "vue-router";
import ProductList from "./views/ProductList.vue";
import ProductCreate from "./views/ProductCreate.vue";
import ProductEdit from "./views/ProductEdit.vue";

const routes = [
  { path: "/", component: ProductList },
  { path: "/products/new", component: ProductCreate },
  { path: "/products/:id/edit", component: ProductEdit },
];

export default createRouter({
  history: createWebHistory(),
  routes,
});
