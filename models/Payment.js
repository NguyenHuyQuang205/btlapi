const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Payment = sequelize.define('Payment', {
    Id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    AppointmentId: { type: DataTypes.INTEGER, allowNull: false, unique: true },
    Amount: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
    PaymentMethod: { type: DataTypes.STRING },
    PaymentDate: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
    Status: { 
        type: DataTypes.ENUM('Pending', 'Paid', 'Refunded'), 
        defaultValue: 'Pending' 
    }
}, { tableName: 'Payments', timestamps: false });

module.exports = Payment;
