const db = require("../db/db");

// GET all expenses
async function get_expenses(req, res) {
  let query = "SELECT * FROM expenses ORDER BY id DESC";
  let result = await db.query(query);
  res.send(result[0]);
}


async function add_expense(req, res) {
  let { name, amount, categoty } = req.body;

  let query = `
    INSERT INTO expenses (name, amount, categoty)
    VALUES (?, ?, ?)
  `;

  await db.query(query, [name, amount, categoty]);

  res.send("Expense Added");
}


async function delete_expense(req, res) {
  let id = req.params.id;

  let query = "DELETE FROM expenses WHERE id = ?";
  await db.query(query, [id]);

  res.send("Deleted");
}


async function update_expense(req, res) {
  let id = req.params.id;
  let { name, amount, categoty } = req.body;

  let query = `
    UPDATE expenses 
    SET name=?, amount=?, categoty=? 
    WHERE id=?
  `;

  await db.query(query, [name, amount, categoty, id]);

  res.send("Updated");
}

module.exports = {
  get_expenses,
  add_expense,
  delete_expense,
  update_expense
};