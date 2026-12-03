# Chỉa Sẻ

MVP Expo/React Native cho việc khám phá các điểm Wi‑Fi được chủ mạng cho phép chia sẻ.

## Nguyên tắc an toàn

- GitHub chỉ chứa metadata công khai như tên địa điểm, tọa độ gần đúng, trạng thái xác minh và hướng dẫn xin quyền.
- Không lưu mật khẩu Wi‑Fi, token truy cập hay thông tin mạng riêng tư trong `data/catalog.json`.
- Ứng dụng không tự động kết nối vào mạng và không tự động lấy mật khẩu từ GitHub.
- Bản tiếp theo nên dùng backend có xác thực chủ mạng, mã hóa đầu-cuối và token dùng một lần để cấp quyền sau khi được chấp thuận.

## Chạy local

```bash
npm install
npm start
```

Sau đó mở bằng Expo Go hoặc chạy `npm run android` / `npm run ios` trên môi trường phù hợp.

## Trạng thái MVP

- Giao diện khám phá điểm Wi‑Fi gần vị trí hiện tại (dữ liệu mẫu).
- Lọc điểm trong bán kính 300 m hoặc 1 km.
- Xem chi tiết điểm, tình trạng xác minh và giờ hoạt động.
- Gửi yêu cầu quyền truy cập (trạng thái mô phỏng ở local).
- Catalog JSON an toàn để làm nguồn dữ liệu GitHub ở bước tích hợp tiếp theo.

## Đề xuất kiến trúc production

1. GitHub Pages/Raw chỉ phục vụ catalog metadata, không phục vụ bí mật.
2. Backend lưu thông tin cấp quyền trong database, hash mật khẩu tài khoản và mã hóa credential Wi‑Fi bằng KMS/secret manager.
3. Chủ mạng đăng nhập, xác minh quyền sở hữu, chọn thời hạn chia sẻ và phê duyệt từng yêu cầu.
4. App chỉ nhận cấu hình kết nối sau khi được cấp token ngắn hạn; người dùng vẫn phải bấm kết nối và xác nhận hệ điều hành.
5. Ghi log thu hồi quyền, báo cáo lạm dụng và giới hạn tần suất.
