require("dotenv").config();
const bcrypt = require("bcryptjs");
const pool = require("./db");

async function createUser() {
  const hashed = await bcrypt.hash("123456", 10);

  await pool.query(
    `INSERT INTO users (name, email, password)
     VALUES ($1, $2, $3)
     ON CONFLICT (email)
     DO UPDATE SET password = EXCLUDED.password`,
    ["Test User", "test@example.com", hashed]
  );

  console.log("User ready: test@example.com / 123456");
  process.exit();
}

createUser();