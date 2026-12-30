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

   // const data = await notemodel.findOne({"title": "Software Developer"});
   const data = await notemodel.find();

    res.status(200).json({
        message: "Data retrieved successfully",
        data: data
    });

});


app.delete('/notes/:id', async (req,res)=>{
   
    const id = req.params.id;

await notemodel.findByIdAndDelete(
           _id=id
);


    res.status(200).json({
        message: "Data deleted successfully"
    }); 


})


app.patch('/notes/:id', async (req,res)=>{

    const description = req.body.description;

    const id = req.params.id;

    await notemodel.findByIdAndUpdate(
        {_id:id},
        {description: description}
    );

    res.status(200).json({
        message: "Data updated successfully"
    });
});

module.exports = app;

