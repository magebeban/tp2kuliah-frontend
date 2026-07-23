import apiClient from "./client";

// POST /api/auth/register -> { success, token, user }
export async function registerUser({ name, email, password }) {
  const response = await apiClient.post("/auth/register", { name, email, password });
  return response.data;
}

// POST /api/auth/login -> { success, token, user }
export async function loginUser({ email, password }) {
  const response = await apiClient.post("/auth/login", { email, password });
  return response.data;
}

// GET /api/auth/me -> { success, user }
// Dipakai saat aplikasi pertama kali dimuat, untuk memastikan token yang
// tersimpan di localStorage masih valid di backend.
export async function getMe() {
  const response = await apiClient.get("/auth/me");
  return response.data;
}
