const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Prescription = sequelize.define('Prescription', {
    Id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    AppointmentId: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    // --- KHAI BÁO CHÍNH XÁC THEO DATABASE CỦA BẠN ---
    Diagnosis: { 
        type: DataTypes.STRING,
        field: 'Diagnosis' // Khớp với cột Diagnosis trong SQL
    },
    MedicationDetails: { 
        type: DataTypes.TEXT,
        field: 'MedicationDetails' // Khớp với cột MedicationDetails trong SQL (Gộp tên thuốc + liều)
    },
    DoctorNotes: { 
        type: DataTypes.TEXT,
        field: 'DoctorNotes' // Khớp với cột DoctorNotes trong SQL
    }
}, {
    tableName: 'Prescriptions', 
    timestamps: false 
});

module.exports = Prescription;