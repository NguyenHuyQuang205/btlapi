const express = require('express');
const router = express.Router();
const specialtyController = require('../controllers/specialtyController');

// Định nghĩa các đường dẫn:
router.get('/', specialtyController.getAll);       // GET: Lấy hết
router.get('/:id', specialtyController.getById);   // GET: Lấy 1 cái
router.post('/', specialtyController.create);      // POST: Thêm mới
router.put('/:id', specialtyController.update);    // PUT: Sửa
router.delete('/:id', specialtyController.delete); // DELETE: Xóa

module.exports = router;