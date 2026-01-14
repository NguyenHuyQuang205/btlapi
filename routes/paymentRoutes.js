const express = require('express');
const router = express.Router();
const paymentController = require('../controllers/paymentController');

router.get('/', paymentController.getAll);       // GET: Xem lịch sử thanh toán
router.get('/:id', paymentController.getById);   // GET: Xem chi tiết 1 giao dịch
router.post('/', paymentController.create);      // POST: Tạo thanh toán mới
router.put('/:id', paymentController.update);    // PUT: Cập nhật trạng thái thanh toán
router.delete('/:id', paymentController.delete); // DELETE: Xóa giao dịch

module.exports = router;