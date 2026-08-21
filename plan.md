# Kế Hoạch: KM Checker T8/2026 — Vite + React + TypeScript + MSSQL

> **Mục tiêu**: Port toàn bộ logic kiểm tra khuyến mại từ VBA (`frm_check_km_T8.frm`, ~962 dòng)
> sang ứng dụng Web Dashboard hiện đại, tinh gọn, tốc độ siêu tốc bằng **Vite + React + TypeScript + Vanilla CSS Design System + MSSQL**.
>
> **Hiệu quả**: Loại bỏ sự cồng kềnh của fullstack framework, ứng dụng chạy mượt mà với Vite HMR, hỗ trợ 2 chế độ: **Chạy Offline/Mock Data trực tiếp trên trình duyệt** hoặc **Kết nối MSSQL Server nội bộ**.

---

## 1. Tiến Trình Thực Hiện (Project Roadmap)

| Phase | Nội dung công việc                         | Chi tiết triển khai                                                                                                                                                            |     Trạng thái     |
| :---: | :----------------------------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :----------------: |
| **0** | **Setup Vite Project & Cấu trúc thư mục**  | Khởi tạo dự án bằng Vite (React + TS), cấu hình `vite.config.ts`, `tsconfig.json`, `package.json`, `.gitignore`, `index.html`                                                  | 🚀 Đang triển khai |
| **1** | **Types & Product Rules**                  | Định nghĩa toàn bộ TypeScript interfaces trong `src/lib/types.ts` và từ điển quy tắc phân loại mã hàng/tiền tố/mã vải trong `src/lib/product-rules.ts`                         |    ✅ Sẵn sàng     |
| **2** | **KM Engine (Core Logic)**                 | Port thuật toán tối ưu hóa Combo vét cạn, tính Quota Vimatt, Quota Ga 50 tặng 5, Rule 200 ruột gối, phân bổ quota dư và đối soát quà bị tính tiền trong `src/lib/km-engine.ts` |    ✅ Sẵn sàng     |
| **3** | **MSSQL Backend & Mock Data**              | Xây dựng backend service kết nối MSSQL `192.168.10.8:14333` trong `server/` và bộ dữ liệu giả lập phong phú `src/lib/mock-data.ts`                                             | 🚀 Đang triển khai |
| **4** | **Data Services & API Layer**              | Xây dựng `src/services/api.ts` hỗ trợ chuyển đổi linh hoạt giữa gọi Backend MSSQL và chạy Engine trực tiếp trên Client (Mock Data)                                             | 🚀 Đang triển khai |
| **5** | **UI Dashboard & Components**              | Xây dựng giao diện Glassmorphism hiện đại: `Header`, `StatsCards`, `FilterBar`, `OrderTable`, `ChargedKMTable`, `Dashboard`                                                    | 🚀 Đang triển khai |
| **6** | **Testing, CSV Export & Production Build** | Kiểm thử thuật toán với dữ liệu thực tế, xuất báo cáo CSV UTF-8 BOM, đóng gói ứng dụng với `vite build`                                                                        |  ⏳ Chờ kiểm thử   |

---

## 2. Cấu Trúc Thư Mục Dự Án (Directory Structure)

```
Vite/
├── .env                          # Cấu hình môi trường (MSSQL Host, Port, User, DB)
├── .env.example                  # File mẫu biến môi trường
├── .gitignore                    # Bỏ qua node_modules, dist, .env
├── index.html                    # Entry point HTML chuẩn cho Vite
├── package.json                  # Dependencies: vite, react, typescript, mssql, lucide-react
├── tsconfig.json                 # Cấu hình TypeScript cho Vite & React
├── tsconfig.node.json            # Cấu hình TypeScript cho build tools & server
├── vite.config.ts                # Cấu hình Vite (plugins, alias `@/`, proxy `/api`)
├── plan.md                       # Kế hoạch chi tiết & tài liệu kỹ thuật kiến trúc
├── QuyDinhKhuyenMai.md           # Văn bản quy chế khuyến mại Tháng 8 gốc
├── frm_check_km_T8.frm           # Mã nguồn VBA Excel form gốc
├── SQL_get_data.md               # T-SQL query truy vấn dữ liệu từ VP_2014 & VTSYS
├── vp2014_schema.md              # Schema Database ERP VP_2014 & VTSYS
├── server/                       # Backend Node.js kết nối MSSQL (khi chạy chế độ Live DB)
│   ├── db.ts                     # MSSQL Connection Pool & T-SQL Queries
│   ├── index.ts                  # Express / HTTP server cung cấp API endpoints
│   └── routes/                   # Router xử lý API
│       ├── check-km.ts           # API kiểm tra khuyến mại đơn hàng
│       ├── check-charged.ts      # API kiểm tra quà KM bị tính tiền
│       ├── orders.ts             # API lấy danh sách chứng từ bán hàng
│       └── db-test.ts            # API kiểm tra kết nối tới MSSQL server
└── src/                          # Frontend SPA xây dựng bằng Vite + React
    ├── main.tsx                  # Điểm khởi động React (DOM Mount)
    ├── App.tsx                   # Root component chứa layout và Dashboard
    ├── App.css                 # Design System Vanilla CSS (Dark theme + Glassmorphism)
    ├── components/               # Các UI components giao diện
    │   ├── Header.tsx            # Header ứng dụng, trạng thái kết nối & nút làm mới
    │   ├── StatsCards.tsx        # 4 thẻ KPI: Tổng đơn, Đúng chuẩn, Sai KM, Bị tính tiền
    │   ├── FilterBar.tsx         # Thanh điều khiển lọc ngày, tìm kiếm, tab & xuất CSV
    │   ├── OrderTable.tsx        # Bảng danh sách đơn hàng KM kèm drill-down chi tiết
    │   ├── ChargedKMTable.tsx    # Bảng chuyên biệt cảnh báo quà tặng bị tính tiền
    │   └── Dashboard.tsx         # Component trung tâm quản lý state và data fetching
    ├── lib/                      # Core Business Logic & Thuật toán
    │   ├── types.ts              # TypeScript interfaces (OrderItem, KMCheckResult, ...)
    │   ├── product-rules.ts      # Quy tắc phân loại mã hàng, tiền tố, mã vải ga
    │   ├── km-engine.ts          # Core Algorithm tính toán và kiểm tra khuyến mại
    │   └── mock-data.ts          # Bộ dữ liệu mẫu phong phú kiểm thử mọi trường hợp
    └── services/                 # Tầng giao tiếp dữ liệu
        └── api.ts                # Service API: Chuyển đổi giữa MSSQL API và Client-side Engine
```

---

## 3. Chi Tiết Các Quy Định Khuyến Mại Tháng 8 (Business Logic)

**Thời gian áp dụng:** `11/08/2026 – 11/09/2026`  
**Điều kiện gom đơn hợp lệ:** Cùng Ngày + Cùng Số Hóa Đơn + Cùng Mã Khách Hàng.

|  STT  | Loại Sản Phẩm Mua                                                                                           | Đầu Mã / Điều Kiện Áp Dụng                                                                                                                           | Quà Tặng Khuyến Mại                                                          | Công Thức Tính Quota           |
| :---: | :---------------------------------------------------------------------------------------------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------- | :--------------------------------------------------------------------------- | :----------------------------- |
| **1** | Đệm lò xo                                                                                                   | `80`, `81`                                                                                                                                           | Ruột gối Vimatt 45x65 (`920206045065`)                                       | `SL * 2`                       |
| **2** | Đệm bông ép không chần, Memory, Foam đa tầng, Foam massage, K35/K24 không chần, Đệm Mix, Foam tổng hợp chần | `6010, 6704, 6104, 6001, 6701, 6101, 6901, 7808, 7810, 13105, 13101, 13001, 7800, 13104, 13004, 13035, 13135, 13024, 13124, 6508, 6608, 7700, 7900`  | Ruột gối Vimatt 45x65                                                        | `SL * 1`                       |
| **3** | Đệm bông ép không chần Fly, See                                                                             | `6008, 6706, 6106, 6003, 6703, 6103`                                                                                                                 | Ruột gối Vimatt 45x65                                                        | `Math.floor(SL / 2)`           |
| **4** | Combo: Đệm vỏ chần + Ga 5 món                                                                               | **Đệm chần:** `6506, 6606, 6503, 6603, 6504, 6604, 6501, 6601, 6801, 6811, 13235, 13335, 13224, 13324, 6508, 6608, 7700, 7900`<br>**Ga 5 món:** `91` | Tặng **2 vỏ gối CI 45x65** hoặc **2 ruột gối Vimatt 45x65**                  | `1 Combo = 1 Đệm + 1 Ga 5 món` |
| **5** | Combo lớn: 3 Đệm vỏ chần + 3 Ga 5 món                                                                       | (Tương tự mục 4)                                                                                                                                     | Tặng **1 bộ Ga chun chần 160x200 (TM/TMD)** hoặc **6 ruột gối Vimatt 45x65** | `1 Ga chun chần = 3 Combo`     |
| **6** | Ruột gối các loại                                                                                           | `920206` (Mua tổng $\ge 200$ cái trên 1 đơn)                                                                                                         | Mua 10 tặng 1 cùng chủng loại                                                | `Math.floor(SL_loại / 10)`     |
| **7** | Đệm vỏ chần Dem10                                                                                           | `6506, 6606, 6503, 6603, 6504, 6604, 6501, 6601, 6801, 6811, 13235, 13335, 13224, 13324`                                                             | Mua $\ge 10$ đệm (sau khi trừ combo): tặng Vimatt tương đương số lượng đệm   | `SL * 1` (nếu $SL \ge 10$)     |
| **8** | Các loại Ga (Ga bộ 91, Ga chun 88, Ga chun chần 87)                                                         | Có chứa mã vải `TM, TMD, TP, ST, SD, TD, TE`                                                                                                         | Mua $\ge 50$ bộ mỗi loại: Mua 10 tặng 1 cùng loại                            | `Math.floor(SL_loại / 10)`     |

---

## 4. Thuật Toán Cốt Lõi (Core Engine Implementation)

### 4.1. Thuật toán tối ưu hóa Combo (Combo Optimizer)

Khi đơn hàng có cả Ga 5 món ($G$), Đệm Mix Foam ($M$) và Đệm Dem10 ($D$):

- Ghép $c_2$ combo từ Mix Foam và Ga 5 món.
- Ghép $c_1$ combo từ Dem10 và Ga 5 món còn lại.
- Tổng giá trị Vimatt quy đổi thu được:
  $$V(c_1, c_2) = (c_1 + c_2) \times 2 + (M - c_2) + \begin{cases} D - c_1 & \text{nếu } D - c_1 \ge 10 \\ 0 & \text{nếu } D - c_1 < 10 \end{cases}$$
- Thuật toán vét cạn (brute-force) tìm cặp $(c_1^*, c_2^*)$ đạt $\max V$.

### 4.2. Quy đổi sử dụng Combo & Bù trừ hạn mức

```typescript
// 1 Ga chun chần = 3 combo; 2 vỏ gối CI = 1 combo
let comboUsed = KM_GaChunChan * 3 + KM_VoGoiCI / 2;

// Nếu quà Vimatt thực tế vượt Quota Vimatt:
// 1. Chuyển phần thừa sang bù vào Quota Combo còn dư (2 Vimatt = 1 combo)
// 2. Nếu vẫn còn thừa -> chuyển sang danh mục Ruột gối Rule 6 (200 cái)
if (kmVimatt > quotaVimatt) {
  let excessV = kmVimatt - quotaVimatt;
  const comboRemaining = quotaCombo - comboUsed;
  if (comboRemaining > 0) {
    const vimattForCombo = comboRemaining * 2;
    if (excessV <= vimattForCombo) {
      comboUsed += excessV / 2;
      kmVimatt = quotaVimatt;
      excessV = 0;
    } else {
      comboUsed += vimattForCombo / 2;
      kmVimatt = quotaVimatt;
      excessV -= vimattForCombo;
    }
  }
  if (excessV > 0) {
    dictRuotGoiKM["920206045065"] =
      (dictRuotGoiKM["920206045065"] || 0) + excessV;
    kmVimatt = quotaVimatt;
  }
}
```

### 4.3. Bù trừ Quota Ga chun chần mua 50 tặng 5

Nếu khách hàng mua $\ge 50$ bộ Ga chun chần và có quota dư chưa sử dụng hết, phần quota này tự động bù trừ cho quà tặng Ga chun chần $160 \times 200$ (TM/TMD).

---

## 5. Kết Nối Cơ Sở Dữ Liệu MSSQL & Kiến Trúc Backend

### Cấu hình `.env`:

```env
DB_SERVER=192.168.10.8
DB_PORT=14333
DB_USER=sa
DB_PASSWORD=sql2008@
DB_DATABASE=VP_2014
SERVER_PORT=3001
VITE_API_BASE_URL=http://localhost:3001
```

### Cấu trúc truy vấn dữ liệu từ VP_2014 / VTSYS (`SQL_get_data.md`):

```sql
WITH FilteredHeader AS (
    SELECT Stt, Ngay_Ct, So_Ct, Ma_Ct,
           ISNULL(Dien_Giai0, '') AS DienGiai_Base,
           Ma_Dt, UserName, TTien_Nt0
    FROM VP_2014.dbo.CtBH WITH (NOLOCK)
    WHERE Ngay_Ct >= @fromDate AND Ngay_Ct <= @toDate
),
DetailData AS (
    SELECT h.Stt, h.Ngay_Ct, h.So_Ct, h.Ma_Ct,
           a.Ma_Vt,
           a.Ma_Kho,
           ISNULL(a.So_Luong8, a.So_Luong) AS So_Luong,
           ISNULL(a.Gia2, a.Gia) AS Gia,
           a.Tien3 AS Tien,
           a.Tien_Nt2,
           h.Ma_Dt, h.UserName,
           a.Stt0,
           a.He_So8
    FROM VP_2014.dbo.CtBH0 AS a WITH (NOLOCK)
    INNER JOIN FilteredHeader h ON a.Stt = h.Stt
)
SELECT
    CONVERT(VARCHAR(10), c.Ngay_Ct, 120) AS ngay,
    RTRIM(c.So_Ct) AS hoaDon,
    RTRIM(c.Ma_Vt) AS maHH,
    ISNULL(v.Ten_Vt, RTRIM(c.Ma_Vt)) AS tenHH,
    ISNULL(c.So_Luong, 0) AS soLuong,
    ISNULL(c.Gia, 0) AS gia,
    RTRIM(c.Ma_Dt) AS maKH,
    ISNULL(d.Ten_Dt, RTRIM(c.Ma_Dt)) AS tenKH,
    ISNULL(c.Tien, 0) AS thanhTien
FROM DetailData c
LEFT JOIN VTSYS.dbo.DmDt AS d WITH (NOLOCK) ON c.Ma_Dt = d.Ma_Dt
LEFT JOIN VTSYS.dbo.DmVt AS v WITH (NOLOCK) ON c.Ma_Vt = v.Ma_Vt
ORDER BY
    c.Ngay_Ct ASC,
    c.So_Ct ASC,
    c.Stt0 ASC;
```

---

## 6. Hướng Dẫn Vận Hành & Khởi Chạy (Vite Ecosystem)

### 1. Khởi chạy chế độ phát triển Frontend (Mock Data):

```bash
npm run dev
```

> Mở trình duyệt tại: `http://localhost:5173`. Giao diện hiển thị tức thì, hỗ trợ kiểm thử toàn diện mọi quy tắc KM với Mock Data tích hợp sẵn.

### 2. Khởi chạy toàn bộ hệ thống (Frontend + MSSQL Backend):

```bash
# Terminal 1: Chạy API Server kết nối MSSQL (Port 3001)
npm run server

# Terminal 2: Chạy Vite Frontend (Port 5173)
npm run dev
```

### 3. Đóng gói Production:

```bash
npm run build
```

> Tạo thư mục `dist/` tĩnh tối ưu hóa cao, có thể deploy trên bất kỳ web server nào (Nginx, IIS, Node).

---

<!-- ## 7. Các Tính Năng Vượt Trội Trên Giao Diện

1. **Chế độ Dual-Mode (Mock Data / Live MSSQL)**: Chuyển đổi linh hoạt với 1 click ngay trên giao diện mà không cần reload trang.
2. **Kiểm tra khuyến mại (Tab 1)**: Xem toàn bộ đơn hàng, đối soát Quota Vimatt & Quota Combo, click vào từng dòng để xem chi tiết sản phẩm mua và quà tặng thực tế.
3. **Quà tặng bị tính tiền (Tab 2)**: Cảnh báo tự động các đơn hàng xuất quà tặng nhưng bị gán đơn giá $> 1.000đ$.
4. **Bộ lọc & Tìm kiếm tức thì**: Lọc theo khoảng ngày, tìm kiếm số HĐ / mã KH / tên KH, lọc trạng thái Đúng chuẩn / Có lỗi.
5. **Xuất báo cáo CSV chuẩn UTF-8 BOM**: Xuất dữ liệu đã lọc ra file CSV mở chuẩn tiếng Việt trên Excel. -->

**React: Dùng TanStack Table (React Table) để quản lý dữ liệu bảng, kết hợp React Virtual nếu muốn cuộn ảo hóa.**
