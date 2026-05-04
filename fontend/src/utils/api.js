import axios from 'axios';

const BASE_URL = 'http://localhost:2000';

async function getExpenses() {
  try {
    let response = await axios.get(`${BASE_URL}/expenses`);
    return response.data;
  } catch (err) {
    console.error("GET ERROR:", err);
  }
}

async function postExpense(body) {
  try {
    let response = await axios.post(`${BASE_URL}/expenses`, body);
    return response.data;
  } catch (err) {
    console.error("POST ERROR:", err);
  }
}

async function deleteExpense(id) {
  try {
    let response = await axios.delete(`${BASE_URL}/expenses/${id}`);
    return response.data;
  } catch (err) {
    console.error("DELETE ERROR:", err);
  }
}

async function updateExpense(id, body) {
  try {
    let response = await axios.put(`${BASE_URL}/expenses/${id}`, body);
    return response.data;
  } catch (err) {
    console.error("UPDATE ERROR:", err);
  }
}

export default {
  getExpenses,
  postExpense,
  deleteExpense,
  updateExpense
};