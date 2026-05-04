const axios = require('axios');

async function getExpenses() {
    let response = await axios.get('http://localhost:4000/expenses');
    console.log(response.data);
}
getExpenses();

async function postExpense() {
    let body = {
        name: "Food",
        amount: 500,
        category: "food"
    };

    let response = await axios.post('http://localhost:2000/expenses', body);
    console.log(response.data);
}


async function deleteExpense() {
    let id = 1; 

    let response = await axios.delete(`http://localhost:2000/expenses/${id}`);
    console.log(response.data);
}

async function updateExpense() {
    let id = 1;

    let body = {
        name: "Updated Food",
        amount: 800,
        category: "food"
    };

    let response = await axios.put(`http://localhost:4000/expenses/${id}`, body);
    console.log(response.data);
}
