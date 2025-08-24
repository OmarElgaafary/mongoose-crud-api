const mongoose = require('mongoose')


const userSchema = mongoose.Schema({
    username: String,
    id: Number
})

const User = mongoose.model('User', userSchema)

module.exports = { User }