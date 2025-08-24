const express = require('express')
const app = express()
module.exports = { app }
require('./database.js')
const router = require('./routes/user-routes.js')

app.use(express.json())
app.use(express.urlencoded({ extended: false }))
app.use('/users', router)





