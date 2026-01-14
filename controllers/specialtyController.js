// Import model Specialty
const Specialty = require('../models/Specialty');

// 1. Lấy danh sách tất cả chuyên khoa
exports.getAll = async (req, res) => {
    try {
        const list = await Specialty.findAll();
        res.json(list);
    } catch (error) {
        res.status(500).json({ error: 'Lỗi server: ' + error.message });
    }
};

// 2. Lấy chi tiết 1 chuyên khoa theo ID
exports.getById = async (req, res) => {
    try {
        const id = req.params.id;
        const item = await Specialty.findByPk(id);
        if (!item) {
            return res.status(404).json({ message: 'Không tìm thấy chuyên khoa này' });
        }
        res.json(item);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// 3. Thêm mới chuyên khoa
exports.create = async (req, res) => {
    try {
        // Dữ liệu gửi lên từ Postman/Frontend nằm trong req.body
        const newItem = await Specialty.create(req.body);
        res.status(201).json(newItem);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// 4. Cập nhật chuyên khoa
exports.update = async (req, res) => {
    try {
        const id = req.params.id;
        const [updated] = await Specialty.update(req.body, { where: { id: id } });
        if (updated) {
            const updatedItem = await Specialty.findByPk(id);
            res.json(updatedItem);
        } else {
            res.status(404).json({ message: 'Không tìm thấy để sửa' });
        }
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// 5. Xóa chuyên khoa
exports.delete = async (req, res) => {
    try {
        const id = req.params.id;
        const deleted = await Specialty.destroy({ where: { id: id } });
        if (deleted) {
            res.json({ message: 'Đã xóa thành công!' });
        } else {
            res.status(404).json({ message: 'Không tìm thấy để xóa' });
        }
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};