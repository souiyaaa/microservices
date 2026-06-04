require('dotenv').config();

const app = require('./app');
const sequelize = require('./config/database');

const PORT = process.env.PORT || 3001;

async function start() {
  try {
    await sequelize.authenticate();

    console.log('Database connected');

    app.listen(PORT, () => {
      console.log(`Server running on ${PORT}`);
    });
  } catch (error) {
    console.error(error);
  }
}

start();