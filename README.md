# TravAIy — Landing Page & Tải APK

Trang web giới thiệu ứng dụng du lịch AI **TravAIy** (dự án EXE101) kèm luồng tải file cài đặt `.apk` cho Android.

## Cấu trúc thư mục
- `index.html`: Giao diện Landing Page đầy đủ (đặt ở root để tương thích trực tiếp với GitHub Pages / Vercel).
- `src/styles.css`: Animation và style bổ sung.
- `src/app.js`: Cấu hình link APK, logic chuyển tab tính năng, FAQ accordion, Modal tải APK & QR Code.
- `src/assets/`: Nơi chứa logo, hình linh vật Lumi & Aeri và ảnh chụp màn hình app.

## Cách xem giao diện ngay
Mở trực tiếp file `index.html` bằng trình duyệt (Chrome, Edge...) hoặc chạy Live Server.

## Khi nào có file APK thật, bạn chỉ cần sửa 1 chỗ:
Mở file `src/app.js` và điền link tải trực tiếp (ví dụ từ GitHub Releases) vào đầu file:

```js
const APK_CONFIG = {
  url: "https://github.com/your-user/travaiy-web/releases/download/v1.0.0/TravAIy-v1.0.0.apk",
  version: "v1.0.0",
  size: "~32 MB",
  minAndroid: "Android 8.0+",
};
```
