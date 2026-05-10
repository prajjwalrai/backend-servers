const mongoose = require('mongoose');

async function connectDB(){
    await mongoose.connect("mongodb+srv://prajjwalrai28_db_user:oHEU9m3QnWCA9eJx@cluster0.k7sl1lw.mongodb.net/?appName=Cluster0/PJ")
    console.log('Connected to MongoDB');
}
module.exports = connectDB;