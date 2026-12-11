CLINICCARE - HƯỚNG DẪN SỬ DỤNG
================================

1. CẤU TRÚC
- index.html: Trang chủ ClinicCare
- booking.html: Giao diện 1 - Đặt lịch khám bệnh
- admin.html: Giao diện 2 - Tra cứu và quản lý lịch hẹn
- dashboard.html: Giao diện 3 - Thống kê lịch hẹn
- bt39.html: Trang chủ bài tập 39, có liên kết T4-T8, K4-K8 và bài 37-38
- css/style.css: CSS dùng chung
- js/booking.js, admin.js, dashboard.js: JavaScript từng chức năng
- exercises/: Các bài tập T4-T8, K4-K8 và trang chờ liên kết bài 37-38

2. CHẠY TRÊN MÁY TÍNH
- Giải nén ClinicCare.zip.
- Mở thư mục ClinicCare.
- Nhấp đúp index.html để mở bằng Chrome.
- Không đổi tên hoặc di chuyển riêng lẻ các file/thư mục.
- Để kiểm tra: vào Đặt lịch khám, tạo một lịch thử, sau đó mở Quản lý lịch và Thống kê.
- Dữ liệu được lưu trong LocalStorage của trình duyệt đang sử dụng.

3. LƯU Ý LOCALSTORAGE
- Dữ liệu chỉ chia sẻ giữa các trang cùng website và cùng trình duyệt/origin.
- Khi chạy bằng file://, trình duyệt có thể xử lý LocalStorage theo cách riêng. Nên triển khai Netlify hoặc dùng máy chủ thử nghiệm để kiểm tra ổn định.
- Netlify không tự đồng bộ LocalStorage giữa nhiều máy tính hoặc người dùng. Đây là mô hình lưu trữ phía trình duyệt phù hợp yêu cầu bài tập, không phải hệ thống bệnh viện thực tế.
- Không nhập dữ liệu sức khỏe hoặc thông tin cá nhân thật lên bản demo công khai.

4. CẬP NHẬT LINK BÀI 37 VÀ 38
Mở bt39.html bằng Notepad.
Tìm:
<a class="home-link" href="exercises/bt37.html">Bài tập 37
và:
<a class="home-link" href="exercises/bt38.html">Bài tập 38
Thay URL trong href bằng link đã triển khai của từng bài, ví dụ:
href="https://ten-bai-37.netlify.app"

5. TRIỂN KHAI NETLIFY
- Truy cập https://app.netlify.com/ và đăng nhập/đăng ký.
- Chọn Add new project hoặc Add new site.
- Chọn Deploy manually (hoặc mục triển khai thủ công tương đương).
- Kéo thả TOÀN BỘ thư mục ClinicCare đã giải nén vào vùng upload của Netlify.
- Chờ Netlify triển khai và cấp URL dạng https://ten-site.netlify.app.
- Mở URL để kiểm tra index.html, booking.html, admin.html, dashboard.html và bt39.html.
- Có thể đổi tên site trong phần Site configuration / Domain management nếu tên còn trống.

6. NÉN HÌNH ẢNH
Bản source hiện tại không chứa ảnh sản phẩm cục bộ; ảnh minh họa K7 tải từ Unsplash qua Internet. Nếu bổ sung ảnh riêng vào images/, hãy nén bằng Squoosh hoặc TinyPNG trước khi triển khai.

7. KIỂM TRA TRƯỚC KHI NỘP
[ ] Đặt lịch với dữ liệu hợp lệ.
[ ] Kiểm tra số điện thoại sai định dạng bị từ chối.
[ ] Kiểm tra không cho chọn ngày quá khứ.
[ ] Modal hiển thị mã lịch CC-XXXX-DDMMYYYY.
[ ] Lịch hẹn xuất hiện trong admin.
[ ] Tìm kiếm theo mã lịch và số điện thoại.
[ ] Thay đổi trạng thái và tải lại trang để kiểm tra.
[ ] Sắp xếp ngày tăng dần/giảm dần.
[ ] Dashboard hiển thị số liệu.
[ ] bt39.html có thông tin sinh viên và liên kết bài tập.
[ ] Mở website bằng URL Netlify sau khi deploy.

THÔNG TIN SINH VIÊN
Nguyễn Đình Trúc Quỳnh
MSSV: 241A010460
