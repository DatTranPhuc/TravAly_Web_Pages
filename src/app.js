/**
 * CẤU HÌNH FILE APK TRAVAIY
 * Khi đã upload file .apk lên GitHub Releases (hoặc host khác),
 * chỉ cần dán link tải trực tiếp vào thuộc tính `url` bên dưới.
 */
const APK_CONFIG = {
  url: "", // Ví dụ: "https://github.com/DatTranPhuc/TravAly_Web_Pages/releases/download/v1.0.0/TravAIy-v1.0.0.apk"
  version: "v1.0.0",
  size: "~32 MB",
  minAndroid: "Android 8.0+",
};

// Dữ liệu 5 tính năng cốt lõi đồng bộ 100% với mockData.ts trong prototype TravAIy
const FEATURES_DATA = [
  {
    badge: "Lumi AI Planner ⭐",
    mascot: "src/assets/mascot-laptop-happy.png",
    title: "Tạo lịch trình theo Ngân sách & Sở thích",
    desc: "Không đưa ra lịch trình rập khuôn. TravAIy tính toán chi phí ăn uống, vé tham quan và khoảng cách di chuyển để đảm bảo chuyến đi vừa túi tiền.",
    mascotQuote: "“Ngân sách 2.5 triệu cho chuyến đi TP.HCM hoặc Vũng Tàu? Để Lumi lo!”",
    previewItems: [
      { label: "Chuyến đi mẫu", value: "TP. Hồ Chí Minh 3N2Đ • Mã mời TRAV123" },
      { label: "Ngân sách dự kiến", value: "2.500.000đ / người (Vừa túi tiền)" },
      { label: "Điểm phải ghé", value: "Dinh Độc Lập • Nguyễn Huệ • Chợ Bến Thành" },
    ],
  },
  {
    badge: "Group Space & Vote 🗳️",
    mascot: "src/assets/mascot-waving.png",
    title: "Bình chọn & Chốt kèo nhóm siêu nhanh",
    desc: "Giải quyết triệt để cảnh gửi 50 link qua Messenger rồi không ai chốt. Mọi thành viên vào Group Space để chat, đề xuất địa điểm và vote trực tiếp.",
    mascotQuote: "“Minh Anh vừa bình chọn quán Bánh khọt Gốc Vú Sữa trong nhóm!”",
    previewItems: [
      { label: "Bánh khọt Gốc Vú Sữa", value: "👍 4/4 thành viên đồng ý" },
      { label: "Mũi Nghinh Phong & Cổng Trời", value: "👍 3/4 thành viên đồng ý" },
      { label: "Trạng thái nhóm", value: "Vũng Tàu 2N1Đ • Đã chốt Ngày 1" },
    ],
  },
  {
    badge: "Aeri Adaptive Engine ☁️",
    mascot: "src/assets/mascot-thinking.png",
    title: "Tự động đổi phương án khi thời tiết xấu",
    desc: "Kết hợp dữ liệu thời tiết & giờ mở cửa thực tế. Nếu điểm ngoài trời sắp có mưa hoặc gió lớn, hệ thống gợi ý điểm trong nhà gần nhất cùng tầm giá.",
    mascotQuote: "“Hôm nay TP.HCM nắng đẹp 31°C, rất lý tưởng đi Bến Bạch Đằng!”",
    previewItems: [
      { label: "Thông báo thời tiết", value: "TP.HCM 31°C • Nắng đẹp" },
      { label: "Phương án dự phòng mưa", value: "Cà phê Chung cư 42 Nguyễn Huệ (0.9 km)" },
      { label: "Thao tác", value: "1 chạm để cập nhật cho cả nhóm" },
    ],
  },
  {
    badge: "Explore & Wishlist 🧭",
    mascot: "src/assets/mascot-nonla.png",
    title: "Khám phá từ Review thật & Lưu Wishlist",
    desc: "Tổng hợp 68+ địa điểm TP.HCM, 45+ điểm Vũng Tàu kèm đánh giá thực tế từ cộng đồng (Hà My, Tuấn Khang...). Lưu ngay vào Wishlist cá nhân.",
    mascotQuote: "“62% bạn trẻ tin gợi ý từ người đi thật hơn quảng cáo!”",
    previewItems: [
      { label: "Phố đêm & Ẩm thực Sài Gòn", value: "16 địa điểm • Cơm tấm Ba Ghiền, Landmark 81" },
      { label: "Check-in biển Vũng Tàu", value: "12 địa điểm • Bãi Sau, Hải Đăng, Soho Coffee" },
      { label: "Đánh giá nổi bật", value: "★ 4.9 từ cộng đồng du lịch tự túc" },
    ],
  },
  {
    badge: "Wallet, Expense & Recap 💸",
    mascot: "src/assets/mascot-camera.png",
    title: "Chia tiền nhóm, Ví giấy tờ & Trip Recap",
    desc: "Lưu vé xe/khách sạn trong Travel Wallet, ghi chi tiêu Vũng Tàu 2N1Đ để cuối chuyến chia tiền sòng phẳng cho 4 thành viên, và xuất ảnh Trip Recap.",
    mascotQuote: "“Chuyến đi kết thúc trọn vẹn, cùng lưu Photobooth kỷ niệm nhé!”",
    previewItems: [
      { label: "Nhóm Vũng Tàu 2N1Đ", value: "4 thành viên • Đã cân bằng chi phí" },
      { label: "Travel Wallet", value: "Lưu vé xe, phòng khách sạn & QR check-in" },
      { label: "Trip Recap", value: "Album ảnh & Photobooth sẵn sàng chia sẻ" },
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
        <div class="flex items-center justify-between gap-4">
          <span class="inline-block px-3.5 py-1 rounded-full bg-highlight text-primary text-xs font-extrabold">${item.badge}</span>
          <img src="${item.mascot}" alt="${item.badge}" class="w-16 h-16 object-contain shrink-0" />
        </div>
        <h3 class="font-brand text-2xl sm:text-3xl text-primary mt-2">${item.title}</h3>
        <p class="text-sm text-mutedtext mt-2 leading-relaxed font-semibold">${item.desc}</p>

        <div class="mt-6 space-y-3">
          ${item.previewItems
            .map(
              (row) => `
            <div class="p-3.5 rounded-2xl bg-white shadow-sm flex items-center justify-between gap-4">
              <span class="text-xs font-bold text-mutedtext">${row.label}</span>
              <span class="text-xs sm:text-sm font-extrabold text-primary text-right">${row.value}</span>
            </div>
          `
            )
            .join("")}
        </div>
      </div>

      <div class="mt-6 p-4 rounded-2xl bg-white border-l-4 border-accent text-xs sm:text-sm font-bold text-primary italic shadow-sm">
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

  const hasRealApk = Boolean(APK_CONFIG.url && APK_CONFIG.url.trim() !== "");
  if (statusBox && downloadLink) {
    if (hasRealApk) {
      statusBox.innerHTML = `<strong>Sẵn sàng tải xuống!</strong> Nhấn nút bên dưới để tải trực tiếp file cài đặt <code class="px-1 py-0.5 bg-white rounded text-xs">TravAIy-${APK_CONFIG.version}.apk</code> cho Android.`;
      downloadLink.href = APK_CONFIG.url;
      downloadLink.setAttribute("download", `TravAIy-${APK_CONFIG.version}.apk`);
    } else {
      statusBox.innerHTML = `<strong>Bản giao diện xem trước (Preview):</strong> Link file <code class="px-1 py-0.5 bg-white rounded text-xs">.apk</code> chưa được gắn. Khi có file APK, bạn chỉ cần dán link vào biến <code class="px-1 py-0.5 bg-white rounded text-xs">APK_CONFIG.url</code> trong <code class="px-1 py-0.5 bg-white rounded text-xs">src/app.js</code>.`;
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
  const qrSrc = `https://api.qrserver.com/v1/create-qr-code/?size=160x160&color=0F2C59&data=${encodeURIComponent(targetUrl)}`;

  ["hero-qr-box", "modal-qr-box"].forEach((id) => {
    const box = document.getElementById(id);
    if (!box) return;
    const img = document.createElement("img");
    img.src = qrSrc;
    img.alt = "QR Code tải TravAIy APK";
    img.className = "w-full h-full object-contain p-1";
    img.onerror = () => {
      box.innerHTML = `<span class="text-[10px] font-bold text-primary text-center px-1">QR APK</span>`;
    };
    box.innerHTML = "";
    box.appendChild(img);
  });
}
