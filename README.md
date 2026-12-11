# LeeJ — Trang Web Cá Nhân (Gaming / Neon Cyberpunk)

Trang web cá nhân tĩnh (**HTML / CSS / JavaScript thuần**) phong cách Gaming / Neon Cyberpunk:
- Màn hình chào **`[ CLICK TO ENTER ]`** tự động phát âm thanh mở đầu **1 lần** (vượt chính sách chặn autoplay của mọi trình duyệt PC & Mobile), kèm nút phát lại / tắt tiếng ở góc trên.
- Chuyển đổi mượt mà giữa **Dark Mode (Cyberpunk Neon)** và **Light Mode**, tự lưu lựa chọn trên trình duyệt.
- Liên kết mạng xã hội (**Facebook, TikTok, YouTube, Discord**).
- Danh sách **ID Game** hỗ trợ **Copy 1 chạm** + thông báo Toast.
- Khu vực **Donate / Ngân hàng** tự động tạo mã **VietQR**, hỗ trợ nhiều ngân hàng/ví (MB Bank, Vietcombank, MoMo...), nút Copy STK và Modal phóng to mã QR.

---

## 1. Thêm nhạc nền mở đầu (Intro)

Chép file âm thanh `.mp3` của bạn vào đúng đường dẫn sau:

```text
assets/audio/intro.mp3
```

> Bạn có thể điều chỉnh âm lượng (`volume`), chế độ lặp (`loop: false`), hoặc đổi tên file trong mục `audio` của file `config.js`.

---

## 2. Chỉnh sửa thông tin cá nhân

Mở file **`config.js`** và thay thế các dữ liệu mẫu bằng thông tin thật của bạn:
- **`profile`**: Tên hiển thị, `@handle`, ảnh đại diện (`avatar`), bio, badges.
- **`appearance`**: Đổi `defaultTheme` (`"dark"` / `"light"`), bật/tắt hạt neon (`enableParticles`), hoặc thêm ảnh/video nền (`backgroundImage` / `backgroundVideo`).
- **`socials`**: Điền link **Facebook, TikTok, YouTube, Discord**. Với Discord, bạn có thể để `action: "copy"` để copy username/tag hoặc đổi thành `action: "link"` nếu dùng link mời server (`https://discord.gg/...`).
- **`games`**: Thêm/sửa/xóa danh sách ID Game tùy thích.
- **`donate`**: Điền mã ngân hàng VietQR (`bankId` như `MB`, `VCB`, `TCB`, `ACB`, `BIDV`, `TPB`, `VPB`...), số tài khoản (`accountNo`), tên chủ tài khoản (`accountName`) và nội dung chuyển khoản (`addInfo`). Mã QR sẽ tự động được tạo!

---

## 3. Chạy thử & Đưa lên mạng (Deploy miễn phí)

- **Xem thử trên máy**: Mở trực tiếp file `index.html` bằng trình duyệt (Chrome/Edge/Safari) hoặc dùng tiện ích **Live Server** trong VS Code.
- **Đưa lên mạng miễn phí**:
  - **GitHub Pages**: Đẩy toàn bộ thư mục lên một repository GitHub → vào *Settings* → *Pages* → chọn branch `main` và thư mục `/ (root)` → *Save*.
  - **Vercel / Cloudflare Pages / Netlify**: Kéo thả thư mục dự án hoặc kết nối với repo GitHub (không cần lệnh build).
