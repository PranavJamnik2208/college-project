const mysql = require('mysql2');

const db = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: 'Pranav@2004',
    database: 'Expense-Notebook',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

console.log('✅ MySQL Pool Created (db.js)');

module.exports = db;
