const express = require('express');


const notemodel = require('./models/notes.models.js');


const app = express();
app.use(express.json());  


app.post('/notes', async (req, res) => {

    const data = req.body;

    await notemodel.create({
        title: data.title,
        description: data.description,
        age: data.age,  
        dob: data.dob
    })

    res.status(200).json({message: "Data inserted successfully"});



})
 


app.get ('/notes', async (req, res) => {

    // const data = await notemodel.find();    // get all data in form of array .  

    const data = await notemodel.findone({
        title: "Software Developer"
    });    

res.status(200).json({
    message: "Data retrieved successfully",
    data: data
});  


});


module.exports = app;
