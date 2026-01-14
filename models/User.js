const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const User = sequelize.define('User', {
    Id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    FullName: { type: DataTypes.STRING, allowNull: false },
    Email: { type: DataTypes.STRING, allowNull: false, unique: true },
    PasswordHash: { type: DataTypes.STRING, allowNull: false },
    PhoneNumber: { type: DataTypes.STRING },
    Role: { 
        type: DataTypes.ENUM('Patient', 'Doctor', 'Admin'), 
        defaultValue: 'Patient' 
    },
    CreatedAt: { type: DataTypes.DATE, defaultValue: DataTypes.NOW }
}, { tableName: 'Users', timestamps: false });

module.exports = User;