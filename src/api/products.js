import apiClient from "./client";

// GET /api/products
// Backend membungkus hasil dalam { success, count, data }
export async function getProducts(params = {}) {
  const response = await apiClient.get("/products", { params });
  return response.data.data;
}

// GET /api/products/:id
export async function getProductById(id) {
  const response = await apiClient.get(`/products/${id}`);
  return response.data.data;
}
