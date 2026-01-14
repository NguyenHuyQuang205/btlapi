const Schedule = require('../models/Schedule');
const Doctor = require('../models/Doctor');
const User = require('../models/User');

exports.getAll = async (req, res) => {
    try {
        const list = await Schedule.findAll({
            include: [{ model: Doctor, include: [User] }] // Lấy cả tên bác sĩ
        });
        res.json(list);
    } catch (error) { res.status(500).json({ error: error.message }); }
};

exports.getById = async (req, res) => {
    try {
        const item = await Schedule.findByPk(req.params.id);
        if (!item) return res.status(404).json({ message: 'Không tìm thấy' });
        res.json(item);
    } catch (error) { res.status(500).json({ error: error.message }); }
};

exports.create = async (req, res) => {
    try {
        const newItem = await Schedule.create(req.body);
        res.status(201).json(newItem);
    } catch (error) { res.status(500).json({ error: error.message }); }
};

exports.update = async (req, res) => {
    try {
        const [updated] = await Schedule.update(req.body, { where: { id: req.params.id } });
        if (updated) {
            const updatedItem = await Schedule.findByPk(req.params.id);
            res.json(updatedItem);
        } else {
            res.status(404).json({ message: 'Không tìm thấy' });
        }
    } catch (error) { res.status(500).json({ error: error.message }); }
};

exports.delete = async (req, res) => {
    try {
        const deleted = await Schedule.destroy({ where: { id: req.params.id } });
        if (deleted) res.json({ message: 'Đã xóa thành công' });
        else res.status(404).json({ message: 'Không tìm thấy' });
    } catch (error) { res.status(500).json({ error: error.message }); }
};