const express = require('express');
const noteModel = require('./models/note.model');

const app = express();
app.use(express.json());
/* Middleware to parse JSON bodies
GET all notes
POST a new note
DELETE a note by ID
PATCH a note by ID
 */

app.post('/notes',async(req,res)=>{
    const data = req.body;
    await noteModel.create({
        title: data.title,
        description: data.description
    })
    res.json({message: 'Note created successfully'});
})

module.exports = app;