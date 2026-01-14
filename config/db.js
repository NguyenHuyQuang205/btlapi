const { Sequelize } = require('sequelize');

// Đã điền sẵn mật khẩu 12345678
const sequelize = new Sequelize('quanlydatlichkhambenh', 'root', '12345678', {
    host: 'localhost',
    dialect: 'mysql',
    logging: false, // Tắt dòng log SQL dài dòng
    define: {
        timestamps: false // Tắt chế độ tự tạo cột createdAt, updatedAt
    }
});

module.exports = sequelize;