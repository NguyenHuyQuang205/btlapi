const User = require('../models/User');

// 1. Lấy danh sách User
exports.getAll = async (req, res) => {
    try {
        const list = await User.findAll();
        res.json(list);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// 2. Lấy chi tiết 1 User (Dùng khi bấm Sửa) <--- BẠN ĐANG THIẾU CÁI NÀY
exports.getById = async (req, res) => {
    try {
        const user = await User.findByPk(req.params.id);
        if (!user) {
            return res.status(404).json({ message: 'Không tìm thấy người dùng' });
        }
        res.json(user);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// 3. Tạo User mới
exports.create = async (req, res) => {
    try {
        // Kiểm tra email trùng
        const existingUser = await User.findOne({ where: { Email: req.body.Email } });
        if (existingUser) {
            return res.status(400).json({ message: 'Email này đã được sử dụng!' });
        }

        // XỬ LÝ PASSWORD: Đổi 'Password' từ frontend thành 'PasswordHash' của Database
        let userData = { ...req.body }; // Copy dữ liệu
        if (userData.Password) {
            userData.PasswordHash = userData.Password; // Gán vào cột PasswordHash
            // Trong thực tế đoạn này nên mã hóa (bcrypt), nhưng tạm thời gán thẳng để test
        }

        const newItem = await User.create(userData);
        res.status(201).json(newItem);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// 4. Cập nhật User <--- BẠN ĐANG THIẾU CÁI NÀY
exports.update = async (req, res) => {
    try {
        const id = req.params.id;
        let userData = { ...req.body };

        // Xử lý nếu người dùng có nhập password mới
        if (userData.Password) {
            userData.PasswordHash = userData.Password;
        }

        const [updated] = await User.update(userData, { where: { id: id } });
        
        if (updated) {
            const updatedUser = await User.findByPk(id);
            res.json(updatedUser);
        } else {
            res.status(404).json({ message: 'Không tìm thấy để sửa' });
        }
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// 5. Xóa User <--- BẠN ĐANG THIẾU CÁI NÀY
exports.delete = async (req, res) => {
    try {
        const id = req.params.id;
        const deleted = await User.destroy({ where: { id: id } });
        
        if (deleted) {
            res.json({ message: 'Đã xóa thành công!' });
        } else {
            res.status(404).json({ message: 'Không tìm thấy để xóa' });
        }
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// 6. Đăng nhập (Giữ nguyên của bạn)
exports.login = async (req, res) => {
    try {
        const { Email, Password } = req.body;
        const user = await User.findOne({ 
            where: { Email: Email, PasswordHash: Password } 
        });

        if (!user) {
            return res.status(401).json({ message: 'Sai email hoặc mật khẩu!' });
        }
        
        res.json({ message: 'Đăng nhập thành công!', user: user });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};