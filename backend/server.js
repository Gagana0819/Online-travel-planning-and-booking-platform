const mongoose = require('mongoose');
require('dotenv').config(); // Loads variables from .env

mongoose.connect(process.env.MONGODB_URI, { // Use the variable here
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('MongoDB Connected Successfully'))
.catch(err => console.log(err));