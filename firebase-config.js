// ============================================================
// MIRA.SHOES (mirashoes.store) - CẤU HÌNH HỆ THỐNG DÙNG CHUNG
// ============================================================

export const firebaseConfig = {
  apiKey: "AIzaSyDJtcBhTukm-yU8r6J2wN5x-tmQ8BJNBpE",
  authDomain: "mira-shoes.firebaseapp.com",
  databaseURL: "https://mira-shoes-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "mira-shoes",
  storageBucket: "mira-shoes.firebasestorage.app",
  messagingSenderId: "246806314246",
  appId: "1:246806314246:web:1958275d58401091867287"
};

export const SHOP_INFO = {
  name: "Mira.shoes",
  subName: "Mira.shop",
  domain: "mirashoes.store",
  adminEmailDomain: "mirashoes.store", // Gõ "contact" sẽ tự thành "contact@mirashoes.store"
  email: "contact@mirashoes.store",
  phoneDisplay: "078 322 9966",
  phoneRaw: "0783229966",
  location: "Hà Nội, 13022",
  instagramHandle: "@mira.ashoes",
  instagramUrl: "https://www.instagram.com/mira.ashoes/",
  // Thay link Fanpage / Messenger chính xác của shop vào 2 dòng dưới:
  facebookUrl: "https://www.facebook.com/profile.php?id=61597536809814",
  messengerUrl: "https://www.instagram.com/mira.ashoes/",
  shippingFee: 30000,
  freeShipMin: 500000,
  depositAmount: 50000,
  orderLeadTime: "10–15 ngày"
};

// Tùy chọn: Dán API key miễn phí từ https://api.imgbb.com/ nếu muốn lưu ảnh trên ImgBB.
// Để trống "" vẫn tải ảnh từ điện thoại/máy tính được bình thường (tự nén gọn JPEG).
export const IMGBB_API_KEY = "87b54d9c99445b2fbafd729191b2d852";
export const ORDER_NOTIFY_URL = "https://script.google.com/macros/s/AKfycbx1icH9pBbq4Pew11MFbvYrGSAAnHCyMGWaYDwl6ZVmTU8X2wYPxJFnW05gdi1DY2AQ/exec";

export const ALL_SIZES = ["35", "36", "37", "38", "39"];

export const PRODUCT_TAGS = {
  no: { label: "Nơ tiểu thư", bg: "bg-pink-50 text-pink-700 border-pink-200" },
  chambi: { label: "Chấm bi", bg: "bg-stone-100 text-stone-700 border-stone-200" },
  luoi: { label: "Lưới / Kim tuyến", bg: "bg-amber-50 text-amber-800 border-amber-200" },
  hot: { label: "Bán chạy", bg: "bg-rose-50 text-rose-700 border-rose-200" },
  new: { label: "Mẫu mới", bg: "bg-emerald-50 text-emerald-700 border-emerald-200" }
};

export const ORDER_STATUSES = {
  cho_xac_nhan: {
    label: "Chờ xác nhận",
    badge: "bg-amber-50 text-amber-800 border-amber-200"
  },
  da_coc: {
    label: "Đã cọc 50K",
    badge: "bg-sky-50 text-sky-800 border-sky-200"
  },
  dang_giao: {
    label: "Đang giao",
    badge: "bg-violet-50 text-violet-800 border-violet-200"
  },
  hoan_thanh: {
    label: "Hoàn thành",
    badge: "bg-emerald-50 text-emerald-800 border-emerald-200"
  },
  da_huy: {
    label: "Đã hủy",
    badge: "bg-stone-100 text-stone-500 border-stone-200"
  }
};

export const COUPONS = {
  MIRA10: {
    code: "MIRA10",
    type: "percent",
    value: 10,
    maxDiscount: 50000,
    minOrder: 0,
    description: "Giảm 10% (tối đa 50.000₫)"
  },
  FREESHIP: {
    code: "FREESHIP",
    type: "freeship",
    value: 30000,
    maxDiscount: 30000,
    minOrder: 0,
    description: "Miễn phí vận chuyển toàn quốc"
  }
};

// Tạo ảnh minh họa Coquette tối giản (không bao giờ lỗi link trước khi shop up ảnh thật)
function makeShoeIllustration({
  shoeFill = "#FFFFFF",
  shoeStroke = "#3B2F2F",
  insoleFill = "#EFE5DC",
  dotColor = "",
  bowColor = "#F3E9E2",
  sparkle = false,
  label = "MIRA.SHOP"
}) {
  const dots = dotColor
    ? `<circle cx="155" cy="185" r="3" fill="${dotColor}" opacity="0.8"/>
       <circle cx="170" cy="212" r="3" fill="${dotColor}" opacity="0.8"/>
       <circle cx="148" cy="240" r="3" fill="${dotColor}" opacity="0.8"/>
       <circle cx="168" cy="268" r="3" fill="${dotColor}" opacity="0.8"/>
       <circle cx="156" cy="298" r="3" fill="${dotColor}" opacity="0.8"/>
       <circle cx="230" cy="195" r="3" fill="${dotColor}" opacity="0.8"/>
       <circle cx="242" cy="228" r="3" fill="${dotColor}" opacity="0.8"/>
       <circle cx="234" cy="262" r="3" fill="${dotColor}" opacity="0.8"/>
       <circle cx="288" cy="188" r="3" fill="${dotColor}" opacity="0.8"/>
       <circle cx="305" cy="216" r="3" fill="${dotColor}" opacity="0.8"/>
       <circle cx="290" cy="246" r="3" fill="${dotColor}" opacity="0.8"/>
       <circle cx="312" cy="278" r="3" fill="${dotColor}" opacity="0.8"/>
       <circle cx="295" cy="306" r="3" fill="${dotColor}" opacity="0.8"/>
       <circle cx="366" cy="204" r="3" fill="${dotColor}" opacity="0.8"/>
       <circle cx="372" cy="238" r="3" fill="${dotColor}" opacity="0.8"/>
       <circle cx="358" cy="276" r="3" fill="${dotColor}" opacity="0.8"/>`
    : "";

  const sparkles = sparkle
    ? `<g fill="#F6D8AE" opacity="0.9">
         <path d="M162 198l2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/>
         <path d="M300 226l1.5 4.5 4.5 1.5-4.5 1.5-1.5 4.5-1.5-4.5-4.5-1.5 4.5-1.5z"/>
         <path d="M236 250l1.2 3.6 3.6 1.2-3.6 1.2-1.2 3.6-1.2-3.6-3.6-1.2 3.6-1.2z"/>
         <path d="M362 190l1.2 3.6 3.6 1.2-3.6 1.2-1.2 3.6-1.2-3.6-3.6-1.2 3.6-1.2z"/>
       </g>`
    : "";

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 600">
    <defs>
      <pattern id="mat" width="12" height="12" patternUnits="userSpaceOnUse">
        <rect width="12" height="12" fill="#D5BC9B"/>
        <path d="M0 6h12M6 0v12" stroke="#C7AC88" stroke-width="1" opacity="0.6"/>
      </pattern>
      <filter id="sh" x="-15%" y="-15%" width="140%" height="140%">
        <feDropShadow dx="6" dy="14" stdDeviation="10" flood-color="#5A4634" flood-opacity="0.22"/>
      </filter>
    </defs>
    <rect width="500" height="600" fill="url(#mat)"/>
    <rect width="500" height="118" fill="#F9F4EE"/>
    <line x1="0" y1="118" x2="500" y2="118" stroke="#E5D8C8" stroke-width="2"/>
    <rect x="34" y="24" width="160" height="66" rx="3" fill="none" stroke="#E7DCD0" stroke-width="2"/>
    <rect x="294" y="24" width="160" height="66" rx="3" fill="none" stroke="#E7DCD0" stroke-width="2"/>

    <g filter="url(#sh)">
      <!-- Left flat -->
      <g transform="rotate(-14 190 320)">
        <path d="M190 155 C228 155, 252 215, 250 315 C248 395, 224 445, 188 445 C152 445, 128 395, 130 315 C132 215, 152 155, 190 155 Z" fill="${shoeFill}" stroke="${shoeStroke}" stroke-width="2"/>
        <path d="M190 222 C216 222, 232 272, 230 336 C228 392, 212 426, 188 426 C164 426, 150 392, 150 336 C150 272, 164 222, 190 222 Z" fill="${insoleFill}" stroke="${shoeStroke}" stroke-width="1.2" opacity="0.96"/>
        <path d="M190 218 L162 200 C158 212, 164 224, 190 220 Z" fill="${bowColor}" stroke="${shoeStroke}" stroke-width="1.2"/>
        <path d="M190 218 L218 200 C222 212, 216 224, 190 220 Z" fill="${bowColor}" stroke="${shoeStroke}" stroke-width="1.2"/>
        <circle cx="190" cy="218" r="5" fill="${bowColor}" stroke="${shoeStroke}" stroke-width="1.2"/>
      </g>
      <!-- Right flat -->
      <g transform="rotate(-14 335 350)">
        <path d="M335 170 C373 170, 397 230, 395 330 C393 410, 369 460, 333 460 C297 460, 273 410, 275 330 C277 230, 297 170, 335 170 Z" fill="${shoeFill}" stroke="${shoeStroke}" stroke-width="2"/>
        <path d="M335 237 C361 237, 377 287, 375 351 C373 407, 357 441, 333 441 C309 441, 295 407, 295 351 C295 287, 309 237, 335 237 Z" fill="${insoleFill}" stroke="${shoeStroke}" stroke-width="1.2" opacity="0.96"/>
        <path d="M335 233 L307 215 C303 227, 309 239, 335 235 Z" fill="${bowColor}" stroke="${shoeStroke}" stroke-width="1.2"/>
        <path d="M335 233 L363 215 C367 227, 361 239, 335 235 Z" fill="${bowColor}" stroke="${shoeStroke}" stroke-width="1.2"/>
        <circle cx="335" cy="233" r="5" fill="${bowColor}" stroke="${shoeStroke}" stroke-width="1.2"/>
      </g>
    </g>
    ${dots}
    ${sparkles}
    <text x="250" y="542" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-size="24" fill="#FFFFFF" opacity="0.88" letter-spacing="2">${label}</text>
    <text x="250" y="566" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#FBF5EE" opacity="0.8" letter-spacing="3">ẢNH MINH HỌA • THAY ẢNH THẬT TRONG ADMIN</text>
  </svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

// 5 mẫu giày khởi tạo dựa trên ảnh Instagram @mira.ashoes
export const DEFAULT_PRODUCTS = [
  {
    code: "M01",
    name: "Giày bệt trắng chấm bi đen thắt nơ tiểu thư",
    price: 265000,
    originalPrice: 310000,
    stockType: "san",
    tags: ["no", "chambi", "hot"],
    sizes: ["35", "36", "37", "38", "39"],
    inStock: true,
    image: makeShoeIllustration({
      shoeFill: "#F8F5F0",
      shoeStroke: "#3B312E",
      insoleFill: "#EAE1D8",
      dotColor: "#2C2424",
      bowColor: "#FFFFFF"
    }),
    gallery: [],
    description: "Phom bệt mũi tròn ôm chân, họa tiết chấm bi đen trên nền kem sữa điểm nơ trắng bản to cực tôn da và dễ phối váy xòe, chân váy xếp ly.",
    material: "Vải lưới mềm lót đệm êm, đế cao su dẻo chống trơn."
  },
  {
    code: "M02",
    name: "Giày bệt đen chấm bi lưới thoáng nơ mảnh",
    price: 275000,
    originalPrice: 320000,
    stockType: "san",
    tags: ["no", "chambi", "luoi", "hot"],
    sizes: ["35", "36", "37", "38", "39"],
    inStock: true,
    image: makeShoeIllustration({
      shoeFill: "#232022",
      shoeStroke: "#141112",
      insoleFill: "#3B3538",
      dotColor: "#E8E2DF",
      bowColor: "#1F1B1D",
      sparkle: true
    }),
    gallery: [],
    description: "Tone đen huyền bí kết hợp lưới chấm bi li ti thoáng khí, giúp chân không bí dù mang đi học hay đi dạo phố cả ngày.",
    material: "Lưới mềm thoáng chân, viền bo chun nhẹ không cấn gót."
  },
  {
    code: "M03",
    name: "Giày bệt kem sữa họa tiết dệt nơ xinh",
    price: 255000,
    originalPrice: 0,
    stockType: "order",
    tags: ["no", "new"],
    sizes: ["35", "36", "37", "38", "39"],
    inStock: true,
    image: makeShoeIllustration({
      shoeFill: "#FAF4E8",
      shoeStroke: "#8C7B6B",
      insoleFill: "#EFE4D3",
      dotColor: "#C8B8A2",
      bowColor: "#FFFDF9"
    }),
    gallery: [],
    description: "Phiên bản kem bơ nhẹ nhàng đúng chuẩn Balletcore Hàn Quốc. Mẫu nhận order 10–15 ngày, đặt cọc trước 50K giữ suất.",
    material: "Vải dệt mềm, lót mút êm ái."
  },
  {
    code: "M04",
    name: "Giày bệt đen chấm bi trắng lót vàng cổ điển",
    price: 269000,
    originalPrice: 299000,
    stockType: "san",
    tags: ["chambi", "no"],
    sizes: ["36", "37", "38", "39"],
    inStock: true,
    image: makeShoeIllustration({
      shoeFill: "#242124",
      shoeStroke: "#151215",
      insoleFill: "#C9A155",
      dotColor: "#F2ECE8",
      bowColor: "#2C2729"
    }),
    gallery: [],
    description: "Điểm nhấn lót vàng ấm mắt kết hợp họa tiết chấm bi trắng cổ điển, tạo nét vừa tinh nghịch vừa thanh lịch cho outfit thường ngày.",
    material: "Vải mịn kết hợp da PU mềm lót trong, đế bệt 1cm."
  },
  {
    code: "M05",
    name: "Giày bệt đen kim tuyến nơ ren dự tiệc",
    price: 289000,
    originalPrice: 340000,
    stockType: "order",
    tags: ["luoi", "no", "new"],
    sizes: ["35", "36", "37", "38", "39"],
    inStock: true,
    image: makeShoeIllustration({
      shoeFill: "#1C191C",
      shoeStroke: "#0F0D0F",
      insoleFill: "#2E292E",
      dotColor: "",
      bowColor: "#141114",
      sparkle: true
    }),
    gallery: [],
    description: "Hiệu ứng kim tuyến ánh nhẹ bắt sáng cực lung linh dưới đèn, phù hợp đi tiệc, chụp ảnh concept hay hẹn hò buổi tối. Hàng order 10–15 ngày.",
    material: "Lưới đính nhũ mềm không gây ngứa, nơ ren thắt tinh xảo."
  }
];

// ============================================================
// CÁC HÀM TIỆN ÍCH DÙNG CHUNG
// ============================================================

export function formatVND(value) {
  const num = Number(value) || 0;
  return num.toLocaleString("vi-VN") + "₫";
}

export function escapeHtml(str) {
  return String(str ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export function safeUrl(url) {
  const val = String(url ?? "").trim();
  if (!val) return "";
  if (
    val.startsWith("https://") ||
    val.startsWith("http://") ||
    val.startsWith("data:image/")
  ) {
    return val;
  }
  return "";
}

export function generateOrderCode() {
  const now = new Date();
  const yy = String(now.getFullYear()).slice(-2);
  const mm = String(now.getMonth() + 1).padStart(2, "0");
  const dd = String(now.getDate()).padStart(2, "0");
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `MIRA-${yy}${mm}${dd}-${rand}`;
}

export function formatDateTime(ts) {
  if (!ts) return "Vừa xong";
  const d = typeof ts.toDate === "function" ? ts.toDate() : new Date(ts);
  if (Number.isNaN(d.getTime())) return "Không rõ";
  return d.toLocaleString("vi-VN", {
    hour: "2-digit",
    minute: "2-digit",
    day: "2-digit",
    month: "2-digit",
    year: "numeric"
  });
}

export function buildOrderMessage(order) {
  const lines = [
    `🎀 ĐƠN HÀNG MIRA.SHOES - ${order.orderCode}`,
    `────────────────────`,
    `👤 Khách hàng: ${order.customerName || "(Chưa nhập)"}`,
    `📞 SĐT: ${order.customerPhone || "(Chưa nhập)"}`,
    `📍 Địa chỉ: ${order.customerAddress || "(Chưa nhập)"}`
  ];
  if (order.customerNote) {
    lines.push(`📝 Ghi chú: ${order.customerNote}`);
  }
  lines.push(`────────────────────`);
  (order.items || []).forEach((it, idx) => {
    const typeLabel = it.stockType === "order" ? "Order 10–15 ngày" : "Hàng sẵn";
    lines.push(
      `${idx + 1}. ${it.name} [${it.code || ""}] | Size ${it.size} | SL: ${it.quantity} | ${formatVND(it.price * it.quantity)} (${typeLabel})`
    );
  });
  lines.push(`────────────────────`);
  lines.push(`Tạm tính: ${formatVND(order.subtotal)}`);
  if (order.discount > 0) {
    lines.push(`Giảm giá (${order.couponCode}): -${formatVND(order.discount)}`);
  }
  lines.push(`Phí vận chuyển: ${order.shippingFee === 0 ? "Miễn phí" : formatVND(order.shippingFee)}`);
  lines.push(`💰 TỔNG ĐƠN: ${formatVND(order.total)}`);
  lines.push(`🔐 Đặt cọc trước (giữ hàng): ${formatVND(order.depositRequired)}`);
  lines.push(`📦 Thanh toán khi nhận hàng (COD): ${formatVND(order.codRemaining)}`);
  lines.push(`✅ Đã đọc nội quy đặt hàng & đổi trả (size 35–39, đổi size trong 1 ngày, quay video mở hàng).`);
  return lines.join("\n");
}