# Cấu trúc Dữ liệu Khuyến Mại Tháng 7

## 1. Danh sách Đầu Mã Sản Phẩm Chính

Dựa trên báo cáo bán hàng, dưới đây là các đầu mã được phân nhóm:

- **Nhóm Đệm Bông (Bao gồm cả Đệm Mix):** `60`, `61`, `65`, `66`, `67` (Lưu ý: Đệm chứa chữ "rex" sẽ KHÔNG được KM)
- **Nhóm Đệm Bông Mút:** `68`, `69`
- **Nhóm Đệm Foam (Mút):** `13`, `77`, `78`, `79`
- **Nhóm Đệm Lò Xo:** `80`, `81`
- **Nhóm Ga Bộ:** `91`

## 2. Bảng Quy Định Tặng Quà

_(Bạn vui lòng điền mã hàng / tên quà tặng hoặc điều kiện tương ứng vào bảng dưới đây dựa theo file ảnh)_

| Nhóm Sản Phẩm Mua    | Đầu Mã               | Quà Tặng Tương Ứng (Tên / Mã Hàng)                                      | Tỷ lệ tặng   | Ghi chú thêm                                  |
| :------------------- | :------------------- | :---------------------------------------------------------------------- | :----------- | :-------------------------------------------- |
| **Ga Bộ** (Mục 6, 7) | `91`                 | Ruột gối VIMATT (`920206045065`) <br> Ruột gối ALIAS (`92020604506512`) | 1 tặng 1     | (Kèm logic chứa mã TP, PI, CI, TD, TE, SD...) |
| **Đệm Bông**         | `60, 61, 65, 66, 67` | [Điền quà tặng tại đây]                                                 | [Điền tỷ lệ] | [Ghi chú]                                     |
| **Đệm Bông Mút**     | `68, 69`             | [Điền quà tặng tại đây]                                                 | [Điền tỷ lệ] | [Ghi chú]                                     |
| **Đệm Foam**         | `77, 78, 79`         | [Điền quà tặng tại đây]                                                 | [Điền tỷ lệ] | [Ghi chú]                                     |
| **Đệm Lò Xo**        | `80, 81`             | [Điền quà tặng tại đây]                                                 | [Điền tỷ lệ] | [Ghi chú]                                     |

## 3. Mã Hàng Quà Tặng Khác (Nếu có)

_(Nếu có mã hàng quà tặng nào đặc biệt, ví dụ như Bảo vệ đệm, bộ ga phụ kiện... vui lòng bổ sung mã vào đây để code nhận diện giá <= 1000)_

- Mã KM 1:
- Mã KM 2:
- Mã KM 3:

## 4. Điều kiện áp dụng

- Khuyến mại chỉ được tính và kiểm tra trên **cùng một Đơn hàng**. Một đơn hàng hợp lệ được xác định bởi: **Cùng Ngày (Cột A)** + **Cùng Số Hóa Đơn (Cột B)** + **Cùng Mã Khách Hàng (Cột J)**.
- Các sản phẩm mua và hàng khuyến mại (giá <= 1000) bắt buộc phải nằm chung một đơn hàng (thỏa mãn cả 3 điều kiện trên) mới được coi là hợp lệ để tính quota tặng quà. Việc tách đơn sẽ không được cộng dồn hạn mức.

---

# Cấu trúc Dữ liệu Khuyến Mại Tháng 8

## Danh sách Đầu Mã Sản Phẩm Tháng 8

Dưới đây là danh sách chi tiết các đầu mã hàng hóa áp dụng trong tháng 8 để làm tài liệu đối chiếu:

- **Đệm lò xo:** `80`, `81`
- **Đệm bông ép vỏ không chần Alias:** `6001`, `6701`, `6101`
- **Đệm bông ép vỏ không chần Alias Memory:** `6901`
- **Đệm bông ép vỏ không chần Vimatt:** `6010`, `6704`, `6104`
- **Đệm bông ép vỏ không chần See:** `6003`, `6703`, `6103`
- **Đệm bông ép vỏ không chần Fly:** `6008`, `6706`, `6106`
- **Đệm Foam đa tầng I:** `7808`
- **Đệm Foam đa tầng II:** `7810`
- **Đệm Nano foam massage:** `13105`
- **Đệm Foam massage:** `13101`, `13001`
- **Đệm Foam tổng hợp massage:** `7800`
- **Đệm bông ép foam massage:** `13104`, `13004`
- **Đệm foam K35 vỏ không chần:** `13035`, `13135`
- **Đệm foam K24 vỏ không chần:** `13024`, `13124`
- **Đệm bông ép vỏ chần Alias, alias topper:** `6501`, `6601`, `6801`,`6811`
- **Đệm bông ép vỏ chần Vimatt:** `6504`, `6604`
- **Đệm bông ép vỏ chần See:** `6503`, `6603`
- **Đệm bông ép vỏ chần Fly:** `6506`, `6606`
- **Đệm bông ép vỏ chần Mix:** `6508`, `6608`
- **Đệm foam K35 vỏ chần:** `13235`, `13335`
- **Đệm foam K24 vỏ chần:** `13224`, `13324`
- **Đệm foam tổng hợp vỏ chần:** `7700`, `7900`
- **Ruột gối:** `920206`
- **Ga 5 món:** `91`
- **ga chun + 2 vỏ gối :** `88`
- **ga chun chần + 2 vỏ gối :** `87`
- **các màu ga :** `TM, TMD, TP, ST, SD, TD, TE`

## Hàng Khuyến Mại (Quà Tặng) Tháng 8

- **Ruột gối Vimatt 45x65:** Mã hàng hóa `920206045065`
- **Vỏ gối CI:** Đầu mã `9625`, trong mã có cụm ký tự 045065 và trong tên có chứa chữ `CI`
- **Ga 5 món:** Đầu mã `91`
- **Ga chun chần + 2 vỏ gối 160x200 TM hoặc TMD:** Đầu mã là `87`, trong mã có cụm ký tự `160200` và trong tên có `TM` hoặc `TMD`

## Bảng Quy Định Tặng Quà Tháng 8

Thời gian áp dụng: **11/08/2026 - 11/09/2026**

|  STT  | Loại sản phẩm Mua                                                                                                      | Chi tiết mã áp dụng (Đầu mã)                                                                                                                        | Chi tiết Khuyến Mãi (Quà tặng)                                                                                                    |
| :---: | :--------------------------------------------------------------------------------------------------------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------- | :-------------------------------------------------------------------------------------------------------------------------------- |
| **1** | Tất cả đệm lò xo                                                                                                       | `80, 81`                                                                                                                                            | Mua **1 đệm** tặng **2 ruột gối Vimatt 45x65**                                                                                    |
| **2** | Các loại đệm bông ép gấp ba, Alias Memory, Foam đa tầng, Foam massage, K35/K24 không chần, Đệm Mix, Foam tổng hợp chần | `6010, 6704, 6104, 6001, 6701, 6101, 6901, 7808, 7810, 13105, 13101, 13001, 7800, 13104, 13004, 13035, 13135, 13024, 13124, 6508, 6608, 7700, 7900` | Mua **1 đệm** tặng **1 ruột gối Vimatt 45x65**                                                                                    |
| **3** | Đệm bông ép gấp ba Fly, See                                                                                            | `6008, 6706, 6106, 6003, 6703, 6103`                                                                                                                | Mua **2 đệm** tặng **1 ruột gối Vimatt 45x65**                                                                                    |
| **4** | Nhóm đệm vỏ chần + Ga 5 món                                                                                            | **Đệm chần:** `6506, 6606, 6503, 6603, 6504, 6604, 6501, 6601, 6801, 13235, 13335, 13224, 13324, 6508, 6608, 7700, 7900` <br> **Ga 5 món:** `91`    | Mua **1 đệm + 1 bộ ga 5 món** bất kỳ tặng **2 vỏ gối CI 45x65** hoặc tặng **2 ruột gối Vimatt 45x65**                             |
| **5** | Nhóm đệm vỏ chần + Ga 5 món                                                                                            | (Tương tự mục 4)                                                                                                                                    | Mua **3 đệm + 3 bộ ga 5 món** bất kỳ tặng **1 bộ ga chun chần + 2 vỏ gối 160x200 (TM/TMD)** hoặc tặng **6 ruột gối Vimatt 45x65** |
| **6** | Các loại ruột gối                                                                                                      | `920206`                                                                                                                                            | Mua tổng **200 cái (trên 1 đơn)** được áp dụng tỷ lệ **Mua 10 tặng 1 cùng chủng loại**                                            |

| **7** | Đệm vỏ chần Fly, See, Vimatt, Alias, Alias Topper, Foam K35/K24 | `6506, 6606, 6503, 6603, 6504, 6604, 6501, 6601, 6801, 13235, 13335, 13224, 13324` | Mua **>= 10 đệm**, tặng số lượng **ruột gối Vimatt 45x65** tương đương số lượng đệm đã mua (VD: mua 11 đệm tặng 11 ruột gối) |
| **8** | Các loại ga (Ga bộ, Ga chun, Ga chun chần) | Từ khóa tên hàng chứa "Ga" và mã TM, TMD, TP, ST, SD, TD, TE | Mua **>= 50 bộ**, cứ mỗi 10 bộ tặng 1 bộ cùng loại (tính số lượng riêng biệt cho từng đầu mã hàng) |

_(Khách hàng có thể tùy chọn gộp khuyến mại ở mục 4 và 5, code sẽ tự tính toán quy đổi 1 ga chun chần = 3 cặp combo, 2 vỏ gối CI = 1 cặp combo)._

## Luồng Hoạt Động của Code VBA Tháng 8

Để phục vụ cho quá trình debug và chỉnh sửa sau này, dưới đây là cơ chế phân tích và kiểm tra dữ liệu của file VBA:

**1. Khởi tạo và Bắt Đơn Hàng (`UserForm_Initialize`)**:

- Hàm quét toàn bộ sheet bắt đầu từ dòng 5 (`A5`).
- Tìm các dòng hàng khuyến mại có giá `<= 1000` khớp với quy tắc nhận diện quà tặng (Vimatt, Vỏ gối CI, Ga chun chần, Ruột gối). Giới hạn kiểm tra thời gian từ `11/08/2026 - 11/09/2026`.
- Bất cứ khi nào bắt được 1 dòng KM, code sẽ khóa đơn hàng đó lại bằng Key `Cùng Ngày + Cùng Mã KH + Cùng Số HD` để tránh xử lý lặp lại.

**2. Tính Toán Quota (Số Lượng Quà Tặng Hợp Lệ)**:

- Code quét lại tất cả các mặt hàng được mua (Giá `> 1000`) trong đơn hàng Key vừa khóa:
- **Quota Vimatt:** Tính tổng số lượng đệm bằng công thức `(Lò xo * 2) + Nhóm 1 + Int(Nhóm 2 / 2)`.
- **Quota Combo:** Số lượng Combo tối đa bằng `Min(SL_Đệm 3, SL_Ga 5 món)`.
- **Quota Ruột Gối 200 cái:** Dùng Dictionary gom nhóm tổng số lượng ruột gối. Nếu tổng các loại `>= 200`, code chia quota `Int(SL_Từng_Loại / 10)` và ghi nhận vào hệ thống.

**3. Đối Chiếu Thực Tế & Cảnh Báo**:

- **Combo (Tùy chọn linh hoạt):** Tổng số Combo ĐÃ DÙNG được tính bằng `(SL_Ga_chun_chần * 3) + (SL_Vỏ_gối_CI / 2)`. Nếu con số này lớn hơn số Combo tối đa tính ở bước 2, ListBox sẽ báo lỗi cấp dư quà.
- **Cảnh báo vượt Quota:** Nếu số quà tặng có giá `<= 1000` lớn hơn Quota cho phép, hệ thống sẽ in chi tiết thông tin lỗi (Sai Vimatt, Sai Combo, Sai Ruột Gối).

**4. Rà Soát Lỗi Tính Tiền Nhầm Hoặc Quên KM (`cmd_check_Click`)**:

- Thay vì bắt từ dòng KM, hàm này kiểm tra trực tiếp từ dòng hàng bán.
- Phát hiện các mã vốn dĩ là quà tặng (ví dụ `920206045065` hoặc mã Vỏ gối CI `9625...`) nhưng lại bị xuất với giá `> 1000`.
- Nếu Quota khuyến mại chưa được dùng hết mà hàng lại bị tính tiền, ListBox sẽ gióng lên hồi chuông báo lỗi: "Phát hiện X món quà tặng bị tính tiền!".
