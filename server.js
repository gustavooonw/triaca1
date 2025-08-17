const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const app = express();
const port = 3000;

app.use(cors());
const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',         
  password: '',          
  database: 'unipar'
});

app.get('/api/switches', (req, res) => {
  
  const sql = `
    SELECT 
        t1.HOSTNAME, t1.IP_ADDRESS, t1.MARCA, t1.MODELO, 
        t1.IMOBILIZADO, t1.DATA, t1.HORA
    FROM 
        table_inv_switches t1
    INNER JOIN (
        SELECT HOSTNAME, MAX(REGISTRO) AS max_registro
        FROM table_inv_switches
        GROUP BY HOSTNAME
    ) t2 ON t1.HOSTNAME = t2.HOSTNAME AND t1.REGISTRO = t2.max_registro
    ORDER BY 
        t1.HOSTNAME ASC`;

  connection.query(sql, (error, results) => {
    if (error) {
      console.error("Erro no banco de dados:", error);
      return res.status(500).json({ error: 'Erro ao consultar o banco de dados' });
    }
    res.json(results);
  });
});
