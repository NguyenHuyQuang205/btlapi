const express = require('express');
const router = express.Router();
const appointmentController = require('../controllers/appointmentController');

router.get('/', appointmentController.getAll);       // GET: Lấy danh sách lịch hẹn
router.get('/:id', appointmentController.getById);   // GET: Xem chi tiết lịch hẹn
router.post('/', appointmentController.create);      // POST: Đặt lịch mới
router.put('/:id', appointmentController.update);    // PUT: Sửa trạng thái/thông tin lịch
router.delete('/:id', appointmentController.delete); // DELETE: Hủy lịch hẹn

module.exports = router;