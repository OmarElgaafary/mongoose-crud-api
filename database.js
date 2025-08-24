const mongoose = require('mongoose')
const { app } = require('./index.js')

async function connectDB() {
    try {
        await mongoose.connect('mongodb+srv://omarelgaafary:LjCPVLIgVlr9UM97@first-mongodb-test.vy7n9th.mongodb.net/?retryWrites=true&w=majority&appName=first-mongodb-test')
        console.log('MongoDB connected successfully')
        app.listen(3000, () => {
            console.log('Server is running on port 3000')
        })

    } catch (error) {
        console.log('Error connecting to MongoDB:', error)
    }
}

connectDB()