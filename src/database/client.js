const mongoose = require("mongoose");

const db = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URL)

    console.log('Database connected');
  } catch (error) {

    console.error('Error to connect', error)
  }
}

module.exports = db