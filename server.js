const express = require('express');
const cors = require('cors');
const sequelize = require('./config/db'); // Kết nối DB
const path = require('path'); // <--- 1. THÊM DÒNG NÀY (Để xử lý đường dẫn file)

// --- 1. IMPORT CÁC ROUTE (ĐƯỜNG DẪN API) ---
const specialtyRoutes = require('./routes/specialtyRoutes');
const userRoutes = require('./routes/userRoutes'); 
const doctorRoutes = require('./routes/doctorRoutes'); 
const appointmentRoutes = require('./routes/appointmentRoutes');
const scheduleRoutes = require('./routes/scheduleRoutes');     
const paymentRoutes = require('./routes/paymentRoutes');       
const prescriptionRoutes = require('./routes/prescriptionRoutes'); 

// --- 2. IMPORT CÁC MODEL ĐỂ TẠO LIÊN KẾT ---
const User = require('./models/User');
const Doctor = require('./models/Doctor');
const Specialty = require('./models/Specialty');
const Appointment = require('./models/Appointment');
const Schedule = require('./models/Schedule');
const Payment = require('./models/Payment');           
const Prescription = require('./models/Prescription'); 

const app = express();
const PORT = 3000;

// --- 3. CẤU HÌNH MIDDLEWARE ---
app.use(cors()); // Cho phép gọi API từ bên ngoài
app.use(express.json()); // Cho phép đọc dữ liệu JSON gửi lên

// ============================================================
// ⭐️ QUAN TRỌNG: CẤU HÌNH ĐỂ CHẠY FILE HTML (WEB TĨNH) ⭐️
// ============================================================

// Dòng này giúp Server hiểu rằng: "Hãy phục vụ các file HTML, CSS, JS nằm ngay tại thư mục gốc"
app.use(express.static(__dirname)); 

// Hoặc nếu bạn gom hết file html vào thư mục tên "public", hãy dùng dòng dưới đây (chọn 1 trong 2):
// app.use(express.static(path.join(__dirname, 'public')));

// ============================================================


// --- 4. CẤU HÌNH MỐI QUAN HỆ GIỮA CÁC BẢNG ---
try {
    // 4.1. Quan hệ: Bác sĩ - User
    Doctor.belongsTo(User, { foreignKey: 'UserId' });
    User.hasOne(Doctor, { foreignKey: 'UserId' });

    // 4.2. Quan hệ: Bác sĩ - Chuyên khoa
    Doctor.belongsTo(Specialty, { foreignKey: 'SpecialtyId' });
    Specialty.hasMany(Doctor, { foreignKey: 'SpecialtyId' });

    // 4.3. Quan hệ: Lịch làm việc
    Schedule.belongsTo(Doctor, { foreignKey: 'DoctorId' });
    Doctor.hasMany(Schedule, { foreignKey: 'DoctorId' });

    // 4.4. Quan hệ: Cuộc hẹn
    Appointment.belongsTo(User, { as: 'Patient', foreignKey: 'PatientId' });
    Appointment.belongsTo(Doctor, { foreignKey: 'DoctorId' });
    Appointment.belongsTo(Schedule, { foreignKey: 'ScheduleId' });

    // 4.5. Quan hệ: Thanh toán (1-1 với Appointment)
    Payment.belongsTo(Appointment, { foreignKey: 'AppointmentId' });
    Appointment.hasOne(Payment, { foreignKey: 'AppointmentId' });

    // 4.6. Quan hệ: Đơn thuốc (1-1 với Appointment)
    Prescription.belongsTo(Appointment, { foreignKey: 'AppointmentId' });
    Appointment.hasOne(Prescription, { foreignKey: 'AppointmentId' });

} catch (error) {
    console.warn("⚠️ Lưu ý: Chưa setup đủ Model nên bỏ qua phần liên kết bảng.");
}

// --- 5. ĐĂNG KÝ ROUTE API ---
app.use('/api/specialties', specialtyRoutes);
app.use('/api/users', userRoutes);
app.use('/api/doctors', doctorRoutes);
app.use('/api/appointments', appointmentRoutes);
app.use('/api/schedules', scheduleRoutes);         
app.use('/api/payments', paymentRoutes);           
app.use('/api/prescriptions', prescriptionRoutes); 

// --- 6. KIỂM TRA KẾT NỐI DB VÀ CHẠY SERVER ---
sequelize.authenticate()
    .then(() => {
        console.log('✅ KẾT NỐI MYSQL THÀNH CÔNG!');
        app.listen(PORT, () => {
            console.log(`🚀 Server đang chạy tại: http://localhost:${PORT}`);
            console.log(`🌍 Mở Web tại: http://localhost:${PORT}/login.html`); // Gợi ý đường dẫn
        });
    })
    .catch(err => {
        console.error('❌ LỖI KẾT NỐI MYSQL:', err);
    });