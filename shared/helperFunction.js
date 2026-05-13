const SITE_LOGOS = {
  // Các site production
  'vinhomesgreenparadise.org.vn': 'Vinhomes-Green-Paradise-Logo-2-scaled_fduhnw',
  'angia.org.vn': 'An-Gia-logo_bmzfax',
  'automationland.vn': 'AutomationLand-logo_nhm0ic',
  'marketvinhomes.vn': 'Market-Vinhome-logo_iytbdc',
  'westgate.vn': 'Westgate-logo_jk1f3b',
  'dongtayland.vn': 'logos/logo-site-b',
  
  // Logo mặc định
  'default': '',

  // Khi chạy local 
  'localhost': 'Market-Vinhome-logo_iytbdc',
  '127.0.0.1': 'Vinhomes-Green-Paradise-Logo-2-scaled_fduhnw' 
};

export const helperGetOriginSite = () => {
  const urlObj = new URL(window.location.href);
  return urlObj.origin + "/";
};

// tạo slug từ text
export const slugify = (text) => {
  if (!text) return "";
  return text
    .toString()
    .toLowerCase()
    .trim()
    .normalize('NFD') // Tách dấu ra khỏi ký tự
    .replace(/[\u0300-\u036f]/g, '') // Xóa các dấu
    .replace(/đ/g, 'd').replace(/Đ/g, 'D') // Xử lý chữ đ
    .replace(/\s+/g, '-')     // Thay khoảng trắng bằng -
    .replace(/[^\w\-]+/g, '') // Bỏ ký tự đặc biệt
    .replace(/\-\-+/g, '-');  // Xóa các dấu - liên tiếp
}

export const getWatermarkedUrl = (originalUrl,{ width = 0.1, opacity = 90, paddingRight = 30, paddingBottom = 30 } = {}) => {
  if (!originalUrl) return '';
 
  const siteId = window.location.hostname;
  let logoId = SITE_LOGOS[siteId] || SITE_LOGOS['default'];
  
  // Quan trọng: Cloudinary yêu cầu đổi dấu '/' thành ':' trong tham số layer (l_)
  logoId = logoId.replace(/\//g, ':');

  // l_: layer logo
  // g_south_east: góc dưới phải
  // w_0.2: rộng 20% ảnh nền
  // o_90: độ mờ 90%
  // x_10, y_10: cách lề 10px
  const transformation = `l_${logoId},g_north_east,w_${width},fl_relative,o_${opacity},x_${paddingRight},y_${paddingBottom}`;

  const parts = originalUrl.split('/upload/');
  
  if (parts.length < 2) return originalUrl; // Không phải ảnh Cloudinary thì trả về gốc

  return `${parts[0]}/upload/${transformation}/${parts[1]}`;
}


export const applyListStyle = (element, styleName) => {
  let type = ""; 

  switch (styleName) {
    case "decimal": 
      type = "decimal";
      break;
    case "square":
      type = "square";
      break;
    case "circle":
      type = "circle";
      break;
    case "dash":
      type = "'-   '"; 
      break;
    case "none":
      type = "none";
      break;
    default:
      type = "disc";
      break;
  }

  // 1. CASE RENDER DOM:
  if (element) {
    element.style.listStyleType = type;
  }

  // 2. CASE RENDER STRING
  return `list-style-type: ${type}`;
};