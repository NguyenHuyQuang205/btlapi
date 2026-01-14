const Doctor = require('../models/Doctor');
const User = require('../models/User');
const Specialty = require('../models/Specialty');

// 1. Lấy danh sách (Kèm thông tin User và Chuyên khoa)
exports.getAll = async (req, res) => {
    try {
        const list = await Doctor.findAll({
            include: [
                { model: User, attributes: ['FullName', 'Email', 'PhoneNumber'] },
                { model: Specialty, attributes: ['Name'] }
            ]
        });
        res.json(list);
    } catch (error) { res.status(500).json({ error: error.message }); }
};

// 2. Lấy chi tiết 1 Bác sĩ
exports.getById = async (req, res) => {
    try {
        const item = await Doctor.findByPk(req.params.id, {
            include: [
                { model: User, attributes: ['FullName', 'Email', 'PhoneNumber'] },
                { model: Specialty, attributes: ['Name'] }
            ]
        });
        if (!item) return res.status(404).json({ message: 'Không tìm thấy bác sĩ' });
        res.json(item);
    } catch (error) { res.status(500).json({ error: error.message }); }
};

// 3. Thêm mới
exports.create = async (req, res) => {
    try {
        const newItem = await Doctor.create(req.body);
        res.status(201).json(newItem);
    } catch (error) { res.status(500).json({ error: error.message }); }
};

// 4. Cập nhật
exports.update = async (req, res) => {
    try {
        const [updated] = await Doctor.update(req.body, { where: { id: req.params.id } });
        if (updated) {
            const updatedItem = await Doctor.findByPk(req.params.id);
            res.json(updatedItem);
        } else {
            res.status(404).json({ message: 'Không tìm thấy để sửa' });
        }
    } catch (error) { res.status(500).json({ error: error.message }); }
};

// 5. Xóa
exports.delete = async (req, res) => {
    try {
        const deleted = await Doctor.destroy({ where: { id: req.params.id } });
        if (deleted) res.json({ message: 'Đã xóa thành công' });
        else res.status(404).json({ message: 'Không tìm thấy để xóa' });
    } catch (error) { res.status(500).json({ error: error.message }); }
};