const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Doctor = sequelize.define('Doctor', {
    Id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    UserId: { type: DataTypes.INTEGER, allowNull: false },
    SpecialtyId: { type: DataTypes.INTEGER, allowNull: false },
    Bio: { type: DataTypes.TEXT },
    ExperienceYears: { type: DataTypes.INTEGER }
}, { tableName: 'Doctors', timestamps: false });

module.exports = Doctor;