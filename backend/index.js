const express = require('express');
const cors = require('cors');
const app = express();
const port = 8000;
const { Pool } = require('pg');
const knex = require('knex');
const config = require('./knexfile');

const db = knex(config.development);

module.exports = db;

// const pool = new Pool({
//   host: process.env.DB_HOST || 'localhost',
//   port: process.env.DB_PORT || 5432,
//   user: process.env.DB_USER || 'postgres',
//   password: process.env.DB_PASSWORD || 'postgres',
//   database: process.env.DB_NAME || 'mydb'
// });


app.use(cors({
  origin: 'http://localhost:4500', // vagy '*', ha bárhonnan engedélyezni akarod
  methods: ['GET', 'POST', 'PUT', 'DELETE']
}));

app.get('/test', (req, res) => {
  res.json({ message: 'Szia a backendről! 👋' });
});

app.get('/users', async (req, res) => {
	try {
	  const result = await pool.query('SELECT * FROM users');
	  res.json(result.rows);
	} catch (err) {
	  console.error(err);
	  res.status(500).send('DB error');
	}
  });

app.listen(port, () => {
  console.log(`Szerver fut a http://localhost:${port} címen`);
});