const Appointment = require('../models/Appointment');
const User = require('../models/User');
const Doctor = require('../models/Doctor');
const Schedule = require('../models/Schedule');

exports.getAll = async (req, res) => {
    try {
        const list = await Appointment.findAll({
            include: [
                { model: User, as: 'Patient', attributes: ['FullName'] },
                { model: Doctor, include: [{ model: User, attributes: ['FullName'] }] },
                { model: Schedule, attributes: ['Date', 'TimeSlot'] }
            ]
        });
        res.json(list);
    } catch (error) { res.status(500).json({ error: error.message }); }
};

exports.getById = async (req, res) => {
    try {
        const item = await Appointment.findByPk(req.params.id, {
            include: [
                { model: User, as: 'Patient', attributes: ['FullName'] },
                { model: Doctor, include: [{ model: User, attributes: ['FullName'] }] },
                { model: Schedule }
            ]
        });
        if (!item) return res.status(404).json({ message: 'Không tìm thấy lịch hẹn' });
        res.json(item);
    } catch (error) { res.status(500).json({ error: error.message }); }
};

exports.create = async (req, res) => {
    try {
        const newItem = await Appointment.create(req.body);
        res.status(201).json(newItem);
    } catch (error) { res.status(500).json({ error: error.message }); }
};

exports.update = async (req, res) => {
    try {
        const [updated] = await Appointment.update(req.body, { where: { id: req.params.id } });
        if (updated) {
            const updatedItem = await Appointment.findByPk(req.params.id);
            res.json(updatedItem);
        } else {
            res.status(404).json({ message: 'Không tìm thấy để sửa' });
        }
    } catch (error) { res.status(500).json({ error: error.message }); }
};

exports.delete = async (req, res) => {
    try {
        const deleted = await Appointment.destroy({ where: { id: req.params.id } });
        if (deleted) res.json({ message: 'Đã xóa thành công' });
        else res.status(404).json({ message: 'Không tìm thấy để xóa' });
    } catch (error) { res.status(500).json({ error: error.message }); }
};