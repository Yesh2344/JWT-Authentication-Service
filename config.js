# Minor edit
const dotenv = require('dotenv');

dotenv.config();

const config = {
  jwtSecret: process.env.JWT_SECRET,
  dbUrl: process.env.DB_URL,
};

module.exports = config;