const app = require('./src/app.js');
const connectDB = require('./src/db/db.js');

connectDB();  // call the connectDB function to connect to the database     



app.listen(3000, () => {
    console.log('Server is running on port 3000');
});

