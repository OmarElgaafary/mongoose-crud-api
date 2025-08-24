const express = require('express')
const app = express()
module.exports = { app }
require('./database.js')
const { User } = require('./models/users.model.js')

app.use(express.json())
app.use(express.urlencoded({ extended: false }))

//get
app.get('/users/:id', async (req, res) => {
    try {
        const { id } = req.params
        const user = await User.findById(id);

        if (!user) {
            throw new Error('404 User not found.')
        }

        res.status(200).json(user)
    } catch (error) {
        return res.status(500).send('Error getting users', error)
    }
})

//post
app.post('/users', async (req, res) => {
    try {
        const newUser = await User.create(req.body)
        res.status(201).json(newUser)
    } catch (error) {
        res.status(500).send('Error creating user')
    }
})
//put
app.put('/users/:id', async (req, res) => {
    try {
        const { id } = req.params
        const body = req.body

        if (!body) {
            return res.status(400).json('400 Request body required.')
        }

        const updatedUser = await User.findByIdAndUpdate(id, body, { new: true })

        if (!updatedUser) {
            return res.status(404).json("User not found.");
        }

        res.status(200).json({ success: true, msg: `User Added Successfully!`, data: updatedUser })

    } catch (error) {
        res.status(500).json({
            success: false, msg: error.message
        })
    }
})

//delete

app.delete('/users/:id', async (req, res) => {
    try {
        const { id } = req.params
        const deletedUser = await User.findByIdAndDelete(id)

        if (!deletedUser) {
            return res.status(404).json({ success: false, msg: 'Could not find user to delete.' })
        }

        res.status(200).json({ success: true, msg: 'User deleted successfully', data: deletedUser })
    } catch (error) {
        res.status(500).json({ success: false, msg: error.message || 'Server Error' })
    }
})



