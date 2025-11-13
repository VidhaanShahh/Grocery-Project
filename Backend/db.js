const mysql = require("mysql2");

const connection = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "Vidhaan@05",  
    database: "iamdumb"
});

connection.connect((err) => {
    if (err) throw err;
    console.log("✅ MySQL connected");
});

module.exports = connection;
