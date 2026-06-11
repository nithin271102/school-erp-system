const mysql = require('mysql2');

const db = mysql.createConnection({
  host: 'mysql-34c7594a-nenavathnithinnaik271102-cff2.d.aivencloud.com',
  user: 'avnadmin',
  password: 'AVNS_9j4Q-K22hxk26amVJVz',
  database: 'defaultdb',
  port: 15931,
  ssl: {
    rejectUnauthorized: false
  }
});

db.connect((err) => {
  if (err) {
    console.log(err);
  } else {
    console.log('Aiven Database Connected');
  }
});

module.exports = db;