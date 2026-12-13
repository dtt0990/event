# Phòng Marketing THTTEX | Sự kiện

Website sự kiện nội bộ mùa Tết Đinh Mùi 2027. Song ngữ Việt Anh, tiếng Việt mặc định.

© 2026 Thanh Đoàn. Thiết kế và phát triển bởi Thanh Đoàn.

## Các mục

| Mục | Địa chỉ | Trạng thái |
|---|---|---|
| Trang chủ | `#trang-chu` | Hoạt động |
| Bao lì xì Tết | `#bao-li-xi`, `#bo-suu-tap`, `#bang-danh-gia`, `#danh-sach-duyet`, từng mẫu `#lx27-01` (bản in 2D: `#lx27-01-2d`) | Hoạt động |
| Mini game sự kiện | `#mini-game` | Sắp ra mắt |
| Lịch sự kiện | `#lich-su-kien` | Sắp ra mắt |
| Thiệp chúc Tết | `#thiep-chuc-tet` | Sắp ra mắt |
| Thư viện khoảnh khắc | `#thu-vien` | Sắp ra mắt |
| Thảo luận và góp ý | `#gop-y` | Sắp ra mắt |
| Thiết kế theo nhu cầu | `#thiet-ke` | Sắp ra mắt |
| Liên hệ | `#lien-he` | Hoạt động |

Bao lì xì có 13 mẫu: 10 mẫu thường (LX27 01 đến 10) xem được 3D và bản in 2D, 3 mẫu phiên bản đặc biệt 2027 (LX27 11 đến 13) chỉ xem dạng xoay.

## Cấu trúc thư mục

```
index.html                  Khung trang
.nojekyll                   Báo GitHub Pages phục vụ file nguyên trạng
assets/css/style.css        Giao diện
assets/js/config.js         Liên hệ, 13 mẫu bao lì xì, nhạc nền, địa chỉ kho dữ liệu (FEEDBACK.endpoint)
assets/js/i18n.js           Toàn bộ chữ tiếng Việt và tiếng Anh
assets/js/app.js            Điều hướng, các trang, hiệu ứng, khung chat
assets/js/store.js          Chấm sao và góp ý (lưu chung qua Google Sheet)
assets/js/viewer.js         Mô hình bao lì xì 3D
assets/js/music.js          Nhạc nền
assets/js/typeset.js        Chống ngắt dòng giữa từ tiếng Việt
assets/js/vnwords.js        Danh sách từ ghép dùng cho typeset.js
assets/js/vendor/           Thư viện 3D three.js (bắt buộc phải có)
assets/designs/             Hình bao: -front, -back (3D) và -2d (bản in)
assets/illus/               19 hình minh họa các mục và mini game
assets/audio/               Nhạc nền
assets/brand/               Logo và biểu tượng trang
tools/feedback-email.gs     Mã Google Apps Script cho chấm sao trực tuyến và góp ý qua email
```

## Đưa lên GitHub Pages

1. Giải nén gói. Mở repository `THTTEX_TETenvelope`, bấm **Add file** rồi **Upload files**.
2. Kéo vào toàn bộ nội dung trong thư mục đã giải nén: `index.html`, `README.md`, `.nojekyll`, thư mục `assets` và thư mục `tools`. Giữ nguyên các thư mục con, đặc biệt `assets/js/vendor/`.
3. Bấm **Commit changes**.
4. Vào **Settings > Pages**, chọn **Deploy from a branch**, nhánh `main`, thư mục `/ (root)`, bấm **Save**. Đợi 1 đến 2 phút rồi mở địa chỉ trang.

Gói có 96 file, dưới giới hạn 100 file một lần tải của GitHub, nên tải một lần là đủ.

File `.nojekyll` bị ẩn trên máy Mac và Windows. Nếu không thấy, bỏ qua cũng được vì trang vẫn chạy.

## Bật chấm sao trực tuyến và gửi góp ý về email

Khi chưa bật, điểm sao chỉ lưu trên máy từng người. Làm một lần như sau:

1. Tạo một Google Sheet mới. Vào **Tiện ích mở rộng > Apps Script**, xóa mã mẫu, dán toàn bộ nội dung file `tools/feedback-email.gs`, bấm Lưu.
2. Bấm **Triển khai > Tùy chọn triển khai mới > Ứng dụng web**. Thực thi dưới dạng: **Tôi**. Người có quyền truy cập: **Bất kỳ ai**. Cấp quyền khi Google hỏi.
3. Chép địa chỉ ứng dụng web (kết thúc bằng `/exec`), mở `assets/js/config.js` trên GitHub, dán vào dòng `FEEDBACK = { endpoint: '' ...` giữa hai dấu nháy, rồi Commit.

Sau đó mọi người cùng thấy một bảng điểm, bảng tự làm mới khoảng 15 giây một lần. Mỗi người có một điểm cho mỗi mẫu, chấm lại thì điểm cũ được thay. Góp ý trong khung chat được gửi về thanh.dt@thttextile.com.vn và lưu vào trang tính "Góp ý".

## Sửa nội dung thường gặp

* **Thông tin liên hệ:** phần `CONTACT` trong `assets/js/config.js`.
* **Thời điểm đếm ngược:** `SITE.newYear` trong `assets/js/config.js`.
* **Tên, ý nghĩa, gợi ý in của từng bao:** khối tương ứng trong `DESIGNS`.
* **Âm lượng nhạc:** `MUSIC.volume` (0 đến 1, mặc định 0.12).
* **Chữ trên các trang:** `assets/js/i18n.js`, phần `vi` và `en`.

## Chạy thử trên máy

Trang dùng JavaScript dạng module, không mở trực tiếp bằng cách bấm đúp file. Mở cửa sổ lệnh tại thư mục này và chạy `python -m http.server 8000`, sau đó vào `http://localhost:8000`.
