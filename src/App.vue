<template>
  <div class="app-shell">
    <header class="topbar">
      <div>
        <h1>Admin Panel</h1>
        <p>Manage products &amp; pricing</p>
      </div>
      <router-link to="/" class="secondary-button">Products</router-link>
    </header>

    <router-view />
  </div>
</template>
