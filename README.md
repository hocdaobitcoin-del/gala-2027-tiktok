# Hướng dẫn chỉnh sửa & Setting — Bộ đôi web Năm Mới 2027

Tài liệu này hướng dẫn chi tiết cách thay đổi nội dung, tên người nhận/kênh, màu sắc, thời lượng cảnh và cập nhật trực tiếp lên **GitHub Pages** cho cả 2 dự án độc lập.

---

## Tổng quan 2 dự án & đường link

| Dự án | Thư mục trên máy | Kho GitHub | Link web tĩnh |
| --- | --- | --- | --- |
| **Bản 1 — Quà Xuân 2027** (tương tác 7 tiết mục, tông đỏ–vàng truyền thống) | `C:\Users\Admin\.gemini\antigravity\scratch\new-year-2027-letter\` | https://github.com/hocdaobitcoin-del/chuc-xuan-2027 | https://hocdaobitcoin-del.github.io/chuc-xuan-2027/ |
| **Bản 2 — Midnight Gala 2027** (quay TikTok 8 tiết mục, tự chạy ~55 giây, tông xanh đêm–vàng champagne) | `C:\Users\Admin\.gemini\antigravity\scratch\tiktok-tet-2027\` | https://github.com/hocdaobitcoin-del/gala-2027-tiktok | https://hocdaobitcoin-del.github.io/gala-2027-tiktok/ |

Mỗi dự án chỉ gồm 3 file sạch, không cần cài thêm thư viện hay build tool:
- `index.html`: khung giao diện và các phần tử SVG.
- `style.css`: toàn bộ màu sắc, font chữ, hiệu ứng động và bố cục responsive.
- `script.js`: khối `CONFIG` (nơi sửa chữ), nhạc nền Web Audio, hiệu ứng Canvas và kịch bản chuyển cảnh.

---

## Phần 1 — Tùy chỉnh Bản 1: Quà Xuân 2027 (`new-year-2027-letter` / `chuc-xuan-2027`)

### 1.1. Sửa nội dung trong `script.js` (khối `CONFIG`, dòng 5–138)

Mở `script.js`, tìm `const CONFIG = { ... };` ở đầu file:

| Khóa | Ý nghĩa | Ví dụ chỉnh |
| --- | --- | --- |
| `year` | Năm hiển thị ở tiêu đề, đồng hồ, dấu mộc & các tiết mục | `2027` |
| `recipientName` | Tên người nhận (tự thay vào `{name}` trong lời mở đầu) | `'chị Lan'` hoặc `'chị'` |
| `senderName` | Tên ký ở cuối lá thư | `'Em Minh'` hoặc `'Em'` |
| `letterDate` | Dòng ngày trên đầu lá thư | `'Đầu Xuân, 01.01.2027'` |
| `letterSalutation` | Lời chào đầu thư (`{name}` sẽ được thay bằng `recipientName`) | `'Gửi {name},'` |
| `letterClosing` | Câu kết ngay trên chữ ký | `'Em chúc chị một năm mới thật an lành và rực rỡ,'` |
| `wishChips` | Danh sách 4 gợi ý điều ước ở **Tiết mục 3 (Thả đèn trời)** | Mảng 4 chuỗi văn bản |
| `fortunes` | **12 quẻ Đại Cát** ở **Tiết mục 4 (Gieo quẻ đầu xuân)** | Mỗi mục gồm `badge`, `name`, `verse` (dùng `\n` xuống dòng), `advice` |
| `luckyEnvelopes` | **3 bao lì xì** ở **Tiết mục 5 (Hái lộc đầu năm)** | Mỗi mục gồm `title`, `text`, `perk` |
| `wishesBanner` | **3 câu chúc** chạy ở **Tiết mục 6 (Vũ điệu Hoa Mai 3D)** | Mảng 3 chuỗi văn bản |
| `letterParagraphs` | Các đoạn nội dung của **lá thư cuối cùng (Tiết mục 7)** | Mỗi chuỗi trong mảng là 1 đoạn `<p>` |

Ngay bên dưới `CONFIG`, mảng `ACT_LABELS` (dòng 140–149) cho phép đổi nhãn thanh trạng thái của từng tiết mục (`1/7` đến `7/7`).

> **Lưu ý về Tiết mục 4 (Gieo quẻ):** Hệ thống dùng cơ chế xáo trộn không lặp lại cho tới khi gieo hết đủ 12 quẻ trong `fortunes`. Bạn có thể sửa lời thơ hoặc thêm/bớt quẻ tùy ý nhưng vẫn giữ đủ 4 trường `badge`, `name`, `verse`, `advice`.

### 1.2. Đổi màu sắc & font trong `style.css` (khối `:root`, dòng 1–19)

```css
:root {
  --crimson-dark: #180306;  /* Nền đỏ sẫm trên cùng */
  --crimson-mid: #450811;   /* Nền đỏ giữa */
  --crimson-warm: #78111b;  /* Nền đỏ ấm chân trời */
  --vermilion: #c41e2e;     /* Màu đỏ son nút bấm / bao lì xì */
  --gold: #f5c962;          /* Màu vàng ánh kim chính */
  --gold-bright: #ffe699;   /* Vàng sáng nhấn */
  --gold-deep: #b88122;     /* Vàng trầm viền khung */
  --peach: #ff9ab8;         /* Hồng hoa đào */
  --paper-top: #fffaf0;     /* Nền giấy thư phần trên */
  --paper-bot: #f8eed9;     /* Nền giấy thư phần dưới */
  --ink: #2f1d16;           /* Màu mực chữ trên giấy */
  --ink-soft: #6e4535;      /* Màu mực phụ */
  --font-ui: 'Be Vietnam Pro', 'Segoe UI', Arial, sans-serif;
  --font-serif: 'Noto Serif', 'Times New Roman', Georgia, serif;
}
```

### 1.3. Chỉnh nhanh giao diện trong `index.html`
- Đổi chữ trên thanh nút hoặc tiêu đề màn hình mở đầu nếu muốn cá nhân hóa thêm.
- Giữ nguyên các thuộc tính `id="..."` và `data-bind="..."` để `script.js` tự động gán dữ liệu không bị lỗi.

---

## Phần 2 — Tùy chỉnh & Setting Bản 2: Midnight Gala 2027 TikTok (`tiktok-tet-2027` / `gala-2027-tiktok`)

### 2.1. Sửa nội dung trong `script.js` (khối `CONFIG`, dòng 5–27)

```js
const CONFIG = {
  year: 2027,
  prevYear: 2026,
  // Đổi thành @tenkenhtiktok của bạn (hiển thị ở góc dưới vé VIP)
  signature: '@NewYear2027 · Gala',
  ribbon1: 'HAPPY NEW YEAR 2027 · BỨT PHÁ RỰC RỠ',
  ribbon2: 'KHỞI ĐẦU MỚI · THÀNH CÔNG & BÌNH AN',
  manifestItems: [
    { icon: '💎', label: 'Thành Công' },
    { icon: '✈️', label: 'Du Lịch' },
    { icon: '💪', label: 'Sức Khỏe' },
    { icon: '💰', label: 'Tài Chính' },
    { icon: '🌟', label: 'Bình An' },
    { icon: '🎯', label: 'Bứt Phá' }
  ],
  captions: [
    'Gửi lại mọi áp lực của năm 2026 theo những vệt sao băng...',
    'Mong 2027 mang đến cho bạn sức khỏe, bình yên và thật nhiều năng lượng mới.',
    'Chúc mọi mục tiêu lớn nhỏ của bạn trong năm nay đều cất cánh rực rỡ.'
  ],
  passPassenger: 'Người đang xem video này',
  passWish: 'Chúc bạn một năm 2027 thật khỏe mạnh, bình yên, mọi dự định đều cất cánh rực rỡ. Lưu lại tấm vé này để giữ vía may mắn cả năm nhé!'
};
```

- Nên giữ **`manifestItems` đúng 6 mục** để lưới `3×2` (16:9) và `2×3` (9:16) luôn cân đối.
- Có thể đổi **`signature`** thành tên kênh TikTok của bạn (ví dụ: `'@kenhcuaban'`).
- Nếu muốn thay đổi thông tin trên vé (`HẠNG VÉ`, `GHẾ NGỒI`, `HÀNH LÝ`, `KHỞI HÀNH`), mở `index.html` và tìm khối `<div class="pass-meta-grid">`.

### 2.2. Kịch bản thời lượng 8 tiết mục (`startShow()` trong `script.js`)

Mỗi lệnh `schedule(ms, ...)` dùng đơn vị **mili-giây** (`1000` = 1 giây). Bạn có thể tăng/giảm mốc thời gian nếu muốn video ngắn hoặc dài hơn:

| Tiết mục | Nhãn hiển thị | Mốc thời gian mặc định | Nội dung chính |
| --- | --- | --- | --- |
| **01 / 08** | `Đếm ngược cuối năm` | `0.0s – 6.2s` | Vòng đồng hồ `23:59:55 → 00:00:00` + chuông giao thừa |
| **02 / 08** | `Chuyển giao 2026 → 2027` | `6.2s – 11.2s` | Gạch bỏ `2026`, bùng nổ `2027 · HAPPY NEW YEAR` |
| **03 / 08** | `Đại tiệc pháo hoa 2027` | `11.2s – 18.0s` | Chữ hạt **`2027`** + `ribbon1` + bắn quạt pháo hoa bờ sông |
| **04 / 08** | `Quả cầu pha lê 3D` | `18.0s – 25.5s` | Quả cầu pha lê 3D xoay → `KHỞI ĐẦU MỚI` → `BỨT PHÁ 2027` |
| **05 / 08** | `Khui sâm-panh chào 2027` | `25.5s – 32.0s` | Bật nút chai vàng (`26.8s`) + sủi bọt champagne + 2 ly pha lê |
| **06 / 08** | `Vòng quay Manifest 2027` | `32.0s – 39.2s` | Quét sáng 6 thẻ → chốt **`✨ FULL COMBO 2027`** |
| **07 / 08** | `Mưa sao băng ước nguyện` | `39.2s – 46.8s` | Cực quang + mưa sao băng chéo + 3 câu `captions` |
| **08 / 08** | `Vé chuyến bay 2027` | `46.8s – 55.0s` | Mở **VIP Holographic Boarding Pass `2026 ✈ 2027`** |

### 2.3. Đổi màu sắc trong `style.css` (khối `:root`, dòng 1–19)

```css
:root {
  --studio-bg: #02040c;     /* Nền ngoài khung khi bật chế độ 9:16 */
  --bg-top: #040818;        /* Xanh đêm đỉnh trời */
  --bg-mid: #0d163b;        /* Xanh sapphire giữa */
  --bg-bot: #18144a;        /* Tím xanh đường chân trời */
  --champagne: #f8dc94;     /* Vàng champagne */
  --champagne-bright: #fff3c9;
  --cyan: #5ce8ff;          /* Xanh cyan điện */
  --magenta: #ff6ec7;       /* Hồng magenta neon */
  --violet: #9575ff;        /* Tím cực quang */
  --glass-bg: rgba(8, 15, 42, 0.72);
  --glass-border: rgba(92, 232, 255, 0.36);
  --font-ui: 'Be Vietnam Pro', 'Segoe UI', Arial, sans-serif;
  --font-serif: 'Noto Serif', 'Times New Roman', Georgia, serif;
}
```

> Lưu ý: Không thêm `transition: width` hoặc `transition: height` lên `.tiktok-stage` để khi chuyển qua lại giữa `9:16` và toàn màn hình khung Canvas khớp tức thì, không bị vệt đen cạnh phải.

### 2.4. Setting quay màn hình TikTok & phím tắt
1. **Tỷ lệ khung hình:** Ở màn hình chờ, bấm **📱 Khung dọc 9:16 TikTok** để khóa đúng khung dọc chuẩn TikTok (hoặc bấm lại để về toàn màn hình `16:9`).
2. **Âm thanh:** Bật/tắt bằng nút **🔊 Nhạc Gala: Bật / Tắt**. Lưu ý trình duyệt chỉ phát âm thanh sau khi bạn bấm **▶ Bắt đầu trình diễn** hoặc nhấn phím `Space`.
3. **Tự ẩn nút khi quay:** Khi show đang chạy, thanh điều khiển nhỏ (`9:16`, `🔊`, `↻`) sẽ tự động ẩn hoàn toàn để màn hình sạch đẹp.
4. **Hiện lại nút khi cần:** Rê chuột lên **góc trên bên phải** của khung video.
5. **Phím tắt nhanh:**
   - **`Space`**: bắt đầu trình diễn (khi đang ở màn hình chờ).
   - **`R`**: phát lại toàn bộ show từ `01 / 08`.

---

## Phần 3 — Cập nhật trực tiếp lên GitHub & Web tĩnh (không cần cài Git)

Máy tính chưa cài `git` vẫn sửa và cập nhật web tĩnh rất dễ ngay trên trình duyệt:

1. Mở kho tương ứng trên GitHub:
   - Bản 1: https://github.com/hocdaobitcoin-del/chuc-xuan-2027
   - Bản 2: https://github.com/hocdaobitcoin-del/gala-2027-tiktok
2. Bấm vào file cần sửa (`script.js`, `style.css` hoặc `index.html`).
3. Bấm biểu tượng **cây bút** (*Edit this file*) ở góc trên bên phải khung code.
4. Chỉnh sửa nội dung xong → bấm **Commit changes…** → xác nhận **Commit changes**.
5. Chờ khoảng **30–60 giây** để GitHub Pages tự động rebuild.
6. Mở lại link web tĩnh và nhấn **`Ctrl + F5`** (Windows) hoặc **`Cmd + Shift + R`** (Mac) để xóa bộ nhớ đệm và xem bản mới.

Nếu sửa trên máy trước rồi muốn đẩy lên lại, bạn cũng có thể bấm **Add file → Upload files** ngay trong kho GitHub, kéo thả file mới đè lên file cũ rồi bấm **Commit changes**.

---

## Phần 4 — Lưu ý kỹ thuật & xử lý lỗi nhanh

- **Mã hóa tiếng Việt:** Khi sửa file trên máy (Notepad / VS Code), luôn lưu bằng chuẩn **UTF-8** (ưu tiên **UTF-8 with BOM**) để không bị lỗi dấu tiếng Việt.
- **Dấu ngoặc & dấu phẩy trong `script.js`:**
  - Nếu câu chữ bên trong dấu nháy đơn `'...'` có chứa dấu `'`, hãy viết là `\'` hoặc dùng dấu nháy đôi `"..."` bao ngoài.
  - Giữa các phần tử trong mảng `[ ... ]` và đối tượng `{ ... }` phải có dấu phẩy `,` ngăn cách (phần tử cuối không cần dấu phẩy thừa nhưng nhớ đóng đủ ngoặc `}`, `]`).
- **Font tiếng Việt:** Nên giữ nguyên cặp font **`Be Vietnam Pro`** và **`Noto Serif`** (cả hai hỗ trợ đầy đủ dấu tiếng Việt; tránh đổi sang các font không có đủ bộ dấu như `Playfair Display` hay `Lora`).
- **Kiểm tra lỗi nhanh sau khi sửa:**
  - Trên máy có Node.js: mở PowerShell tại thư mục dự án và chạy:
    ```powershell
    node --check script.js
    ```
    Không in ra lỗi nghĩa là cú pháp hợp lệ.
  - Trên trình duyệt: mở trang web, nhấn **`F12` → tab `Console`**; nếu thấy dòng chữ đỏ, đó là vị trí dòng bị sai dấu ngoặc/dấu phẩy.
- **Sửa xong nhưng web tĩnh vẫn hiện bản cũ:** Chờ thêm ~1 phút cho GitHub Pages cập nhật xong, rồi tải lại cứng bằng **`Ctrl + F5`** hoặc mở bằng tab ẩn danh (`Ctrl + Shift + N`).
- **Không có tiếng khi chạy thử:** Đảm bảo tab trình duyệt không bị tắt tiếng (*Mute site*) và bạn đã bấm nút **▶ Bắt đầu trình diễn** ít nhất 1 lần.
