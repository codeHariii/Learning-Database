const mongoose = require('mongoose');


const notesSchema = new mongoose.Schema({
 
    title: String,
    description: String,
    age : Number,
    dob: Date,

})


const notesModel = mongoose.model('notes', notesSchema);

module.exports = notesModel;