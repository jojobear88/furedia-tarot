# ✦ Furedia Tarot

Website bói bài Tarot với **22 lá Major Arcana** (bộ Ẩn Chính), dùng bộ tranh lá bài phong cách **Furedia – Dungeon Explorers**. Chạy trực tiếp trên trình duyệt, không cần cài đặt hay máy chủ, dùng tốt trên cả máy tính và điện thoại.

> 🔗 **Dùng thử:** https://furedia-tarot.netlify.app/

<!-- Thêm ảnh chụp màn hình, ví dụ: ![Giao diện](docs/screenshot.png) -->

## Tính năng

### ☀ Gieo quẻ theo ngày
Rút bài để xem năng lượng của ngày hôm nay. Quẻ được lưu lại trong trình duyệt, trong ngày bạn có thể bấm **“Xem lại quẻ hôm nay”**.

### ✧ Gieo quẻ theo câu hỏi
Nhập câu hỏi về tình cảm, công việc hay cuộc sống (có sẵn câu hỏi gợi ý) và nhận lời giải đáp, kèm xu hướng **Có / Không**.

### ❖ Tìm hiểu lá bài
Thư viện 22 lá với mô tả biểu tượng, ý nghĩa chiều xuôi và chiều ngược, tình cảm, công việc, lời khuyên và chiêm tinh tương ứng. Có ô tìm kiếm theo tên hoặc từ khoá (gõ không dấu vẫn tìm được), chuyển lá bằng nút, phím mũi tên hoặc vuốt.

## Cách gieo quẻ

Có hai kiểu trải bài:

| Kiểu | Theo ngày | Theo câu hỏi |
|---|---|---|
| **Rút 3 lá** | Năng lượng hôm nay · Thử thách · Lời khuyên | Quá khứ · Hiện tại · Tương lai |
| **Rút 10 lá** | Celtic Cross | Celtic Cross |

Trải bài **Celtic Cross** gồm 10 vị trí: Hiện tại, Thử thách, Nền tảng, Quá khứ gần, Mục tiêu, Tương lai gần, Bản thân, Môi trường, Hy vọng & Lo sợ, Kết quả.

Mỗi quẻ đi qua 4 bước:

1. **Xào bài**: trộn bộ bài (nên xào 3 lần).
2. **Tráo bài**: bộ bài chia thành 3 xấp, bạn chọn một xấp để đặt lên trên cùng.
3. **Rút bài**: chọn lá từ quạt bài; lá được chọn tự động xếp úp vào vị trí trải bài.
4. **Giải nghĩa**: lật từng lá để xem ý nghĩa theo vị trí và chiều xuôi/ngược, sau đó xem phần **tổng kết quẻ**.

Có thể bật/tắt **lá ngược** trước khi gieo quẻ.

## Chạy ứng dụng

**Trên máy:** tải repo về và mở `index.html` bằng trình duyệt.

```powershell
git clone https://github.com/jojobear88/furedia-tarot.git
```

**Đưa lên web bằng GitHub Pages:**
1. Vào **Settings → Pages** của repo.
2. Ở mục **Source**, chọn **Deploy from a branch**, nhánh `main`, thư mục `/ (root)`.
3. Bấm **Save**, sau vài phút trang sẽ có ở https://jojobear88.github.io/furedia-tarot/.

Dự án là trang tĩnh nên cũng có thể đưa lên Netlify, Vercel, Cloudflare Pages… mà không cần bước build.

## Cấu trúc thư mục

```
├── index.html        # Trang chính
├── css/
│   └── style.css     # Giao diện, responsive cho máy tính và điện thoại
├── js/
│   ├── cards.js      # Dữ liệu ý nghĩa 22 lá và các kiểu trải bài
│   └── app.js        # Điều hướng, luồng gieo quẻ, thư viện lá bài
└── cards/
    ├── 00.jpg … 21.jpg   # Ảnh lá bài, đặt tên theo số La Mã (0 = The Fool … 21 = The World)
    └── back.jpg          # Mặt sau lá bài
```

## Tuỳ chỉnh

- **Sửa nội dung giải nghĩa:** chỉnh trực tiếp trong `js/cards.js`. Mỗi lá có các trường `desc` (biểu tượng), `up`/`rev` (từ khoá), `meaningUp`/`meaningRev`, `love`, `career`, `advice`, `yesno`.
- **Đổi tên hoặc ý nghĩa vị trí trải bài:** sửa `TAROT_SPREADS` ở cuối `js/cards.js`.
- **Thay ảnh lá bài:** thay file trong `cards/`, giữ nguyên tên `00.jpg` … `21.jpg` (tỉ lệ khoảng 2:3, nên rộng khoảng 600px để tải nhanh).
- **Đổi màu sắc:** chỉnh các biến CSS trong `:root` ở đầu `css/style.css`.

## Công nghệ

- HTML, CSS và JavaScript thuần, không dùng framework hay bước build.
- Xáo bài bằng `crypto.getRandomValues` để kết quả ngẫu nhiên thực sự.
- Lưu quẻ trong ngày bằng `localStorage`.
- Phông chữ *Cormorant Garamond* và *Be Vietnam Pro* từ Google Fonts. Khi không có mạng, trang vẫn chạy với phông mặc định.
- Tôn trọng cài đặt *giảm chuyển động* (`prefers-reduced-motion`) của hệ điều hành.

## Lưu ý

Tarot là công cụ để chiêm nghiệm và tự soi xét. Hãy xem các quẻ bói như lời gợi ý; quyết định cuối cùng luôn thuộc về bạn.

## Bản quyền

<!-- Điền thông tin giấy phép cho mã nguồn và ghi rõ quyền sử dụng bộ tranh lá bài. -->
Bộ tranh lá bài thuộc quyền của tác giả. Vui lòng không sử dụng lại khi chưa được cho phép.
