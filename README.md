# Phòng Marketing THTTEX | Sự kiện

Website sự kiện nội bộ mùa Tết Đinh Mùi 2027. Song ngữ Việt Anh, tiếng Việt mặc định.

© 2026 Thanh Đoàn. Thiết kế và phát triển bởi Thanh Đoàn.

## Các mục

| Mục | Địa chỉ | Trạng thái |
|---|---|---|
| Trang chủ | `#trang-chu` | Hoạt động |
| Bao lì xì Tết | `#bao-li-xi`, `#bo-suu-tap`, `#danh-sach-duyet`, từng mẫu `#lx27-01` (bản in 2D: `#lx27-01-2d`) | Hoạt động |
| Mini game sự kiện | `#mini-game` | Sắp ra mắt |
| Lịch sự kiện | `#lich-su-kien` | Sắp ra mắt |
| Thiệp chúc Tết | `#thiep-chuc-tet` | Sắp ra mắt |
| Thư viện khoảnh khắc | `#thu-vien` | Sắp ra mắt |
| Thảo luận và góp ý | `#gop-y` | Sắp ra mắt |
| Thiết kế theo nhu cầu | `#thiet-ke` | Sắp ra mắt |
| Liên hệ | `#lien-he` | Hoạt động |

## Cấu trúc thư mục

```
index.html                 Khung trang
.nojekyll                  Báo GitHub Pages phục vụ file nguyên trạng
assets/css/style.css       Giao diện
assets/js/config.js        Thông tin liên hệ, 10 phương án bao lì xì, nhạc nền
assets/js/i18n.js          Toàn bộ chữ tiếng Việt và tiếng Anh
assets/js/app.js           Điều hướng, các trang, hiệu ứng
assets/js/viewer.js        Mô hình bao lì xì 3D (chỉ tải khi mở mục Bao lì xì)
assets/js/music.js         Nhạc nền
assets/js/vendor/          Thư viện 3D three.js (bắt buộc phải có)
assets/designs/            Mỗi phương án 3 hình: -front, -back (3D) và -2d (bản in)
assets/audio/              Nhạc nền theo mục và theo phương án
assets/brand/              Logo THTTEX, logo Thanh Đoàn, biểu tượng trang
```

## Đưa lên GitHub Pages

1. Mở repository, bấm **Add file** rồi **Upload files**.
2. Kéo vào **cả thư mục `assets`** và file **`index.html`**, **`README.md`**. Giữ nguyên các thư mục con, đặc biệt `assets/js/vendor/`.
3. Bấm **Commit changes**. Đợi 1 đến 2 phút rồi mở lại trang.

Có tất cả 66 file, dưới giới hạn 100 file mỗi lần tải lên của GitHub.

## Sửa nội dung thường gặp

* **Thông tin liên hệ:** phần `CONTACT` trong `assets/js/config.js`.
* **Thời điểm đếm ngược:** `SITE.newYear` trong `assets/js/config.js`.
* **Tên, ý nghĩa, gợi ý in của từng bao:** khối tương ứng trong `DESIGNS`.
* **Âm lượng nhạc:** `MUSIC.volume` (0 đến 1, mặc định 0.12).
* **Chữ trên các trang:** `assets/js/i18n.js`, phần `vi` và `en`.

## Thêm phương án bao lì xì

1. Chép 3 hình vào `assets/designs/`: `lx27-11-front.jpg`, `lx27-11-back.jpg` (chụp thẳng, cắt sát viền bao) và `lx27-11-2d.jpg` (bản artwork).
2. Sao chép một khối trong `DESIGNS`, đổi `id`, `code`, nội dung và đường dẫn hình.
3. Thông số `flap` là hình dạng nắp. Có thể nhờ người phụ trách đo lại cho khớp.

## Chạy thử trên máy

Trang dùng JavaScript dạng module, không mở trực tiếp bằng cách bấm đúp file. Mở cửa sổ lệnh tại thư mục này và chạy `python -m http.server 8000`, sau đó vào `http://localhost:8000`.
