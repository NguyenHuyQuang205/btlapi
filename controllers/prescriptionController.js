// CHÚ Ý DÒNG NÀY: Phải là model Prescription, đừng nhầm sang Payment
const Prescription = require('../models/Prescription');

exports.getAll = async (req, res) => {
    try {
        const list = await Prescription.findAll({
            order: [['Id', 'ASC']]
        });
        res.json(list);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.getById = async (req, res) => {
    try {
        const item = await Prescription.findByPk(req.params.id);
        if (!item) return res.status(404).json({ message: 'Không tìm thấy' });
        res.json(item);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.create = async (req, res) => {
    try {
        const data = {
            AppointmentId: req.body.AppointmentId,
            Diagnosis: req.body.Diagnosis,
            MedicationDetails: req.body.MedicationDetails,
            DoctorNotes: req.body.DoctorNotes
        };
        const newItem = await Prescription.create(data);
        res.status(201).json(newItem);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.update = async (req, res) => {
    try {
        const data = {
            AppointmentId: req.body.AppointmentId,
            Diagnosis: req.body.Diagnosis,
            MedicationDetails: req.body.MedicationDetails,
            DoctorNotes: req.body.DoctorNotes
        };
        await Prescription.update(data, { where: { id: req.params.id } });
        res.json({ message: 'Update thành công' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.delete = async (req, res) => {
    try {
        await Prescription.destroy({ where: { id: req.params.id } });
        res.json({ message: 'Xóa thành công' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};