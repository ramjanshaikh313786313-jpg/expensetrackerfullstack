const mysql2 = require('mysql2');
const pool = mysql2.createPool({
  host: 'localhost',
  user: 'root',
  password: 'Rehan786',
  database: 'cus_ord'
});

const db = pool.promise();

module.exports = db;

async function connectToDatabase() {
    let query = 'SELECT * FROM expenses';
    let result = await db.query(query);
    console.log(result [0]);
}
connectToDatabase();