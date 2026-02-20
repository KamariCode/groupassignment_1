import mysql2 from "mysql2/promise";
const db = mysql2.createPool({
  host: "localhost",
  user: "root",
  password: "MountKY06",
  database: "assignment1db",
  waitForConnections: true,
  connectionLimit: 10,
});

export default db;
