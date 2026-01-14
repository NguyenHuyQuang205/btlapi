const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Schedule = sequelize.define('Schedule', {
    Id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    DoctorId: { type: DataTypes.INTEGER, allowNull: false },
    Date: { type: DataTypes.DATEONLY, allowNull: false }, // DATEONLY chỉ lưu ngày (yyyy-mm-dd)
    TimeSlot: { type: DataTypes.STRING, allowNull: false },
    IsAvailable: { type: DataTypes.BOOLEAN, defaultValue: true }
}, { tableName: 'Schedules', timestamps: false });

module.exports = Schedule;