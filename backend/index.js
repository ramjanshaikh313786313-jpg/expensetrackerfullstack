const express = require('express');
const app = express();
const cors = require('cors');
const route = require('./routes/route');

app.use(cors());
app.use(express.json());
app.use('/expenses', route);

app.get('/', (req, res) => {
    res.send('Hello World!');
});

app.listen(2000, () => {
    console.log('Server is running on port 2000');
});