const API_BASE_URL = "http://localhost:3001/api";

/**
 * Generic API request helper
 * @param {string} endpoint - API endpoint (e.g., '/tasks')
 * @param {string} method - HTTP method ('GET', 'POST', 'PUT', 'DELETE')
 * @param {object} data - Request body (for POST/PUT)
 * @param {object} query - Query params as object (e.g., { status: 'pending' })
 */
export async function apiRequest(endpoint, method = "GET", data = null, query = null) {
  try {
    let url = `${API_BASE_URL}${endpoint}`;

    // Attach query params if provided
    if (query && typeof query === "object") {
      const queryString = new URLSearchParams(query).toString();
      if (queryString) url += `?${queryString}`;
    }

    const options = {
      method,
      headers: { "Content-Type": "application/json" },
    };

    if (data) {
      options.body = JSON.stringify(data);
    }

    const res = await fetch(url, options);

    if (!res.ok) {
      const errorData = await res.json().catch(() => ({}));
      throw new Error(errorData.error || `API Error: ${res.status}`);
    }

    return await res.json();
  } catch (err) {
    throw new Error(err.message || "Network Error");
  }
}
