const express = require('express');
const ctrl = require('../controllers/productsController');

const router = express.Router();

router.get('/list', ctrl.listProducts);
router.get('/get/:id', ctrl.getProduct);
router.post('/create', ctrl.createProduct);
router.put('/update/:id', ctrl.updateProduct);
router.delete('/delete/:id', ctrl.deleteProduct);

module.exports = router;
