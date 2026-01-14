const express = require('express');
const router = express.Router();
const scheduleController = require('../controllers/scheduleController'); // <--- Đảm bảo đường dẫn đúng

// PHẢI CÓ ĐỦ 5 DÒNG NÀY:
router.get('/', scheduleController.getAll);
router.get('/:id', scheduleController.getById); // <--- Thiếu dòng này nút Sửa sẽ liệt
router.post('/', scheduleController.create);
router.put('/:id', scheduleController.update);  // <--- Thiếu dòng này nút Lưu (khi sửa) sẽ liệt
router.delete('/:id', scheduleController.delete); // <--- Thiếu dòng này nút Xóa sẽ liệt

module.exports = router;