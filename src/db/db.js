const mongoose = require('mongoose');  // require mongoose for database connection


async function connectDB() {  // function to connect to the database cluster
    
await mongoose.connect("mongodb+srv://sanu-db-user:TqegFnn35h9v3pAc@sanucluster1.udwwjne.mongodb.net/halley")

console.log("Database connected successfully")  // log message if connection is successful

}

module.exports = connectDB;  // export the connectDB function for use in other files

// in this file we only write logic of code . to start the server we will write code in server.js file .