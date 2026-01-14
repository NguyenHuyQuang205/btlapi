const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');

// --- THÊM ĐOẠN NÀY VÀO TRONG FILE routes/userRoutes.js ---

// API Đăng ký tài khoản mới
router.post('/register', async (req, res) => {
    try {
        const { FullName, Email, PasswordHash, PhoneNumber, Role } = req.body;

        // 1. Kiểm tra xem Email đã có người dùng chưa
        const existingUser = await User.findOne({ where: { Email: Email } });
        if (existingUser) {
            return res.status(400).json({ message: "Email này đã được sử dụng!" });
        }

        // 2. Tạo người dùng mới (Mặc định là Patient nếu không chọn Role)
        const newUser = await User.create({
            FullName,
            Email,
            PasswordHash,
            PhoneNumber,
            Role: Role || 'Patient' // Luôn mặc định là Bệnh nhân cho an toàn
        });

        res.status(201).json({ message: "Đăng ký thành công!", user: newUser });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Lỗi Server: " + error.message });
    }
});

// --- NHÓM API LẤY DỮ LIỆU ---
router.get('/', userController.getAll);           // Lấy danh sách (Đã có)
router.get('/:id', userController.getById);       // Lấy 1 người (Để điền vào form Sửa) <--- Cần thêm

// --- NHÓM API THAO TÁC (CRUD) ---
router.post('/', userController.create);          // Thêm mới (Dùng cho trang Admin) <--- Cần thêm
router.put('/:id', userController.update);        // Sửa thông tin <--- Cần thêm
router.delete('/:id', userController.delete);     // Xóa user <--- Cần thêm

// --- NHÓM API XÁC THỰC (AUTH) ---
// (Giữ lại 2 cái này để sau này dùng cho trang Đăng ký/Đăng nhập riêng)
router.post('/register', userController.create); 
router.post('/login', userController.login);    

module.exports = router;