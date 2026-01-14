const express = require('express');
const router = express.Router();
const controller = require('../controllers/doctorController'); // <--- Thay tên controller ở đây

router.get('/', controller.getAll);
router.get('/:id', controller.getById); // Thêm dòng này
router.post('/', controller.create);
router.put('/:id', controller.update);  // Thêm dòng này
router.delete('/:id', controller.delete); // Thêm dòng này

module.exports = router;