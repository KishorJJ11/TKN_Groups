const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, './.env') });
console.log("Testing Dotenv...");
console.log("PORT:", process.env.PORT);
console.log("MONGO_URI:", process.env.MONGO_URI ? "Loaded" : "Not Loaded");
