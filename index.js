const express = require('express')
const app = express()
module.exports = { app }
require('./database.js')
const { User } = require('./models/users.model.js')

app.use(express.json())

app.get('/', (req, res) => {
    res.json({ success: true, msg: "Msg received successfully!" });
})


app.post('/users', async (req, res) => {
    try {
        const newUser = await User.create(req.body)
        res.status(201).json(newUser)
    } catch (error) {
        res.status(500).send('Error creating user')
    }
})



