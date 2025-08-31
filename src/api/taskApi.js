import { apiRequest } from "./apiClient";

export const taskApi = {
  getAll: (filter = {}) => apiRequest("/tasks", "GET", null, filter),

  create: (task) => apiRequest("/tasks", "POST", task),

  update: (id, updates) => apiRequest(`/tasks/${id}`, "PUT", updates),

  delete: (id) => apiRequest(`/tasks/${id}`, "DELETE"),
};
