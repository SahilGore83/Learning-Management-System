const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors')
require('dotenv').config();


const app = express();
app.use(cors())
app.use(express.json())



//Routes
const authRoutes = require('./routes/authRoutes');
app.use('/api/auth',authRoutes);

const userRoutes = require('./routes/userRoutes');
app.use('/api/users', userRoutes);



// Database Connection 
const url = process.env.MONGO_URL
mongoose.connect(url, {dbName: "LMS_DB" })
.then(() => console.log("MongoDB connected successfully"))
.catch(err => console.error("MongoDB connection error:", err))



// Porting
const PORT = process.env.PORT || 5000

app.listen(PORT,()=> {
    console.log(`Server is Running on port no ${PORT}`);
    
})