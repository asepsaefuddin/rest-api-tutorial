const express = require('express');
const errorHandler = require('./middleware/errorHandling');
var cors = require('cors')
const app = express()
const port = 3001;
app.use(cors())

// parse application/x-www-form-urlencoded
app.use(express.urlencoded({ extended: false }))

// parse application/json
app.use(express.json())

app.use('/', require('./routers/index'))


app.use(errorHandler)
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
