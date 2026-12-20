/**
 * CẤU HÌNH FILE APK TRAVAIY
 * Khi đã upload file .apk lên GitHub Releases (hoặc host khác),
 * chỉ cần dán link tải trực tiếp vào thuộc tính `url` bên dưới.
 */
const APK_CONFIG = {
  url: "", // Ví dụ: "https://github.com/username/travaiy-web/releases/download/v1.0.0/TravAIy-v1.0.0.apk"
  version: "v1.0.0",
  size: "~32 MB",
  minAndroid: "Android 8.0+",
};

// Dữ liệu 5 tính năng cốt lõi cho phần Interactive Preview
const FEATURES_DATA = [
  {
    badge: "Lumi AI Planner ⭐",
    title: "Tạo lịch trình theo Ngân sách & Sở thích",
    desc: "Không đưa ra lịch trình rập khuôn. TravAIy tính toán chi phí ăn uống, vé tham quan và khoảng cách di chuyển để đảm bảo chuyến đi vừa túi tiền sinh viên.",
    mascotQuote: "“Ngân sách 2.5 triệu cho 3 ngày ở Đà Lạt? Để Lumi lo!”",
    previewItems: [
      { label: "Điểm đến", value: "Đà Lạt • 3 ngày 2 đêm" },
      { label: "Ngân sách tối đa", value: "2.500.000đ / người" },
      { label: "Phong cách", value: "Chill • Săn mây • Quán địa phương" },
    ],
  },
  {
    badge: "Group Collaboration 🗳️",
    title: "Bình chọn & Chốt kèo nhóm siêu nhanh",
    desc: "Giải quyết triệt để cảnh gửi 50 link qua Messenger rồi không ai chốt. Mọi thành viên đều có thể đề xuất quán ăn, điểm chơi và vote ngay trong chuyến đi.",
    mascotQuote: "“4/4 thành viên đã vote đồng ý Hồ Tuyền Lâm!”",
    previewItems: [
      { label: "Đồi Chè Cầu Đất", value: "👍 4/4 thành viên đồng ý" },
      { label: "Lẩu gà lá é Tao Ngộ", value: "👍 3/4 thành viên đồng ý" },
      { label: "Trạng thái nhóm", value: "Đã chốt lịch trình Ngày 1" },
    ],
  },
  {
    badge: "Aeri Adaptive Engine ☁️",
    title: "Tự động đổi phương án khi thời tiết xấu",
    desc: "Kết hợp dữ liệu thời tiết & giờ mở cửa thực tế. Nếu điểm ngoài trời sắp có mưa, Aeri lập tức gợi ý điểm trong nhà gần nhất cùng tầm giá.",
    mascotQuote: "“16:30 có mưa nhẹ, mình chuyển sang cafe trong nhà nhé!”",
    previewItems: [
      { label: "Cảnh báo", value: "Mưa nhẹ lúc 16:30 tại khu vực Hồ Xuân Hương" },
      { label: "Phương án thay thế", value: "Tiệm Cafe Túi Mơ To (cách 2.1km)" },
      { label: "Thao tác", value: "1 chạm để cập nhật cho cả nhóm" },
    ],
  },
  {
    badge: "Explore & Wishlist 🧭",
    title: "Khám phá từ Review thật & Lưu Wishlist",
    desc: "Tổng hợp địa điểm đang thịnh hành kèm đánh giá thực tế từ cộng đồng du lịch tự túc. Thấy chỗ nào hay, lưu ngay vào Wishlist để dùng cho lần sau.",
    mascotQuote: "“62% bạn trẻ tin gợi ý từ người đi thật hơn quảng cáo!”",
    previewItems: [
      { label: "Trending tuần này", value: "Tà Xùa • Phú Quý • Đà Lạt" },
      { label: "Nguồn đánh giá", value: "UGC Review & Ảnh thực tế" },
      { label: "Đã lưu Wishlist", value: "12 địa điểm yêu thích" },
    ],
  },
  {
    badge: "Expense & Recap 💸",
    title: "Ghi chi tiêu nhóm & Lưu kỷ niệm Trip Recap",
    desc: "Ai trả tiền ăn, ai trả tiền xe? Ghi nhanh ngay trên app để cuối chuyến chia tiền sòng phẳng. Kết thúc hành trình, xuất ngay ảnh Trip Recap cực xịn.",
    mascotQuote: "“Chuyến đi kết thúc trọn vẹn, cùng lưu lại kỷ niệm nhé!”",
    previewItems: [
      { label: "Tổng chi nhóm", value: "8.400.000đ (4 người)" },
      { label: "Mỗi người cần trả", value: "2.100.000đ • Đã cân bằng" },
      { label: "Trip Recap", value: "Sẵn sàng chia sẻ TikTok / IG Story" },
    ],
  },
];

document.addEventListener("DOMContentLoaded", () => {
  initApkMeta();
  initMobileMenu();
  initFeatureTabs();
  initFaqAccordion();
  initModals();
  renderQrCodes();
});

function initApkMeta() {
  const metaText = `${APK_CONFIG.version} • ${APK_CONFIG.size} • ${APK_CONFIG.minAndroid}`;
  document.querySelectorAll("[data-apk-meta]").forEach((el) => {
    el.textContent = metaText;
  });
}

function initMobileMenu() {
  const btn = document.getElementById("mobile-menu-btn");
  const menu = document.getElementById("mobile-menu");
  if (!btn || !menu) return;

  btn.addEventListener("click", () => {
    menu.classList.toggle("hidden");
  });

  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => menu.classList.add("hidden"));
  });
}

function initFeatureTabs() {
  const tabs = document.querySelectorAll(".feature-tab");
  const preview = document.getElementById("feature-preview");
  if (!tabs.length || !preview) return;

  const renderPreview = (index) => {
    const item = FEATURES_DATA[index] || FEATURES_DATA[0];
    preview.innerHTML = `
      <div>
        <span class="inline-block px-3 py-1 rounded-full bg-butter text-ocean text-xs font-extrabold">${item.badge}</span>
        <h3 class="font-display font-extrabold text-2xl text-ocean mt-4">${item.title}</h3>
        <p class="text-sm text-slate-600 mt-2 leading-relaxed">${item.desc}</p>

        <div class="mt-6 space-y-3">
          ${item.previewItems
            .map(
              (row) => `
            <div class="p-3.5 rounded-2xl bg-cream border border-ocean/10 flex items-center justify-between gap-4">
              <span class="text-xs font-semibold text-slate-500">${row.label}</span>
              <span class="text-xs sm:text-sm font-bold text-ocean text-right">${row.value}</span>
            </div>
          `
            )
            .join("")}
        </div>
      </div>

      <div class="mt-6 p-4 rounded-2xl bg-skybrand/20 border border-skybrand/40 text-xs sm:text-sm font-medium text-ocean italic">
        ${item.mascotQuote}
      </div>
    `;
  };

  renderPreview(0);

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      tabs.forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      const idx = Number(tab.getAttribute("data-feature"));
      renderPreview(idx);
    });
  });
}

function initFaqAccordion() {
  const items = document.querySelectorAll(".faq-item");
  items.forEach((item) => {
    const toggle = item.querySelector(".faq-toggle");
    const content = item.querySelector(".faq-content");
    const icon = item.querySelector(".faq-icon");
    if (!toggle || !content) return;

    toggle.addEventListener("click", () => {
      const isHidden = content.classList.contains("hidden");
      content.classList.toggle("hidden");
      if (icon) {
        icon.textContent = isHidden ? "−" : "+";
      }
    });
  });
}

function initModals() {
  const apkModal = document.getElementById("apk-modal");
  const closeApkBtn = document.getElementById("close-apk-modal");
  const statusBox = document.getElementById("apk-status-box");
  const downloadLink = document.getElementById("modal-download-link");
  const guideLink = document.getElementById("modal-guide-link");

  const privacyModal = document.getElementById("privacy-modal");
  const openPrivacyBtn = document.getElementById("open-privacy-modal");
  const closePrivacyBtn = document.getElementById("close-privacy-modal");

  const openModal = (modal) => {
    if (!modal) return;
    modal.classList.remove("hidden");
    document.body.classList.add("modal-open");
  };

  const closeModal = (modal) => {
    if (!modal) return;
    modal.classList.add("hidden");
    document.body.classList.remove("modal-open");
  };

  // Update APK Modal state based on APK_CONFIG.url
  const hasRealApk = Boolean(APK_CONFIG.url && APK_CONFIG.url.trim() !== "");
  if (statusBox && downloadLink) {
    if (hasRealApk) {
      statusBox.innerHTML = `<strong>Sẵn sàng tải xuống!</strong> Nhấn nút bên dưới để tải trực tiếp file cài đặt <code class="px-1 py-0.5 bg-white rounded text-xs">TravAIy-${APK_CONFIG.version}.apk</code> cho Android.`;
      downloadLink.href = APK_CONFIG.url;
      downloadLink.setAttribute("download", `TravAIy-${APK_CONFIG.version}.apk`);
    } else {
      statusBox.innerHTML = `<strong>Bản giao diện xem trước (Preview):</strong> Link file <code class="px-1 py-0.5 bg-white rounded text-xs">.apk</code> chưa được gắn. Khi có file APK, bạn chỉ cần dán link vào biến <code class="px-1 py-0.5 bg-white rounded text-xs">APK_CONFIG.url</code> trong <code class="px-1 py-0.5 bg-white rounded text-xs">app.js</code>.`;
      downloadLink.href = "#huong-dan-cai";
      downloadLink.textContent = "Xem hướng dẫn cài đặt (Chưa gắn link APK)";
    }
  }

  document.querySelectorAll("[data-download-trigger]").forEach((btn) => {
    btn.addEventListener("click", () => openModal(apkModal));
  });

  if (closeApkBtn) closeApkBtn.addEventListener("click", () => closeModal(apkModal));
  if (guideLink) guideLink.addEventListener("click", () => closeModal(apkModal));
  if (downloadLink && !hasRealApk) {
    downloadLink.addEventListener("click", () => closeModal(apkModal));
  }
  if (apkModal) {
    apkModal.addEventListener("click", (e) => {
      if (e.target === apkModal) closeModal(apkModal);
    });
  }

  if (openPrivacyBtn) openPrivacyBtn.addEventListener("click", () => openModal(privacyModal));
  if (closePrivacyBtn) closePrivacyBtn.addEventListener("click", () => closeModal(privacyModal));
  if (privacyModal) {
    privacyModal.addEventListener("click", (e) => {
      if (e.target === privacyModal) closeModal(privacyModal);
    });
  }
}

function renderQrCodes() {
  const targetUrl = APK_CONFIG.url && APK_CONFIG.url.trim() !== "" ? APK_CONFIG.url : window.location.href;
  const qrSrc = `https://api.qrserver.com/v1/create-qr-code/?size=160x160&color=0A1680&data=${encodeURIComponent(targetUrl)}`;

  ["hero-qr-box", "modal-qr-box"].forEach((id) => {
    const box = document.getElementById(id);
    if (!box) return;
    const img = document.createElement("img");
    img.src = qrSrc;
    img.alt = "QR Code tải TravAIy APK";
    img.className = "w-full h-full object-contain p-1";
    img.onerror = () => {
      box.innerHTML = `<span class="text-[10px] font-bold text-ocean text-center px-1">QR APK</span>`;
    };
    box.innerHTML = "";
    box.appendChild(img);
  });
}
