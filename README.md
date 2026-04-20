# Quản Lý Pickup Sports

Ứng dụng mobile-first để đăng ký buổi chơi thể thao phong trào, quản lý danh sách người chơi và tự động chia tiền sân. Dự án dùng Next.js App Router, TypeScript, Tailwind CSS, MongoDB Atlas và Mongoose.

## Cài Đặt

1. Cài dependencies:

```bash
npm install
```

2. Tạo `.env.local` từ `.env.example` và cấu hình `MONGODB_URI`.

3. Tạo dữ liệu mẫu:

```bash
npm run seed
```

4. Chạy app:

```bash
npm run dev
```

Tài khoản quản lý sau khi seed:

```text
manager@pickup.local
pickup123
```

## Routes

- `/` danh sách buổi chơi sắp tới
- `/sessions/[id]` chi tiết buổi chơi và đăng ký người chơi
- `/manager/dashboard` bảng điều khiển quản lý
- `/manager/sessions/new` tạo buổi chơi
- `/manager/sessions/[id]` sửa buổi chơi, quản lý người chơi và thanh toán
- `/manager/venues` quản lý sân

## Quy Tắc Nghiệp Vụ

- Người chơi được xác nhận cho đến khi đạt `maxPlayers`.
- Người đăng ký sau khi đủ chỗ sẽ vào danh sách chờ.
- Khi một người đã xác nhận hủy, người đầu tiên trong danh sách chờ được đẩy lên xác nhận.
- Người đã xác nhận cùng chia `courtFee`.
- `amountDue` được làm tròn lên 1000 VND gần nhất.
