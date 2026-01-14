const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Appointment = sequelize.define('Appointment', {
    Id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    PatientId: { type: DataTypes.INTEGER, allowNull: false },
    DoctorId: { type: DataTypes.INTEGER, allowNull: false },
    ScheduleId: { type: DataTypes.INTEGER, allowNull: false },
    Status: { 
        type: DataTypes.ENUM('Pending', 'Confirmed', 'Completed', 'Cancelled'), 
        defaultValue: 'Pending' 
    },
    Note: { type: DataTypes.TEXT },
    CreatedAt: { type: DataTypes.DATE, defaultValue: DataTypes.NOW }
}, { tableName: 'Appointments', timestamps: false });

module.exports = Appointment;