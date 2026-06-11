require('dotenv').config();

const express = require('express');
const cors = require('cors');

const db = require('./config/db');

const studentRoutes = require('./routes/studentRoutes');
const authRoutes = require('./routes/authRoutes');
console.log(require.resolve('./routes/parentRoutes'));

const parentRoutes = require('./routes/parentRoutes');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api', studentRoutes);
app.get('/api/debug', (req, res) => {
    res.send('API Working');
});
app.use('/api', authRoutes);
app.use('/api', parentRoutes);

app.get('/', (req, res) => {
    res.send('School Fee API Running');
});

app.get('/hello', (req, res) => {
    res.send('Hello Working');
});

app.listen(5000, () => {
    console.log('Server Running On Port 5000');
});