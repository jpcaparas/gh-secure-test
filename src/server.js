const express = require('express');
const mysql = require('mysql2');

const app = express();
const db = mysql.createConnection({ host: 'localhost', user: 'demo', database: 'notes' });

// Deliberate flaw: the search term goes straight into the SQL string.
app.get('/notes', (req, res) => {
  const sql = "SELECT id, title FROM notes WHERE title LIKE '%" + req.query.q + "%'";
  db.query(sql, (err, rows) => {
    if (err) return res.status(500).send('Database error');
    res.json(rows);
  });
});

app.listen(3000);
