const mongoose = require('mongoose')
require('dotenv').config()
const { app } = require('./index.js')

const DB_HOST_KEY = process.env.DB_HOST_KEY;

async function connectDB() {
    try {
        await mongoose.connect(DB_HOST_KEY)
        console.log('MongoDB connected successfully')
        app.listen(3000, () => {
            console.log('Server is running on port 3000')
        })

    } catch (error) {
        console.log('Error connecting to MongoDB:', error)
    }
}

connectDB()