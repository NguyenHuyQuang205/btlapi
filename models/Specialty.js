const { DataTypes } = require('sequelize');
const sequelize = require('../config/db'); // Kết nối với file db.js bạn vừa sửa pass

// Định nghĩa cấu trúc bảng Specialty (Chuyên khoa)
const Specialty = sequelize.define('Specialty', {
    // Cột 1: Id
    Id: {
        type: DataTypes.INTEGER, // Kiểu số
        primaryKey: true,        // Là khóa chính
        autoIncrement: true      // Tự động tăng
    },
    // Cột 2: Tên chuyên khoa
    Name: {
        type: DataTypes.STRING,  // Kiểu chữ
        allowNull: false         // Không được để trống
    },
    // Cột 3: Mô tả
    Description: {
        type: DataTypes.TEXT     // Kiểu văn bản dài
    }
}, {
    tableName: 'Specialties', // Tên bảng trong MySQL (phải khớp 100%)
    timestamps: false         // Tắt tính năng tự tạo cột ngày tháng (vì bảng này không có)
});

module.exports = Specialty;