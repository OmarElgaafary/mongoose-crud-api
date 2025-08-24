const User = require('../models/users.model.js')

const getUser = async (req, res) => {
    try {
        const { id } = req.params
        const user = await User.findById(id);

        if (!user) {
            return res.status(404).json('404 User not found.')
        }

        res.status(200).json(user)
    } catch (error) {
        return res.status(500).send('Error getting users', error)
    }
}


const createUser = async (req, res) => {
    try {
        const newUser = await User.create(req.body)
        if (!newUser) return res.status(400).json({ success: false, msg: "Error occured while creating new user." })
        res.status(200).json(newUser)
    } catch (error) {
        res.status(500).send('Error creating user')
    }
}


const updateUser = async (req, res) => {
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
}

const deleteUser = async (req, res) => {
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
}

module.exports =
{
    getUser,
    createUser,
    updateUser,
    deleteUser
}