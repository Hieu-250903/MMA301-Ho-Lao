# Ứng dụng điều trị bệnh ho lao

Ứng dụng hỗ trợ bệnh nhân trong quá trình điều trị bệnh ho lao, giúp theo dõi sức khỏe và quản lý lịch trình điều trị một cách hiệu quả.

## Tính năng chính

- **Đăng nhập/Đăng ký**: Hệ thống xác thực người dùng an toàn
- **Trang chủ**: Dashboard với thống kê nhanh và tính năng chính
- **Giới thiệu**: Thông tin về ứng dụng và bệnh ho lao
- **Theo dõi sức khỏe**: Ghi chép và theo dõi tình trạng sức khỏe
- **Lịch khám**: Quản lý lịch khám và nhắc nhở uống thuốc
- **Hỗ trợ y tế**: Liên hệ với bác sĩ và nhận tư vấn

## Cài đặt và chạy ứng dụng

### Yêu cầu hệ thống
- Node.js (phiên bản 16 trở lên)
- npm hoặc yarn
- Expo CLI
- Android Studio (cho Android) hoặc Xcode (cho iOS)

### Cài đặt dependencies
```bash
npm install
```

### Chạy ứng dụng
```bash
# Khởi động Expo development server
npm start

# Chạy trên Android
npm run android

# Chạy trên iOS
npm run ios

# Chạy trên web
npm run web
```

## Cấu trúc dự án

```
MMA301_Ho_Lao/
├── screens/                 # Các màn hình của ứng dụng
│   ├── LoginScreen.tsx     # Màn hình đăng nhập
│   ├── RegisterScreen.tsx  # Màn hình đăng ký
│   ├── HomeScreen.tsx      # Màn hình trang chủ
│   └── AboutScreen.tsx     # Màn hình giới thiệu
├── navigation/             # Cấu hình navigation
│   └── AppNavigator.tsx    # Navigator chính
├── App.tsx                 # Component gốc
└── package.json           # Dependencies và scripts
```

## Thông tin đăng nhập demo

- **Email**: admin@example.com
- **Mật khẩu**: 123456

## Công nghệ sử dụng

- **React Native**: Framework phát triển ứng dụng di động
- **Expo**: Platform phát triển React Native
- **TypeScript**: Ngôn ngữ lập trình
- **React Navigation**: Thư viện navigation
- **Expo Vector Icons**: Thư viện icons

## Tính năng UI/UX

- Giao diện hiện đại và thân thiện với người dùng
- Responsive design cho nhiều kích thước màn hình
- Màu sắc chủ đạo xanh lá cây (#2E7D32) - tượng trưng cho sức khỏe
- Icons và animations mượt mà
- Form validation và error handling
- Safe area support cho các thiết bị có notch

## Liên hệ hỗ trợ

- **Hotline**: 1900 1234
- **Email**: support@holao.com
- **Website**: www.holao.com

## Giấy phép

© 2024 Ứng dụng điều trị bệnh ho lao. Tất cả quyền được bảo lưu.
