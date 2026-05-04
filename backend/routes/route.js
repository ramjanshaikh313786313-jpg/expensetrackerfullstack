const express = require('express');
const router = express.Router();
const expenseController = require('../controllers/expense.controller');

router.get('/', expenseController.get_expenses);
router.post('/', expenseController.add_expense);
router.delete('/:id', expenseController.delete_expense);
router.put('/:id', expenseController.update_expense);

module.exports = router;