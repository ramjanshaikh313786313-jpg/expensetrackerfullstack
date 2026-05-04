const axios = require('axios');

async function fetchExpenses() {
    try {
        const response = await axios.get('http://localhost:3000/expenses');
        return response.data;
    } catch (error) {
        console.error('Error fetching expenses:', error);
        throw error;
    }
}

async function postExpense(expense) {
    try {
        const response = await axios.post('http://localhost:3000/expenses', expense);
        return response.data;
    } catch (error) {
        console.error('Error posting expense:', error);
        throw error;
    }   
}