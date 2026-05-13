const API_BASE_URL = "https://admin.automationland.vn/backend/api/v1";

console.log("🟢 shared/api.js loaded");
console.log("🟢 pagination.js loaded");

// --- API lấy danh sách tin ---
export async function getNews({
  page = 1,
  limit = 12,
  keyword = "",
  category = "",
  url = new URL(window.location.href).origin + "/",
} = {}) {
  try {
    // nếu url là localhost hoặc 127.0.0.1 thì reset về ""
    if (/^https?:\/\/(localhost|127\.0\.0\.1)/i.test(url)) {
      url = "";
    }

    const apiUrl = new URL(`${API_BASE_URL}/news`);
    apiUrl.searchParams.append("page", page);
    apiUrl.searchParams.append("limit", limit);

    if (keyword) apiUrl.searchParams.append("keyword", keyword);
    if (category) apiUrl.searchParams.append("category", category);
    if (url) apiUrl.searchParams.append("url", url);

    const resp = await fetch(apiUrl, {
      method: "GET",
      headers: { "Content-Type": "application/json" },
    });

    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
    return await resp.json();
  } catch (err) {
    console.error("❌ getNews error:", err);
    return null;
  }
}

// --- API lấy danh sách tin ---
export async function getCategories() {
  try {
    const resp = await fetch(`${API_BASE_URL}/categories`, {
      method: "GET",
      headers: { "Content-Type": "application/json" },
    });
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
    return await resp.json();
  } catch (err) {
    console.error("❌ getNews error:", err);
    return null;
  }
}

// --- API lấy dữ liệu trang chủ ---
export async function getHomepageNews() {
  try {
    const resp = await fetch(`${API_BASE_URL}/news/home-page`, {
      method: "GET",
      headers: { "Content-Type": "application/json" },
    });
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
    const result = await resp.json();
    return result;
  } catch (err) {
    console.error("❌ getHomepageNews error:", err);
    return null;
  }
}

// --- API lấy chi tiết tin ---
export async function getNewsDetail(slugId) {
  try {
    const res = await fetch(`${API_BASE_URL}/news/${slugId}`, {
      method: "GET",
      headers: { "Content-Type": "application/json" },
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } catch (err) {
    console.error("❌ getNewsDetail error:", err);
    return null;
  }
}

// --- API lấy chi tiết tin ---
export async function getRelatedNews(slugId) {
  try {
    const res = await fetch(`${API_BASE_URL}/news/related/${slugId}`, {
      method: "GET",
      headers: { "Content-Type": "application/json" },
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } catch (err) {
    console.error("❌ getRelatedNews error:", err);
    return null;
  }
}
