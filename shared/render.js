//  render pagination tái sử dụng
export function renderPagination({
  containerSelector = ".pagination-container",
  totalPages = 1,
  currentPage = 1,
  onPageChange = () => {},
  maxVisible = 3,
  prevLabel = "‹", // có thể là text hoặc HTML
  nextLabel = "›", // có thể là text hoặc HTML
}) {
  const paginationContainer = document.querySelector(containerSelector);
  if (!paginationContainer) return;

  paginationContainer.innerHTML = "";
  if (totalPages <= 1) return;

  const pagination = document.createElement("div");
  pagination.className = "pagination";

  // helper tạo nút
  const createBtn = (
    label,
    page,
    { disabled = false, isActive = false } = {}
  ) => {
    const btn = document.createElement("button");
    btn.className = "pagination-btn";

    // nếu label có tag HTML thì render innerHTML
    if (/<[a-z][\s\S]*>/i.test(label)) {
      btn.innerHTML = label;
    } else {
      btn.textContent = label;
    }

    if (isActive) btn.classList.add("active");
    if (disabled) btn.disabled = true;

    btn.onclick = async () => {
      if (!disabled && page !== currentPage) {
        await onPageChange(page);
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    };
    return btn;
  };

  // Prev
  pagination.appendChild(
    createBtn(prevLabel, currentPage - 1, { disabled: currentPage === 1 })
  );

  // Tính toán dải trang hiển thị
  let startPage = Math.max(1, currentPage - Math.floor(maxVisible / 2));
  let endPage = Math.min(totalPages, startPage + maxVisible - 1);
  if (endPage - startPage < maxVisible - 1) {
    startPage = Math.max(1, endPage - maxVisible + 1);
  }

  // First + dots
  if (startPage > 1) {
    pagination.appendChild(createBtn("1", 1));
    if (startPage > 2) {
      pagination.appendChild(
        Object.assign(document.createElement("span"), {
          className: "pagination-btn pagination-dots",
          textContent: "...",
        })
      );
    }
  }

  // Các button giữa
  for (let i = startPage; i <= endPage; i++) {
    pagination.appendChild(
      createBtn(String(i), i, { isActive: i === currentPage })
    );
  }

  // Dots + Last
  if (endPage < totalPages) {
    if (endPage < totalPages - 1) {
      pagination.appendChild(
        Object.assign(document.createElement("span"), {
          className: "pagination-btn pagination-dots",
          textContent: "...",
        })
      );
    }
    pagination.appendChild(createBtn(String(totalPages), totalPages));
  }

  // Next
  pagination.appendChild(
    createBtn(nextLabel, currentPage + 1, {
      disabled: currentPage === totalPages,
    })
  );

  paginationContainer.appendChild(pagination);
}

// render rich text
export function renderRichText(richTextArray) {
  if (!richTextArray || !Array.isArray(richTextArray)) {
    return "";
  }

  return richTextArray
    .map((item, index) => {
      if (typeof item === "string") {
        return item;
      }

      let html = item.text || "";

      // Apply formatting in order: bold -> italic -> underline -> link
      if (item.bold) {
        html = `<strong>${html}</strong>`;
      }

      if (item.italic) {
        html = `<em>${html}</em>`;
      }

      if (item.underline) {
        html = `<u>${html}</u>`;
      }

      if (item.link && item.link.trim() !== "") {
        html = `<a href="${item.link}" target="_blank" rel="noopener noreferrer" >${html}</a>`;
      }

      // Thêm khoảng cách nhỏ giữa các phần tử
      if (index > 0 && item.text && !item.text.startsWith(" ") && !item.text.startsWith(":")) {
        html = " " + html;
      }

      return html;
    })
    .join("");
}

// render catalouge
export function renderCatalogue(listIndex) {
  if (!Array.isArray(listIndex) || listIndex.length === 0) return null;

  const container = document.createElement("div");
  container.id = "catalogue";
  container.className = "__web-inspector-hide-shortcut__";

  // Tiêu đề mục lục
  const titleDiv = document.createElement("div");
  titleDiv.className = "title-catalogue"
  titleDiv.innerHTML = "<strong>Nội dung bài viết</strong>";
  container.appendChild(titleDiv);

  // Danh sách
  const ol = document.createElement("ol");
  ol.id = "catalogue-list";

  listIndex.forEach((item, index) => {
    const li = document.createElement("li");

    const a = document.createElement("a");
    // Nếu item có slug thì dùng, không thì tạo slug từ title
    const slug = item.slug;
    a.href = `#${slug}`;
    a.textContent = item.title;

    // // Sự kiện Smooth Scroll
    a.onclick = (e) => {
      e.preventDefault(); // Chặn nhảy mặc định
      
      const targetId = slug; // Slug chính là ID
      const targetElement = document.getElementById(targetId);
    
      if (targetElement) {
        // Cách 1: Dùng scrollIntoView (đơn giản)
        targetElement.scrollIntoView({ behavior: "smooth", block: "start" });
        
        // Cập nhật URL
        history.pushState(null, null, `#${targetId}`);
      } else {
        console.warn(`Không tìm thấy id: ${targetId}`);
      }
    };
    
    li.appendChild(a);
    ol.appendChild(li);
  });

  container.appendChild(ol);
  return container;
}

//  render skeleton header
export function renderSkeletonHeader() {
  return `<div class="skeleton skeleton-header"></div>`;
}

//  render skeleton content
export function renderSkeletonContent() {
  return `
    <div class="skeleton-container">
      <div class="skeleton skeleton-title"></div>
      <div class="skeleton skeleton-description"></div>
      
      <div class="skeleton skeleton-text"></div>
      
      <div class="skeleton skeleton-heading"></div>
      <div class="skeleton skeleton-text"></div>
      <div class="skeleton skeleton-text"></div>
      
      <div class="skeleton skeleton-image"></div>
      
      <div class="skeleton skeleton-heading"></div>
      <div class="skeleton skeleton-text"></div>
      <div class="skeleton skeleton-text"></div>
      <div class="skeleton skeleton-text short"></div>
      
      <div class="skeleton skeleton-list-item"></div>
      <div class="skeleton skeleton-list-item"></div>
      <div class="skeleton skeleton-list-item"></div>
    </div>
  `;
}

export function renderBlogSkeleton(count = 3) {
  return Array(count)
    .fill(0)
    .map(
      () => `
    <div class="card-post is-list skeleton-loading">
      <div class="card-image skeleton-box skeleton-image"></div>
      <div class="card-content">
        <div class="skeleton-box skeleton-title"></div>
        <div class="skeleton-box skeleton-line"></div>
      </div>
    </div> `
    )
    .join("");
}
