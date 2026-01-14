use quanlydatlichkhambenh;
-- 1. Tạo bảng Users (Dùng chung cho cả Bác sĩ, Bệnh nhân, Admin)
CREATE TABLE Users (
    Id INT AUTO_INCREMENT PRIMARY KEY,
    FullName NVARCHAR(100) NOT NULL,
    Email VARCHAR(100) UNIQUE NOT NULL,
    PasswordHash VARCHAR(255) NOT NULL,
    PhoneNumber VARCHAR(20),
    Role ENUM('Patient', 'Doctor', 'Admin') DEFAULT 'Patient',
    CreatedAt DATETIME DEFAULT CURRENT_TIMESTAMP
);
-- 2. Tạo bảng Specialties (Chuyên khoa)
CREATE TABLE Specialties (
    Id INT AUTO_INCREMENT PRIMARY KEY,
    Name NVARCHAR(100) NOT NULL,
    Description TEXT
);
-- 3. Tạo bảng Doctors (Thông tin bác sĩ)
CREATE TABLE Doctors (
    Id INT AUTO_INCREMENT PRIMARY KEY,
    UserId INT NOT NULL, -- Liên kết với bảng Users
    SpecialtyId INT NOT NULL, -- Liên kết với bảng Specialties
    Bio TEXT, -- Giới thiệu kinh nghiệm
    ExperienceYears INT,
    CONSTRAINT fk_doctor_user FOREIGN KEY (UserId) REFERENCES Users(Id),
    CONSTRAINT fk_doctor_specialty FOREIGN KEY (SpecialtyId) REFERENCES Specialties(Id)
);

-- 4. Tạo bảng Schedules (Lịch làm việc của Bác sĩ)
CREATE TABLE Schedules (
    Id INT AUTO_INCREMENT PRIMARY KEY,
    DoctorId INT NOT NULL,
    Date DATE NOT NULL,
    TimeSlot VARCHAR(20) NOT NULL, -- Ví dụ: "08:00 - 09:00"
    IsAvailable BOOLEAN DEFAULT TRUE, -- TRUE là còn trống, FALSE là đã có người đặt
    CONSTRAINT fk_schedule_doctor FOREIGN KEY (DoctorId) REFERENCES Doctors(Id)
);

-- 5. Tạo bảng Appointments (Cuộc hẹn / Đặt lịch)
CREATE TABLE Appointments (
    Id INT AUTO_INCREMENT PRIMARY KEY,
    PatientId INT NOT NULL, -- Người đặt (là User có Role Patient)
    DoctorId INT NOT NULL,
    ScheduleId INT NOT NULL, -- Khung giờ đã chọn
    Status ENUM('Pending', 'Confirmed', 'Completed', 'Cancelled') DEFAULT 'Pending',
    Note TEXT, -- Ghi chú của bệnh nhân khi đặt
    CreatedAt DATETIME DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_appointment_patient FOREIGN KEY (PatientId) REFERENCES Users(Id),
    CONSTRAINT fk_appointment_doctor FOREIGN KEY (DoctorId) REFERENCES Doctors(Id),
    CONSTRAINT fk_appointment_schedule FOREIGN KEY (ScheduleId) REFERENCES Schedules(Id)
);

-- 6. Tạo bảng Payments (Thanh toán)
CREATE TABLE Payments (
    Id INT AUTO_INCREMENT PRIMARY KEY,
    AppointmentId INT UNIQUE NOT NULL, -- Mỗi cuộc hẹn chỉ có 1 thanh toán (1-1)
    Amount DECIMAL(10, 2) NOT NULL, -- Số tiền
    PaymentMethod VARCHAR(50), -- Cash, Credit Card, Banking
    PaymentDate DATETIME DEFAULT CURRENT_TIMESTAMP,
    Status ENUM('Pending', 'Paid', 'Refunded') DEFAULT 'Pending',
    CONSTRAINT fk_payment_appointment FOREIGN KEY (AppointmentId) REFERENCES Appointments(Id)
);

-- 7. Tạo bảng Prescriptions (Đơn thuốc / Hồ sơ bệnh án)
CREATE TABLE Prescriptions (
    Id INT AUTO_INCREMENT PRIMARY KEY,
    AppointmentId INT UNIQUE NOT NULL, -- Mỗi cuộc hẹn có 1 kết quả khám (1-1)
    Diagnosis TEXT NOT NULL, -- Chẩn đoán bệnh
    MedicationDetails TEXT, -- Chi tiết thuốc (Tên thuốc, liều lượng...)
    DoctorNotes TEXT, -- Lời dặn dò
    CreatedDate DATETIME DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_prescription_appointment FOREIGN KEY (AppointmentId) REFERENCES Appointments(Id)
);
INSERT INTO Users (FullName, Email, PasswordHash, PhoneNumber, Role) VALUES 
('Nguyễn Văn An', 'an.nguyen@mail.com', 'hash123', '0901234567', 'Doctor'),
('Trần Thị Bình', 'binh.tran@mail.com', 'hash123', '0901234568', 'Doctor'),
('Lê Hoàng Cường', 'cuong.le@mail.com', 'hash123', '0901234569', 'Doctor'),
('Phạm Mỹ Duyên', 'duyen.pham@mail.com', 'hash123', '0901234570', 'Doctor'),
('Hoàng Văn Em', 'em.hoang@mail.com', 'hash123', '0901234571', 'Doctor'),
('Đỗ Thị Hoa', 'hoa.do@mail.com', 'hash123', '0911223344', 'Patient'),
('Võ Văn Giang', 'giang.vo@mail.com', 'hash123', '0911223345', 'Patient'),
('Ngô Thị Hương', 'huong.ngo@mail.com', 'hash123', '0911223346', 'Patient'),
('Bùi Văn Ích', 'ich.bui@mail.com', 'hash123', '0911223347', 'Patient'),
('Đặng Thị Kim', 'kim.dang@mail.com', 'hash123', '0911223348', 'Patient');

INSERT INTO Specialties (Name, Description) VALUES 
('Tim mạch', 'Chuyên khám và điều trị các bệnh lý về tim mạch.'),
('Nha khoa', 'Chăm sóc sức khỏe răng miệng, nhổ răng, niềng răng.'),
('Da liễu', 'Điều trị các bệnh về da, tóc và móng.'),
('Nhi khoa', 'Khám chữa bệnh cho trẻ sơ sinh và trẻ nhỏ.'),
('Thần kinh', 'Điều trị các rối loạn hệ thần kinh.');

INSERT INTO Doctors (UserId, SpecialtyId, Bio, ExperienceYears) VALUES 
(1, 1, 'Trưởng khoa tim mạch bệnh viện Chợ Rẫy, chuyên gia phẫu thuật tim.', 15),
(2, 2, 'Bác sĩ nha khoa thẩm mỹ, chứng chỉ quốc tế.', 8),
(3, 3, 'Chuyên gia điều trị mụn và sẹo rỗ lâu năm.', 10),
(4, 4, 'Yêu trẻ, tận tâm, từng tu nghiệp tại Pháp.', 12),
(5, 5, 'Tiến sĩ y học, chuyên trị đau đầu và mất ngủ.', 20);

INSERT INTO Schedules (DoctorId, Date, TimeSlot, IsAvailable) VALUES 
(1, '2023-12-20', '08:00 - 09:00', FALSE), -- Đã có người đặt
(2, '2023-12-20', '09:00 - 10:00', FALSE), -- Đã có người đặt
(3, '2023-12-21', '14:00 - 15:00', FALSE), -- Đã có người đặt
(4, '2023-12-21', '15:00 - 16:00', TRUE),  -- Còn trống
(5, '2023-12-22', '08:30 - 09:30', TRUE);  -- Còn trống

INSERT INTO Appointments (PatientId, DoctorId, ScheduleId, Status, Note) VALUES 
(6, 1, 1, 'Completed', 'Tôi bị đau ngực trái thường xuyên.'),
(7, 2, 2, 'Completed', 'Muốn lấy cao răng và kiểm tra sâu răng.'),
(8, 3, 3, 'Confirmed', 'Da mặt bị dị ứng mỹ phẩm.'),
(9, 1, 1, 'Cancelled', 'Bận việc đột xuất xin hủy.'), -- Ví dụ trùng lịch
(10, 2, 2, 'Pending', 'Đặt lịch tái khám.');

INSERT INTO Payments (AppointmentId, Amount, PaymentMethod, Status) VALUES 
(1, 500000.00, 'Cash', 'Paid'),
(2, 300000.00, 'Banking', 'Paid'),
(3, 250000.00, 'Credit Card', 'Pending'),
(4, 0.00, NULL, 'Refunded'), -- Do cuộc hẹn 4 bị hủy
(5, 150000.00, 'E-Wallet', 'Pending');

INSERT INTO Prescriptions (AppointmentId, Diagnosis, MedicationDetails, DoctorNotes) VALUES 
(1, 'Rối loạn nhịp tim nhẹ', 'Thuốc Concor 5mg: Sáng 1 viên; Panangin: Trưa 1 viên.', 'Hạn chế vận động mạnh, tái khám sau 1 tháng.'),
(2, 'Viêm lợi', 'Nước súc miệng Kin, Thuốc bôi Metrogyl.', 'Đánh răng nhẹ nhàng, kiêng đồ cay nóng.'),
(3, 'Viêm da tiếp xúc', 'Thuốc bôi Fucicort, Thuốc uống Cetirizin.', 'Ngưng sử dụng mỹ phẩm hiện tại.'),
(4, 'Không có', 'Không có', 'Bệnh nhân hủy lịch.'),
(5, 'Chưa khám', 'Chưa có đơn thuốc', 'Đang chờ đến ngày khám.');
DELETE FROM specialties WHERE Id > 5;
DELETE FROM Doctors  WHERE Id > 5;
ALTER TABLE specialties AUTO_INCREMENT = 6;
ALTER TABLE Doctors  AUTO_INCREMENT = 6;
SELECT * FROM Users;
SELECT * FROM Specialties;
SELECT * FROM Doctors;
SELECT * FROM Schedules;
SELECT * FROM Appointments;
SELECT * FROM Payments;
SELECT * FROM Prescriptions;