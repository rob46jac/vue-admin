const GATEWAY = import.meta.env.VITE_GATEWAY_URL || "http://localhost:8080";

async function request(path, options = {}) {
  const res = await fetch(`${GATEWAY}${path}`, {
    headers: { "Content-Type": "application/json", ...options.headers },
    ...options,
  });
  if (res.status === 204) return null;
  const data = await res.json().catch(() => null);
  if (!res.ok) throw new Error(data?.detail || JSON.stringify(data) || "Request failed");
  return data;
}

export function getProducts() {
  return request("/api/products/");
}

export function getProduct(id) {
  return request(`/api/products/${id}/`);
}

export function createProduct(payload) {
  return request("/api/products/", { method: "POST", body: JSON.stringify(payload) });
}

export function updateProduct(id, payload) {
  return request(`/api/products/${id}/`, { method: "PUT", body: JSON.stringify(payload) });
}

export function deleteProduct(id) {
  return request(`/api/products/${id}/`, { method: "DELETE" });
}

export function getPricing(productId) {
  return request(`/api/pricing/${productId}`);
}

export function upsertPricing(productId, payload) {
  return request(`/api/pricing/${productId}`, { method: "PUT", body: JSON.stringify(payload) });
}
