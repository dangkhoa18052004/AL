// --- Update SEO meta tags ---
export function updateMetaTags({
  title = "Blog mới nhất",
  description = "",
  url = window.location.href,
  image = "",
  type = "website", // "article" cho chi tiết, "website" cho trang chung
  publishedTime = null,
}) {
  // Cập nhật <title>
  document.title = title;

  // Danh sách meta cần cập nhật
  const metaTags = [
    { name: "description", content: description },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:image", content: image },
    { property: "og:image:url", content: image },
    { property: "og:url", content: url },
    { property: "og:type", content: type },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: image },
  ];

  // Nếu là bài viết thì thêm published_time
  if (type === "article" && publishedTime) {
    metaTags.push({ property: "article:published_time", content: publishedTime });
  }

  // Cập nhật hoặc tạo mới meta
  metaTags.forEach(({ name, property, content }) => {
    if (!content) return; // bỏ qua nếu rỗng
    const selector = name
      ? `meta[name="${name}"]`
      : `meta[property="${property}"]`;
    let meta = document.querySelector(selector);

    if (!meta) {
      meta = document.createElement("meta");
      if (name) meta.setAttribute("name", name);
      if (property) meta.setAttribute("property", property);
      document.head.appendChild(meta);
    }

    meta.setAttribute("content", content);
  });

  // Cập nhật canonical link
  let canonical = document.querySelector("link[rel='canonical']");
  if (!canonical) {
    canonical = document.createElement("link");
    canonical.setAttribute("rel", "canonical");
    document.head.appendChild(canonical);
  }
  canonical.setAttribute("href", url);
}