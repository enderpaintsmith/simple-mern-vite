const mongoose = require('mongoose');

// Connect to MongoDB using the environment variable
mongoose.connect(process.env.DATABASE_URI);

module.exports = mongoose;